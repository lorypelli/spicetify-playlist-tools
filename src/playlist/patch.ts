import { schedulePaint } from '../button/paint.js';
import { saved } from '../button/saved.js';
import { getSettings } from '../settings/index.js';
import { isPlaylist, isTrack } from '../utils/index.js';
import { addToPlaylist } from './add.js';
import { activeTarget } from './target.js';

function patchAdd() {
    const api = Spicetify.Platform.PlaylistAPI;
    const originalAdd = api.add.bind(api);
    api.add = (playlist, uris, location, ...rest) =>
        originalAdd(
            playlist,
            uris,
            getSettings().top && (!location || location.after == 'end')
                ? { before: 'start' }
                : location,
            ...rest,
        );
}

function patchCurate() {
    const curation = Spicetify.Platform.CurationAPI;
    if (!curation?.curateItems) {
        return;
    }
    const originalCurate = curation.curateItems.bind(curation);
    curation.curateItems = async (item, add = [], remove = [], ...rest) => {
        const playlists =
            getSettings().top && isTrack(item) ? add.filter(isPlaylist) : [];
        const others = add.filter((uri) => !playlists.includes(uri));
        const target = activeTarget();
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
            await addToPlaylist({ uri, name }, [item], { top: true });
        }
        return result;
    };
}

export function patchSpotify() {
    patchAdd();
    patchCurate();
}
