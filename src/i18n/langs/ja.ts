import type { Strings } from '../../types/index.js';
import { likedSongs } from '../spotify.js';

export const ja: Strings = {
    alreadyIn: (count, name) =>
        count == 1
            ? `この曲は別のバージョンがすでに「${name}」にあります。`
            : `このうち${count}曲は別のバージョンがすでに「${name}」にあります。`,
    cannotAdd: 'このプレイリストには曲を追加できません',
    couldNotAdd: (name) => `「${name}」に追加できませんでした`,
    couldNotLoad: 'プレイリストを読み込めませんでした。',
    couldNotOpenMenu: 'プレイリストメニューを開けませんでした',
    couldNotRemoveCopy: '前のコピーを削除できませんでした',
    couldNotRemoveVersion: '古いバージョンを削除できませんでした',
    deselectAll: 'すべて選択解除',
    duplicate: (name) => `別のバージョンがすでに${name}にあります`,
    noEditablePlaylist: '曲を追加できるプレイリストがありません。',
    notAdded: (name) => `別のバージョンは「${name}」に追加されませんでした`,
    options: {
        button: {
            name: '+ボタンで自分のプレイリストに保存',
            get detail() {
                return `オフにすると、通常どおり「${likedSongs()}」に保存します。`;
            },
        },
        top: {
            name: '新しい曲を先頭に追加',
            detail: '+とSpotifyのメニューの両方が対象です。',
        },
        duplicates: {
            name: '曲の別バージョンを検出',
            detail: 'グレーのチェックと、重複を保存する前の警告を表示します。',
        },
        replace: {
            name: '別のバージョンを置き換える',
            detail: '確認すると古い方を削除します。複数ある場合は選べます。',
        },
        inPlace: {
            name: '古い曲の位置を保つ',
            detail: 'オフにすると、新しい曲はいつもの追加位置に入ります。',
        },
    },
    pickHint: '+で保存した曲は、選んだプレイリストに入ります。',
    pickVersions: (name) =>
        `「${name}」にはすでに別のバージョンがあります。削除するものを選んでください。`,
    replace: '置き換える',
    stopUsing: '+ボタンでの使用をやめる',
    targetGone: (name) =>
        `「${name}」は利用できなくなりました。+は「${likedSongs()}」に保存します`,
    targetTitle: '+ボタン用のプレイリスト',
    use: '+ボタンで使う',
    warnOtherVersion: (name, replace) =>
        `別のバージョンがすでに「${name}」にあります。もう一度追加すると${replace ? '置き換えます' : 'そのまま保存します'}。`,
};
