export function useAutoFocus<T extends HTMLElement>() {
    const ref = Spicetify.React.useRef<T>(null);

    Spicetify.React.useEffect(() => {
        requestAnimationFrame(() => ref.current?.focus());
    }, []);

    return ref;
}
