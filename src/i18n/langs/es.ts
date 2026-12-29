import type { Strings } from '../../types/index.js';

export const es: Strings = {
    addAnyway: 'Añadir de todas formas',
    addNewOnes: 'Añadir las nuevas',
    addTo: (name) => `Añadir a “${name}”`,
    addToPlaylist: 'Añadir a la lista',
    alreadyAdded: 'Ya en la lista',
    alreadyIn: (count, name) =>
        count == 1
            ? `Esta canción ya está en “${name}” en otra versión.`
            : `${count} de estas canciones ya están en “${name}” en otra versión.`,
    change: 'Cambiar',
    couldNotAdd: (name) => `No se ha podido añadir a “${name}”`,
    couldNotLoad: 'No se han podido cargar tus listas.',
    couldNotRemove: (name) => `No se ha podido quitar de “${name}”`,
    couldNotRemoveVersion: 'No se ha podido eliminar la versión antigua',
    deselectAll: 'Deseleccionar todos',
    dontAdd: 'No añadir',
    duplicate: (name) => `Ya está en “${name}” en otra versión`,
    findPlaylist: 'Buscar una lista',
    likedSongs: 'Canciones que te gustan',
    noEditablePlaylist: 'No tienes ninguna lista a la que añadir canciones.',
    noResults: (query) =>
        `No se ha encontrado ningún resultado para “${query}”`,
    options: {
        button: {
            name: 'El botón + guarda en tu lista',
            detail: 'Si lo desactivas, guarda en “Canciones que te gustan” como siempre.',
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
    pickHint: 'Las canciones que guardes con + irán a la lista que elijas.',
    pickVersions: (name) =>
        `“${name}” ya tiene otras versiones. Elige cuáles eliminar.`,
    playlist: 'Lista',
    removeFrom: (name) => `Quitar de “${name}”`,
    replace: 'Sustituir',
    selectAll: 'Seleccionar todos',
    songs: (count) => `${count} ${count == 1 ? 'canción' : 'canciones'}`,
    stopUsing: 'Dejar de usar para el botón +',
    targetGone: (name) =>
        `“${name}” ya no está disponible: ahora + guarda en “Canciones que te gustan”`,
    targetTitle: 'Lista para el botón +',
    use: 'Usar para el botón +',
    yourPlaylist: 'Tu lista',
};
