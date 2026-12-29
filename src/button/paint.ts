import { t } from '../i18n/index.js';
import { activeTarget } from '../playlist/target.js';
import { getSettings } from '../settings/index.js';
import { cachedSong, loadSongs } from '../track/metadata.js';
import type { Settings } from '../types/index.js';
import { ADD_BUTTON, songOfAddButton } from './fiber.js';
import { saved } from './saved.js';

let painting = false;

function stateOf(
    button: HTMLButtonElement,
    settings: Settings,
    unknown: Set<string>,
) {
    const uri = songOfAddButton(button);
    if (!uri) {
        return;
    }
    if (saved.has(uri)) {
        return 'added';
    }
    if (settings.duplicates) {
        const song = cachedSong(uri);
        if (typeof song == 'undefined') {
            unknown.add(uri);
        } else if (saved.hasOtherVersion(uri, song)) {
            return 'duplicate';
        }
    }
    return 'ready';
}

function paint() {
    const settings = getSettings();
    const unknown = new Set<string>();
    document
        .querySelectorAll<HTMLButtonElement>(ADD_BUTTON)
        .forEach((button) => {
            const state = stateOf(button, settings, unknown);
            if (button.dataset.playlistTools == state) {
                return;
            }
            if (state) {
                button.dataset.playlistTools = state;
            } else {
                delete button.dataset.playlistTools;
            }
        });
    if (unknown.size) {
        loadSongs([...unknown]).then(schedulePaint);
    }
}

function tooltipFor(state: string | undefined) {
    const name = activeTarget()?.name || t().likedSongs;
    if (state == 'added') {
        return t().removeFrom(name);
    }
    if (state == 'duplicate') {
        return t().duplicate(name);
    }
    return t().addTo(name);
}

function relabelTooltip() {
    const button = document.querySelector<HTMLButtonElement>(
        'button[data-playlist-tools]:hover, button[data-playlist-tools]:focus-visible',
    );
    if (!button) {
        return;
    }
    const text = tooltipFor(button.dataset.playlistTools);
    document.querySelectorAll('[role="tooltip"]').forEach((tooltip) => {
        const node = tooltip.firstChild;
        if (
            node?.nodeType == Node.TEXT_NODE &&
            node.nodeValue == button.getAttribute('aria-label')
        ) {
            node.nodeValue = text;
        }
    });
}

export function schedulePaint() {
    if (painting) {
        return;
    }
    painting = true;
    requestAnimationFrame(() => {
        painting = false;
        paint();
        relabelTooltip();
    });
}

export function observeButtons() {
    new MutationObserver(() => {
        relabelTooltip();
        schedulePaint();
    }).observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['aria-checked', 'aria-label'],
    });
}
