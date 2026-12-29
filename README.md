# Playlist Tools

A [Spicetify](https://spicetify.app) extension for your playlists: choose where the **+** button saves, keep new songs on top, and spot songs you already have.

- [Features](#features)
- [Settings](#settings)
- [Install](#install)
- [Good to know](#good-to-know)
- [Development](#development)

## Features

### Ticks you can trust

<img src="docs/ticks.png" width="640" alt="Three songs: a green tick on a saved one, a grey tick on another release of a saved one, a plus on a new one">

- **Green tick:** the song is already in your playlist.
- **Grey tick:** you have it in **another version**. Spotify often lists the same song under different releases and only ticks the one you saved. A match needs the same title, main artist and length.
- **Plus:** you don't have it yet.

### Your playlist on the + button

<img src="docs/picker.png" width="520" alt="The playlist picker, with a search box and the chosen playlist highlighted">

**+** saves to the playlist you choose instead of Liked Songs, in track lists and in the player bar.

### No accidental copies

<img src="docs/duplicate.png" width="520" alt="A window saying the song is already in the playlist with another version, with Cancel and Add anyway">

Adding another version of a song you have, from the **+** button or from Spotify's **Add to playlist**, asks first: a window offers **Add anyway** or **Cancel**.

Turn on **Replace the other version** and confirming adds the new one and removes the old one, instead of keeping both. If the playlist has more than one other version, a window lists them all selected, so you can untick the ones to keep. With **Keep the old song’s spot** on, the new one goes where the old one was; otherwise it goes where new songs go. Both are off by default and do not apply to Liked Songs.

<img src="docs/replace.png" width="520" alt="A window listing two other versions of a song, both ticked, with Deselect all, Cancel and Replace">

### Newest first

Songs go to position 1, also when you add them from Spotify's own menus.

## Settings

Open your profile menu and pick **Playlist Tools**. Choose the playlist and turn each feature on or off; all of them are on by default except **Replace the other version** and **Keep the old song’s spot**.

<img src="docs/settings.png" width="520" alt="The settings window, with the chosen playlist and five switches">

You can also right-click a playlist and pick **Use for the + button**. Until you choose one, **+** saves to Liked Songs and the grey ticks refer to Liked Songs. To go back to Liked Songs, turn off **+ button saves to your playlist**.

## Install

From the Spicetify Marketplace, search for **Playlist Tools**.

Manually, copy `dist/playlist-tools.mjs` into your Spicetify `Extensions` folder, then run:

```bash
spicetify config extensions playlist-tools.mjs
spicetify apply
```

## Good to know

- Clicking the green tick opens Spotify's own **Add to playlist** popup, to change playlists. In the search box it removes the song from your playlist instead.
- A song Spotify already ticks (for example, a liked one) keeps Spotify's own menu.
- Saving to **Liked Songs** from a menu does not check for other versions.
- Sort the playlist by **Custom order** to see new songs first.
- It works in the desktop app, where Spicetify runs, not on the web player or on your phone.

The pictures above are rendered from the extension's own interface, with made-up songs.

## Development

The source is in `src/`, written in TypeScript and TSX. `dist/playlist-tools.mjs` is built from it by GitHub Actions on every push to `main`: commit only the sources, then run `git pull` to get the built file.

```bash
pnpm install
pnpm build
pnpm format
pnpm tsc
```
