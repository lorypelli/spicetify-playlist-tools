import { useUnmount } from '../hooks/use-unmount.js';
import { Actions } from './actions.js';
import { Hint } from './icon.js';

type ConfirmProps = {
    action: string;
    answer: (add: boolean) => void;
    others: boolean;
    text: string;
};

export function Confirm({ action, answer, others, text }: ConfirmProps) {
    useUnmount(() => answer(false));

    return (
        <div className="att-picker">
            <Hint icon="exclamation-circle">{text}</Hint>
            <Actions action={action} others={others} onChoose={answer} />
        </div>
    );
}
