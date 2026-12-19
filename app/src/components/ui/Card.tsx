import type { HTMLAttributes } from 'react';
import './Card.css';

export interface CardProps extends HTMLAttributes<HTMLElement> {
  as?: 'article' | 'section' | 'div' | 'li';
  interactive?: boolean;
}

export function Card({ as: Tag = 'article', interactive = false, className, ...rest }: CardProps) {
  const classes = ['zb-card'];
  if (interactive) classes.push('zb-card--interactive');
  if (className) classes.push(className);
  return <Tag className={classes.join(' ')} {...rest} />;
}
