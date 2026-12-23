import type { Strings } from '../../types/index.js';
import { likedSongs } from '../spotify.js';

export const en: Strings = {
    alreadyIn: (count, name) =>
        `${count == 1 ? 'This song is' : `${count} of these songs are`} already in “${name}” with another version.`,
    cannotAdd: 'You cannot add songs to this playlist',
    couldNotAdd: (name) => `Could not add to “${name}”`,
    couldNotLoad: 'Could not load your playlists.',
    couldNotOpenMenu: 'Could not open the playlist menu',
    couldNotRemoveCopy: 'Could not remove the previous copy',
    couldNotRemoveVersion: 'Could not remove the old version',
    deselectAll: 'Deselect all',
    duplicate: (name) => `Already in ${name} with another version`,
    noEditablePlaylist: 'You have no playlist you can add songs to.',
    notAdded: (name) => `Other version not added to “${name}”`,
    options: {
        button: {
            name: '+ button saves to your playlist',
            get detail() {
                return `When off, it saves to ${likedSongs()} as usual.`;
            },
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
    pickHint: 'Songs you save with + go to the one you pick.',
    pickVersions: (name) =>
        `“${name}” already has other versions. Pick the ones to remove.`,
    replace: 'Replace',
    stopUsing: 'Stop using for the + button',
    targetGone: (name) =>
        `“${name}” is no longer available: + now saves to ${likedSongs()}`,
    targetTitle: 'Playlist for the + button',
    use: 'Use for the + button',
    warnOtherVersion: (name, replace) =>
        `Already in “${name}” with another version. Add again to ${replace ? 'replace it' : 'save anyway'}.`,
};
