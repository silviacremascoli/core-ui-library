import React, { useId } from 'react';
import type { RadioGroupProps } from '../../components/Radio/Radio.types';
import { Radio } from './Radio';
import '../../components/Radio/Radio.css';

export function RadioGroup({
  options = [],
  label,
  value,
  name,
  size = 'medium',
  variant = 'default',
  disabled = false,
  error = false,
  errorMessage,
  orientation = 'vertical',
  className = '',
  onChange,
  ...props
}: RadioGroupProps & Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'label'>) {
  const generatedId = useId();
  const labelId = `cui-radio-group-${generatedId}-label`;
  const errorId = `cui-radio-group-${generatedId}-error`;
  const hasError = Boolean(error && errorMessage);

  const groupClasses = [
    'cui-radio-group',
    `cui-radio-group--${orientation}`,
    hasError ? 'cui-radio-group--has-error' : '',
    error ? 'cui-radio-group--error' : '',
    disabled ? 'cui-radio-group--disabled' : '',
    className
  ].filter(Boolean).join(' ');

  const handleChange: NonNullable<RadioGroupProps['onChange']> = (selectedValue, event) => {
    onChange?.(selectedValue, event);
  };

  return (
    <div className={groupClasses} role="radiogroup" aria-labelledby={label ? labelId : undefined} {...props}>
      {label && (
        <span id={labelId} className="cui-radio-group__label">
          {label}
        </span>
      )}
      {options.map((option) => (
        <Radio
          key={option.value}
          label={option.label}
          checked={value === option.value}
          disabled={disabled || option.disabled}
          error={error}
          size={size}
          variant={variant}
          name={name}
          value={option.value}
          ariaDescribedBy={hasError ? errorId : undefined}
          onChange={handleChange}
        />
      ))}
      {hasError && (
        <span id={errorId} className="cui-radio-group__error-message" role="alert">
          {errorMessage}
        </span>
      )}
    </div>
  );
}
