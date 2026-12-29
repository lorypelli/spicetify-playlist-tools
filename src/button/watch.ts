import { activeTarget, checkTarget } from '../playlist/target.js';
import { songOfItem } from '../track/metadata.js';
import { schedulePaint } from './paint.js';
import { saved } from './saved.js';

const LIKED = 'liked';

let unwatch: (() => void)[] = [];

function destination() {
    return activeTarget()?.uri || LIKED;
}

async function itemsOf(uri: string) {
    if (uri != LIKED) {
        return (await Spicetify.Platform.PlaylistAPI.getContents(uri)).items;
    }
    const liked = await Spicetify.Platform.LibraryAPI?.getTracks?.({
        limit: Number.MAX_SAFE_INTEGER,
    });
    return liked?.items || [];
}

async function loadSaved() {
    const uri = destination();
    try {
        const items = await itemsOf(uri);
        if (destination() != uri) {
            return;
        }
        saved.clear();
        items.forEach((item) => saved.add(item.uri, songOfItem(item)));
    } catch {}
    schedulePaint();
}

export function watchDestination() {
    unwatch.forEach((stop) => stop());
    unwatch = [];
    saved.clear();

    const uri = destination();
    const api =
        uri == LIKED
            ? Spicetify.Platform.LibraryAPI
            : Spicetify.Platform.PlaylistAPI;
    const events = api?.getEvents?.();
    if (events?.addListener) {
        const listen = (
            name: string,
            callback: (event: { data?: { uri?: string } }) => void,
            options?: { uri: string },
        ) => {
            const cancel = events.addListener(name, callback, options);
            unwatch.push(
                typeof cancel == 'function'
                    ? () => cancel()
                    : () => events.removeListener?.(name, callback),
            );
        };
        if (uri == LIKED) {
            listen('update', () => loadSaved());
            listen('operation_complete', () => loadSaved());
        } else {
            listen('update', () => loadSaved(), { uri });
            listen('operation_complete', (event) => {
                if (!event?.data?.uri || event.data.uri == uri) {
                    loadSaved();
                }
            });
        }
    }

    schedulePaint();
    loadSaved();
}

async function recheckTarget() {
    const before = activeTarget()?.uri;
    await checkTarget();
    if (activeTarget()?.uri != before) {
        watchDestination();
    }
}

export function watchTarget() {
    checkTarget().finally(watchDestination);
    Spicetify.Platform.RootlistAPI.getEvents().addListener(
        'update',
        recheckTarget,
    );
}
