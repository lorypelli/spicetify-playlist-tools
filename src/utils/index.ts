export function isTrack(uri: unknown): uri is string {
    return typeof uri == 'string' && uri.startsWith('spotify:track:');
}

export function isPlaylist(uri: unknown): uri is string {
    return (
        typeof uri == 'string' &&
        /^spotify:(user:[^:]+:)?playlist:[^:]+$/.test(uri)
    );
}

export function logError(error: unknown) {
    console.error('[playlist-tools]', error);
}

export function translate(key: string, fallback: string, ...args: unknown[]) {
    const text = Spicetify.Locale?.get?.(key, ...args);
    return text && text != key && !text.includes('{') ? text : fallback;
}

export function warnOtherVersion(playlist: string, count = 1) {
    const subject = count == 1 ? 'Already' : `${count} songs are already`;
    Spicetify.showNotification(
        `${subject} in “${playlist}” in another version. Add again to save anyway.`,
        true,
    );
}
