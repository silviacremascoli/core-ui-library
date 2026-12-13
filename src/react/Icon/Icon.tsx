import React, { useEffect, useState } from 'react';
import type { IconProps } from '../../components/Icon/Icon.types';
import { resolveIconMarkupAsync, resolveIconMarkupSyncIfLoaded } from '../../components/Icon/Icon.lazy';
import '../../components/Icon/Icon.css';

export function Icon({
  icon,
  size = 'md',
  color,
  asLink = false,
  href = '#',
  target = '_blank',
  rel = 'noopener noreferrer',
  className = '',
  ariaLabel,
  ariaHidden = false,
  aria = {},
  onClick,
  ...props
}: IconProps & React.HTMLAttributes<HTMLElement>) {
  const classNames = [
    'cui-icon',
    `cui-icon--${size}`,
    color ? `cui-icon--color-${color}` : '',
    asLink ? 'cui-icon--link' : '',
    className
  ].filter(Boolean).join(' ');

  // The icon registry is loaded lazily in a separate chunk, so the markup
  // resolves asynchronously and the icon renders as soon as it arrives.
  // In SSR the registry is preloaded, so the first icon resolves
  // synchronously; in the browser the lazy chunk arrives on first use.
  const [iconMarkup, setIconMarkup] = useState<string | undefined>(() =>
    resolveIconMarkupSyncIfLoaded(icon)
  );

  useEffect(() => {
    let cancelled = false;
    resolveIconMarkupAsync(icon)
      .then((markup) => {
        if (!cancelled) setIconMarkup(markup);
      })
      .catch(() => {
        // Registry unavailable; the icon renders as an empty span.
      });
    return () => {
      cancelled = true;
    };
  }, [icon]);

  const commonProps = {
    className: classNames,
    'aria-label': ariaLabel,
    'aria-hidden': ariaHidden,
    onClick,
    ...aria,
    ...props
  };

  if (asLink) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        role={!ariaLabel && !iconMarkup ? 'img' : undefined}
        {...commonProps}
      >
        {iconMarkup && <span dangerouslySetInnerHTML={{ __html: iconMarkup }} />}
      </a>
    );
  }

  return (
    <span {...commonProps}>
      {iconMarkup && <span dangerouslySetInnerHTML={{ __html: iconMarkup }} />}
    </span>
  );
}
