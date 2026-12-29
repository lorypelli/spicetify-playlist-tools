import type { Strings } from '../../types/index.js';

export const pt: Strings = {
    addAnyway: 'Adicionar mesmo assim',
    addNewOnes: 'Adicionar os novos',
    addTo: (name) => `Adicionar a “${name}”`,
    addToPlaylist: 'Adicionar à playlist',
    alreadyAdded: 'Já adicionado',
    alreadyIn: (count, name) =>
        count == 1
            ? `“${name}” já tem outra versão dessa música.`
            : `“${name}” já tem outra versão de ${count} dessas músicas.`,
    change: 'Alterar',
    couldNotAdd: (name) => `Não foi possível adicionar a “${name}”`,
    couldNotLoad: 'Não foi possível carregar suas playlists.',
    couldNotRemove: (name) => `Não foi possível remover de “${name}”`,
    couldNotRemoveVersion: 'Não foi possível remover a versão antiga',
    deselectAll: 'Desmarcar tudo',
    dontAdd: 'Não adicionar',
    duplicate: (name) => `Outra versão já está em “${name}”`,
    findPlaylist: 'Procurar uma playlist',
    likedSongs: 'Músicas Curtidas',
    noEditablePlaylist: 'Você não tem nenhuma playlist para adicionar músicas.',
    noResults: (query) => `Nenhum resultado encontrado para “${query}”`,
    options: {
        button: {
            name: 'O botão + salva na sua playlist',
            detail: 'Quando desativado, salva em “Músicas Curtidas” como sempre.',
        },
        top: {
            name: 'Músicas novas vão para o topo',
            detail: 'Com + e com os menus do Spotify.',
        },
        duplicates: {
            name: 'Detectar outras versões de uma música',
            detail: 'Marca cinza e um aviso antes de salvar uma cópia.',
        },
        replace: {
            name: 'Substituir a outra versão',
            detail: 'Ao confirmar, a antiga é removida. Se houver várias, você escolhe.',
        },
        inPlace: {
            name: 'Manter a posição da música antiga',
            detail: 'Quando desativado, a nova vai para onde vão as músicas novas.',
        },
    },
    pickHint: 'As músicas que você salvar com + vão para a playlist escolhida.',
    pickVersions: (name) =>
        `“${name}” já tem outras versões. Escolha quais remover.`,
    playlist: 'Playlist',
    removeFrom: (name) => `Remover de “${name}”`,
    replace: 'Substituir',
    selectAll: 'Selecionar tudo',
    songs: (count) => `${count} ${count == 1 ? 'música' : 'músicas'}`,
    stopUsing: 'Parar de usar no botão +',
    targetGone: (name) =>
        `“${name}” não está mais disponível: agora + salva em “Músicas Curtidas”`,
    targetTitle: 'Playlist do botão +',
    use: 'Usar no botão +',
    yourPlaylist: 'Sua playlist',
};
