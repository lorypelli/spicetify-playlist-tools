const en = {
    alreadyIn: (count: number, name: string) =>
        `${count == 1 ? 'This song is' : `${count} of these songs are`} already in “${name}” with another version.`,
    cannotAdd: 'You cannot add songs to this playlist',
    couldNotAdd: (name: string) => `Could not add to “${name}”`,
    couldNotLoad: 'Could not load your playlists.',
    couldNotOpenMenu: 'Could not open the playlist menu',
    couldNotRemoveCopy: 'Could not remove the previous copy',
    couldNotRemoveVersion: 'Could not remove the old version',
    deselectAll: 'Deselect all',
    duplicate: (name: string) => `Already in ${name} with another version`,
    noEditablePlaylist: 'You have no playlist you can add songs to.',
    notAdded: (name: string) => `Other version not added to “${name}”`,
    options: {
        button: {
            name: '+ button saves to your playlist',
            get detail() {
                return `When off, it saves to ${likedSongs()} as usual.`;
            },
        },
        top: {
            name: 'New songs go to the top',
            detail: 'With + and with Spotify’s own menus.',
        },
        duplicates: {
            name: 'Spot other versions of a song',
            detail: 'Grey tick, and a warning before saving a copy.',
        },
        replace: {
            name: 'Replace the other version',
            detail: 'When you confirm, the old one is removed. With several, you pick.',
        },
        inPlace: {
            name: 'Keep the old song’s spot',
            detail: 'When off, the new one goes where new songs go.',
        },
    },
    pickHint: 'Songs you save with + go to the one you pick.',
    pickVersions: (name: string) =>
        `“${name}” already has other versions. Pick the ones to remove.`,
    replace: 'Replace',
    stopUsing: 'Stop using for the + button',
    targetGone: (name: string) =>
        `“${name}” is no longer available: + now saves to ${likedSongs()}`,
    targetTitle: 'Playlist for the + button',
    use: 'Use for the + button',
    warnOtherVersion: (name: string, replace: boolean) =>
        `Already in “${name}” with another version. Add again to ${replace ? 'replace it' : 'save anyway'}.`,
};

const it: typeof en = {
    alreadyIn: (count, name) =>
        count == 1
            ? `Di questo brano c’è già un’altra versione in “${name}”.`
            : `Di ${count} di questi brani c’è già un’altra versione in “${name}”.`,
    cannotAdd: 'Non puoi aggiungere brani a questa playlist',
    couldNotAdd: (name) => `Impossibile aggiungere a “${name}”`,
    couldNotLoad: 'Impossibile caricare le tue playlist.',
    couldNotOpenMenu: 'Impossibile aprire il menu delle playlist',
    couldNotRemoveCopy: 'Impossibile rimuovere la copia precedente',
    couldNotRemoveVersion: 'Impossibile rimuovere la vecchia versione',
    deselectAll: 'Deseleziona tutto',
    duplicate: (name) => `C’è già un’altra versione in ${name}`,
    noEditablePlaylist: 'Non hai playlist a cui aggiungere brani.',
    notAdded: (name) => `Altra versione non aggiunta a “${name}”`,
    options: {
        button: {
            name: 'Il pulsante + salva nella tua playlist',
            get detail() {
                return `Se disattivato, salva nei ${likedSongs()} come al solito.`;
            },
        },
        top: {
            name: 'Nuovi brani in cima',
            detail: 'Con + e con i menu di Spotify.',
        },
        duplicates: {
            name: 'Rileva altre versioni di un brano',
            detail: 'Spunta grigia e un avviso prima di salvare un doppione.',
        },
        replace: {
            name: 'Sostituisci l’altra versione',
            detail: 'Quando confermi, la vecchia viene rimossa. Se sono più di una, scegli tu.',
        },
        inPlace: {
            name: 'Mantieni la posizione del vecchio brano',
            detail: 'Se disattivato, il nuovo va dove vanno i nuovi brani.',
        },
    },
    pickHint: 'I brani che salvi con + vanno in quella che scegli.',
    pickVersions: (name) =>
        `“${name}” contiene già altre versioni. Scegli quali rimuovere.`,
    replace: 'Sostituisci',
    stopUsing: 'Non usare più per il pulsante +',
    targetGone: (name) =>
        `“${name}” non è più disponibile: ora + salva nei ${likedSongs()}`,
    targetTitle: 'Playlist per il pulsante +',
    use: 'Usa per il pulsante +',
    warnOtherVersion: (name, replace) =>
        `In “${name}” c’è già un’altra versione. Aggiungi di nuovo per ${replace ? 'sostituirla' : 'salvare comunque'}.`,
};

export function t() {
    return Spicetify.Locale?.getLocale?.().startsWith('it') ? it : en;
}

export function translate(key: string, fallback: string, ...args: unknown[]) {
    const text = Spicetify.Locale?.get?.(key, ...args);
    return text && text != key && !text.includes('{') ? text : fallback;
}

export function likedSongs() {
    return translate('sidebar.liked_songs', 'Liked Songs');
}

export function addAnyway() {
    return translate('duplicate.tracks.addAnyway', 'Add anyway');
}
