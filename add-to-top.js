// NAME: Add to Top
// AUTHOR: lorypelli
// DESCRIPTION: Make the + button save songs to the top of a playlist you choose.

(function addToTop() {
  const { Platform, ContextMenu, Menu, PopupModal, LocalStorage, showNotification } = window.Spicetify || {};
  if (!(Platform?.PlaylistAPI && Platform?.RootlistAPI && ContextMenu && Menu && PopupModal && LocalStorage && showNotification)) {
    setTimeout(addToTop, 100);
    return;
  }

  const STORAGE_KEY = "addToTop:target";
  const isTrack = (uri) => typeof uri === "string" && uri.startsWith("spotify:track:");
  const isPlaylist = (uri) => /^spotify:(user:[^:]+:)?playlist:[^:]+$/.test(uri || "");

  function getTarget() {
    try {
      const target = JSON.parse(LocalStorage.get(STORAGE_KEY));
      return isPlaylist(target?.uri) ? target : null;
    } catch {
      return null;
    }
  }

  function setTarget(playlist) {
    if (playlist) LocalStorage.set(STORAGE_KEY, JSON.stringify({ uri: playlist.uri, name: playlist.name }));
    else LocalStorage.remove(STORAGE_KEY);
    watchTarget();
  }

  // ---- Adding ------------------------------------------------------------

  // Changes run one at a time, so quick clicks cannot duplicate a song.
  let queue = Promise.resolve();

  function addToTopOf(playlist, uris) {
    queue = queue.then(async () => {
      try {
        const api = Platform.PlaylistAPI;
        const { items } = await api.getContents(playlist.uri);
        const previous = items.filter((item) => uris.includes(item.uri));

        // Add first, remove the old copies after: a failure never loses a song.
        await api.add(playlist.uri, uris, { before: "start" });
        if (previous.length) {
          await api.remove(playlist.uri, previous.map(({ uri, uid }) => ({ uri, uid })));
        }

        if (getTarget()?.uri === playlist.uri) {
          uris.forEach((uri) => saved.add(uri));
          schedulePaint();
        }
      } catch (error) {
        console.error("[add-to-top]", error);
        showNotification(`Could not add to “${playlist.name}”`, true);
      }
    });
    return queue;
  }

  // ---- Top by default ----------------------------------------------------

  // Spotify appends to the end. Turn every "add at the end" into "add at the start".
  const playlistApi = Platform.PlaylistAPI;
  const originalAdd = playlistApi.add.bind(playlistApi);
  playlistApi.add = (playlist, uris, location, ...rest) =>
    originalAdd(playlist, uris, !location || location.after === "end" ? { before: "start" } : location, ...rest);

  // Spotify's "Add to playlist" popup saves through a different API that cannot
  // choose a position, so do its playlist additions here instead.
  const curation = Platform.CurationAPI;
  if (curation?.curateItems) {
    const originalCurate = curation.curateItems.bind(curation);
    curation.curateItems = async (item, add = [], remove = [], ...rest) => {
      const playlists = isTrack(item) ? add.filter(isPlaylist) : [];
      const others = add.filter((uri) => !playlists.includes(uri));
      if (remove.includes(getTarget()?.uri)) {
        saved.delete(item);
        schedulePaint();
      }

      let result = null;
      if (!playlists.length || others.length || remove.length) {
        result = await originalCurate(item, others, remove, ...rest);
      }
      for (const uri of playlists) {
        const metadata = await playlistApi.getMetadata(uri);
        await addToTopOf({ uri, name: metadata.name }, [item]);
      }
      return result;
    };
  }

  // ---- The + button ------------------------------------------------------

  // Spotify's class names and labels change with versions and languages, so
  // identify the button by the React component that renders it.
  function songOfAddButton(button) {
    const key = Object.keys(button).find((k) => k.startsWith("__reactFiber$"));
    let fiber = key && button[key];
    for (let depth = 0; fiber && depth < 40; depth++, fiber = fiber.return) {
      const props = fiber.memoizedProps;
      if (typeof props?.curateUri === "function" || typeof props?.curateDefault === "function") {
        return isTrack(props.uri) ? props.uri : null;
      }
    }
    return null;
  }

  function onClick(event) {
    const target = getTarget();
    if (!target) return;

    // Only the "+" state. A ticked button keeps Spotify's own menu.
    const button = event.target.closest?.('button[aria-checked="false"]');
    const uri = button && songOfAddButton(button);
    if (!uri) return;

    event.preventDefault();
    event.stopImmediatePropagation();

    // First click adds. On the tick, show Spotify's own popup.
    if (!saved.has(uri)) addToTopOf(target, [uri]);
    else if (!openPlaylistPopup(button, event)) showNotification("Could not open the playlist menu", true);
  }

  // Spotify only wires its popup to buttons it has ticked itself, but every
  // + button is wrapped in it, so call the opener directly.
  function openPlaylistPopup(button, event) {
    const key = Object.keys(button).find((k) => k.startsWith("__reactFiber$"));
    let open = null;
    for (let fiber = key && button[key], depth = 0; fiber && depth < 40; depth++, fiber = fiber.return) {
      const props = fiber.memoizedProps;
      if (!open && typeof props?.handleContextMenu === "function") open = props.handleContextMenu;
      if (open && typeof props?.onChangesSaved === "function") {
        open({
          preventDefault() {},
          stopPropagation() {},
          persist() {},
          target: button,
          currentTarget: button,
          clientX: event.clientX,
          clientY: event.clientY,
          nativeEvent: event,
        });
        return true;
      }
    }
    return false;
  }

  // Capture phase on window runs before Spotify's own click handler.
  window.addEventListener("click", onClick, true);

  // ---- Tick and tooltip --------------------------------------------------

  // Songs in the chosen playlist, so their + can be drawn as a tick.
  let saved = new Set();
  let unwatch = [];

  async function loadSaved() {
    const uri = getTarget()?.uri;
    try {
      const items = uri ? (await Platform.PlaylistAPI.getContents(uri)).items : [];
      if (getTarget()?.uri !== uri) return;
      saved = new Set(items.map((item) => item.uri));
    } catch (error) {
      console.error("[add-to-top]", error);
    }
    schedulePaint();
  }

  function watchTarget() {
    unwatch.forEach((stop) => stop());
    unwatch = [];
    saved = new Set();

    const uri = getTarget()?.uri;
    const events = Platform.PlaylistAPI.getEvents?.();
    if (uri && events?.addListener) {
      const listen = (name, callback, options) => {
        const cancel = events.addListener(name, callback, options);
        unwatch.push(typeof cancel === "function" ? cancel : () => events.removeListener?.(name, callback));
      };
      listen("update", () => loadSaved(), { uri });
      listen("operation_complete", (event) => {
        if (!event?.data?.uri || event.data.uri === uri) loadSaved();
      });
    }

    schedulePaint();
    loadSaved();
  }

  // Marks each + button; the style sheet below does the drawing.
  function paint() {
    const active = Boolean(getTarget());
    for (const button of document.querySelectorAll("button[aria-checked]")) {
      const uri = active && button.getAttribute("aria-checked") === "false" && songOfAddButton(button);
      const state = uri ? (saved.has(uri) ? "added" : "ready") : undefined;
      if (button.dataset.addToTop === state) continue;
      if (state) button.dataset.addToTop = state;
      else delete button.dataset.addToTop;
    }
  }

  let painting = false;
  function schedulePaint() {
    if (painting) return;
    painting = true;
    requestAnimationFrame(() => {
      painting = false;
      paint();
      relabelTooltip();
    });
  }

  // Spotify's own translated text, or English when a key is missing.
  function translate(key, fallback, ...args) {
    const text = window.Spicetify.Locale?.get?.(key, ...args);
    return text && text !== key && !text.includes("{") ? text : fallback;
  }

  // Spotify's tooltip says "Liked Songs"; replace its text for our buttons.
  function relabelTooltip() {
    const button = document.querySelector("button[data-add-to-top]:hover, button[data-add-to-top]:focus-visible");
    if (!button) return;
    const name = getTarget()?.name;
    const text =
      button.dataset.addToTop === "added"
        ? translate("contextmenu.add-to-playlist", "Add to playlist")
        : translate("web-player.assisted-curation.add-button.add-to-named", `Add to ${name}`, name);
    for (const tooltip of document.querySelectorAll('[role="tooltip"]')) {
      const node = tooltip.firstChild;
      if (node?.nodeType === Node.TEXT_NODE && node.nodeValue === button.getAttribute("aria-label")) {
        node.nodeValue = text;
      }
    }
  }

  const tick = encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'><path fill-rule='evenodd' d='M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0zM3.5 8.2l1.2-1.2 2.1 2.1 4.5-4.5 1.2 1.2-5.7 5.7z'/></svg>",
  );
  const style = document.createElement("style");
  style.textContent = `
    button[data-add-to-top="added"] { opacity: 1 !important; position: relative; }
    button[data-add-to-top="added"] > * { visibility: hidden; }
    button[data-add-to-top="added"]::after {
      content: "";
      position: absolute;
      inset: 0;
      margin: auto;
      width: 16px;
      height: 16px;
      background-color: var(--spice-button, #1ed760);
      mask: url("data:image/svg+xml,${tick}") center / contain no-repeat;
      -webkit-mask: url("data:image/svg+xml,${tick}") center / contain no-repeat;
    }
    .att-picker { display: flex; flex-direction: column; gap: 12px; }
    .att-hint { margin: 0; color: var(--spice-subtext, #b3b3b3); font-size: 0.875rem; }
    .att-hint:empty { display: none; }
    .att-search {
      box-sizing: border-box; width: 100%; height: 40px; flex: 0 0 auto; padding: 0 12px;
      border: 1px solid transparent; border-radius: 4px; color: var(--spice-text, #fff);
      background: rgba(var(--spice-rgb-selected-row, 255, 255, 255), 0.1);
    }
    .att-search:focus { border-color: var(--spice-subtext, #b3b3b3); outline: none; }
    .att-list { display: flex; flex-direction: column; gap: 2px; max-height: 50vh; overflow-y: auto; margin: 0 -8px; }
    .att-row {
      display: flex; flex: 0 0 auto; align-items: center; gap: 12px; width: 100%; padding: 8px;
      border: 0; border-radius: 6px; background: transparent; color: var(--spice-text, #fff);
      text-align: left; cursor: pointer; transition: background-color 0.15s;
    }
    .att-row[hidden] { display: none; }
    .att-row:hover, .att-row:focus-visible { background: rgba(var(--spice-rgb-selected-row, 255, 255, 255), 0.1); }
    .att-row:focus-visible { outline: 2px solid var(--spice-text, #fff); outline-offset: -2px; }
    .att-row[aria-current] .att-name { color: var(--spice-button, #1ed760); }
    .att-cover {
      position: relative; display: flex; flex: 0 0 48px; align-items: center; justify-content: center;
      height: 48px; border-radius: 4px; overflow: hidden;
      background: var(--spice-card, #282828); color: var(--spice-subtext, #b3b3b3);
    }
    .att-cover img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
    .att-liked { background: linear-gradient(135deg, #450af5, #c4efd9); color: #fff; }
    .att-text { display: flex; flex: 1; flex-direction: column; gap: 2px; min-width: 0; }
    .att-name, .att-detail { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .att-name { font-size: 1rem; }
    .att-detail { color: var(--spice-subtext, #b3b3b3); font-size: 0.8125rem; }
    .att-check {
      flex: 0 0 16px; height: 16px; margin-inline-end: 4px; background-color: var(--spice-button, #1ed760);
      mask: url("data:image/svg+xml,${tick}") center / contain no-repeat;
      -webkit-mask: url("data:image/svg+xml,${tick}") center / contain no-repeat;
    }`;
  document.head.append(style);

  new MutationObserver(() => {
    relabelTooltip();
    schedulePaint();
  }).observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["aria-checked", "aria-label"],
  });
  watchTarget();

  // ---- Playlist picker ---------------------------------------------------

  async function editablePlaylists() {
    const root = await Platform.RootlistAPI.getContents();
    const found = [];
    (function walk(items) {
      for (const item of items || []) {
        if (item.type === "folder") walk(item.items);
        else if (item.type === "playlist" && (item.canAdd ?? item.isOwnedBySelf)) found.push(item);
      }
    })(root.items);
    return found;
  }

  // Turns Spotify's internal image addresses into ones an <img> can always load.
  function coverUrl(playlist) {
    const url = playlist.images?.[0]?.url || "";
    if (url.startsWith("spotify:image:")) return `https://i.scdn.co/image/${url.slice(14)}`;
    if (url.startsWith("spotify:mosaic:")) return `https://mosaic.scdn.co/300/${url.slice(15).replaceAll(":", "")}`;
    return url;
  }

  function element(tag, className, text) {
    const node = document.createElement(tag);
    node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  const icon = (path) => `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">${path}</svg>`;
  const noteIcon = icon('<path d="M9 4v11.3A3.5 3.5 0 1 0 11 18.5V8h7v4.3a3.5 3.5 0 1 0 2 3.2V4z"/>');
  const heartIcon = icon('<path d="M12 20s-8-4.9-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6.1-8 11-8 11z"/>');

  function cover(url) {
    const box = element("span", "att-cover");
    box.innerHTML = noteIcon;
    if (url) {
      const image = element("img", "");
      image.alt = "";
      image.loading = "lazy";
      image.onerror = () => image.remove();
      image.src = url;
      box.append(image);
    }
    return box;
  }

  function playlistRow({ name, detail, art, current, onSelect }) {
    const row = element("button", "att-row");
    row.type = "button";
    if (current) row.setAttribute("aria-current", "true");
    const text = element("span", "att-text");
    text.append(element("span", "att-name", name), element("span", "att-detail", detail));
    row.append(art, text);
    if (current) row.append(element("span", "att-check"));
    row.onclick = () => {
      PopupModal.hide();
      onSelect();
    };
    return row;
  }

  // With onLiked, the list also offers Liked Songs and marks the current choice.
  async function pickPlaylist(title, onPick, { selected, onLiked, hint } = {}) {
    const picker = element("div", "att-picker");
    const list = element("div", "att-list");
    const message = element("p", "att-hint");
    if (hint) picker.append(element("p", "att-hint", hint));

    if (onLiked) {
      const art = element("span", "att-cover att-liked");
      art.innerHTML = heartIcon;
      list.append(playlistRow({ name: "Liked Songs", detail: "Spotify’s default", art, current: !selected, onSelect: onLiked }));
    }

    let playlists = [];
    try {
      playlists = await editablePlaylists();
      for (const playlist of playlists) {
        const count = playlist.totalLength;
        list.append(
          playlistRow({
            name: playlist.name,
            detail: Number.isFinite(count) ? `${count} ${count === 1 ? "song" : "songs"}` : "Playlist",
            art: cover(coverUrl(playlist)),
            current: playlist.uri === selected,
            onSelect: () => onPick(playlist),
          }),
        );
      }
      if (!playlists.length) message.textContent = "You have no playlist you can add songs to.";
    } catch (error) {
      console.error("[add-to-top]", error);
      message.textContent = "Could not load your playlists.";
    }

    const search = element("input", "att-search");
    search.type = "search";
    search.placeholder = "Find a playlist";
    search.setAttribute("aria-label", search.placeholder);
    const rows = [...list.children];
    search.oninput = () => {
      const query = search.value.trim().toLocaleLowerCase();
      for (const row of rows) row.hidden = !row.querySelector(".att-name").textContent.toLocaleLowerCase().includes(query);
      if (playlists.length) message.textContent = rows.every((row) => row.hidden) ? "No playlists found." : "";
    };
    search.onkeydown = (event) => {
      if (event.key === "Enter" && search.value.trim()) rows.find((row) => !row.hidden)?.click();
    };
    picker.append(search);

    picker.append(list, message);
    PopupModal.display({ title, content: picker });
    search.focus();
  }

  // ---- Menus -------------------------------------------------------------

  new Menu.Item("Add to Top: choose + playlist", false, () => {
    pickPlaylist("Playlist for the + button", setTarget, {
      selected: getTarget()?.uri,
      onLiked: () => setTarget(null),
      hint: "Songs you add with + go to the top of the one you pick.",
    });
  }).register();

  new ContextMenu.Item(
    "Add to top of playlist…",
    (uris) => pickPlaylist("Add to the top of", (playlist) => addToTopOf(playlist, uris.filter(isTrack))),
    (uris) => uris.length > 0 && uris.every(isTrack),
  ).register();

  const targetItem = new ContextMenu.Item(
    "Use for the + button",
    async ([uri]) => {
      if (getTarget()?.uri === uri) return setTarget(null);
      try {
        const metadata = await Platform.PlaylistAPI.getMetadata(uri);
        if (!(metadata.canAdd ?? metadata.isOwnedBySelf)) {
          showNotification("You cannot add songs to this playlist", true);
          return;
        }
        setTarget({ uri, name: metadata.name });
      } catch (error) {
        console.error("[add-to-top]", error);
        showNotification("Could not read this playlist", true);
      }
    },
    (uris) => {
      if (uris.length !== 1 || !isPlaylist(uris[0])) return false;
      targetItem.name = getTarget()?.uri === uris[0] ? "Stop using for the + button" : "Use for the + button";
      return true;
    },
  );
  targetItem.register();
})();
