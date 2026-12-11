// Behavior for Modal dialogs rendered via Twig/HTML (no framework).
// Provides the same accessibility behavior as the React/Vue adapters:
// dialog semantics come from the template (role="dialog", aria-modal,
// aria-labelledby); this script adds focus management, keyboard operability
// and a close action that hides the overlay.

const FOCUSABLE =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export interface ModalBehaviorOptions {
  /** Called after the dialog closes (overlay hidden). */
  onClose?: () => void;
  /** Close on Escape (default true). */
  closeOnEscape?: boolean;
  /** Close when clicking the overlay outside the dialog (default true). */
  closeOnOutsideClick?: boolean;
}

export function initModal(
  root: ParentNode = document,
  options: ModalBehaviorOptions = {}
): void {
  const {
    onClose,
    closeOnEscape = true,
    closeOnOutsideClick = true,
  } = options;

  const overlays = Array.from(root.querySelectorAll<HTMLElement>('.cui-modal-overlay'));
  if (overlays.length === 0) return;

  let previouslyFocused: HTMLElement | null = null;

  const findDialog = (overlay: HTMLElement) =>
    overlay.querySelector<HTMLElement>('.cui-modal');

  const closeOverlay = (overlay: HTMLElement) => {
    overlay.hidden = true;
    overlay.style.display = 'none';
    document.body.style.overflow = '';
    previouslyFocused?.focus();
    previouslyFocused = null;
    onClose?.();
  };

  overlays.forEach((overlay) => {
    const dialog = findDialog(overlay);
    if (!dialog) return;

    previouslyFocused = document.activeElement as HTMLElement;
    document.body.style.overflow = 'hidden';

    // Focus the dialog container itself (tabindex="-1"): mouse users see no
    // focus ring on open, while keyboard users Tab to the close button first.
    requestAnimationFrame(() => {
      dialog.focus();
    });

    // Close actions inside the dialog: the header close button and any
    // element marked with data-cui-modal-close (e.g. Cancel/Confirm buttons
    // rendered by the Button component).
    overlay
      .querySelectorAll<HTMLElement>('.cui-modal-close-button, [data-cui-modal-close]')
      .forEach((btn) => {
        btn.addEventListener('click', () => closeOverlay(overlay));
      });

    // Outside click
    overlay.addEventListener('mousedown', (event) => {
      if (
        closeOnOutsideClick &&
        !dialog.contains(event.target as Node)
      ) {
        closeOverlay(overlay);
      }
    });

    // Escape and Tab focus containment
    dialog.addEventListener('keydown', (event) => {
      const keyboardEvent = event as KeyboardEvent;
      if (closeOnEscape && keyboardEvent.key === 'Escape') {
        event.preventDefault();
        closeOverlay(overlay);
        return;
      }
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
