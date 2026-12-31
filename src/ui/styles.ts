import styles from './styles.css?inline';

function iconUrl(name: string) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 15 15">${Spicetify.SVGIcons[name]}</svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

export function injectStyles() {
    const root = document.documentElement.style;
    root.setProperty('--pt-tick', iconUrl('check-alt-fill'));
    root.setProperty('--pt-plus', iconUrl('plus-alt'));
    const style = document.createElement('style');
    style.textContent = styles;
    document.head.append(style);
}
