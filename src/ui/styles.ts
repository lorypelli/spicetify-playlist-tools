import styles from './styles.css?inline';
import tick from './tick.svg';

const tickUrl = `url("data:image/svg+xml,${encodeURIComponent(tick)}")`;

export function injectStyles() {
    document.documentElement.style.setProperty('--att-tick', tickUrl);
    const style = document.createElement('style');
    style.textContent = styles;
    document.head.append(style);
}
