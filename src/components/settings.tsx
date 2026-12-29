import { useSettings } from '../hooks/use-settings.js';
import { t } from '../i18n/index.js';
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
        <div className="pt-picker">
            <button
                type="button"
                className="pt-row"
                disabled={!settings.button}
                onClick={onChooseTarget}
            >
                <SpotifyIcon name={getTarget() ? 'playlist' : 'heart-active'} />
                <span className="pt-text">
                    <span className="pt-detail">{t().targetTitle}</span>
                    <span className="pt-name">
                        {getTarget()?.name || t().likedSongs}
                    </span>
                </span>
                <span className="pt-detail pt-label">
                    <SpotifyIcon name="edit" />
                    {t().change}
                </span>
            </button>
            <div className="pt-options">
                {features.map(([feature, icon]) => (
                    <div key={feature} className="pt-option">
                        <SpotifyIcon name={icon} />
                        <label className="pt-text" htmlFor={`pt-${feature}`}>
                            <span className="pt-name">
                                {t().options[feature].name}
                            </span>
                            <span className="pt-detail">
                                {t().options[feature].detail}
                            </span>
                        </label>
                        <Spicetify.ReactComponent.Toggle
                            id={`pt-${feature}`}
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
