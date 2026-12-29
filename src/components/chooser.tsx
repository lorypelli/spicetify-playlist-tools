import { useHoldEvents } from '../hooks/use-hold-events.js';
import { useSelection } from '../hooks/use-selection.js';
import { useUnmount } from '../hooks/use-unmount.js';
import { t } from '../i18n/index.js';
import type { OldVersion } from '../types/index.js';
import { Actions } from './actions.js';
import { Cover } from './cover.js';
import { Hint, leading } from './icon.js';

type ChooserProps = {
    answer: (remove: OldVersion[] | null) => void;
    others: boolean;
    text: string;
    versions: OldVersion[];
};

export function Chooser({ answer, others, text, versions }: ChooserProps) {
    const { full, picked, toggle, toggleAll } = useSelection(
        versions.map(({ uid }) => uid),
    );

    useHoldEvents();
    useUnmount(() => answer(null));

    return (
        <div className="pt-picker">
            <Hint icon="exclamation-circle">{text}</Hint>
            <div className="pt-actions">
                <Spicetify.ReactComponent.ButtonTertiary
                    buttonSize="sm"
                    iconLeading={leading(full ? 'minus' : 'check')}
                    onClick={toggleAll}
                >
                    {full ? t().deselectAll : t().selectAll}
                </Spicetify.ReactComponent.ButtonTertiary>
            </div>
            <div className="pt-list">
                {versions.map(({ album, name, position, uid }) => (
                    <label key={uid} className="pt-row">
                        <Cover images={album?.images} />
                        <span className="pt-text">
                            <span className="pt-name">{name}</span>
                            <span className="pt-detail">
                                {album?.name} · #{position}
                            </span>
                        </span>
                        <input
                            type="checkbox"
                            className="pt-pick"
                            checked={picked.includes(uid)}
                            onChange={(event) =>
                                toggle(uid, event.target.checked)
                            }
                        />
                    </label>
                ))}
            </div>
            <Actions
                action={picked.length ? t().replace : t().addAnyway}
                others={others}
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
