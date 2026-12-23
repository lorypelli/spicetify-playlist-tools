import { schedulePaint } from '../button/paint.js';
import { saved } from '../button/saved.js';
import { t, translate } from '../i18n/index.js';
import { getSettings } from '../settings/index.js';
import {
    approve,
    forget,
    replacedBy,
    withoutVersions,
} from '../track/guard.js';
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
        const old = replacedBy(playlist, wanted);
        const spots = getSettings().inPlace
            ? old.filter(
                  ({ by }, i) => old.findIndex((item) => item.by == by) == i,
              )
            : [];
        await spots.reduce(async (previous, { by, uid }) => {
            await previous;
            await originalAdd(playlist, [by], { before: { uid } }, ...rest);
        }, Promise.resolve<unknown>(null));

        const others = wanted.filter((uri) => !spots.some((s) => s.by == uri));
        const result =
            others.length || !spots.length
                ? await originalAdd(
                      playlist,
                      others,
                      getSettings().top &&
                          (!location || location.after == 'end')
                          ? { before: 'start' }
                          : location,
                      ...rest,
                  )
                : null;
        if (old.length) {
            await api
                .remove(
                    playlist,
                    old.map(({ uid, uri }) => ({ uid, uri })),
                )
                .catch(() =>
                    Spicetify.showNotification(t().couldNotRemoveVersion, true),
                );
        }
        return result;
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
        if (!wanted) {
            return chosen;
        }
        approve(uri, [item]);
        return [...chosen, uri];
    }, Promise.resolve<string[]>([]));
}

function patchCurate() {
    const curation = Spicetify.Platform.CurationAPI;
    if (!curation?.curateItems) {
        return;
    }
    const originalCurate = curation.curateItems.bind(curation);
    const curate: typeof originalCurate = async (
        item,
        add = [],
        remove = [],
        ...rest
    ) => {
        const chosen = await chosenTargets(item, add);
        if (add.length && !chosen.length && !remove.length) {
            return null;
        }
        const { replace, top } = getSettings();
        const playlists =
            (top || replace) && isTrack(item) ? chosen.filter(isPlaylist) : [];
        const others = chosen.filter((uri) => !playlists.includes(uri));
        const target = activeTarget();
        if (target && remove.includes(target.uri)) {
            saved.remove(item);
            schedulePaint();
        }

        let result: unknown = null;
        if (!playlists.length || others.length || remove.length) {
            result = await originalCurate(item, others, remove, ...rest);
        }
        await playlists.reduce(async (previous, uri) => {
            await previous;
            const { name } = await Spicetify.Platform.PlaylistAPI.getMetadata(
                uri,
            ).catch(() => ({
                name: translate(
                    'web-player.onboarding-checklist.task.spotify.create-playlist.example_playlist_name_1',
                    'Your playlist',
                ),
            }));
            await addToPlaylist({ uri, name }, [item], { top });
        }, Promise.resolve());
        return result;
    };
    curation.curateItems = (item, add = [], ...rest) =>
        curate(item, add, ...rest).finally(() =>
            add.forEach((uri) => forget(uri, [item])),
        );
}

export function patchSpotify() {
    patchAdd();
    patchCurate();
}
