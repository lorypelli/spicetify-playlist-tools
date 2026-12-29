import plus from './plus.svg';
import styles from './styles.css?inline';
import tick from './tick.svg';

export function injectStyles() {
    document.documentElement.style.setProperty('--pt-tick', `url('${tick}')`);
    document.documentElement.style.setProperty('--pt-plus', `url('${plus}')`);
    const style = document.createElement('style');
    style.textContent = styles;
    document.head.append(style);
}
