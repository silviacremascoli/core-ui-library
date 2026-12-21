import React, { useEffect, useRef, useState, useCallback } from 'react';
import type { ImageProps } from '../../components/Image/Image.types';
import { Icon } from '../Icon/Icon';
import '../../components/Image/Image.css';

const FOCUSABLE =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function Image({
  src,
  alt,
  width,
  height,
  fit = 'cover',
  radius = 'md',
  loading = 'lazy',
  fetchPriority,
  srcSet,
  sizes,
  decoding = 'async',
  lightbox = false,
  lightboxSrc,
  lightboxIconSize = 'xl',
  className = '',
  ...props
}: ImageProps & React.ImgHTMLAttributes<HTMLImageElement>) {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  const classNames = [
    'cui-image',
    `cui-image--fit-${fit}`,
    `cui-image--radius-${radius}`,
    className
  ].filter(Boolean).join(' ');

  const openLightbox = useCallback(() => setIsLightboxOpen(true), []);
  const closeLightbox = useCallback(() => setIsLightboxOpen(false), []);

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    if (!isLightboxOpen) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeLightbox();
      return;
    }
    if (event.key !== 'Tab') return;
    const focusables = Array.from(
      lightboxRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []
    );
    if (focusables.length === 0) {
      event.preventDefault();
      lightboxRef.current?.focus();
      return;
    }
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }, [isLightboxOpen, closeLightbox]);

  const handleOutsideClick = useCallback((event: MouseEvent) => {
    if (
      isLightboxOpen &&
      lightboxRef.current &&
      !lightboxRef.current.contains(event.target as Node)
    ) {
      closeLightbox();
    }
  }, [isLightboxOpen, closeLightbox]);

  useEffect(() => {
    if (!isLightboxOpen) return;
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleOutsideClick);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [isLightboxOpen, handleKeyDown, handleOutsideClick]);

  useEffect(() => {
    if (!isLightboxOpen) return;
    restoreFocusRef.current = document.activeElement as HTMLElement;
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
      void lightboxRef.current?.offsetWidth;
      closeButtonRef.current?.focus();
    });
    return () => {
      document.body.style.overflow = '';
      restoreFocusRef.current?.focus();
      restoreFocusRef.current = null;
    };
  }, [isLightboxOpen]);

  const img = (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      fetchPriority={fetchPriority}
      srcSet={srcSet}
      sizes={sizes}
      decoding={decoding}
      className={classNames}
      {...props}
    />
  );

  if (!lightbox) return img;

  return (
    <>
      <span className="cui-image-lightbox">
        <button
          type="button"
          className="cui-image-lightbox-trigger"
          aria-label={`Preview image: ${alt}`}
          aria-haspopup="dialog"
          onClick={openLightbox}
        >
          {img}
        </button>
      </span>
      {isLightboxOpen && (
        <div className="cui-lightbox-overlay cui-lightbox-overlay--visible">
          <div
            className="cui-lightbox"
            ref={lightboxRef}
            role="dialog"
            aria-modal="true"
            aria-label={alt}
            tabIndex={-1}
          >
            <button
              type="button"
              ref={closeButtonRef}
              className="cui-lightbox__close"
              onClick={closeLightbox}
              aria-label="Close image preview"
            >
              <Icon icon="xmark" size={lightboxIconSize} ariaHidden />
            </button>
            <img
              src={lightboxSrc ?? src}
              alt={alt}
              className="cui-lightbox__image"
            />
          </div>
        </div>
      )}
    </>
  );
}
