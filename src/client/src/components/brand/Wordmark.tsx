import { CupMark } from './CupMark';
import './Wordmark.css';

export interface WordmarkProps {
  tone?: 'ink' | 'light';
  size?: 'md' | 'lg' | 'xl';
}

/** The Zava Brew lockup: cup mark plus the name set in the display face (Archivo). */
export function Wordmark({ tone = 'ink', size = 'md' }: WordmarkProps) {
  return (
    <span className={`zb-wordmark zb-wordmark--${tone} zb-wordmark--${size}`} role="img" aria-label="Zava Brew">
      <CupMark className="zb-wordmark__mark" />
      <span className="zb-wordmark__text zb-display" aria-hidden="true">
        Zava <em>Brew</em>
      </span>
    </span>
  );
}
