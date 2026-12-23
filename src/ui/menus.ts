import { t } from '../i18n/index.js';
import { editablePlaylists } from '../playlist/library.js';
import { getTarget } from '../playlist/target.js';
import { getSettings } from '../settings/index.js';
import type { Playlist } from '../types/index.js';
import { openSettings, setTarget } from './settings.js';

let editable: Playlist[] = [];

async function loadEditable() {
    editable = await editablePlaylists().catch(() => editable);
}

function findEditable(uri: string) {
    return editable.find((playlist) => playlist.uri == uri);
}

function toggleTarget([uri]: string[]) {
    setTarget(getTarget()?.uri == uri ? null : findEditable(uri) || null);
}

export function registerMenus() {
    loadEditable();
    Spicetify.Platform.RootlistAPI.getEvents().addListener(
        'update',
        loadEditable,
    );

    new Spicetify.Menu.Item(
        'Playlist Tools',
        false,
        openSettings,
        'playlist',
    ).register();

    const targetItem = new Spicetify.ContextMenu.Item(
        t().use,
        toggleTarget,
        (uris) => {
            if (!getSettings().button || uris.length != 1) {
                return false;
            }
            const current = getTarget()?.uri == uris[0];
            const icon = current ? 'x' : 'addToPlaylist';
            targetItem.name = current ? t().stopUsing : t().use;
            if (targetItem.icon != icon) {
                targetItem.icon = icon;
            }
            return current || Boolean(findEditable(uris[0]));
        },
        'addToPlaylist',
    );
    targetItem.register();
}
