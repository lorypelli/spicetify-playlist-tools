import { addToPlaylist } from '../playlist/add.js';
import { getTarget } from '../playlist/target.js';
import { getSettings } from '../settings/index.js';
import { withoutVersions } from '../track/guard.js';
import { isPlaylist, isTrack, logError } from '../utils/index.js';
import { pickPlaylist } from './picker.js';
import { openSettings, setTarget } from './settings.js';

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
    new Spicetify.Menu.Item('Playlist Tools', false, openSettings).register();

    new Spicetify.ContextMenu.Item(
        'Add to top of playlist…',
        (uris) =>
            pickPlaylist('Add to the top of', async (playlist) => {
                const wanted = await withoutVersions(
                    playlist.uri,
                    uris.filter(isTrack),
                );
                if (wanted.length) {
                    addToPlaylist(playlist, wanted, { top: true });
                }
            }),
        (uris) => getSettings().menu && uris.length > 0 && uris.every(isTrack),
    ).register();

    const targetItem = new Spicetify.ContextMenu.Item(
        'Use for the + button',
        toggleTarget,
        (uris) => {
            if (
                !getSettings().button ||
                uris.length != 1 ||
                !isPlaylist(uris[0])
            ) {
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
