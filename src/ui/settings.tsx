import { watchDestination } from '../button/watch.js';
import { likedSongs, t, translate } from '../i18n/index.js';
import { getTarget, saveTarget } from '../playlist/target.js';
import { getSettings, setFeature } from '../settings/index.js';
import type { Feature, Playlist, Settings } from '../types/index.js';
import { SpotifyIcon } from './icon.js';
import { pickPlaylist } from './picker.js';

const features: [Feature, string][] = [
    ['button', 'plus-alt'],
    ['top', 'chart-up'],
    ['duplicates', 'check-alt-fill'],
    ['replace', 'repeat'],
    ['inPlace', 'location'],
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
                <SpotifyIcon name={getTarget() ? 'playlist' : 'heart-active'} />
                <span className="att-text">
                    <span className="att-detail">{t().targetTitle}</span>
                    <span className="att-name">
                        {getTarget()?.name || likedSongs()}
                    </span>
                </span>
                <span className="att-detail att-label">
                    <SpotifyIcon name="edit" />
                    {translate(
                        'web-player.aligned-curation.feedback.change-button',
                        'Change',
                    )}
                </span>
            </button>
            <div className="att-options">
                {features.map(([feature, icon]) => (
                    <div key={feature} className="att-option">
                        <SpotifyIcon name={icon} />
                        <label className="att-text" htmlFor={`att-${feature}`}>
                            <span className="att-name">
                                {t().options[feature].name}
                            </span>
                            <span className="att-detail">
                                {t().options[feature].detail}
                            </span>
                        </label>
                        <Spicetify.ReactComponent.Toggle
                            id={`att-${feature}`}
                            value={settings[feature]}
                            disabled={isLocked(feature, settings)}
                            onSelected={(enabled) => toggle(feature, enabled)}
                        />
                    </div>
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
