import { addToTopOf } from '../playlist/add.js';
import { getTarget } from '../playlist/target.js';
import { openPlaylistPopup, songOfAddButton } from './fiber.js';
import { saved } from './saved.js';

function onClick(event: MouseEvent) {
    const target = getTarget();
    if (!target) {
        return;
    }

    const button = (event.target as Element).closest?.(
        'button[aria-checked="false"]',
    );
    const uri = button && songOfAddButton(button);
    if (!button || !uri) {
        return;
    }

    event.preventDefault();
    event.stopImmediatePropagation();

    if (!saved.has(uri)) {
        addToTopOf(target, [uri]);
    } else if (!openPlaylistPopup(button, event)) {
        Spicetify.showNotification('Could not open the playlist menu', true);
    }
}

export function listenClicks() {
    window.addEventListener('click', onClick, true);
}
