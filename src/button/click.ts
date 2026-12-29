import { t } from '../i18n/index.js';
import { addToPlaylist, removeFromPlaylist } from '../playlist/add.js';
import { activeTarget } from '../playlist/target.js';
import { getSettings } from '../settings/index.js';
import { cachedSong } from '../track/metadata.js';
import { askToAdd } from '../ui/confirm.js';
import { showError } from '../utils/index.js';
import { isSearchButton, openPlaylistPopup, songOfAddButton } from './fiber.js';
import { saved } from './saved.js';

function take(event: Event) {
    event.preventDefault();
    event.stopImmediatePropagation();
}

async function likeAnyway(uri: string) {
    if (await askToAdd(t().alreadyIn(1, t().likedSongs), t().addAnyway)) {
        await Spicetify.Platform.LibraryAPI?.add({ uris: [uri] }).catch(() =>
            showError(t().couldNotAdd(t().likedSongs)),
        );
    }
}

function onClick(event: MouseEvent) {
    const button =
        event.target instanceof Element &&
        event.target.closest('button[aria-checked="false"]');
    const uri = button && songOfAddButton(button);
    if (!button || !uri) {
        return;
    }

    const settings = getSettings();
    const target = activeTarget();
    if (!target) {
        if (
            settings.duplicates &&
            saved.hasOtherVersion(uri, cachedSong(uri))
        ) {
            take(event);
            likeAnyway(uri);
        }
        return;
    }

    take(event);
    if (!saved.has(uri)) {
        addToPlaylist(target, uri, {
            checkVersions: true,
            top: settings.top,
        });
    } else if (isSearchButton(button)) {
        removeFromPlaylist(target, uri);
    } else {
        openPlaylistPopup(button, event);
    }
}

export function listenClicks() {
    window.addEventListener('click', onClick, true);
}
