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
    if (!playlist) {
      LocalStorage.remove(STORAGE_KEY);
      showNotification("The + button saves to Liked Songs again");
      return;
    }
    LocalStorage.set(STORAGE_KEY, JSON.stringify({ uri: playlist.uri, name: playlist.name }));
    showNotification(`The + button now adds to the top of “${playlist.name}”`);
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

        const what = uris.length > 1 ? `${uris.length} songs` : "Song";
        const verb = previous.length === uris.length ? "moved" : "added";
        showNotification(`${what} ${verb} to the top of “${playlist.name}”`);
      } catch (error) {
        console.error("[add-to-top]", error);
        showNotification(`Could not add to “${playlist.name}”`, true);
      }
    });
    return queue;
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
    addToTopOf(target, [uri]);
  }

  // Capture phase on window runs before Spotify's own click handler.
  window.addEventListener("click", onClick, true);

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

  async function pickPlaylist(title, onPick, extra) {
    const list = document.createElement("div");
    list.style.cssText = "display:flex;flex-direction:column;gap:4px;max-height:50vh;overflow-y:auto";

    const addRow = (label, onSelect) => {
      const row = document.createElement("button");
      row.type = "button";
      row.textContent = label;
      row.style.cssText =
        "background:transparent;border:0;border-radius:4px;color:var(--spice-text);cursor:pointer;padding:10px 12px;text-align:left";
      row.onmouseenter = () => (row.style.background = "var(--spice-card)");
      row.onmouseleave = () => (row.style.background = "transparent");
      row.onclick = () => {
        PopupModal.hide();
        onSelect();
      };
      list.append(row);
    };

    try {
      const playlists = await editablePlaylists();
      if (extra) addRow(extra.label, extra.onSelect);
      playlists.forEach((playlist) => addRow(playlist.name, () => onPick(playlist)));
      if (!playlists.length) list.append("You have no playlist you can add songs to.");
    } catch (error) {
      console.error("[add-to-top]", error);
      list.append("Could not load your playlists.");
    }

    PopupModal.display({ title, content: list });
  }

  // ---- Menus -------------------------------------------------------------

  new Menu.Item("Add to Top: choose + playlist", false, () => {
    const target = getTarget();
    pickPlaylist(
      "Playlist for the + button",
      setTarget,
      target && { label: "✕ Use Liked Songs again", onSelect: () => setTarget(null) },
    );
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
