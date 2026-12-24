import { useSettings } from '../hooks/use-settings.js';
import { likedSongs, t, translate } from '../i18n/index.js';
import { getTarget } from '../playlist/target.js';
import type { Feature, Settings } from '../types/index.js';
import { SpotifyIcon } from './icon.js';

const features: [Feature, string][] = [
    ['button', 'plus-alt'],
    ['top', 'chart-up'],
    ['duplicates', 'check-alt-fill'],
    ['replace', 'repeat'],
    ['inPlace', 'location'],
];

function isLocked(feature: Feature, { duplicates, replace }: Settings) {
    if (feature == 'inPlace') {
        return !duplicates || !replace;
    }
    return feature == 'replace' && !duplicates;
}

export function SettingsPanel({
    onChooseTarget,
}: {
    onChooseTarget: () => void;
}) {
    const [settings, toggle] = useSettings();

    return (
        <div className="att-picker">
            <button
                type="button"
                className="att-row"
                disabled={!settings.button}
                onClick={onChooseTarget}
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
