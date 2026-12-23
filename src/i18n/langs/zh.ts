import type { Strings } from '../../types/index.js';
import { likedSongs } from '../spotify.js';

export const zh: Strings = {
    alreadyIn: (count, name) =>
        count == 1
            ? `这首歌的另一个版本已在“${name}”中。`
            : `其中 ${count} 首歌的另一个版本已在“${name}”中。`,
    cannotAdd: '你无法向此歌单添加歌曲',
    couldNotAdd: (name) => `无法添加到“${name}”`,
    couldNotLoad: '无法加载你的歌单。',
    couldNotOpenMenu: '无法打开歌单菜单',
    couldNotRemoveCopy: '无法移除之前的副本',
    couldNotRemoveVersion: '无法移除旧版本',
    deselectAll: '取消全选',
    duplicate: (name) => `另一个版本已在 ${name} 中`,
    noEditablePlaylist: '你没有可以添加歌曲的歌单。',
    notAdded: (name) => `另一个版本未添加到“${name}”`,
    options: {
        button: {
            name: '+ 按钮保存到你的歌单',
            get detail() {
                return `关闭后，照常保存到“${likedSongs()}”。`;
            },
        },
        top: {
            name: '新歌曲排在最前面',
            detail: '适用于 + 按钮和 Spotify 自带菜单。',
        },
        duplicates: {
            name: '识别歌曲的其他版本',
            detail: '显示灰色对勾，并在保存重复歌曲前提醒。',
        },
        replace: {
            name: '替换另一个版本',
            detail: '确认后移除旧版本。如果有多个，由你选择。',
        },
        inPlace: {
            name: '保留旧歌曲的位置',
            detail: '关闭后，新版本会放在新歌曲的默认位置。',
        },
    },
    pickHint: '用 + 保存的歌曲会进入你选择的歌单。',
    pickVersions: (name) => `“${name}”中已有其他版本。请选择要移除的版本。`,
    replace: '替换',
    stopUsing: '不再用于 + 按钮',
    targetGone: (name) => `“${name}”已不可用：+ 现在保存到“${likedSongs()}”`,
    targetTitle: '+ 按钮使用的歌单',
    use: '用于 + 按钮',
    warnOtherVersion: (name, replace) =>
        `另一个版本已在“${name}”中。再次添加即可${replace ? '替换' : '仍然保存'}。`,
};
