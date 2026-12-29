import type { Strings } from '../../types/index.js';

export const ja: Strings = {
    addAnyway: 'このまま追加',
    addNewOnes: '新しい曲を追加',
    addTo: (name) => `「${name}」に追加`,
    addToPlaylist: 'プレイリストに追加',
    alreadyAdded: '追加済み',
    alreadyIn: (count, name) =>
        count == 1
            ? `この曲は別のバージョンがすでに「${name}」に追加されています。`
            : `このうち${count}曲は、別のバージョンがすでに「${name}」に追加されています。`,
    change: '変更',
    couldNotAdd: (name) => `「${name}」に追加できませんでした`,
    couldNotLoad: 'プレイリストを読み込めませんでした。',
    couldNotRemove: (name) => `「${name}」から削除できませんでした`,
    couldNotRemoveVersion: '古いバージョンを削除できませんでした',
    deselectAll: 'すべて選択解除',
    dontAdd: '追加しない',
    duplicate: (name) => `別のバージョンがすでに「${name}」にあります`,
    findPlaylist: 'プレイリストを検索',
    likedSongs: 'お気に入りの曲',
    noEditablePlaylist: '曲を追加できるプレイリストがありません。',
    noResults: (query) => `「${query}」に該当する結果は見つかりませんでした`,
    options: {
        button: {
            name: '+ボタンで自分のプレイリストに保存',
            detail: 'オフにすると、通常どおり「お気に入りの曲」に保存します。',
        },
        top: {
            name: '新しい曲を先頭に追加',
            detail: '+とSpotifyのメニューの両方が対象です。',
        },
        duplicates: {
            name: '曲の別バージョンを検出',
            detail: 'グレーのチェックマークを表示し、重複する曲を保存する前に警告します。',
        },
        replace: {
            name: '別のバージョンを置き換える',
            detail: '確定すると古いバージョンを削除します。複数ある場合は選択できます。',
        },
        inPlace: {
            name: '古い曲の位置を保つ',
            detail: 'オフにすると、新しい曲はいつもの追加位置に入ります。',
        },
    },
    pickHint: '+で保存した曲は、選んだプレイリストに入ります。',
    pickVersions: (name) =>
        `「${name}」にはすでに別のバージョンがあります。削除するものを選んでください。`,
    playlist: 'プレイリスト',
    removeFrom: (name) => `「${name}」から削除`,
    replace: '置き換える',
    selectAll: 'すべて選択',
    songs: (count) => `${count}曲`,
    stopUsing: '+ボタンでの使用をやめる',
    targetGone: (name) =>
        `「${name}」は利用できなくなりました。+の保存先は「お気に入りの曲」になります`,
    targetTitle: '+ボタン用のプレイリスト',
    use: '+ボタンで使う',
    yourPlaylist: 'あなたのプレイリスト',
};
