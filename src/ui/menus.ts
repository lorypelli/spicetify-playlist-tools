import { watchTarget } from '../button/watch.js';
import { addToTopOf } from '../playlist/add.js';
import { getTarget, saveTarget } from '../playlist/target.js';
import type { Playlist } from '../types/index.js';
import { isPlaylist, isTrack, logError } from '../utils/index.js';
import { pickPlaylist } from './picker.js';

function setTarget(playlist: Playlist | null) {
    saveTarget(playlist);
    watchTarget();
}

async function toggleTarget([uri]: string[]) {
    if (getTarget()?.uri == uri) {
        return setTarget(null);
    }
    try {
        const metadata = await Spicetify.Platform.PlaylistAPI.getMetadata(uri);
        if (!(metadata.canAdd ?? metadata.isOwnedBySelf)) {
            Spicetify.showNotification(
                'You cannot add songs to this playlist',
                true,
            );
            return;
        }
        setTarget({ uri, name: metadata.name });
    } catch (error) {
        logError(error);
        Spicetify.showNotification('Could not read this playlist', true);
    }
}

export function registerMenus() {
    new Spicetify.Menu.Item('Add to Top: choose + playlist', false, () => {
        pickPlaylist('Playlist for the + button', setTarget, {
            selected: getTarget()?.uri,
            onLiked: () => setTarget(null),
            hint: 'Songs you add with + go to the top of the one you pick.',
        });
    }).register();

    new Spicetify.ContextMenu.Item(
        'Add to top of playlist…',
        (uris) =>
            pickPlaylist('Add to the top of', (playlist) =>
                addToTopOf(playlist, uris.filter(isTrack)),
            ),
        (uris) => uris.length > 0 && uris.every(isTrack),
    ).register();

    const targetItem = new Spicetify.ContextMenu.Item(
        'Use for the + button',
        toggleTarget,
        (uris) => {
            if (uris.length != 1 || !isPlaylist(uris[0])) {
                return false;
            }
            targetItem.name =
                getTarget()?.uri == uris[0]
                    ? 'Stop using for the + button'
                    : 'Use for the + button';
            return true;
        },
    );
    targetItem.register();
}
