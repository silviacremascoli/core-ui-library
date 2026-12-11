import React from 'react';
import type { CardProps } from '../../components/Card/Card.types';
import '../../components/Card/Card.css';

export function Card({
  children,
  size = 'medium',
  variant = 'default',
  padding,
  interactive = false,
  onClick,
  onKeyDown,
  className = '',
  ...props
}: CardProps & React.HTMLAttributes<HTMLDivElement>) {
  const classNames = [
    'cui-card',
    `cui-card--${variant}`,
    padding ? `cui-card--padding-${padding}` : `cui-card--${size}`,
    interactive ? 'cui-card--interactive' : '',
    className
  ].filter(Boolean).join(' ');

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    // Interactive cards expose role="button", so they must be operable with
    // the keyboard: Enter and Space trigger the click action.
    if (interactive && onClick && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      onClick(event as unknown as React.MouseEvent<HTMLDivElement>);
    }
  };

  return (
    <div
      className={classNames}
      onClick={onClick}
      onKeyDown={interactive && onClick ? handleKeyDown : onKeyDown}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      {...props}
    >
      {children}
    </div>
  );
}