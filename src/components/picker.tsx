import { useAutoFocus } from '../hooks/use-autofocus.js';
import { useSearch } from '../hooks/use-search.js';
import { t } from '../i18n/index.js';
import type { LibraryPlaylist, Playlist } from '../types/index.js';
import { Cover, LIKED_COVER } from './cover.js';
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

function describe({ totalLength = Number.NaN }: LibraryPlaylist) {
    if (!Number.isFinite(totalLength)) {
        return t().playlist;
    }
    return t().songs(totalLength);
}

function PlaylistRow({ current, onSelect, playlist }: RowProps) {
    return (
        <button
            type="button"
            className="pt-row"
            aria-current={current || undefined}
            onClick={onSelect}
        >
            <Cover images={playlist.images} />
            <span className="pt-text">
                <span className="pt-name">{playlist.name}</span>
                {playlist.uri && (
                    <span className="pt-detail">{describe(playlist)}</span>
                )}
            </span>
            {current && <span className="pt-check" />}
        </button>
    );
}

export function Picker({ failed, onPick, playlists, selected }: PickerProps) {
    const liked: LibraryPlaylist = {
        images: [{ url: LIKED_COVER }],
        name: t().likedSongs,
        type: 'playlist',
        uri: '',
    };
    const { needle, query, setQuery, visible } = useSearch([
        liked,
        ...playlists,
    ]);
    const search = useAutoFocus<HTMLInputElement>();

    const select = (playlist: Playlist) => {
        Spicetify.PopupModal.hide();
        onPick(playlist);
    };

    const find = t().findPlaylist;

    let message = '';
    if (failed) {
        message = t().couldNotLoad;
    } else if (!playlists.length) {
        message = t().noEditablePlaylist;
    } else if (!visible.length) {
        message = t().noResults(query.trim());
    }

    return (
        <div className="pt-picker">
            <Hint icon="plus-alt">{t().pickHint}</Hint>
            <div className="pt-field">
                <SpotifyIcon name="search" />
                <input
                    ref={search}
                    type="search"
                    className="pt-search"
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
            <div className="pt-list">
                {visible.map((playlist) => (
                    <PlaylistRow
                        key={playlist.uri}
                        current={playlist.uri == (selected || '')}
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
