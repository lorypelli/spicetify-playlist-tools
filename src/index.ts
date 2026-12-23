import { listenClicks } from './button/click.js';
import { observeButtons } from './button/paint.js';
import { watchTarget } from './button/watch.js';
import { patchSpotify } from './playlist/patch.js';
import { registerMenus } from './ui/menus.js';
import { injectStyles } from './ui/styles.js';

function start() {
    if (!Spicetify.Platform.RootlistAPI) {
        setTimeout(start, 100);
        return;
    }
    patchSpotify();
    listenClicks();
    injectStyles();
    observeButtons();
    watchTarget();
    registerMenus();
}

Spicetify.Events.webpackLoaded.on(start);
