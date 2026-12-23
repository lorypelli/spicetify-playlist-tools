import { t } from '../i18n/index.js';

export function isTrack(uri: unknown): uri is string {
    return typeof uri == 'string' && uri.startsWith('spotify:track:');
}

export function isPlaylist(uri: unknown): uri is string {
    return (
        typeof uri == 'string' &&
        /^spotify:(user:[^:]+:)?playlist:[^:]+$/.test(uri)
    );
}

export function warnOtherVersion(playlist: string, replace = false) {
    Spicetify.showNotification(t().warnOtherVersion(playlist, replace), true);
}
