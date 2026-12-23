# Add to Top

A [Spicetify](https://spicetify.app) extension that makes the **+** button save songs to the **top** of a playlist you choose, instead of Liked Songs.

![Preview](preview.jpg)

## Features

- **Your playlist on the + button.** It works in track lists and in the player bar.
- **Green tick.** Songs already in your playlist show a tick, and the tooltip names the playlist.
- **Newest first.** Songs go to position 1. A song already in the playlist moves to the top instead of being duplicated.
- **Add to top from the right-click menu**, for one or many songs, to any playlist you can edit.

## Choose the playlist

Right-click a playlist and pick **Use for the + button**, or open your profile menu and pick **Add to Top: choose + playlist**.

Until you choose one, the **+** button behaves as usual.

## Good to know

- Clicking the extension's tick moves the song back to the top.
- A song Spotify already ticks (for example, a liked one) keeps Spotify's own menu.
- Sort the playlist by **Custom order** to see new songs first.

## Install

From the Spicetify Marketplace, search for **Add to Top**.

Manually, copy `add-to-top.js` into your Spicetify `Extensions` folder, then run:

```bash
spicetify config extensions add-to-top.js
spicetify apply
```
