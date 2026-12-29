import type { Feature, Settings } from '../types/index.js';

const STORAGE_KEY = 'playlistTools:settings';

const defaults: Settings = {
    button: true,
    duplicates: true,
    inPlace: false,
    replace: false,
    top: true,
};

export function getSettings(): Settings {
    try {
        return {
            ...defaults,
            ...JSON.parse(Spicetify.LocalStorage.get(STORAGE_KEY) || '{}'),
        };
    } catch {
        return { ...defaults };
    }
}

export function setFeature(feature: Feature, enabled: boolean) {
    Spicetify.LocalStorage.set(
        STORAGE_KEY,
        JSON.stringify({ ...getSettings(), [feature]: enabled }),
    );
}
