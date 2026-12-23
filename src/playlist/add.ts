import { schedulePaint } from '../button/paint.js';
import { saved } from '../button/saved.js';
import type { Playlist } from '../types/index.js';
import { logError } from '../utils/index.js';
import { getTarget } from './target.js';

// Changes run one at a time, so quick clicks cannot duplicate a song.
let queue = Promise.resolve();

export function addToTopOf(playlist: Playlist, uris: string[]) {
    queue = queue.then(async () => {
        try {
            const api = Spicetify.Platform.PlaylistAPI;
            const { items } = await api.getContents(playlist.uri);
            const previous = items.filter((item) => uris.includes(item.uri));

            // Add first, remove the old copies after: a failure never loses a song.
            await api.add(playlist.uri, uris, { before: 'start' });
            if (previous.length) {
                await api.remove(
                    playlist.uri,
                    previous.map(({ uri, uid }) => ({ uri, uid })),
                );
            }

            if (getTarget()?.uri == playlist.uri) {
                uris.forEach((uri) => saved.add(uri));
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
