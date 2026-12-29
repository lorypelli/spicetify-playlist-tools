import { t } from '../i18n/index.js';
import { activeTarget } from '../playlist/target.js';
import { getSettings } from '../settings/index.js';
import { cachedSong, loadSongs } from '../track/metadata.js';
import type { Playlist, Settings } from '../types/index.js';
import { isSearchButton, songOfAddButton } from './fiber.js';
import { saved } from './saved.js';

let painting = false;

function stateOf(
    button: HTMLButtonElement,
    settings: Settings,
    target: Playlist | null,
    unknown: Set<string>,
) {
    if (button.getAttribute('aria-checked') != 'false') {
        return;
    }
    const uri = songOfAddButton(button);
    if (!uri) {
        return;
    }
    if (target && saved.has(uri)) {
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
    return target ? 'ready' : undefined;
}

function paint() {
    const settings = getSettings();
    const target = activeTarget();
    const unknown = new Set<string>();
    document
        .querySelectorAll<HTMLButtonElement>('button[aria-checked]')
        .forEach((button) => {
            const state = stateOf(button, settings, target, unknown);
            if (button.dataset.addToTop == state) {
                return;
            }
            if (state) {
                button.dataset.addToTop = state;
            } else {
                delete button.dataset.addToTop;
            }
        });
    if (unknown.size) {
        loadSongs([...unknown]).then(schedulePaint);
    }
}

function tooltipFor(button: HTMLButtonElement) {
    const state = button.dataset.addToTop;
    const name = activeTarget()?.name || t().likedSongs;
    if (state == 'added' && isSearchButton(button)) {
        return t().removeFrom(name);
    }
    if (state == 'added') {
        return t().addToPlaylist;
    }
    if (state == 'duplicate') {
        return t().duplicate(name);
    }
    return t().addTo(name);
}

function relabelTooltip() {
    const button = document.querySelector<HTMLButtonElement>(
        'button[data-add-to-top]:hover, button[data-add-to-top]:focus-visible',
    );
    if (!button) {
        return;
    }
    const text = tooltipFor(button);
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
