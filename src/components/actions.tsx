import { t, translate } from '../i18n/index.js';
import { leading } from './icon.js';

type ActionsProps = {
    action: string;
    onChoose: (add: boolean) => void;
};

export function Actions({ action, onChoose }: ActionsProps) {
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
