const EVENTS = ['mousedown', 'focusin'];

function hold(event: Event) {
    event.stopPropagation();
}

export function useHoldEvents() {
    Spicetify.React.useEffect(() => {
        const modal = document.querySelector('generic-modal');
        EVENTS.map((name) => modal?.addEventListener(name, hold));
        return () => {
            EVENTS.map((name) => modal?.removeEventListener(name, hold));
        };
    }, []);
}
