import { isTrack } from '../utils/index.js';

type Props = {
    curateDefault?: unknown;
    curateUri?: unknown;
    entity?: { uri?: unknown };
    handleContextMenu?: (event: unknown) => void;
    isSaveButtonVisible?: unknown;
    onChangesSaved?: unknown;
    uri?: unknown;
};

type Fiber = {
    memoizedProps?: Props;
    return?: Fiber | null;
};

function propsFrom(
    fiber: Fiber | null | undefined,
    depth: number,
): (Props | undefined)[] {
    return fiber && depth
        ? [fiber.memoizedProps, ...propsFrom(fiber.return, depth - 1)]
        : [];
}

function propsAround(button: Element) {
    const entry = Object.entries(button).find(([key]) =>
        key.startsWith('__reactFiber$'),
    );
    return propsFrom(entry?.[1], 40);
}

export function songOfAddButton(button: Element) {
    const props = propsAround(button).find(
        (props) =>
            typeof props?.curateUri == 'function' ||
            typeof props?.curateDefault == 'function' ||
            props?.isSaveButtonVisible,
    );
    const uri = props?.entity?.uri || props?.uri;
    return isTrack(uri) ? uri : null;
}

export function isSearchButton(button: Element) {
    return propsAround(button).some((props) => props?.isSaveButtonVisible);
}

export function openPlaylistPopup(button: Element, event: MouseEvent) {
    const chain = propsAround(button);
    const from = chain.findIndex(
        (props) => typeof props?.handleContextMenu == 'function',
    );
    const open = chain[from]?.handleContextMenu;
    const savable = chain
        .slice(from)
        .some((props) => typeof props?.onChangesSaved == 'function');
    if (!open || !savable) {
        return;
    }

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
}
