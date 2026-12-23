import type { ReactNode } from 'react';

export function SpotifyIcon({ name }: { name: string }) {
    return (
        <svg
            className="att-icon"
            viewBox="0 0 16 16"
            width="16"
            height="16"
            fill="currentColor"
            aria-hidden="true"
            dangerouslySetInnerHTML={{ __html: Spicetify.SVGIcons[name] }}
        />
    );
}

export function leading(name: string) {
    return () => <SpotifyIcon name={name} />;
}

export function Hint({
    children,
    icon,
}: {
    children: ReactNode;
    icon: string;
}) {
    return (
        <p className="att-hint">
            <SpotifyIcon name={icon} />
            <span>{children}</span>
        </p>
    );
}
