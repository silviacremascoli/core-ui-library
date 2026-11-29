// Select Component - Shared TypeScript Types
// Used by all framework implementations (React, Vue, Twig)

export type SelectSize = 'small' | 'medium' | 'large';
export type SelectVariant = 'default' | 'outlined' | 'bordered';
export type SelectState = 'default' | 'hover' | 'focus' | 'disabled' | 'error';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps {
  /** Array of options to display */
  options?: SelectOption[];
  
  /** Currently selected value */
  value?: string;
  
  /** Label for the select input (rendered as an associated <label>; when omitted, use ariaLabel) */
  label?: string;
  
  /** Accessible name used when no label is rendered (aria-label fallback) */
  ariaLabel?: string;
  
  /** Placeholder text (rendered as a disabled, hidden option) */
  placeholder?: string;
  
  /** Unique identifier for the select element (label association); auto-generated when omitted */
  id?: string;
  
  /** Name attribute for form submission */
  name?: string;
  
  /** Whether the select is required (also renders aria-required) */
  required?: boolean;
  
  /** ARIA describedby reference (e.g. a hint or error message id); merged with the error message id when error is set */
  ariaDescribedBy?: string;
  
  /** Select size */
  size?: SelectSize;
  
  /** Visual style variant */
  variant?: SelectVariant;
  
  /** Whether the select is disabled */
  disabled?: boolean;
  
  /** Whether the select has an error */
  error?: boolean;
  
  /** Error message to display */
  errorMessage?: string;
  
  /** Additional CSS class name(s) */
  className?: string;
  
  /** Whether the wrapper takes the full available width (default wrapper is inline-block/shrink-to-fit) */
  fullWidth?: boolean;
  
  /** Event handler for value change */
  onChange?: (value: string, event?: Event) => void;
  
  /** Event handler for focus */
  onFocus?: (event: Event) => void;
  
  /** Event handler for blur */
  onBlur?: (event: Event) => void;
}

export interface SelectArgs {
  options?: SelectOption[];
  value?: string;
  label?: string;
  ariaLabel?: string;
  placeholder?: string;
  id?: string;
  name?: string;
  required?: boolean;
  ariaDescribedBy?: string;
  size?: SelectSize;
  variant?: SelectVariant;
  disabled?: boolean;
  error?: boolean;
  errorMessage?: string;
  className?: string;
  fullWidth?: boolean;
}