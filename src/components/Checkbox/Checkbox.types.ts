// Checkbox Component - Shared TypeScript Types
// Used by all framework implementations (React, Vue, Twig)

export type CheckboxSize = 'small' | 'medium' | 'large';
export type CheckboxVariant = 'default' | 'outlined' | 'filled';

export interface CheckboxProps {
  /** Checkbox label text */
  label?: string;
  
  /** Whether the checkbox is checked */
  checked?: boolean;
  
  /** Whether the checkbox is disabled */
  disabled?: boolean;
  
  /** Whether the checkbox has an error */
  error?: boolean;

  /** Error message shown when `error` is true (rendered with role="alert" and linked via aria-describedby) */
  errorMessage?: string;
  
  /** Checkbox size */
  size?: CheckboxSize;
  
  /** Visual style variant */
  variant?: CheckboxVariant;
  
  /** Unique identifier for the checkbox */
  id?: string;
  
  /** Name attribute for form submission */
  name?: string;
  
  /** Value attribute for form submission */
  value?: string;
  
  /** Whether the checkbox is required */
  required?: boolean;
  
  /** Whether to show indeterminate state */
  indeterminate?: boolean;
  
  /** Additional CSS class name(s) */
  className?: string;
  
  /** Event handler for change events */
  onChange?: (checked: boolean, event?: React.ChangeEvent<HTMLInputElement> | Event) => void;
}

export interface CheckboxArgs {
  label?: string;
  checked?: boolean;
  disabled?: boolean;
  error?: boolean;
  errorMessage?: string;
  size?: CheckboxSize;
  variant?: CheckboxVariant;
  id?: string;
  name?: string;
  value?: string;
  required?: boolean;
  indeterminate?: boolean;
  className?: string;
}