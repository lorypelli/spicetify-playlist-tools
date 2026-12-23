import type { Strings } from '../../types/index.js';
import { likedSongs } from '../spotify.js';

export const it: Strings = {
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
