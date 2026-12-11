import React, { useEffect, useId, useCallback, useRef } from 'react';
import type { ModalProps } from '../../components/Modal/Modal.types';
import '../../components/Modal/Modal.css';

const FOCUSABLE =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function Modal({
  children,
  isOpen = false,
  title,
  size = 'medium',
  position = 'center',
  closeOnOutsideClick = true,
  closeOnEscape = true,
  showCloseButton = true,
  className = '',
  overlayClassName = '',
  onClose,
  onOpen,
}: ModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);
  // useId() is SSR-safe: server and client render the same id, keeping the
  // dialog's accessible name intact under hydration.
  const generatedTitleId = useId();
  const titleId = `cui-modal-title-${generatedTitleId}`;

  // Handle escape key and Tab focus containment
  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    if (closeOnEscape && event.key === 'Escape' && isOpen) {
      onClose?.();
      return;
    }
    if (event.key !== 'Tab') return;
    // Keep focus inside the dialog while it is open (basic focus containment).
    const focusables = Array.from(
      modalRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []
    );
    if (focusables.length === 0) {
      event.preventDefault();
      modalRef.current?.focus();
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
  }, [closeOnEscape, isOpen, onClose]);

  // Handle outside click
  const handleOutsideClick = useCallback((event: MouseEvent) => {
    if (closeOnOutsideClick && isOpen && modalRef.current && !modalRef.current.contains(event.target as Node)) {
      onClose?.();
    }
  }, [closeOnOutsideClick, isOpen, onClose]);

  // Global listeners while open (kept separate from the focus effect so a
  // changing handler identity never triggers focus restoration mid-dialog).
  useEffect(() => {
    if (!isOpen) return;
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleOutsideClick);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [isOpen, handleKeyDown, handleOutsideClick]);

  // Scroll lock, initial focus and focus restoration, tied to open state only
  useEffect(() => {
    if (!isOpen) return;
    restoreFocusRef.current = document.activeElement as HTMLElement;
    document.body.style.overflow = 'hidden';
    // Focus the dialog container itself (tabindex="-1"): mouse users see no
    // focus ring on open, while keyboard users Tab to the close button first.
    requestAnimationFrame(() => {
      modalRef.current?.focus();
    });
    onOpen?.();
    return () => {
      document.body.style.overflow = '';
      // Restore focus to the element that had it before the dialog opened.
      restoreFocusRef.current?.focus();
      restoreFocusRef.current = null;
    };
  }, [isOpen]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!isOpen) return null;

  const overlayClasses = [
    'cui-modal-overlay',
    'cui-modal-overlay--visible',
    `cui-modal-overlay--position-${position}`,
    overlayClassName
  ].filter(Boolean).join(' ');

  const modalClasses = [
    'cui-modal',
    `cui-modal--${size}`,
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={overlayClasses}>
      <div
        className={modalClasses}
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-label={title ? undefined : 'Dialog'}
        tabIndex={-1}
      >
        {(title || showCloseButton) && (
          <div className="cui-modal-header">
            {title && <h2 id={titleId} className="cui-modal-title">{title}</h2>}
            {showCloseButton && (
              <button 
                className="cui-modal-close-button" 
                onClick={onClose}
                aria-label="Close modal"
              >
                &times;
              </button>
            )}
          </div>
        )}
        <div className="cui-modal-body">
          {children}
        </div>
      </div>
    </div>
  );
}
