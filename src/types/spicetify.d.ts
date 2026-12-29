import type * as ReactTypes from 'react';
import type {
    LibraryItem,
    Playlist,
    PlaylistTrack,
    Position,
} from './index.js';

type PlaylistEvents = {
    addListener(
        name: string,
        callback: (event: { data?: { uri?: string } }) => void,
        options?: { uri: string },
    ): unknown;
    removeListener?(name: string, callback: unknown): void;
};

type DecoratedTrack = {
    artists?: { items?: { profile?: { name?: string } }[] };
    duration?: { totalMilliseconds?: number };
    name?: string;
    trackDuration?: { totalMilliseconds?: number };
    uri?: string;
};

declare global {
    namespace Spicetify {
        const React: typeof ReactTypes;
        export import JSX = ReactTypes.JSX;

        const Platform: {
            CurationAPI?: {
                curateItems?: (
                    item: string,
                    add?: string[],
                    remove?: string[],
                    ...rest: unknown[]
                ) => Promise<unknown>;
            };
            PlaylistAPI: {
                add(
                    playlist: string,
                    uris: string[],
                    location?: Position,
                    ...rest: unknown[]
                ): Promise<unknown>;
                getContents(uri: string): Promise<{ items: PlaylistTrack[] }>;
                getEvents?(): PlaylistEvents | undefined;
                move(
                    playlist: string,
                    tracks: Pick<PlaylistTrack, 'uid' | 'uri'>[],
                    location: Position,
                ): Promise<unknown>;
                getMetadata(
                    uri: string,
                ): Promise<{ name: string; images?: { url: string }[] }>;
                remove(
                    playlist: string,
                    tracks: Pick<PlaylistTrack, 'uid' | 'uri'>[],
                ): Promise<unknown>;
            };
            LibraryAPI?: {
                add(options: {
                    uris: string[];
                    silent: boolean;
                }): Promise<unknown>;
                remove(options: {
                    uris: string[];
                    silent: boolean;
                }): Promise<unknown>;
                getEvents?(): PlaylistEvents | undefined;
                getTracks?(options: {
                    limit: number;
                }): Promise<{ items: PlaylistTrack[] }>;
            };
            RootlistAPI: {
                getContents(): Promise<{ items: LibraryItem[] }>;
                getEvents(): {
                    addListener(name: 'update', callback: () => void): void;
                };
            };
            LocalStorageAPI: {
                getItem(key: string): Partial<Playlist> | null;
                setItem(key: string, value: Playlist): void;
            };
        };

        const Events: {
            webpackLoaded: { on(callback: () => void): void };
        };

        const GraphQL: {
            Definitions: Record<string, unknown>;
            Request(
                definition: unknown,
                variables: Record<string, unknown>,
            ): Promise<{
                data?: { tracks?: DecoratedTrack[] };
                errors?: unknown[];
            }>;
        };

        const LocalStorage: {
            get(key: string): string | null;
            set(key: string, value: string): void;
        };

        const Locale:
            | {
                  get(key: string, ...args: string[]): string;
                  getLocale?(): string;
              }
            | undefined;

        const ContextMenu: {
            Item: new (
                name: string,
                onClick: (uris: string[]) => void,
                shouldAdd: (uris: string[]) => boolean,
                icon?: string,
            ) => { icon: string; name: string; register(): void };
        };

        const Menu: {
            Item: new (
                name: string,
                isEnabled: boolean,
                onClick: () => void,
                icon?: string,
            ) => { register(): void };
        };

        namespace ReactComponent {
            const Snackbar: {
                simpleLayout: import('react').FunctionComponent<{
                    center: import('react').ReactNode;
                    leading: import('react').ReactNode;
                }>;
                wrapper: import('react').FunctionComponent<{
                    children: import('react').ReactNode;
                }>;
            };
            const TextComponent: import('react').FunctionComponent<{
                children: import('react').ReactNode;
                semanticColor: string;
                variant: string;
            }>;

            type ButtonProps = {
                buttonSize?: 'sm' | 'md' | 'lg';
                children: import('react').ReactNode;
                iconLeading?: import('react').FunctionComponent;
                onClick: () => void;
            };

            const ButtonPrimary: import('react').FunctionComponent<ButtonProps>;
            const ButtonTertiary: import('react').FunctionComponent<ButtonProps>;
            const Toggle: import('react').FunctionComponent<{
                disabled?: boolean;
                id: string;
                onSelected: (value: boolean) => void;
                value: boolean;
            }>;
        }

        const PopupModal: {
            display(options: {
                content: import('react').ReactElement;
                title: string;
            }): void;
            hide(): void;
        };

        const SVGIcons: Record<string, string>;

        const Snackbar: {
            enqueueSnackbar(
                message: string,
                options:
                    | { variant: 'warning' | 'error' }
                    | {
                          variant: 'headless';
                          children: import('react').ReactElement;
                      },
            ): void;
        };
    }
}
