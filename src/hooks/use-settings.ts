import { watchDestination } from '../button/watch.js';
import { getSettings, setFeature } from '../settings/index.js';
import type { Feature } from '../types/index.js';

export function useSettings() {
    const [settings, setSettings] = Spicetify.React.useState(getSettings);

    const toggle = (feature: Feature, enabled: boolean) => {
        setFeature(feature, enabled);
        setSettings(getSettings());
        watchDestination();
    };

    return [settings, toggle] as const;
}
