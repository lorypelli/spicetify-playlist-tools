import { listenClicks } from './button/click.js';
import { observeButtons } from './button/paint.js';
import { watchDestination } from './button/watch.js';
import { patchSpotify } from './playlist/patch.js';
import { activeTarget, checkTarget } from './playlist/target.js';
import { registerMenus } from './ui/menus.js';
import { injectStyles } from './ui/styles.js';

function isReady() {
    return (
        typeof Spicetify != 'undefined' &&
        Boolean(
            Spicetify.Platform?.PlaylistAPI &&
                Spicetify.Platform?.RootlistAPI &&
                Spicetify.Platform?.LocalStorageAPI &&
                Spicetify.React &&
                Spicetify.ContextMenu &&
                Spicetify.Menu &&
                Spicetify.PopupModal &&
                Spicetify.LocalStorage &&
                Spicetify.showNotification,
        )
    );
}

async function recheckTarget() {
    const before = activeTarget()?.uri;
    await checkTarget();
    if (activeTarget()?.uri != before) {
        watchDestination();
    }
}

function start() {
    if (!isReady()) {
        setTimeout(start, 100);
        return;
    }
    patchSpotify();
    listenClicks();
    injectStyles();
    observeButtons();
    checkTarget().finally(watchDestination);
    Spicetify.Platform.RootlistAPI.getEvents().addListener(
        'update',
        recheckTarget,
    );
    registerMenus();
}

start();
