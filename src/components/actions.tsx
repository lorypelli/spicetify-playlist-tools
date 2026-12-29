import { t } from '../i18n/index.js';
import { leading } from './icon.js';

type ActionsProps = {
    action: string;
    others: boolean;
    onChoose: (add: boolean) => void;
};

export function Actions({ action, others, onChoose }: ActionsProps) {
    const choose = (add: boolean) => {
        onChoose(add);
        Spicetify.PopupModal.hide();
    };

    return (
        <div className="att-actions">
            <Spicetify.ReactComponent.ButtonTertiary
                iconLeading={leading(others ? 'check' : 'x')}
                onClick={() => choose(false)}
            >
                {others ? t().addNewOnes : t().dontAdd}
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
