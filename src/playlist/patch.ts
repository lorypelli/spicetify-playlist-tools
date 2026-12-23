import { schedulePaint } from '../button/paint.js';
import { saved } from '../button/saved.js';
import { getSettings } from '../settings/index.js';
import { withoutVersions } from '../track/guard.js';
import { isPlaylist, isTrack } from '../utils/index.js';
import { addToPlaylist } from './add.js';
import { activeTarget } from './target.js';

function patchAdd() {
    const api = Spicetify.Platform.PlaylistAPI;
    const originalAdd = api.add.bind(api);
    api.add = async (playlist, uris, location, ...rest) => {
        const wanted = await withoutVersions(playlist, uris);
        if (uris.length && !wanted.length) {
            return;
        }
        return originalAdd(
            playlist,
            wanted,
            getSettings().top && (!location || location.after == 'end')
                ? { before: 'start' }
                : location,
            ...rest,
        );
    };
}

async function chosenTargets(item: string, add: string[]) {
    if (!isTrack(item)) {
        return add;
    }
    return add.reduce(async (previous, uri) => {
        const chosen = await previous;
        const wanted =
            !isPlaylist(uri) || (await withoutVersions(uri, [item])).length;
        return wanted ? [...chosen, uri] : chosen;
    }, Promise.resolve<string[]>([]));
}

function patchCurate() {
    const curation = Spicetify.Platform.CurationAPI;
    if (!curation?.curateItems) {
        return;
    }
    const originalCurate = curation.curateItems.bind(curation);
    curation.curateItems = async (item, add = [], remove = [], ...rest) => {
        const chosen = await chosenTargets(item, add);
        if (add.length && !chosen.length && !remove.length) {
            return null;
        }
        const playlists =
            getSettings().top && isTrack(item) ? chosen.filter(isPlaylist) : [];
        const others = chosen.filter((uri) => !playlists.includes(uri));
        const target = activeTarget();
        if (target && remove.includes(target.uri)) {
            saved.delete(item);
            schedulePaint();
        }

        let result: unknown = null;
        if (!playlists.length || others.length || remove.length) {
            result = await originalCurate(item, others, remove, ...rest);
        }
        await playlists.reduce(async (previous, uri) => {
            await previous;
            const { name } =
                await Spicetify.Platform.PlaylistAPI.getMetadata(uri);
            await addToPlaylist({ uri, name }, [item], { top: true });
        }, Promise.resolve());
        return result;
    };
}

export function patchSpotify() {
    patchAdd();
    patchCurate();
}
