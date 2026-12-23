import type { ReactElement } from 'react';
import { addAnyway, t, translate } from '../i18n/index.js';
import type { OldVersion } from '../types/index.js';
import { Cover } from './cover.js';
import { Hint, leading } from './icon.js';

type ActionsProps = {
    action: string;
    onChoose: (add: boolean) => void;
};

type ConfirmProps = {
    action: string;
    answer: (add: boolean) => void;
    text: string;
};

type ChooserProps = {
    answer: (remove: OldVersion[] | null) => void;
    text: string;
    versions: OldVersion[];
};

let dismiss: (() => void) | null = null;

function Actions({ action, onChoose }: ActionsProps) {
    const choose = (add: boolean) => {
        onChoose(add);
        Spicetify.PopupModal.hide();
    };

    return (
        <div className="att-actions">
            <Spicetify.ReactComponent.ButtonTertiary
                iconLeading={leading('x')}
                onClick={() => choose(false)}
            >
                {translate(
                    'playlist.edit-details.private-confirmation.cancel',
                    'Cancel',
                )}
            </Spicetify.ReactComponent.ButtonTertiary>
            <Spicetify.ReactComponent.ButtonPrimary
                iconLeading={leading(
                    action == t().replace ? 'repeat' : 'addToPlaylist',
                )}
                onClick={() => choose(true)}
            >
                {action}
            </Spicetify.ReactComponent.ButtonPrimary>
        </div>
    );
}

function Confirm({ action, answer, text }: ConfirmProps) {
    Spicetify.React.useEffect(() => () => answer(false), []);

    return (
        <div className="att-picker">
            <Hint icon="exclamation-circle">{text}</Hint>
            <Actions action={action} onChoose={answer} />
        </div>
    );
}

function Chooser({ answer, text, versions }: ChooserProps) {
    const all = versions.map(({ uid }) => uid);
    const [picked, setPicked] = Spicetify.React.useState(all);
    const full = picked.length == all.length;

    Spicetify.React.useEffect(() => () => answer(null), []);

    const toggle = (uid: string, on: boolean) =>
        setPicked(
            on ? [...picked, uid] : picked.filter((other) => other != uid),
        );

    return (
        <div className="att-picker">
            <Hint icon="exclamation-circle">{text}</Hint>
            <div className="att-actions">
                <Spicetify.ReactComponent.ButtonTertiary
                    buttonSize="sm"
                    iconLeading={leading(full ? 'minus' : 'check')}
                    onClick={() => setPicked(full ? [] : all)}
                >
                    {full
                        ? t().deselectAll
                        : translate(
                              'keyboard.shortcuts.description.selectAll',
                              'Select all',
                          )}
                </Spicetify.ReactComponent.ButtonTertiary>
            </div>
            <div className="att-list">
                {versions.map(({ album, name, position, uid }) => (
                    <label key={uid} className="att-row">
                        <Cover images={album?.images} />
                        <span className="att-text">
                            <span className="att-name">{name}</span>
                            <span className="att-detail">
                                {album?.name} · #{position}
                            </span>
                        </span>
                        <input
                            type="checkbox"
                            className="att-pick"
                            checked={picked.includes(uid)}
                            onChange={(event) =>
                                toggle(uid, event.target.checked)
                            }
                        />
                    </label>
                ))}
            </div>
            <Actions
                action={picked.length ? t().replace : addAnyway()}
                onChoose={(add) =>
                    answer(
                        add
                            ? versions.filter(({ uid }) => picked.includes(uid))
                            : null,
                    )
                }
            />
        </div>
    );
}

function ask<T>(
    cancelled: T,
    render: (answer: (value: T) => void) => ReactElement,
) {
    dismiss?.();
    return new Promise<T>((resolve) => {
        dismiss = () => resolve(cancelled);
        setTimeout(() =>
            Spicetify.PopupModal.display({
                title: translate(
                    'duplicate.tracks.alreadyAdded',
                    'Already added',
                ),
                content: render(resolve),
            }),
        );
    });
}

export function askToAdd(text: string, action: string) {
    return ask(false, (answer) => (
        <Confirm action={action} answer={answer} text={text} />
    ));
}

export function askWhich(playlist: string, versions: OldVersion[]) {
    return ask<OldVersion[] | null>(null, (answer) => (
        <Chooser
            answer={answer}
            text={t().pickVersions(playlist)}
            versions={versions}
        />
    ));
}
