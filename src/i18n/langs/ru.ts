import type { Strings } from '../../types/index.js';

export const ru: Strings = {
    addAnyway: 'Все равно добавить',
    addNewOnes: 'Только новые',
    addTo: (name) => `Добавить в плейлист «${name}»`,
    addToPlaylist: 'Добавить в плейлист',
    alreadyAdded: 'Добавлено ранее',
    alreadyIn: (count, name) =>
        count == 1
            ? `Этот трек уже есть в «${name}» в другой версии.`
            : `Треков, которые уже есть в «${name}» в другой версии: ${count}.`,
    change: 'Изменить',
    couldNotAdd: (name) => `Не удалось добавить в «${name}»`,
    couldNotLoad: 'Не удалось загрузить твои плейлисты.',
    couldNotRemove: (name) => `Не удалось удалить из «${name}»`,
    couldNotRemoveVersion: 'Не удалось удалить старую версию',
    deselectAll: 'Отменить выбор',
    dontAdd: 'Не добавлять',
    duplicate: (name) => `Уже есть в «${name}» в другой версии`,
    findPlaylist: 'Поиск плейлиста',
    likedSongs: 'Любимые треки',
    noEditablePlaylist:
        'У тебя нет плейлиста, в который можно добавлять треки.',
    noResults: (query) => `По запросу «${query}» ничего не найдено`,
    options: {
        button: {
            name: 'Кнопка + сохраняет в твой плейлист',
            detail: 'Когда настройка отключена, трек, как обычно, сохраняется в «Любимые треки».',
        },
        top: {
            name: 'Добавлять новые треки в начало',
            detail: 'Работает и с кнопкой +, и с меню Spotify.',
        },
        duplicates: {
            name: 'Замечать другие версии трека',
            detail: 'Серая галочка и предупреждение перед сохранением копии.',
        },
        replace: {
            name: 'Заменять другую версию',
            detail: 'После подтверждения старая удаляется. Если их несколько, выбираешь ты.',
        },
        inPlace: {
            name: 'Сохранять место старого трека',
            detail: 'Когда настройка отключена, новый трек попадает туда же, куда и остальные новые.',
        },
    },
    pickHint: 'Треки, сохраненные кнопкой +, попадают в выбранный плейлист.',
    pickVersions: (name) =>
        `В «${name}» уже есть другие версии. Выбери, какие удалить.`,
    playlist: 'Плейлист',
    removeFrom: (name) => `Удалить из «${name}»`,
    replace: 'Заменить',
    selectAll: 'Выбрать все',
    songs: (count) => {
        const form = new Intl.PluralRules('ru').select(count);
        const forms: Record<string, string> = { one: 'трек', few: 'трека' };
        return `${count} ${forms[form] || 'треков'}`;
    },
    stopUsing: 'Не использовать для кнопки +',
    targetGone: (name) =>
        `Плейлист «${name}» больше недоступен: + теперь сохраняет в «Любимые треки»`,
    targetTitle: 'Плейлист для кнопки +',
    use: 'Использовать для кнопки +',
    yourPlaylist: 'Твой плейлист',
};
