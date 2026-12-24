export function useSelection(all: string[]) {
    const [picked, setPicked] = Spicetify.React.useState(all);
    const full = picked.length == all.length;

    const toggle = (id: string, on: boolean) =>
        setPicked(on ? [...picked, id] : picked.filter((other) => other != id));

    const toggleAll = () => setPicked(full ? [] : all);

    return { full, picked, toggle, toggleAll };
}
