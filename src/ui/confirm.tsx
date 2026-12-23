type ConfirmProps = {
    answer: (add: boolean) => void;
    text: string;
};

let dismiss: ((add: boolean) => void) | null = null;

function Confirm({ answer, text }: ConfirmProps) {
    Spicetify.React.useEffect(() => () => answer(false), []);

    const choose = (add: boolean) => {
        answer(add);
        Spicetify.PopupModal.hide();
    };

    return (
        <div className="att-picker">
            <p className="att-hint">{text}</p>
            <div className="att-actions">
                <button
                    type="button"
                    className="att-action"
                    onClick={() => choose(false)}
                >
                    Cancel
                </button>
                <button
                    type="button"
                    className="att-action att-primary"
                    onClick={() => choose(true)}
                >
                    Add anyway
                </button>
            </div>
        </div>
    );
}

export function askToAdd(text: string) {
    dismiss?.(false);
    return new Promise<boolean>((resolve) => {
        dismiss = resolve;
        // Opened after the current click, or the popup closes itself.
        setTimeout(() =>
            Spicetify.PopupModal.display({
                title: 'Already added',
                content: <Confirm answer={resolve} text={text} />,
            }),
        );
    });
}
