import type { Strings } from '../../types/index.js';
import { likedSongs } from '../spotify.js';

export const es: Strings = {
    alreadyIn: (count, name) =>
        count == 1
            ? `Esta canción ya está en “${name}” en otra versión.`
            : `${count} de estas canciones ya están en “${name}” en otra versión.`,
    cannotAdd: 'No puedes añadir canciones a esta playlist',
    couldNotAdd: (name) => `No se ha podido añadir a “${name}”`,
    couldNotLoad: 'No se han podido cargar tus playlists.',
    couldNotOpenMenu: 'No se ha podido abrir el menú de playlists',
    couldNotRemoveCopy: 'No se ha podido eliminar la copia anterior',
    couldNotRemoveVersion: 'No se ha podido eliminar la versión antigua',
    deselectAll: 'Deseleccionar todo',
    duplicate: (name) => `Ya está en ${name} en otra versión`,
    noEditablePlaylist: 'No tienes ninguna playlist a la que añadir canciones.',
    notAdded: (name) => `Otra versión no añadida a “${name}”`,
    options: {
        button: {
            name: 'El botón + guarda en tu playlist',
            get detail() {
                return `Si lo desactivas, guarda en “${likedSongs()}” como siempre.`;
            },
        },
        top: {
            name: 'Las canciones nuevas van arriba',
            detail: 'Con + y con los menús de Spotify.',
        },
        duplicates: {
            name: 'Detectar otras versiones de una canción',
            detail: 'Marca gris y un aviso antes de guardar una copia.',
        },
        replace: {
            name: 'Sustituir la otra versión',
            detail: 'Al confirmar, se elimina la antigua. Si hay varias, eliges tú.',
        },
        inPlace: {
            name: 'Mantener el sitio de la canción antigua',
            detail: 'Si lo desactivas, la nueva va donde van las canciones nuevas.',
        },
    },
    pickHint: 'Las canciones que guardes con + irán a la que elijas.',
    pickVersions: (name) =>
        `“${name}” ya tiene otras versiones. Elige cuáles eliminar.`,
    replace: 'Sustituir',
    stopUsing: 'Dejar de usar para el botón +',
    targetGone: (name) =>
        `“${name}” ya no está disponible: ahora + guarda en “${likedSongs()}”`,
    targetTitle: 'Playlist para el botón +',
    use: 'Usar para el botón +',
    warnOtherVersion: (name, replace) =>
        `Ya está en “${name}” en otra versión. Vuelve a añadirla para ${replace ? 'sustituirla' : 'guardarla igualmente'}.`,
};
