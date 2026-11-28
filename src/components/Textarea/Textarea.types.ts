// Textarea Component - Shared TypeScript Types
// Used by all framework implementations (React, Vue, Twig)

export type TextareaSize = 'small' | 'medium' | 'large';
export type TextareaVariant = 'default' | 'outlined' | 'bordered';

export interface TextareaProps {
  /** The textarea value */
  value?: string;
  
  /** Label for the textarea (rendered as an associated <label>; when omitted, use ariaLabel) */
  label?: string;
  
  /** Accessible name used when no label is rendered (aria-label fallback) */
  ariaLabel?: string;
  
  /** ARIA describedby reference (e.g. a hint or error message id); merged with the error message id when error is set */
  ariaDescribedBy?: string;
  
  /** Placeholder text */
  placeholder?: string;
  
  /** Textarea size */
  size?: TextareaSize;
  
  /** Visual style variant */
  variant?: TextareaVariant;
  
  /** Whether the textarea is disabled */
  disabled?: boolean;
  
  /** Whether the textarea has an error */
  error?: boolean;
  
  /** Error message to display */
  errorMessage?: string;
  
  /** Number of rows to display */
  rows?: number;
  
  /** Number of columns to display */
  cols?: number;
  
  /** Whether the textarea is read-only */
  readOnly?: boolean;
  
  /** Whether the textarea is required */
  required?: boolean;
  
  /** Unique identifier for the textarea */
  id?: string;
  
  /** Name attribute for form submission */
  name?: string;
  
  /** Maximum length of input */
  maxLength?: number;
  
  /** Minimum length of input */
  minLength?: number;
  
  /** Additional CSS class name(s) */
  className?: string;
  
  /** Event handler for change events */
  onChange?: (value: string, event?: Event) => void;
  
  /** Event handler for focus events */
  onFocus?: (event?: Event) => void;
  
  /** Event handler for blur events */
  onBlur?: (event?: Event) => void;
}

export interface TextareaArgs {
  value?: string;
  label?: string;
  ariaLabel?: string;
  ariaDescribedBy?: string;
  placeholder?: string;
  size?: TextareaSize;
  variant?: TextareaVariant;
  disabled?: boolean;
  error?: boolean;
  errorMessage?: string;
  rows?: number;
  cols?: number;
  readOnly?: boolean;
  required?: boolean;
  id?: string;
  name?: string;
  maxLength?: number;
  minLength?: number;
  className?: string;
}