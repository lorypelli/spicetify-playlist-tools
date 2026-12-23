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
        feature: 'tick',
        name: 'Tick on songs already in your playlist',
        detail: 'The tooltip on + names the playlist too.',
    },
    {
        feature: 'duplicates',
        name: 'Spot other versions of a song',
        detail: 'Grey tick, and + asks twice before saving a copy.',
    },
    {
        feature: 'menu',
        name: '“Add to top” in the right-click menu',
        detail: 'For one or many songs, to any playlist.',
    },
];

export function setTarget(playlist: Playlist | null) {
    saveTarget(playlist);
    watchDestination();
}

// Spicetify's popup closes a window opened during the click that replaces it.
function afterClick(open: () => void) {
    setTimeout(open);
}

function chooseTarget() {
    const pick = (playlist: Playlist | null) => {
        setTarget(playlist);
        afterClick(openSettings);
    };
    afterClick(() =>
        pickPlaylist('Playlist for the + button', pick, {
            selected: getTarget()?.uri,
            onLiked: () => pick(null),
            hint: 'Songs you save with + go to the one you pick.',
        }),
    );
}

function disabled(feature: Feature, settings: Settings) {
    return feature == 'tick' && !settings.button;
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
                            disabled={disabled(feature, settings)}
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
