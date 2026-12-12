export type RadioSize = 'small' | 'medium' | 'large';
export type RadioVariant = 'default' | 'accent' | 'filled';
export interface RadioProps {
    /** Radio button label text */
    label?: string;
    /** Whether the radio is checked */
    checked?: boolean;
    /** Whether the radio is disabled */
    disabled?: boolean;
    /** Whether the radio has an error */
    error?: boolean;
    /** Error message shown when `error` is true (rendered with role="alert" and linked via aria-describedby) */
    errorMessage?: string;
    /** Radio size */
    size?: RadioSize;
    /** Visual style variant */
    variant?: RadioVariant;
    /** Unique identifier for the radio */
    id?: string;
    /** Name attribute for form submission (groups radio buttons) */
    name?: string;
    /** Value attribute for form submission */
    value?: string;
    /** Whether the radio is required */
    required?: boolean;
    /** Additional aria-describedby reference(s), merged with the error message id */
    ariaDescribedBy?: string;
    /** Additional CSS class name(s) */
    className?: string;
    /** Event handler for change events */
    onChange?: (value: string, event?: React.ChangeEvent<HTMLInputElement> | Event) => void;
}
export interface RadioArgs {
    label?: string;
    checked?: boolean;
    disabled?: boolean;
    error?: boolean;
    errorMessage?: string;
    size?: RadioSize;
    variant?: RadioVariant;
    id?: string;
    name?: string;
    value?: string;
    required?: boolean;
    ariaDescribedBy?: string;
    className?: string;
}
export interface RadioOption {
    value: string;
    label: string;
    disabled?: boolean;
}
export interface RadioGroupProps {
    /** Array of radio options */
    options: RadioOption[];
    /** Accessible name for the group (rendered as a visible label, referenced via aria-labelledby) */
    label?: string;
    /** Currently selected value */
    value?: string;
    /** Name for the radio group */
    name?: string;
    /** Size for all radios in the group */
    size?: RadioSize;
    /** Variant for all radios in the group */
    variant?: RadioVariant;
    /** Whether the group is disabled */
    disabled?: boolean;
    /** Whether the group has an error */
    error?: boolean;
    /** Error message shown when `error` is true (rendered with role="alert" and linked to every radio via aria-describedby) */
    errorMessage?: string;
    /** Orientation of the group ('horizontal' or 'vertical') */
    orientation?: 'horizontal' | 'vertical';
    /** Additional CSS class name(s) */
    className?: string;
    /** Event handler for change events */
    onChange?: (value: string, event?: React.ChangeEvent<HTMLInputElement> | Event) => void;
}
export interface RadioGroupArgs {
    options?: RadioOption[];
    label?: string;
    value?: string;
    name?: string;
    size?: RadioSize;
    variant?: RadioVariant;
    disabled?: boolean;
    error?: boolean;
    errorMessage?: string;
    orientation?: 'horizontal' | 'vertical';
    className?: string;
}
