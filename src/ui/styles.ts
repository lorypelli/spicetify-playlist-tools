const tick = encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'><path fill-rule='evenodd' d='M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0zM3.5 8.2l1.2-1.2 2.1 2.1 4.5-4.5 1.2 1.2-5.7 5.7z'/></svg>",
);

const tickMask = `
    mask: url("data:image/svg+xml,${tick}") center / contain no-repeat;
    -webkit-mask: url("data:image/svg+xml,${tick}") center / contain no-repeat;
`;

const buttonStyles = `
    button:is([data-add-to-top="added"], [data-add-to-top="duplicate"]) { opacity: 1 !important; position: relative; }
    button:is([data-add-to-top="added"], [data-add-to-top="duplicate"]) > * { visibility: hidden; }
    button:is([data-add-to-top="added"], [data-add-to-top="duplicate"])::after {
        content: "";
        position: absolute;
        inset: 0;
        margin: auto;
        width: 16px;
        height: 16px;
        background-color: var(--spice-button, #1ed760);
        ${tickMask}
    }
    button[data-add-to-top="duplicate"]::after { background-color: var(--spice-subtext, #b3b3b3); }
`;

const pickerStyles = `
    .att-picker { display: flex; flex-direction: column; gap: 12px; }
    .att-hint { margin: 0; color: var(--spice-subtext, #b3b3b3); font-size: 0.875rem; }
    .att-search {
        box-sizing: border-box; width: 100%; height: 40px; flex: 0 0 auto; padding: 0 12px;
        border: 1px solid transparent; border-radius: 4px; color: var(--spice-text, #fff);
        background: rgba(var(--spice-rgb-selected-row, 255, 255, 255), 0.1);
    }
    .att-search:focus { border-color: var(--spice-subtext, #b3b3b3); outline: none; }
    .att-list { display: flex; flex-direction: column; gap: 2px; max-height: 50vh; overflow-y: auto; margin: 0 -8px; }
    .att-row {
        display: flex; flex: 0 0 auto; align-items: center; gap: 12px; width: 100%; padding: 8px;
        border: 0; border-radius: 6px; background: transparent; color: var(--spice-text, #fff);
        text-align: left; cursor: pointer; transition: background-color 0.15s;
    }
    .att-row:hover, .att-row:focus-visible { background: rgba(var(--spice-rgb-selected-row, 255, 255, 255), 0.1); }
    .att-row:focus-visible { outline: 2px solid var(--spice-text, #fff); outline-offset: -2px; }
    .att-row[aria-current] .att-name { color: var(--spice-button, #1ed760); }
    .att-cover {
        position: relative; display: flex; flex: 0 0 48px; align-items: center; justify-content: center;
        height: 48px; border-radius: 4px; overflow: hidden;
        background: var(--spice-card, #282828); color: var(--spice-subtext, #b3b3b3);
    }
    .att-cover img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
    .att-text { display: flex; flex: 1; flex-direction: column; gap: 2px; min-width: 0; }
    .att-name, .att-detail { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .att-name { font-size: 1rem; }
    .att-detail { color: var(--spice-subtext, #b3b3b3); font-size: 0.8125rem; }
    .att-all {
        align-self: flex-end; border: 0; padding: 0; background: transparent;
        color: var(--spice-subtext, #b3b3b3); font-size: 0.875rem; font-weight: 700; cursor: pointer;
    }
    .att-all:hover { color: var(--spice-text, #fff); }
    .att-all:focus-visible { outline: 2px solid var(--spice-text, #fff); outline-offset: 2px; }
    .att-pick {
        flex: 0 0 18px; width: 18px; height: 18px; margin: 0; margin-inline-end: 4px;
        accent-color: var(--spice-button, #1ed760); cursor: pointer;
    }
    .att-check {
        flex: 0 0 16px; height: 16px; margin-inline-end: 4px; background-color: var(--spice-button, #1ed760);
        ${tickMask}
    }
    .att-actions { display: flex; justify-content: flex-end; gap: 8px; }
    .att-action {
        border: 0; border-radius: 500px; padding: 8px 24px; background: transparent;
        color: var(--spice-text, #fff); font-weight: 700; cursor: pointer;
    }
    .att-primary { background: var(--spice-button, #1ed760); color: #000; }
    .att-action:focus-visible { outline: 2px solid var(--spice-text, #fff); outline-offset: 2px; }
    .att-row:disabled { opacity: 0.4; cursor: default; background: transparent; }
    .att-picker > .att-row { margin: 0 -8px; width: calc(100% + 16px); }
    .att-change { color: var(--spice-subtext, #b3b3b3); font-size: 0.875rem; font-weight: 700; }
    .att-options { display: flex; flex-direction: column; gap: 16px; }
    .att-option { display: flex; align-items: center; gap: 16px; cursor: pointer; }
    .att-option .att-name, .att-option .att-detail { white-space: normal; }
    .att-switch {
        appearance: none; position: relative; flex: 0 0 42px; height: 24px; margin: 0; border-radius: 12px;
        background: rgba(var(--spice-rgb-selected-row, 255, 255, 255), 0.3); cursor: pointer;
        transition: background-color 0.15s;
    }
    .att-switch::after {
        content: ""; position: absolute; top: 2px; left: 2px; width: 20px; height: 20px;
        border-radius: 50%; background: #fff; transition: transform 0.15s;
    }
    .att-switch:checked { background: var(--spice-button, #1ed760); }
    .att-switch:checked::after { transform: translateX(18px); }
    .att-switch:focus-visible { outline: 2px solid var(--spice-text, #fff); outline-offset: 2px; }
    .att-switch:disabled { opacity: 0.4; cursor: default; }
`;

export function injectStyles() {
    const style = document.createElement('style');
    style.textContent = buttonStyles + pickerStyles;
    document.head.append(style);
}
