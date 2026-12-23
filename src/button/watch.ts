import { getTarget } from '../playlist/target.js';
import { logError } from '../utils/index.js';
import { schedulePaint } from './paint.js';
import { saved } from './saved.js';

let unwatch: (() => void)[] = [];

async function loadSaved() {
    const uri = getTarget()?.uri;
    try {
        const items = uri
            ? (await Spicetify.Platform.PlaylistAPI.getContents(uri)).items
            : [];
        if (getTarget()?.uri != uri) {
            return;
        }
        saved.clear();
        items.forEach((item) => saved.add(item.uri));
    } catch (error) {
        logError(error);
    }
    schedulePaint();
}

export function watchTarget() {
    unwatch.forEach((stop) => stop());
    unwatch = [];
    saved.clear();

    const uri = getTarget()?.uri;
    const events = Spicetify.Platform.PlaylistAPI.getEvents?.();
    if (uri && events?.addListener) {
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
        listen('update', () => loadSaved(), { uri });
        listen('operation_complete', (event) => {
            if (!event?.data?.uri || event.data.uri == uri) {
                loadSaved();
            }
        });
    }

    schedulePaint();
    loadSaved();
}
