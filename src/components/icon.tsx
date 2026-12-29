import type { ReactNode } from 'react';

export function SpotifyIcon({ name }: { name: string }) {
    return (
        <svg
            className="pt-icon"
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
        <p className="pt-hint">
            <SpotifyIcon name={icon} />
            <span>{children}</span>
        </p>
    );
}
