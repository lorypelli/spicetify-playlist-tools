import type { Strings } from '../../types/index.js';
import { likedSongs } from '../spotify.js';

export const pt: Strings = {
    alreadyIn: (count, name) =>
        count == 1
            ? `Essa música já está em “${name}” em outra versão.`
            : `${count} dessas músicas já estão em “${name}” em outra versão.`,
    cannotAdd: 'Você não pode adicionar músicas a esta playlist',
    couldNotAdd: (name) => `Não foi possível adicionar a “${name}”`,
    couldNotLoad: 'Não foi possível carregar suas playlists.',
    couldNotOpenMenu: 'Não foi possível abrir o menu de playlists',
    couldNotRemoveCopy: 'Não foi possível remover a cópia anterior',
    couldNotRemoveVersion: 'Não foi possível remover a versão antiga',
    deselectAll: 'Desmarcar tudo',
    duplicate: (name) => `Já está em ${name} em outra versão`,
    noEditablePlaylist: 'Você não tem nenhuma playlist para adicionar músicas.',
    notAdded: (name) => `Outra versão não adicionada a “${name}”`,
    options: {
        button: {
            name: 'O botão + salva na sua playlist',
            get detail() {
                return `Se desativado, salva em “${likedSongs()}” como sempre.`;
            },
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
            detail: 'Se desativado, a nova vai para onde vão as músicas novas.',
        },
    },
    pickHint: 'As músicas que você salvar com + vão para a que você escolher.',
    pickVersions: (name) =>
        `“${name}” já tem outras versões. Escolha quais remover.`,
    replace: 'Substituir',
    stopUsing: 'Parar de usar no botão +',
    targetGone: (name) =>
        `“${name}” não está mais disponível: agora + salva em “${likedSongs()}”`,
    targetTitle: 'Playlist do botão +',
    use: 'Usar no botão +',
    warnOtherVersion: (name, replace) =>
        `Já está em “${name}” em outra versão. Adicione de novo para ${replace ? 'substituí-la' : 'salvar mesmo assim'}.`,
};
