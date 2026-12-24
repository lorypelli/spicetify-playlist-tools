import { useUnmount } from '../hooks/use-unmount.js';
import { Actions } from './actions.js';
import { Hint } from './icon.js';

type ConfirmProps = {
    action: string;
    answer: (add: boolean) => void;
    text: string;
};

export function Confirm({ action, answer, text }: ConfirmProps) {
    useUnmount(() => answer(false));

    return (
        <div className="att-picker">
            <Hint icon="exclamation-circle">{text}</Hint>
            <Actions action={action} onChoose={answer} />
        </div>
    );
}
