type Images = { url: string }[];

export const LIKED_COVER =
    'https://misc.scdn.co/liked-songs/liked-songs-64.jpg';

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

function coverUrl(images?: Images) {
    const url = images?.[0]?.url || '';
    if (url.startsWith('spotify:image:')) {
        return `https://i.scdn.co/image/${url.slice(14)}`;
    }
    if (url.startsWith('spotify:mosaic:')) {
        return `https://mosaic.scdn.co/300/${url.slice(15).replaceAll(':', '')}`;
    }
    return url;
}

export function Cover({ images }: { images?: Images }) {
    const [broken, setBroken] = Spicetify.React.useState(false);
    const url = coverUrl(images);
    return (
        <span className="pt-cover">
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
