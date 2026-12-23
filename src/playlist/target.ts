import { getSettings } from '../settings/index.js';
import type { Playlist } from '../types/index.js';
import { isPlaylist } from '../utils/index.js';
import { editablePlaylists } from './library.js';

const STORAGE_KEY = 'addToTop:target';
const LIKED = { name: '', uri: '' };

function stored() {
    return Spicetify.Platform.LocalStorageAPI.getItem(STORAGE_KEY);
}

function validPlaylist(value: Partial<Playlist> | null): Playlist | null {
    const { name = '', uri } = value ?? {};
    return isPlaylist(uri) ? { name, uri } : null;
}

function sharedTarget() {
    try {
        return validPlaylist(
            JSON.parse(Spicetify.LocalStorage.get(STORAGE_KEY) || 'null'),
        );
    } catch {
        return null;
    }
}

export function getTarget() {
    return validPlaylist(stored());
}

export function activeTarget() {
    return getSettings().button ? getTarget() : null;
}

export function saveTarget(playlist: Playlist | null) {
    const { name, uri } = playlist ?? LIKED;
    Spicetify.Platform.LocalStorageAPI.setItem(STORAGE_KEY, { uri, name });
}

export async function checkTarget() {
    const chosen = typeof stored()?.uri == 'string';
    const target = chosen ? getTarget() : sharedTarget();
    if (!target) {
        return;
    }

    const playlists = await editablePlaylists().catch(() => null);
    if (!playlists) {
        return;
    }

    const usable = playlists.some(({ uri }) => uri == target.uri);
    if (usable && !chosen) {
        saveTarget(target);
    } else if (!usable && chosen) {
        saveTarget(null);
        Spicetify.showNotification(
            `“${target.name}” is no longer available: + now saves to Liked Songs`,
            true,
        );
    }
}
