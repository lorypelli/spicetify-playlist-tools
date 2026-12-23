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
    uid: string;
    uri: string;
};

export type Position = {
    after?: string;
    before?: string;
};
