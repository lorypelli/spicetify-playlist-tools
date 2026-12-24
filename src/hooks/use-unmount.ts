export function useUnmount(callback: () => void) {
    Spicetify.React.useEffect(() => callback, []);
}
