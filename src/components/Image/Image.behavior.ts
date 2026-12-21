// Behavior for the Image lightbox rendered via Twig/HTML (no framework).
// Provides the same accessibility behavior as the React/Vue adapters:
// dialog semantics come from the template (role="dialog", aria-modal,
// aria-label); this script adds open/close actions, focus management,
// Escape closing, backdrop-click closing and scroll lock.

const FOCUSABLE =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export interface ImageLightboxOptions {
  /** Called after the lightbox opens. */
  onOpen?: () => void;
  /** Called after the lightbox closes. */
  onClose?: () => void;
  /** Close on Escape (default true). */
  closeOnEscape?: boolean;
  /** Close when clicking the overlay outside the dialog (default true). */
  closeOnOutsideClick?: boolean;
}

let activeOverlay: HTMLElement | null = null;
let activeOptions: ImageLightboxOptions = {};
let previouslyFocused: HTMLElement | null = null;

const findDialog = (overlay: HTMLElement) =>
  overlay.querySelector<HTMLElement>('.cui-lightbox');

function openOverlay(overlay: HTMLElement, options: ImageLightboxOptions): void {
  const dialog = findDialog(overlay);
  if (!dialog) return;
  activeOverlay = overlay;
  activeOptions = options;
  previouslyFocused = document.activeElement as HTMLElement;
  overlay.hidden = false;
  overlay.classList.add('cui-lightbox-overlay--visible');
  document.body.style.overflow = 'hidden';

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      const closeButton = overlay.querySelector<HTMLElement>('.cui-lightbox__close');
      (closeButton ?? dialog).focus();
    });
  });
  options.onOpen?.();
}

function closeOverlay(overlay: HTMLElement): void {
  overlay.hidden = true;
  overlay.classList.remove('cui-lightbox-overlay--visible');
  document.body.style.overflow = '';
  previouslyFocused?.focus();
  previouslyFocused = null;
  if (activeOverlay === overlay) {
    activeOptions.onClose?.();
    activeOverlay = null;
    activeOptions = {};
  }
}

function ensureEscapeListener(doc: Document): void {
  const flag = '__cuiImageLightboxEscape';
  const record = doc as unknown as Record<string, unknown>;
  if (record[flag]) return;
  record[flag] = true;
  doc.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (!activeOverlay) return;
    if (activeOptions.closeOnEscape === false) return;
    if (!activeOverlay.isConnected || !activeOverlay.classList.contains('cui-lightbox-overlay--visible')) {
      activeOverlay = null;
      return;
    }
    event.preventDefault();
    closeOverlay(activeOverlay);
  });
}

export function initImageLightbox(
  root: ParentNode = document,
  options: ImageLightboxOptions = {}
): void {
  const {
    onOpen,
    onClose,
    closeOnEscape = true,
    closeOnOutsideClick = true,
  } = options;
  const resolvedOptions: ImageLightboxOptions = {
    onOpen,
    onClose,
    closeOnEscape,
    closeOnOutsideClick,
  };
  const doc = root instanceof Document ? root : root.ownerDocument ?? document;
  ensureEscapeListener(doc);

  root
    .querySelectorAll<HTMLElement>('.cui-image-lightbox-trigger')
    .forEach((trigger) => {
      if (trigger.dataset.cuiLightboxWired) return;
      trigger.dataset.cuiLightboxWired = 'true';
      trigger.addEventListener('click', () => {
        const wrapper = trigger.closest('.cui-image-lightbox');
        const overlay = wrapper?.querySelector<HTMLElement>('.cui-lightbox-overlay');
        if (overlay) openOverlay(overlay, resolvedOptions);
      });
    });

  root
    .querySelectorAll<HTMLElement>('.cui-lightbox-overlay')
    .forEach((overlay) => {
      if (overlay.dataset.cuiLightboxWired) return;
      overlay.dataset.cuiLightboxWired = 'true';

      const dialog = findDialog(overlay);
      if (!dialog) return;

      // Close button
      overlay
        .querySelectorAll<HTMLElement>('.cui-lightbox__close')
        .forEach((btn) => {
          btn.addEventListener('click', () => closeOverlay(overlay));
        });

      // Outside click
      overlay.addEventListener('mousedown', (event) => {
        if (closeOnOutsideClick && !dialog.contains(event.target as Node)) {
          closeOverlay(overlay);
        }
      });

      // Tab focus containment while focus is inside the dialog (Escape is
      // handled at document level by ensureEscapeListener).
      dialog.addEventListener('keydown', (event) => {
        const keyboardEvent = event as KeyboardEvent;
        if (keyboardEvent.key !== 'Tab') return;
        const focusables = Array.from(
          dialog.querySelectorAll<HTMLElement>(FOCUSABLE)
        );
        if (focusables.length === 0) {
          event.preventDefault();
          dialog.focus();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (keyboardEvent.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!keyboardEvent.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      });
    });
}
