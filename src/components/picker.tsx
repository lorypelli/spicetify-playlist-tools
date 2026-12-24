import { useAutoFocus } from '../hooks/use-autofocus.js';
import { useSearch } from '../hooks/use-search.js';
import { t, translate } from '../i18n/index.js';
import type { LibraryPlaylist, Playlist } from '../types/index.js';
import { Cover } from './cover.js';
import { Hint, SpotifyIcon } from './icon.js';

type PickerProps = {
    failed: boolean;
    onPick: (playlist: Playlist) => void;
    playlists: LibraryPlaylist[];
    selected?: string;
};

type RowProps = {
    current: boolean;
    onSelect: () => void;
    playlist: LibraryPlaylist;
};

function describe({ totalLength }: LibraryPlaylist) {
    if (!Number.isFinite(totalLength)) {
        return translate('playlist', 'Playlist');
    }
    return translate(
        'tracklist-header.songs-counter',
        `${totalLength} ${totalLength == 1 ? 'song' : 'songs'}`,
        totalLength,
    );
}

function PlaylistRow({ current, onSelect, playlist }: RowProps) {
    return (
        <button
            type="button"
            className="att-row"
            aria-current={current || undefined}
            onClick={onSelect}
        >
            <Cover images={playlist.images} />
            <span className="att-text">
                <span className="att-name">{playlist.name}</span>
                <span className="att-detail">{describe(playlist)}</span>
            </span>
            {current && <span className="att-check" />}
        </button>
    );
}

export function Picker({ failed, onPick, playlists, selected }: PickerProps) {
    const { needle, query, setQuery, visible } = useSearch(playlists);
    const search = useAutoFocus<HTMLInputElement>();

    const select = (playlist: Playlist) => {
        Spicetify.PopupModal.hide();
        onPick(playlist);
    };

    const find = translate('contextmenu.find-playlist', 'Find a playlist');

    let message = '';
    if (failed) {
        message = t().couldNotLoad;
    } else if (!playlists.length) {
        message = t().noEditablePlaylist;
    } else if (!visible.length) {
        message = translate(
            'search.empty-results-title',
            `No results found for "${query.trim()}"`,
            query.trim(),
        );
    }

    return (
        <div className="att-picker">
            <Hint icon="plus-alt">{t().pickHint}</Hint>
            <div className="att-field">
                <SpotifyIcon name="search" />
                <input
                    ref={search}
                    type="search"
                    className="att-search"
                    placeholder={find}
                    aria-label={find}
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    onKeyDown={(event) => {
                        if (event.key == 'Enter' && needle && visible[0]) {
                            select(visible[0]);
                        }
                    }}
                />
            </div>
            <div className="att-list">
                {visible.map((playlist) => (
                    <PlaylistRow
                        key={playlist.uri}
                        current={playlist.uri == selected}
                        onSelect={() => select(playlist)}
                        playlist={playlist}
                    />
                ))}
            </div>
            {message && (
                <Hint icon={playlists.length ? 'search' : 'exclamation-circle'}>
                    {message}
                </Hint>
            )}
        </div>
    );
}
