export function isTrack(uri: unknown): uri is string {
    return typeof uri == 'string' && uri.startsWith('spotify:track:');
}

export function isPlaylist(uri: unknown): uri is string {
    return (
        typeof uri == 'string' &&
        /^spotify:(user:[^:]+:)?playlist:[^:]+$/.test(uri)
    );
}

export function showWarning(message: string) {
    Spicetify.Snackbar.enqueueSnackbar(message, { variant: 'warning' });
}

export function showError(message: string) {
    Spicetify.Snackbar.enqueueSnackbar(message, { variant: 'error' });
}
