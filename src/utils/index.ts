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
    console.error('[add-to-top]', error);
}

// Spotify's own translated text, or English when a key is missing.
export function translate(key: string, fallback: string, ...args: unknown[]) {
    const text = Spicetify.Locale?.get?.(key, ...args);
    return text && text != key && !text.includes('{') ? text : fallback;
}
