import type { Strings } from '../../types/index.js';

export const fr: Strings = {
    addAnyway: 'Ajouter quand même',
    addNewOnes: 'Ajouter les nouveaux',
    addTo: (name) => `Ajouter à la playlist « ${name} »`,
    addToPlaylist: 'Ajouter à la playlist',
    alreadyAdded: 'Déjà ajouté',
    alreadyIn: (count, name) =>
        count == 1
            ? `« ${name} » contient déjà une autre version de ce titre.`
            : `« ${name} » contient déjà une autre version de ${count} de ces titres.`,
    change: 'Modifier',
    couldNotAdd: (name) => `Impossible d’ajouter à « ${name} »`,
    couldNotLoad: 'Impossible de charger vos playlists.',
    couldNotRemove: (name) => `Impossible de retirer de « ${name} »`,
    couldNotRemoveVersion: 'Impossible de supprimer l’ancienne version',
    deselectAll: 'Tout désélectionner',
    dontAdd: 'Ne pas ajouter',
    duplicate: (name) => `Une autre version est déjà dans « ${name} »`,
    findPlaylist: 'Rechercher une playlist',
    likedSongs: 'Titres likés',
    noEditablePlaylist:
        'Vous n’avez aucune playlist à laquelle ajouter des titres.',
    noResults: (query) => `Aucun résultat pour « ${query} »`,
    options: {
        button: {
            name: 'Le bouton + sauvegarde dans votre playlist',
            detail: 'Lorsque cette option est désactivée, il sauvegarde dans « Titres likés » comme d’habitude.',
        },
        top: {
            name: 'Les nouveaux titres en haut',
            detail: 'Avec + et avec les menus de Spotify.',
        },
        duplicates: {
            name: 'Repérer les autres versions d’un titre',
            detail: 'Coche grise et avertissement avant de sauvegarder un doublon.',
        },
        replace: {
            name: 'Remplacer l’autre version',
            detail: 'Quand vous confirmez, l’ancienne est supprimée. S’il y en a plusieurs, vous choisissez.',
        },
        inPlace: {
            name: 'Garder la place de l’ancien titre',
            detail: 'Lorsque cette option est désactivée, le nouveau va là où vont les nouveaux titres.',
        },
    },
    pickHint:
        'Les titres sauvegardés avec + vont dans la playlist que vous choisissez.',
    pickVersions: (name) =>
        `« ${name} » contient déjà d’autres versions. Choisissez celles à supprimer.`,
    playlist: 'Playlist',
    removeFrom: (name) => `Retirer de « ${name} »`,
    replace: 'Remplacer',
    selectAll: 'Tout sélectionner',
    songs: (count) => `${count} ${count < 2 ? 'titre' : 'titres'}`,
    stopUsing: 'Ne plus utiliser pour le bouton +',
    targetGone: (name) =>
        `« ${name} » n’est plus disponible : + sauvegarde maintenant dans « Titres likés »`,
    targetTitle: 'Playlist pour le bouton +',
    use: 'Utiliser pour le bouton +',
    yourPlaylist: 'Votre playlist',
};
