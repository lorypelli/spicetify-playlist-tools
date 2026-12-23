import type { LibraryPlaylist } from '../types/index.js';

function Icon({ path }: { path: string }) {
    return (
        <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="currentColor"
            aria-hidden="true"
        >
            <path d={path} />
        </svg>
    );
}

// Turns Spotify's internal image addresses into ones an <img> can always load.
function coverUrl(playlist: LibraryPlaylist) {
    const url = playlist.images?.[0]?.url || '';
    if (url.startsWith('spotify:image:')) {
        return `https://i.scdn.co/image/${url.slice(14)}`;
    }
    if (url.startsWith('spotify:mosaic:')) {
        return `https://mosaic.scdn.co/300/${url.slice(15).replaceAll(':', '')}`;
    }
    return url;
}

export function PlaylistCover({ playlist }: { playlist: LibraryPlaylist }) {
    const [broken, setBroken] = Spicetify.React.useState(false);
    const url = coverUrl(playlist);
    return (
        <span className="att-cover">
            <Icon path="M9 4v11.3A3.5 3.5 0 1 0 11 18.5V8h7v4.3a3.5 3.5 0 1 0 2 3.2V4z" />
            {url && !broken && (
                <img
                    src={url}
                    alt=""
                    loading="lazy"
                    onError={() => setBroken(true)}
                />
            )}
        </span>
    );
}

export function LikedCover() {
    return (
        <span className="att-cover att-liked">
            <Icon path="M12 20s-8-4.9-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6.1-8 11-8 11z" />
        </span>
    );
}
