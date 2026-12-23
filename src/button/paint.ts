import { getTarget } from '../playlist/target.js';
import { translate } from '../utils/index.js';
import { songOfAddButton } from './fiber.js';
import { saved } from './saved.js';

let painting = false;

// Marks each + button; the style sheet does the drawing.
function paint() {
    const active = Boolean(getTarget());
    for (const button of document.querySelectorAll<HTMLButtonElement>(
        'button[aria-checked]',
    )) {
        const uri =
            active &&
            button.getAttribute('aria-checked') == 'false' &&
            songOfAddButton(button);
        const state = uri ? (saved.has(uri) ? 'added' : 'ready') : undefined;
        if (button.dataset.addToTop == state) {
            continue;
        }
        if (state) {
            button.dataset.addToTop = state;
        } else {
            delete button.dataset.addToTop;
        }
    }
}

// Spotify's tooltip says "Liked Songs"; replace its text for our buttons.
function relabelTooltip() {
    const button = document.querySelector<HTMLButtonElement>(
        'button[data-add-to-top]:hover, button[data-add-to-top]:focus-visible',
    );
    if (!button) {
        return;
    }
    const name = getTarget()?.name;
    const text =
        button.dataset.addToTop == 'added'
            ? translate('contextmenu.add-to-playlist', 'Add to playlist')
            : translate(
                  'web-player.assisted-curation.add-button.add-to-named',
                  `Add to ${name}`,
                  name,
              );
    for (const tooltip of document.querySelectorAll('[role="tooltip"]')) {
        const node = tooltip.firstChild;
        if (
            node?.nodeType == Node.TEXT_NODE &&
            node.nodeValue == button.getAttribute('aria-label')
        ) {
            node.nodeValue = text;
        }
    }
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
