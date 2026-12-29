import type { Strings } from '../../types/index.js';

export const de: Strings = {
    addAnyway: 'Trotzdem hinzufügen',
    addNewOnes: 'Neue hinzufügen',
    addTo: (name) => `Zu „${name}“ hinzufügen`,
    addToPlaylist: 'Zu Playlist hinzufügen',
    alreadyAdded: 'Bereits hinzugefügt',
    alreadyIn: (count, name) =>
        count == 1
            ? `„${name}“ enthält bereits eine andere Version dieses Songs.`
            : `„${name}“ enthält bereits andere Versionen von ${count} dieser Songs.`,
    change: 'Ändern',
    couldNotAdd: (name) => `Hinzufügen zu „${name}“ nicht möglich`,
    couldNotLoad: 'Deine Playlists konnten nicht geladen werden.',
    couldNotRemove: (name) => `Entfernen aus „${name}“ nicht möglich`,
    couldNotRemoveVersion: 'Die alte Version konnte nicht entfernt werden',
    deselectAll: 'Auswahl aufheben',
    dontAdd: 'Nicht hinzufügen',
    duplicate: (name) => `Eine andere Version ist bereits in „${name}“`,
    findPlaylist: 'Playlist suchen',
    likedSongs: 'Lieblingssongs',
    noEditablePlaylist:
        'Du hast keine Playlist, zu der du Songs hinzufügen kannst.',
    noResults: (query) => `Keine Suchergebnisse für „${query}“`,
    options: {
        button: {
            name: 'Der +-Button speichert in deiner Playlist',
            detail: 'Wenn deaktiviert, speichert er wie gewohnt in „Lieblingssongs“.',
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
    playlist: 'Playlist',
    removeFrom: (name) => `Aus „${name}“ entfernen`,
    replace: 'Ersetzen',
    selectAll: 'Alle auswählen',
    songs: (count) => `${count} ${count == 1 ? 'Song' : 'Songs'}`,
    stopUsing: 'Nicht mehr für den +-Button verwenden',
    targetGone: (name) =>
        `„${name}“ ist nicht mehr verfügbar: + speichert jetzt in „Lieblingssongs“`,
    targetTitle: 'Playlist für den +-Button',
    use: 'Für den +-Button verwenden',
    yourPlaylist: 'Deine Playlist',
};
