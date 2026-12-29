import { schedulePaint } from '../button/paint.js';
import { saved } from '../button/saved.js';
import { t } from '../i18n/index.js';
import { approve, withoutVersions } from '../track/guard.js';
import { cachedSong } from '../track/metadata.js';
import type { Playlist } from '../types/index.js';
import { showError } from '../utils/index.js';
import { activeTarget } from './target.js';

type AddOptions = {
    checkVersions?: boolean;
    top: boolean;
};

let queue = Promise.resolve();

export function removeFromPlaylist(playlist: Playlist, uri: string) {
    queue = queue.then(async () => {
        try {
            const api = Spicetify.Platform.PlaylistAPI;
            const { items } = await api.getContents(playlist.uri);
            const copies = items
                .filter((item) => item.uri == uri)
                .map(({ uri, uid }) => ({ uri, uid }));
            if (copies.length) {
                await api.remove(playlist.uri, copies);
            }

            if (activeTarget()?.uri == playlist.uri) {
                saved.remove(uri);
                schedulePaint();
            }
        } catch {
            showError(t().couldNotRemove(playlist.name));
        }
    });
    return queue;
}

export function addToPlaylist(
    playlist: Playlist,
    uri: string,
    { checkVersions, top }: AddOptions,
) {
    queue = queue.then(async () => {
        try {
            const api = Spicetify.Platform.PlaylistAPI;
            if (
                checkVersions &&
                !(await withoutVersions(playlist.uri, [uri])).length
            ) {
                return;
            }

            const { items } = await api.getContents(playlist.uri);
            const copies = items
                .filter((item) => item.uri == uri)
                .map(({ uri, uid }) => ({ uri, uid }));
            if (!copies.length) {
                const release = approve(playlist.uri, [uri]);
                await api
                    .add(
                        playlist.uri,
                        [uri],
                        top ? { before: 'start' } : { after: 'end' },
                    )
                    .finally(release);
            } else if (top) {
                const [first, ...extra] = copies;
                await api.move(playlist.uri, [first], { before: 'start' });
                if (extra.length) {
                    await api.remove(playlist.uri, extra).catch(() => {});
                }
            } else {
                return;
            }

            if (activeTarget()?.uri == playlist.uri) {
                saved.add(uri, cachedSong(uri));
                schedulePaint();
            }
        } catch {
            showError(t().couldNotAdd(playlist.name));
        }
    });
    return queue;
}
