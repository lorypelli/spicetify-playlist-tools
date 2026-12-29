import type { Strings } from '../../types/index.js';

export const zh: Strings = {
    addAnyway: '仍然添加',
    addNewOnes: '添加新歌曲',
    addTo: (name) => `添加至“${name}”`,
    addToPlaylist: '加入歌单',
    alreadyAdded: '已添加',
    alreadyIn: (count, name) =>
        count == 1
            ? `这首歌的另一个版本已在“${name}”中。`
            : `其中 ${count} 首歌曲的另一个版本已在“${name}”中。`,
    change: '更改',
    couldNotAdd: (name) => `无法添加至“${name}”`,
    couldNotLoad: '无法加载你的歌单。',
    couldNotRemove: (name) => `无法从“${name}”中移除`,
    couldNotRemoveVersion: '无法删除旧版本',
    deselectAll: '取消全选',
    dontAdd: '不添加',
    duplicate: (name) => `另一个版本已在“${name}”中`,
    findPlaylist: '查找歌单',
    likedSongs: '已点赞的歌曲',
    noEditablePlaylist: '你没有可以添加歌曲的歌单。',
    noResults: (query) => `未找到“${query}”的相关结果`,
    options: {
        button: {
            name: '+ 按钮收藏到你的歌单',
            detail: '关闭时，照常收藏到“已点赞的歌曲”。',
        },
        top: {
            name: '新歌曲排在最前面',
            detail: '适用于 + 按钮和 Spotify 自带菜单。',
        },
        duplicates: {
            name: '识别歌曲的其他版本',
            detail: '显示灰色对勾，并在收藏重复歌曲前提醒。',
        },
        replace: {
            name: '替换另一个版本',
            detail: '确认后删除旧版本。如果有多个，由你选择。',
        },
        inPlace: {
            name: '保留旧歌曲的位置',
            detail: '关闭后，新版本会放在新歌曲的默认位置。',
        },
    },
    pickHint: '用 + 收藏的歌曲会加入你选择的歌单。',
    pickVersions: (name) => `“${name}”中已有其他版本。请选择要删除的版本。`,
    playlist: '歌单',
    removeFrom: (name) => `从“${name}”中移除`,
    replace: '替换',
    selectAll: '全选',
    songs: (count) => `${count} 首歌曲`,
    stopUsing: '不再用于 + 按钮',
    targetGone: (name) => `“${name}”已不可用：+ 现在收藏到“已点赞的歌曲”`,
    targetTitle: '+ 按钮使用的歌单',
    use: '用于 + 按钮',
    yourPlaylist: '你的歌单',
};
