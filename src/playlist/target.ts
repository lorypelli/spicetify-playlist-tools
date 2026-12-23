import { getSettings } from '../settings/index.js';
import type { Playlist } from '../types/index.js';
import { isPlaylist } from '../utils/index.js';

const STORAGE_KEY = 'addToTop:target';

export function getTarget(): Playlist | null {
    try {
        const target = JSON.parse(
            Spicetify.LocalStorage.get(STORAGE_KEY) || 'null',
        );
        return isPlaylist(target?.uri) ? target : null;
    } catch {
        return null;
    }
}

export function activeTarget() {
    return getSettings().button ? getTarget() : null;
}

export function saveTarget(playlist: Playlist | null) {
    if (playlist) {
        const { name, uri } = playlist;
        Spicetify.LocalStorage.set(STORAGE_KEY, JSON.stringify({ uri, name }));
    } else {
        Spicetify.LocalStorage.remove(STORAGE_KEY);
    }
}
