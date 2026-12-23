import type { PlaylistTrack, Song } from '../types/index.js';

const BATCH = 50;
const RETRY_AFTER = 60_000;

const cache = new Map<string, Song | null>();
const pending = new Map<string, Promise<void>>();

function song(name?: string, artist?: string, duration?: number) {
    return name && artist && duration ? { artist, duration, name } : null;
}

export function songOfItem({ artists, duration, name }: PlaylistTrack) {
    return song(name, artists?.[0]?.name, duration?.milliseconds);
}

export function cachedSong(uri: string) {
    return cache.get(uri);
}

async function fetchSongs(uris: string[]) {
    try {
        const { data, errors } = await Spicetify.GraphQL.Request(
            Spicetify.GraphQL.Definitions.decorateContextTracks,
            { uris },
        );
        const tracks = errors?.length ? [] : (data?.tracks ?? []);
        tracks.forEach((track, index) => {
            const uri = tracks.length == uris.length ? uris[index] : track?.uri;
            if (uri) {
                cache.set(
                    uri,
                    song(
                        track?.name,
                        track?.artists?.items?.[0]?.profile?.name,
                        (track?.duration ?? track?.trackDuration)
                            ?.totalMilliseconds,
                    ),
                );
            }
        });
    } catch {}

    const missing = uris.filter((uri) => !cache.has(uri));
    missing.forEach((uri) => cache.set(uri, null));
    setTimeout(() => missing.forEach((uri) => cache.delete(uri)), RETRY_AFTER);
}

export function loadSongs(uris: string[]) {
    const unknown = uris.filter((uri) => !cache.has(uri) && !pending.has(uri));
    const batches = Array.from(
        { length: Math.ceil(unknown.length / BATCH) },
        (_, index) => unknown.slice(index * BATCH, (index + 1) * BATCH),
    );
    batches.forEach((batch) => {
        const request = fetchSongs(batch).finally(() =>
            batch.forEach((uri) => pending.delete(uri)),
        );
        batch.forEach((uri) => pending.set(uri, request));
    });
    return Promise.all(uris.map((uri) => pending.get(uri)));
}
