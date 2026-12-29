import type { ReactElement } from 'react';
import { Chooser } from '../components/chooser.js';
import { Confirm } from '../components/confirm.js';
import { t } from '../i18n/index.js';
import type { OldVersion } from '../types/index.js';

let dismiss: (() => void) | null = null;

function ask<T>(
    cancelled: T,
    render: (answer: (value: T) => void) => ReactElement,
) {
    dismiss?.();
    return new Promise<T>((resolve) => {
        dismiss = () => resolve(cancelled);
        setTimeout(() =>
            Spicetify.PopupModal.display({
                title: t().alreadyAdded,
                content: render(resolve),
            }),
        );
    });
}

export function askToAdd(text: string, action: string, others = false) {
    return ask(false, (answer) => (
        <Confirm action={action} answer={answer} others={others} text={text} />
    ));
}

export function askWhich(
    playlist: string,
    versions: OldVersion[],
    others: boolean,
) {
    return ask<OldVersion[] | null>(null, (answer) => (
        <Chooser
            answer={answer}
            others={others}
            text={t().pickVersions(playlist)}
            versions={versions}
        />
    ));
}
