import { schedulePaint } from '../button/paint.js';
import { saved } from '../button/saved.js';
import { isPlaylist, isTrack } from '../utils/index.js';
import { addToTopOf } from './add.js';
import { getTarget } from './target.js';

// Spotify appends to the end. Turn every "add at the end" into "add at the start".
function patchAdd() {
    const api = Spicetify.Platform.PlaylistAPI;
    const originalAdd = api.add.bind(api);
    api.add = (playlist, uris, location, ...rest) =>
        originalAdd(
            playlist,
            uris,
            !location || location.after == 'end'
                ? { before: 'start' }
                : location,
            ...rest,
        );
}

// Spotify's "Add to playlist" popup saves through a different API that cannot
// choose a position, so do its playlist additions here instead.
function patchCurate() {
    const curation = Spicetify.Platform.CurationAPI;
    if (!curation?.curateItems) {
        return;
    }
    const originalCurate = curation.curateItems.bind(curation);
    curation.curateItems = async (item, add = [], remove = [], ...rest) => {
        const playlists = isTrack(item) ? add.filter(isPlaylist) : [];
        const others = add.filter((uri) => !playlists.includes(uri));
        const target = getTarget();
        if (target && remove.includes(target.uri)) {
            saved.delete(item);
            schedulePaint();
        }

        let result: unknown = null;
        if (!playlists.length || others.length || remove.length) {
            result = await originalCurate(item, others, remove, ...rest);
        }
        for (const uri of playlists) {
            const { name } =
                await Spicetify.Platform.PlaylistAPI.getMetadata(uri);
            await addToTopOf({ uri, name }, [item]);
        }
        return result;
    };
}

export function patchSpotify() {
    patchAdd();
    patchCurate();
}
