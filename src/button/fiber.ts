import { isTrack } from '../utils/index.js';

type Props = {
    curateDefault?: unknown;
    curateUri?: unknown;
    handleContextMenu?: (event: unknown) => void;
    onChangesSaved?: unknown;
    uri?: unknown;
};

type Fiber = {
    memoizedProps?: Props;
    return?: Fiber | null;
};

function* propsAround(button: Element) {
    const entry = Object.entries(button).find(([key]) =>
        key.startsWith('__reactFiber$'),
    );
    let fiber: Fiber | null | undefined = entry?.[1];
    for (let depth = 0; fiber && depth < 40; depth++, fiber = fiber.return) {
        yield fiber.memoizedProps;
    }
}

export function songOfAddButton(button: Element) {
    for (const props of propsAround(button)) {
        if (
            typeof props?.curateUri == 'function' ||
            typeof props?.curateDefault == 'function'
        ) {
            return isTrack(props.uri) ? props.uri : null;
        }
    }
    return null;
}

export function openPlaylistPopup(button: Element, event: MouseEvent) {
    let open: ((event: unknown) => void) | null = null;
    for (const props of propsAround(button)) {
        if (!open && typeof props?.handleContextMenu == 'function') {
            open = props.handleContextMenu;
        }
        if (open && typeof props?.onChangesSaved == 'function') {
            open({
                preventDefault() {},
                stopPropagation() {},
                persist() {},
                target: button,
                currentTarget: button,
                clientX: event.clientX,
                clientY: event.clientY,
                nativeEvent: event,
            });
            return true;
        }
    }
    return false;
}
