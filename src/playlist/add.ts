import { schedulePaint } from '../button/paint.js';
import { saved } from '../button/saved.js';
import { getSettings } from '../settings/index.js';
import { approve, otherVersions } from '../track/guard.js';
import { cachedSong } from '../track/metadata.js';
import { confirmedTwice } from '../track/versions.js';
import type { Playlist, PlaylistTrack } from '../types/index.js';
import { logError, warnOtherVersion } from '../utils/index.js';
import { activeTarget } from './target.js';

type AddOptions = {
    checkVersions?: boolean;
    top: boolean;
};

let queue = Promise.resolve();

async function allowedOnSecondTry(
    playlist: Playlist,
    items: PlaylistTrack[],
    uris: string[],
) {
    const versions = await otherVersions(items, uris);
    if (!versions.length || confirmedTwice(`${playlist.uri} ${versions}`)) {
        return uris;
    }
    warnOtherVersion(playlist.name);
    return uris.filter((uri) => !versions.includes(uri));
}

export function addToPlaylist(
    playlist: Playlist,
    uris: string[],
    { checkVersions, top }: AddOptions,
) {
    queue = queue.then(async () => {
        try {
            const api = Spicetify.Platform.PlaylistAPI;
            const { items } = await api.getContents(playlist.uri);
            let wanted =
                checkVersions && getSettings().duplicates
                    ? await allowedOnSecondTry(playlist, items, uris)
                    : uris;

            const previous = items.filter((item) => wanted.includes(item.uri));
            if (!top) {
                wanted = wanted.filter(
                    (uri) => !previous.some((item) => item.uri == uri),
                );
            }
            if (!wanted.length) {
                return;
            }

            // Already checked here, so the patched add must not ask again.
            const release = approve(playlist.uri, wanted);
            await api
                .add(
                    playlist.uri,
                    wanted,
                    top ? { before: 'start' } : { after: 'end' },
                )
                .finally(release);
            if (top && previous.length) {
                await api.remove(
                    playlist.uri,
                    previous.map(({ uri, uid }) => ({ uri, uid })),
                );
            }

            if (activeTarget()?.uri == playlist.uri) {
                wanted.forEach((uri) => saved.add(uri, cachedSong(uri)));
                schedulePaint();
            }
        } catch (error) {
            logError(error);
            Spicetify.showNotification(
                `Could not add to “${playlist.name}”`,
                true,
            );
        }
    });
    return queue;
}
