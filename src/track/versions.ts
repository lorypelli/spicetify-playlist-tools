import type { Song } from '../types/index.js';

const TOLERANCE = 2000;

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
