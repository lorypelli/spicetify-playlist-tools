import type { Strings } from '../types/index.js';
import { de } from './langs/de.js';
import { en } from './langs/en.js';
import { es } from './langs/es.js';
import { fr } from './langs/fr.js';
import { it } from './langs/it.js';
import { ja } from './langs/ja.js';
import { pt } from './langs/pt.js';
import { ru } from './langs/ru.js';
import { zh } from './langs/zh.js';

export { addAnyway, likedSongs, translate } from './spotify.js';

const langs: Record<string, Strings> = { de, en, es, fr, it, ja, pt, ru, zh };

export function t() {
    const locale = Spicetify.Locale?.getLocale?.().split('-')[0] || '';
    return langs[locale] || en;
}
