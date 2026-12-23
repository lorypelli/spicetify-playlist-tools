export function translate(key: string, fallback: string, ...args: unknown[]) {
    const text = Spicetify.Locale?.get?.(key, ...args);
    return text && text != key && !/\{\d+\}/.test(text) ? text : fallback;
}

export function likedSongs() {
    return translate('sidebar.liked_songs', 'Liked Songs');
}

export function addAnyway() {
    return translate('duplicate.tracks.addAnyway', 'Add anyway');
}
