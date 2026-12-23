import type { Strings } from '../../types/index.js';
import { likedSongs } from '../spotify.js';

export const de: Strings = {
    alreadyIn: (count, name) =>
        count == 1
            ? `Dieser Song ist bereits in einer anderen Version in „${name}“.`
            : `${count} dieser Songs sind bereits in einer anderen Version in „${name}“.`,
    cannotAdd: 'Du kannst zu dieser Playlist keine Songs hinzufügen',
    couldNotAdd: (name) => `Hinzufügen zu „${name}“ nicht möglich`,
    couldNotLoad: 'Deine Playlists konnten nicht geladen werden.',
    couldNotOpenMenu: 'Das Playlist-Menü konnte nicht geöffnet werden',
    couldNotRemoveCopy: 'Die vorherige Kopie konnte nicht entfernt werden',
    couldNotRemoveVersion: 'Die alte Version konnte nicht entfernt werden',
    deselectAll: 'Auswahl aufheben',
    duplicate: (name) => `Bereits in einer anderen Version in ${name}`,
    noEditablePlaylist:
        'Du hast keine Playlist, zu der du Songs hinzufügen kannst.',
    notAdded: (name) => `Andere Version nicht zu „${name}“ hinzugefügt`,
    options: {
        button: {
            name: 'Der +-Button speichert in deiner Playlist',
            get detail() {
                return `Wenn deaktiviert, speichert er wie gewohnt in „${likedSongs()}“.`;
            },
        },
        top: {
            name: 'Neue Songs nach oben',
            detail: 'Mit + und mit den Menüs von Spotify.',
        },
        duplicates: {
            name: 'Andere Versionen eines Songs erkennen',
            detail: 'Grauer Haken und eine Warnung vor dem Speichern einer Kopie.',
        },
        replace: {
            name: 'Die andere Version ersetzen',
            detail: 'Wenn du bestätigst, wird die alte entfernt. Bei mehreren wählst du aus.',
        },
        inPlace: {
            name: 'Position des alten Songs behalten',
            detail: 'Wenn deaktiviert, landet der neue dort, wo neue Songs landen.',
        },
    },
    pickHint:
        'Songs, die du mit + speicherst, landen in der gewählten Playlist.',
    pickVersions: (name) =>
        `„${name}“ enthält bereits andere Versionen. Wähle aus, welche entfernt werden sollen.`,
    replace: 'Ersetzen',
    stopUsing: 'Nicht mehr für den +-Button verwenden',
    targetGone: (name) =>
        `„${name}“ ist nicht mehr verfügbar: + speichert jetzt in „${likedSongs()}“`,
    targetTitle: 'Playlist für den +-Button',
    use: 'Für den +-Button verwenden',
    warnOtherVersion: (name, replace) =>
        `Bereits in einer anderen Version in „${name}“. Füge den Song erneut hinzu, um ${replace ? 'sie zu ersetzen' : 'ihn trotzdem zu speichern'}.`,
};
