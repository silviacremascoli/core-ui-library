// Modal/Dialog Component - Shared TypeScript Types
// Used by all framework implementations (React, Vue, Twig)

export type ModalSize = 'small' | 'medium' | 'large' | 'full';
export type ModalPosition = 'center' | 'top' | 'bottom';

export interface ModalProps {
  /** Content to display inside the modal */
  children?: string | React.ReactNode;
  
  /** Whether the modal is visible */
  isOpen?: boolean;
  
  /** Modal title */
  title?: string;
  
  /** Modal size */
  size?: ModalSize;
  
  /** Modal position */
  position?: ModalPosition;
  
  /** Whether clicking outside closes the modal */
  closeOnOutsideClick?: boolean;
  
  /** Whether pressing Escape closes the modal */
  closeOnEscape?: boolean;
  
  /** Whether to show close button */
  showCloseButton?: boolean;
  
  /** Additional CSS class name(s) for modal content */
  className?: string;
  
  /** Additional CSS class name(s) for modal overlay */
  overlayClassName?: string;
  
  /** Callback when modal requests to close */
  onClose?: () => void;
  
  /** Callback when modal finishes opening animation */
  onOpen?: () => void;
}

export interface ModalArgs {
  content?: string;
  isOpen?: boolean;
  title?: string;
  /** Id for the title element (aria-labelledby); pass a stable value for SSR, e.g. "my-modal-title" */
  titleId?: string;
  /** Accessible name (aria-label) used when no title is rendered */
  ariaLabel?: string;
  size?: ModalSize;
  position?: ModalPosition;
  closeOnOutsideClick?: boolean;
  closeOnEscape?: boolean;
  showCloseButton?: boolean;
  className?: string;
  overlayClassName?: string;
}