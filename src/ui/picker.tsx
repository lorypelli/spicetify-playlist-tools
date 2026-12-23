import { editablePlaylists } from '../playlist/library.js';
import type { LibraryPlaylist, Playlist } from '../types/index.js';
import { PlaylistCover } from './cover.js';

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
        return 'Playlist';
    }
    return `${totalLength} ${totalLength == 1 ? 'song' : 'songs'}`;
}

function PlaylistRow({ current, onSelect, playlist }: RowProps) {
    return (
        <button
            type="button"
            className="att-row"
            aria-current={current || undefined}
            onClick={onSelect}
        >
            <PlaylistCover playlist={playlist} />
            <span className="att-text">
                <span className="att-name">{playlist.name}</span>
                <span className="att-detail">{describe(playlist)}</span>
            </span>
            {current && <span className="att-check" />}
        </button>
    );
}

function Picker({ failed, onPick, playlists, selected }: PickerProps) {
    const [query, setQuery] = Spicetify.React.useState('');
    const search = Spicetify.React.useRef<HTMLInputElement>(null);

    Spicetify.React.useEffect(() => {
        requestAnimationFrame(() => search.current?.focus());
    }, []);

    const needle = query.trim().toLocaleLowerCase();
    const visible = playlists.filter((playlist) =>
        playlist.name.toLocaleLowerCase().includes(needle),
    );

    const select = (playlist: Playlist) => {
        Spicetify.PopupModal.hide();
        onPick(playlist);
    };

    let message = '';
    if (failed) {
        message = 'Could not load your playlists.';
    } else if (!playlists.length) {
        message = 'You have no playlist you can add songs to.';
    } else if (!visible.length) {
        message = 'No playlists found.';
    }

    return (
        <div className="att-picker">
            <p className="att-hint">
                Songs you save with + go to the one you pick.
            </p>
            <input
                ref={search}
                type="search"
                className="att-search"
                placeholder="Find a playlist"
                aria-label="Find a playlist"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={(event) => {
                    if (event.key == 'Enter' && needle && visible[0]) {
                        select(visible[0]);
                    }
                }}
            />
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
            {message && <p className="att-hint">{message}</p>}
        </div>
    );
}

export async function pickPlaylist(
    onPick: (playlist: Playlist) => void,
    selected?: string,
) {
    let playlists: LibraryPlaylist[] = [];
    let failed = false;
    try {
        playlists = await editablePlaylists();
    } catch {
        failed = true;
    }
    Spicetify.PopupModal.display({
        title: 'Playlist for the + button',
        content: (
            <Picker
                failed={failed}
                onPick={onPick}
                playlists={playlists}
                selected={selected}
            />
        ),
    });
}
