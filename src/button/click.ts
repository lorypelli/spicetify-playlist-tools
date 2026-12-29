import { t } from '../i18n/index.js';
import { addToPlaylist } from '../playlist/add.js';
import { activeTarget } from '../playlist/target.js';
import { getSettings } from '../settings/index.js';
import { cachedSong } from '../track/metadata.js';
import type { Playlist } from '../types/index.js';
import { askToAdd } from '../ui/confirm.js';
import { showCurated } from '../ui/curated.js';
import { showError } from '../utils/index.js';
import { ADD_BUTTON, songOfAddButton } from './fiber.js';
import { schedulePaint } from './paint.js';
import { saved } from './saved.js';

function take(event: Event) {
    event.preventDefault();
    event.stopImmediatePropagation();
}

async function addToLiked(uri: string) {
    if (
        getSettings().duplicates &&
        saved.hasOtherVersion(uri, cachedSong(uri)) &&
        !(await askToAdd(t().alreadyIn(1, t().likedSongs), t().addAnyway))
    ) {
        return;
    }
    try {
        await Spicetify.Platform.LibraryAPI?.add({
            uris: [uri],
            silent: true,
        });
        saved.add(uri, cachedSong(uri));
        schedulePaint();
        showCurated('added', t().likedSongs);
    } catch {
        showError(t().couldNotAdd(t().likedSongs));
    }
}

async function removeFromLiked(uri: string) {
    try {
        await Spicetify.Platform.LibraryAPI?.remove({
            uris: [uri],
            silent: true,
        });
        saved.remove(uri);
        schedulePaint();
        showCurated('removed', t().likedSongs);
    } catch {
        showError(t().couldNotRemove(t().likedSongs));
    }
}

function removeFrom({ uri, name }: Playlist, song: string) {
    Spicetify.Platform.CurationAPI?.curateItems?.(song, [], [uri])
        .then(() => showCurated('removed', name, uri))
        .catch(() => showError(t().couldNotRemove(name)));
}

function onClick(event: MouseEvent) {
    const button =
        event.target instanceof Element && event.target.closest(ADD_BUTTON);
    const uri = button && songOfAddButton(button);
    if (!uri) {
        return;
    }

    take(event);
    const target = activeTarget();
    const has = saved.has(uri);
    if (target && has) {
        removeFrom(target, uri);
    } else if (target) {
        addToPlaylist(target, uri, {
            checkVersions: true,
            top: getSettings().top,
            notify: true,
        });
    } else if (has) {
        removeFromLiked(uri);
    } else {
        addToLiked(uri);
    }
}

export function listenClicks() {
    window.addEventListener('click', onClick, true);
}
