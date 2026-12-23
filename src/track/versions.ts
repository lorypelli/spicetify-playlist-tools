import type { Song } from '../types/index.js';

const TOLERANCE = 2000;
const CONFIRM_WINDOW = 15000;

const warnings = new Map<string, number>();

function keyOf({ artist, name }: Song) {
    return `${name.trim()}\n${artist.trim()}`.normalize('NFKC').toLowerCase();
}

export function createSongIndex() {
    const keys = new Map<string, string | null>();
    const versions = new Map<string, Map<string, number>>();

    function remove(uri: string) {
        const key = keys.get(uri);
        if (key) {
            versions.get(key)?.delete(uri);
        }
        keys.delete(uri);
    }

    function add(uri: string, song: Song | null | undefined) {
        remove(uri);
        const key = song ? keyOf(song) : null;
        keys.set(uri, key);
        if (song && key) {
            const durations = versions.get(key) ?? new Map();
            versions.set(key, durations.set(uri, song.duration));
        }
    }

    function clear() {
        keys.clear();
        versions.clear();
    }

    function has(uri: string) {
        return keys.has(uri);
    }

    function versionsOf(uri: string, song: Song | null | undefined) {
        if (!song || has(uri)) {
            return [];
        }
        const found = versions.get(keyOf(song)) ?? [];
        return [...found].flatMap(([version, duration]) =>
            Math.abs(duration - song.duration) <= TOLERANCE ? [version] : [],
        );
    }

    function hasOtherVersion(uri: string, song: Song | null | undefined) {
        return versionsOf(uri, song).length > 0;
    }

    return { add, clear, remove, has, hasOtherVersion, versionsOf };
}

export function confirmedTwice(action: string) {
    const warned = warnings.get(action);
    if (warned && Date.now() - warned < CONFIRM_WINDOW) {
        warnings.delete(action);
        return true;
    }
    warnings.set(action, Date.now());
    return false;
}
