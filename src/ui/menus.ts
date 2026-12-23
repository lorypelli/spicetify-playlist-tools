import { t, translate } from '../i18n/index.js';
import { getTarget } from '../playlist/target.js';
import { getSettings } from '../settings/index.js';
import { isPlaylist } from '../utils/index.js';
import { openSettings, setTarget } from './settings.js';

async function toggleTarget([uri]: string[]) {
    if (getTarget()?.uri == uri) {
        return setTarget(null);
    }
    try {
        const metadata = await Spicetify.Platform.PlaylistAPI.getMetadata(uri);
        if (!(metadata.canAdd ?? metadata.isOwnedBySelf)) {
            Spicetify.showNotification(t().cannotAdd, true);
            return;
        }
        setTarget({ uri, name: metadata.name });
    } catch {
        Spicetify.showNotification(
            translate(
                'error.not_found.title.playlist',
                'Could not read this playlist',
            ),
            true,
        );
    }
}

export function registerMenus() {
    new Spicetify.Menu.Item('Playlist Tools', false, openSettings).register();

    const targetItem = new Spicetify.ContextMenu.Item(
        t().use,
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
                getTarget()?.uri == uris[0] ? t().stopUsing : t().use;
            return true;
        },
    );
    targetItem.register();
}
