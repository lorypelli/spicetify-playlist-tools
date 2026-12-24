import { useSelection } from '../hooks/use-selection.js';
import { useUnmount } from '../hooks/use-unmount.js';
import { addAnyway, t, translate } from '../i18n/index.js';
import type { OldVersion } from '../types/index.js';
import { Actions } from './actions.js';
import { Cover } from './cover.js';
import { Hint, leading } from './icon.js';

type ChooserProps = {
    answer: (remove: OldVersion[] | null) => void;
    text: string;
    versions: OldVersion[];
};

export function Chooser({ answer, text, versions }: ChooserProps) {
    const { full, picked, toggle, toggleAll } = useSelection(
        versions.map(({ uid }) => uid),
    );

    useUnmount(() => answer(null));

    return (
        <div className="att-picker">
            <Hint icon="exclamation-circle">{text}</Hint>
            <div className="att-actions">
                <Spicetify.ReactComponent.ButtonTertiary
                    buttonSize="sm"
                    iconLeading={leading(full ? 'minus' : 'check')}
                    onClick={toggleAll}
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
