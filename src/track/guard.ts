import { getSettings } from '../settings/index.js';
import type { OldVersion, PlaylistTrack } from '../types/index.js';
import { askToAdd, askWhich } from '../ui/confirm.js';
import { isTrack } from '../utils/index.js';
import { cachedSong, loadSongs, songOfItem } from './metadata.js';
import { SongIndex } from './versions.js';

const APPROVED_FOR = 10_000;

const approved = new Map<string, number>();
const replacing = new Map<string, OldVersion[]>();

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

function indexOf(items: PlaylistTrack[]) {
    const index = new SongIndex();
    items.forEach((item) => index.add(item.uri, songOfItem(item)));
    return index;
}

export async function otherVersions(items: PlaylistTrack[], uris: string[]) {
    await loadSongs(uris);
    const index = indexOf(items);
    return uris.filter((uri) => index.hasOtherVersion(uri, cachedSong(uri)));
}

export function oldVersions(
    items: PlaylistTrack[],
    uris: string[],
    versions: string[],
): OldVersion[] {
    if (!getSettings().replace) {
        return [];
    }
    const index = indexOf(items);
    const found = versions.map((by) => ({
        by,
        others: index.versionsOf(by, cachedSong(by)),
    }));
    return items.flatMap((item, at) => {
        const by = found.find(({ others }) => others.includes(item.uri))?.by;
        return by && !uris.includes(item.uri)
            ? [{ ...item, by, position: at + 1 }]
            : [];
    });
}

export function hasSeveral(old: OldVersion[]) {
    return old.length > new Set(old.map(({ by }) => by)).size;
}

export function markForReplace(playlist: string, old: OldVersion[]) {
    old.forEach(({ by }) =>
        replacing.set(
            `${playlist} ${by}`,
            old.filter((version) => version.by == by),
        ),
    );
}

export function replacedBy(playlist: string, uris: string[]) {
    return uris.flatMap((uri) => {
        const old = replacing.get(`${playlist} ${uri}`) ?? [];
        replacing.delete(`${playlist} ${uri}`);
        return old;
    });
}

export function forget(playlist: string, uris: string[]) {
    uris.forEach((uri) => {
        approved.delete(`${playlist} ${uri}`);
        replacing.delete(`${playlist} ${uri}`);
    });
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
        const old = oldVersions(items, uris, versions);
        const remove = hasSeveral(old)
            ? await askWhich(name, old)
            : (await askToAdd(
                  `${subject} already in “${name}” in another version.`,
                  old.length ? 'Replace' : 'Add anyway',
              )) && old;
        if (remove) {
            markForReplace(playlist, remove);
            return uris;
        }
        Spicetify.showNotification(`Other version not added to “${name}”`);
        return uris.filter((uri) => !versions.includes(uri));
    } catch {
        return uris;
    }
}
