export function useSearch<T extends { name: string }>(items: T[]) {
    const [query, setQuery] = Spicetify.React.useState('');
    const needle = query.trim().toLocaleLowerCase();
    const visible = items.filter((item) =>
        item.name.toLocaleLowerCase().includes(needle),
    );

    return { needle, query, setQuery, visible };
}
