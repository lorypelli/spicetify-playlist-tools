import type { Strings } from '../../types/index.js';

export const en: Strings = {
    addAnyway: 'Add anyway',
    addNewOnes: 'Add new ones',
    addTo: (name) => `Add to “${name}”`,
    addToPlaylist: 'Add to playlist',
    alreadyAdded: 'Already added',
    alreadyIn: (count, name) =>
        `${count == 1 ? 'This song is' : `${count} of these songs are`} already in “${name}” with another version.`,
    change: 'Change',
    couldNotAdd: (name) => `Could not add to “${name}”`,
    couldNotLoad: 'Could not load your playlists.',
    couldNotRemove: (name) => `Could not remove from “${name}”`,
    couldNotRemoveVersion: 'Could not remove the old version',
    deselectAll: 'Deselect all',
    dontAdd: 'Don’t add',
    duplicate: (name) => `Already in “${name}” with another version`,
    findPlaylist: 'Find a playlist',
    likedSongs: 'Liked Songs',
    noEditablePlaylist: 'You have no playlist you can add songs to.',
    noResults: (query) => `No results found for “${query}”`,
    options: {
        button: {
            name: '+ button saves to your playlist',
            detail: 'When off, it saves to Liked Songs as usual.',
        },
        top: {
            name: 'New songs go to the top',
            detail: 'With + and with Spotify’s own menus.',
        },
        duplicates: {
            name: 'Spot other versions of a song',
            detail: 'Grey tick, and a warning before saving a copy.',
        },
        replace: {
            name: 'Replace the other version',
            detail: 'When you confirm, the old one is removed. With several, you pick.',
        },
        inPlace: {
            name: 'Keep the old song’s spot',
            detail: 'When off, the new one goes where new songs go.',
        },
    },
    pickHint: 'Songs you save with + go to the playlist you pick.',
    pickVersions: (name) =>
        `“${name}” already has other versions. Pick the ones to remove.`,
    playlist: 'Playlist',
    removeFrom: (name) => `Remove from “${name}”`,
    replace: 'Replace',
    selectAll: 'Select all',
    songs: (count) => `${count} ${count == 1 ? 'song' : 'songs'}`,
    stopUsing: 'Stop using for the + button',
    targetGone: (name) =>
        `“${name}” is no longer available: + now saves to Liked Songs`,
    targetTitle: 'Playlist for the + button',
    use: 'Use for the + button',
    yourPlaylist: 'Your playlist',
};
