import { addToTopOf } from '../playlist/add.js';
import { getTarget } from '../playlist/target.js';
import { openPlaylistPopup, songOfAddButton } from './fiber.js';
import { saved } from './saved.js';

function onClick(event: MouseEvent) {
    const target = getTarget();
    if (!target) {
        return;
    }

    // Only the "+" state. A ticked button keeps Spotify's own menu.
    const button = (event.target as Element).closest?.(
        'button[aria-checked="false"]',
    );
    const uri = button && songOfAddButton(button);
    if (!button || !uri) {
        return;
    }

    event.preventDefault();
    event.stopImmediatePropagation();

    // First click adds. On the tick, show Spotify's own popup.
    if (!saved.has(uri)) {
        addToTopOf(target, [uri]);
    } else if (!openPlaylistPopup(button, event)) {
        Spicetify.showNotification('Could not open the playlist menu', true);
    }
}

// Capture phase on window runs before Spotify's own click handler.
export function listenClicks() {
    window.addEventListener('click', onClick, true);
}
