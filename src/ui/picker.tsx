import { Picker } from '../components/picker.js';
import { t } from '../i18n/index.js';
import { editablePlaylists } from '../playlist/library.js';
import type { LibraryPlaylist, Playlist } from '../types/index.js';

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
        title: t().targetTitle,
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
