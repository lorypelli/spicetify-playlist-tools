import { getSettings } from '../settings/index.js';
import type { PlaylistTrack } from '../types/index.js';
import { askToAdd } from '../ui/confirm.js';
import { isTrack, logError } from '../utils/index.js';
import { cachedSong, loadSongs, songOfItem } from './metadata.js';
import { SongIndex } from './versions.js';

const APPROVED_FOR = 10_000;

const approved = new Map<string, number>();

export function approve(playlist: string, uris: string[]) {
    const keys = uris.map((uri) => `${playlist} ${uri}`);
    keys.forEach((key) => approved.set(key, Date.now()));
    return () => keys.forEach((key) => approved.delete(key));
}

function isApproved(playlist: string, uri: string) {
    return (
        Date.now() - (approved.get(`${playlist} ${uri}`) ?? 0) < APPROVED_FOR
    );
}

export async function otherVersions(items: PlaylistTrack[], uris: string[]) {
    await loadSongs(uris);
    const index = new SongIndex();
    items.forEach((item) => index.add(item.uri, songOfItem(item)));
    return uris.filter((uri) => index.hasOtherVersion(uri, cachedSong(uri)));
}

export async function withoutVersions(playlist: string, uris: string[]) {
    if (!getSettings().duplicates) {
        return uris;
    }
    try {
        const api = Spicetify.Platform.PlaylistAPI;
        const tracks = uris.filter(
            (uri) => isTrack(uri) && !isApproved(playlist, uri),
        );
        if (!tracks.length) {
            return uris;
        }
        const { items } = await api.getContents(playlist);
        const versions = await otherVersions(items, tracks);
        if (!versions.length) {
            return uris;
        }

        const { name } = await api.getMetadata(playlist);
        const subject =
            versions.length == 1
                ? 'This song is'
                : `${versions.length} of these songs are`;
        if (
            await askToAdd(
                `${subject} already in “${name}” in another version.`,
            )
        ) {
            approve(playlist, versions);
            return uris;
        }
        Spicetify.showNotification(`Other version not added to “${name}”`);
        return uris.filter((uri) => !versions.includes(uri));
    } catch (error) {
        logError(error);
        return uris;
    }
}
