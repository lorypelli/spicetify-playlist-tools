import { watchDestination } from '../button/watch.js';
import { getTarget, saveTarget } from '../playlist/target.js';
import { getSettings, setFeature } from '../settings/index.js';
import type { Feature, Playlist, Settings } from '../types/index.js';
import { pickPlaylist } from './picker.js';

type Option = {
    detail: string;
    feature: Feature;
    name: string;
};

const options: Option[] = [
    {
        feature: 'button',
        name: '+ button saves to your playlist',
        detail: 'When off, it saves to Liked Songs as usual.',
    },
    {
        feature: 'top',
        name: 'New songs go to the top',
        detail: 'With + and with Spotify’s own menus.',
    },
    {
        feature: 'duplicates',
        name: 'Spot other versions of a song',
        detail: 'Grey tick, and a warning before saving a copy.',
    },
    {
        feature: 'replace',
        name: 'Replace the other version',
        detail: 'When you confirm, the old one is removed. With several, you pick.',
    },
    {
        feature: 'inPlace',
        name: 'Keep the old song’s spot',
        detail: 'When off, the new one goes where new songs go.',
    },
];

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

function isLocked(feature: Feature, { duplicates, replace }: Settings) {
    if (feature == 'inPlace') {
        return !duplicates || !replace;
    }
    return feature == 'replace' && !duplicates;
}

function SettingsPanel() {
    const [settings, setSettings] = Spicetify.React.useState(getSettings);

    const toggle = (feature: Feature, enabled: boolean) => {
        setFeature(feature, enabled);
        setSettings(getSettings());
        watchDestination();
    };

    return (
        <div className="att-picker">
            <button
                type="button"
                className="att-row"
                disabled={!settings.button}
                onClick={chooseTarget}
            >
                <span className="att-text">
                    <span className="att-detail">
                        Playlist for the + button
                    </span>
                    <span className="att-name">
                        {getTarget()?.name ?? 'Liked Songs'}
                    </span>
                </span>
                <span className="att-change">Change</span>
            </button>
            <div className="att-options">
                {options.map(({ detail, feature, name }) => (
                    <label key={feature} className="att-option">
                        <span className="att-text">
                            <span className="att-name">{name}</span>
                            <span className="att-detail">{detail}</span>
                        </span>
                        <input
                            type="checkbox"
                            role="switch"
                            className="att-switch"
                            checked={settings[feature]}
                            disabled={isLocked(feature, settings)}
                            onChange={(event) =>
                                toggle(feature, event.target.checked)
                            }
                        />
                    </label>
                ))}
            </div>
        </div>
    );
}

export function openSettings() {
    Spicetify.PopupModal.display({
        title: 'Playlist Tools',
        content: <SettingsPanel />,
    });
}
