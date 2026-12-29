import type { Strings } from '../../types/index.js';

export const it: Strings = {
    addAnyway: 'Aggiungi comunque',
    addNewOnes: 'Aggiungi nuovi',
    addTo: (name) => `Aggiungi a “${name}”`,
    addToPlaylist: 'Aggiungi alla playlist',
    alreadyAdded: 'Già aggiunto',
    alreadyIn: (count, name) =>
        count == 1
            ? `Di questo brano c’è già un’altra versione in “${name}”.`
            : `${count} di questi brani hanno già un’altra versione in “${name}”.`,
    change: 'Modifica',
    couldNotAdd: (name) => `Impossibile aggiungere a “${name}”`,
    couldNotLoad: 'Impossibile caricare le tue playlist.',
    couldNotRemove: (name) => `Impossibile rimuovere da “${name}”`,
    couldNotRemoveVersion: 'Impossibile rimuovere la vecchia versione',
    deselectAll: 'Deseleziona tutto',
    dontAdd: 'Non aggiungere',
    duplicate: (name) => `C’è già un’altra versione in “${name}”`,
    findPlaylist: 'Trova una playlist',
    likedSongs: 'Brani che ti piacciono',
    noEditablePlaylist: 'Non hai playlist a cui aggiungere brani.',
    noResults: (query) => `Nessun risultato trovato per “${query}”`,
    options: {
        button: {
            name: 'Il pulsante + salva nella tua playlist',
            detail: 'Se disattivato, salva nei Brani che ti piacciono come al solito.',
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
    pickHint: 'I brani che salvi con + vanno nella playlist che scegli.',
    pickVersions: (name) =>
        `“${name}” contiene già altre versioni. Scegli quali rimuovere.`,
    playlist: 'Playlist',
    removeFrom: (name) => `Rimuovi da “${name}”`,
    replace: 'Sostituisci',
    selectAll: 'Seleziona tutto',
    songs: (count) => `${count} ${count == 1 ? 'brano' : 'brani'}`,
    stopUsing: 'Non usare più per il pulsante +',
    targetGone: (name) =>
        `“${name}” non è più disponibile: ora + salva nei Brani che ti piacciono`,
    targetTitle: 'Playlist per il pulsante +',
    use: 'Usa per il pulsante +',
    yourPlaylist: 'La tua playlist',
};
