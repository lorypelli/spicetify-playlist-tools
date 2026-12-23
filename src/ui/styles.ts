import styles from './styles.css?inline';
import tick from './tick.svg';

export function injectStyles() {
    document.documentElement.style.setProperty('--att-tick', `url('${tick}')`);
    const style = document.createElement('style');
    style.textContent = styles;
    document.head.append(style);
}
