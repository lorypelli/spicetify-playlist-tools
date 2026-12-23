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
    album?: { images?: { url: string }[]; name?: string };
    artists?: { name?: string }[];
    duration?: { milliseconds?: number };
    name?: string;
    uid: string;
    uri: string;
};

export type OldVersion = PlaylistTrack & {
    by: string;
    position: number;
};

export type Position = {
    after?: string;
    before?: string | { uid: string };
};

export type Song = {
    artist: string;
    duration: number;
    name: string;
};

export type Feature = 'button' | 'duplicates' | 'inPlace' | 'replace' | 'top';

export type Settings = Record<Feature, boolean>;

export type Strings = {
    alreadyIn: (count: number, name: string) => string;
    cannotAdd: string;
    couldNotAdd: (name: string) => string;
    couldNotLoad: string;
    couldNotOpenMenu: string;
    couldNotRemoveCopy: string;
    couldNotRemoveVersion: string;
    deselectAll: string;
    duplicate: (name: string) => string;
    noEditablePlaylist: string;
    notAdded: (name: string) => string;
    options: Record<Feature, { detail: string; name: string }>;
    pickHint: string;
    pickVersions: (name: string) => string;
    replace: string;
    stopUsing: string;
    targetGone: (name: string) => string;
    targetTitle: string;
    use: string;
    warnOtherVersion: (name: string, replace: boolean) => string;
};
