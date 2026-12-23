import type { Song } from '../types/index.js';

const TOLERANCE = 2000;
const CONFIRM_WINDOW = 15_000;

const warnings = new Map<string, number>();

function keyOf({ artist, name }: Song) {
    return `${name.trim()}\n${artist.trim()}`.normalize('NFKC').toLowerCase();
}

export class SongIndex {
    private keys = new Map<string, string | null>();
    private versions = new Map<string, Map<string, number>>();

    add(uri: string, song: Song | null | undefined) {
        this.delete(uri);
        const key = song ? keyOf(song) : null;
        this.keys.set(uri, key);
        if (song && key) {
            const durations = this.versions.get(key) ?? new Map();
            this.versions.set(key, durations.set(uri, song.duration));
        }
    }

    clear() {
        this.keys.clear();
        this.versions.clear();
    }

    delete(uri: string) {
        const key = this.keys.get(uri);
        if (key) {
            this.versions.get(key)?.delete(uri);
        }
        this.keys.delete(uri);
    }

    has(uri: string) {
        return this.keys.has(uri);
    }

    versionsOf(uri: string, song: Song | null | undefined) {
        if (!song || this.has(uri)) {
            return [];
        }
        const versions = this.versions.get(keyOf(song)) ?? [];
        return [...versions]
            .filter(
                ([, duration]) =>
                    Math.abs(duration - song.duration) <= TOLERANCE,
            )
            .map(([version]) => version);
    }

    hasOtherVersion(uri: string, song: Song | null | undefined) {
        return this.versionsOf(uri, song).length > 0;
    }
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
