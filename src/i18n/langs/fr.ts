import type { Strings } from '../../types/index.js';
import { likedSongs } from '../spotify.js';

export const fr: Strings = {
    alreadyIn: (count, name) =>
        count == 1
            ? `Ce titre est déjà dans “${name}” dans une autre version.`
            : `${count} de ces titres sont déjà dans “${name}” dans une autre version.`,
    cannotAdd: 'Vous ne pouvez pas ajouter de titres à cette playlist',
    couldNotAdd: (name) => `Impossible d’ajouter à “${name}”`,
    couldNotLoad: 'Impossible de charger vos playlists.',
    couldNotOpenMenu: 'Impossible d’ouvrir le menu des playlists',
    couldNotRemoveCopy: 'Impossible de retirer la copie précédente',
    couldNotRemoveVersion: 'Impossible de retirer l’ancienne version',
    deselectAll: 'Tout désélectionner',
    duplicate: (name) => `Déjà dans ${name} dans une autre version`,
    noEditablePlaylist:
        'Vous n’avez aucune playlist à laquelle ajouter des titres.',
    notAdded: (name) => `Autre version non ajoutée à “${name}”`,
    options: {
        button: {
            name: 'Le bouton + enregistre dans votre playlist',
            get detail() {
                return `Si désactivé, il enregistre dans “${likedSongs()}” comme d’habitude.`;
            },
        },
        top: {
            name: 'Les nouveaux titres en haut',
            detail: 'Avec + et avec les menus de Spotify.',
        },
        duplicates: {
            name: 'Repérer les autres versions d’un titre',
            detail: 'Coche grise et avertissement avant d’enregistrer un doublon.',
        },
        replace: {
            name: 'Remplacer l’autre version',
            detail: 'Quand vous confirmez, l’ancienne est retirée. S’il y en a plusieurs, vous choisissez.',
        },
        inPlace: {
            name: 'Garder la place de l’ancien titre',
            detail: 'Si désactivé, le nouveau va là où vont les nouveaux titres.',
        },
    },
    pickHint:
        'Les titres enregistrés avec + vont dans la playlist que vous choisissez.',
    pickVersions: (name) =>
        `“${name}” contient déjà d’autres versions. Choisissez celles à retirer.`,
    replace: 'Remplacer',
    stopUsing: 'Ne plus utiliser pour le bouton +',
    targetGone: (name) =>
        `“${name}” n’est plus disponible : + enregistre maintenant dans “${likedSongs()}”`,
    targetTitle: 'Playlist pour le bouton +',
    use: 'Utiliser pour le bouton +',
    warnOtherVersion: (name, replace) =>
        `Déjà dans “${name}” dans une autre version. Ajoutez à nouveau pour ${replace ? 'la remplacer' : 'enregistrer quand même'}.`,
};
