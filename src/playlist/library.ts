import type { LibraryItem, LibraryPlaylist } from '../types/index.js';

function walk(items: LibraryItem[] = []): LibraryPlaylist[] {
    return items.flatMap((item) => {
        if (item.type == 'folder') {
            return walk(item.items);
        }
        if (item.type == 'playlist' && (item.canAdd ?? item.isOwnedBySelf)) {
            return [item];
        }
        return [];
    });
}

export async function editablePlaylists() {
    const root = await Spicetify.Platform.RootlistAPI.getContents();
    return walk(root.items);
}
