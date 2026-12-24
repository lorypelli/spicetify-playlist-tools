import { watchDestination } from '../button/watch.js';
import { SettingsPanel } from '../components/settings.js';
import { getTarget, saveTarget } from '../playlist/target.js';
import type { Playlist } from '../types/index.js';
import { pickPlaylist } from './picker.js';

export function setTarget(playlist: Playlist | null) {
    saveTarget(playlist);
    watchDestination();
}

function afterClick(open: () => void) {
    setTimeout(open);
}

function chooseTarget() {
    const pick = (playlist: Playlist) => {
        setTarget(playlist);
        afterClick(openSettings);
    };
    afterClick(() => pickPlaylist(pick, getTarget()?.uri));
}

export function openSettings() {
    Spicetify.PopupModal.display({
        title: 'Playlist Tools',
        content: <SettingsPanel onChooseTarget={chooseTarget} />,
    });
}
