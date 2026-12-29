import { isTrack } from '../utils/index.js';

export const ADD_BUTTON = 'button[aria-checked]:not([role="menuitemcheckbox"])';

type Props = {
    curateDefault?: unknown;
    curateUri?: unknown;
    entity?: { uri?: unknown };
    isSaveButtonVisible?: unknown;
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
