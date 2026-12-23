import { editablePlaylists } from '../playlist/library.js';
import type { LibraryPlaylist, Playlist } from '../types/index.js';
import { logError } from '../utils/index.js';
import { LikedCover, PlaylistCover } from './cover.js';

type PickerOptions = {
    hint?: string;
    // Also offer Liked Songs, and mark the current choice.
    onLiked?: () => void;
    selected?: string;
};

type Row = {
    art: import('react').ReactNode;
    current: boolean;
    detail: string;
    key: string;
    name: string;
    onSelect: () => void;
};

type PickerProps = PickerOptions & {
    failed: boolean;
    onPick: (playlist: Playlist) => void;
    playlists: LibraryPlaylist[];
};

function describe({ totalLength }: LibraryPlaylist) {
    if (!Number.isFinite(totalLength)) {
        return 'Playlist';
    }
    return `${totalLength} ${totalLength == 1 ? 'song' : 'songs'}`;
}

function select(row: Row) {
    Spicetify.PopupModal.hide();
    row.onSelect();
}

function PlaylistRow({ row }: { row: Row }) {
    return (
        <button
            type="button"
            className="att-row"
            aria-current={row.current || undefined}
            onClick={() => select(row)}
        >
            {row.art}
            <span className="att-text">
                <span className="att-name">{row.name}</span>
                <span className="att-detail">{row.detail}</span>
            </span>
            {row.current && <span className="att-check" />}
        </button>
    );
}

function Picker({
    failed,
    hint,
    onLiked,
    onPick,
    playlists,
    selected,
}: PickerProps) {
    const [query, setQuery] = Spicetify.React.useState('');
    const search = Spicetify.React.useRef<HTMLInputElement>(null);

    // The popup is attached to the page only after the first render.
    Spicetify.React.useEffect(() => {
        requestAnimationFrame(() => search.current?.focus());
    }, []);

    const rows: Row[] = playlists.map((playlist) => ({
        art: <PlaylistCover playlist={playlist} />,
        current: playlist.uri == selected,
        detail: describe(playlist),
        key: playlist.uri,
        name: playlist.name,
        onSelect: () => onPick(playlist),
    }));
    if (onLiked) {
        rows.unshift({
            art: <LikedCover />,
            current: !selected,
            detail: 'Spotify’s default',
            key: 'liked',
            name: 'Liked Songs',
            onSelect: onLiked,
        });
    }

    const needle = query.trim().toLocaleLowerCase();
    const visible = rows.filter((row) =>
        row.name.toLocaleLowerCase().includes(needle),
    );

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
            {hint && <p className="att-hint">{hint}</p>}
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
                {visible.map((row) => (
                    <PlaylistRow key={row.key} row={row} />
                ))}
            </div>
            {message && <p className="att-hint">{message}</p>}
        </div>
    );
}

export async function pickPlaylist(
    title: string,
    onPick: (playlist: Playlist) => void,
    options: PickerOptions = {},
) {
    let playlists: LibraryPlaylist[] = [];
    let failed = false;
    try {
        playlists = await editablePlaylists();
    } catch (error) {
        logError(error);
        failed = true;
    }
    Spicetify.PopupModal.display({
        title,
        content: (
            <Picker
                {...options}
                failed={failed}
                onPick={onPick}
                playlists={playlists}
            />
        ),
    });
}
