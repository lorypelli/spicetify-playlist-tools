export type Playlist = {
    name: string;
    uri: string;
};

export type LibraryPlaylist = Playlist & {
    canAdd?: boolean;
    images?: { url: string }[];
    isOwnedBySelf?: boolean;
    totalLength?: number;
    type: 'playlist';
};

export type LibraryItem =
    LibraryPlaylist | { items?: LibraryItem[]; type: 'folder' };

export type PlaylistTrack = {
    artists?: { name?: string }[];
    duration?: { milliseconds?: number };
    name?: string;
    uid: string;
    uri: string;
};

export type Position = {
    after?: string;
    before?: string;
};

export type Song = {
    artist: string;
    duration: number;
    name: string;
};

export type Feature = 'button' | 'duplicates' | 'menu' | 'tick' | 'top';

export type Settings = Record<Feature, boolean>;
