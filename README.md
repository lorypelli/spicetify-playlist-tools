# Playlist Tools

A [Spicetify](https://spicetify.app) extension for your playlists: choose where the **+** button saves, keep new songs on top and spot songs you already have.

![Preview](preview.jpg)

## Features

- **Your playlist on the + button.** It works in track lists and in the player bar.
- **Green tick.** Songs already in your playlist show a tick, and the tooltip names the playlist.
- **Other versions.** Spotify often has the same song under different releases, and only ticks the one you saved. A **grey tick** marks a song you already have in another version (same title, main artist and length). Press **+** twice to save it anyway; from the menus (Spotify's **Add to playlist** and **Add to top**) a window asks you to **Add anyway** or **Cancel**.
- **Newest first.** Songs go to position 1, also when you add them from Spotify's own menus. A song already in the playlist is never duplicated by the **+** button.
- **Add to top from the right-click menu**, for one or many songs, to any playlist you can edit.

## Settings

Open your profile menu and pick **Playlist Tools** to choose the playlist and to turn each feature on or off. All of them are on by default.

You can also right-click a playlist and pick **Use for the + button**. Until you choose one, the **+** button saves to Liked Songs, and grey ticks refer to Liked Songs.

## Good to know

- Clicking the green tick opens Spotify's own **Add to playlist** popup, to change playlists.
- A song Spotify already ticks (for example, a liked one) keeps Spotify's own menu.
- Sort the playlist by **Custom order** to see new songs first.
- Grey ticks show in the desktop app, where Spicetify runs, not on the web player or on your phone.

## Install

From the Spicetify Marketplace, search for **Playlist Tools**.

Manually, copy `add-to-top.js` into your Spicetify `Extensions` folder, then run:

```bash
spicetify config extensions add-to-top.js
spicetify apply
```

## Development

The source is in `src/`, written in TypeScript and TSX. `add-to-top.js` is built from it by GitHub Actions on every push to `main`: commit only the sources, then run `git pull` to get the built file.

```bash
pnpm install
pnpm build
pnpm format
pnpm tsc
```
