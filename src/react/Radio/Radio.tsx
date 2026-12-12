import React, { useId } from 'react';
import type { RadioProps } from '../../components/Radio/Radio.types';
import '../../components/Radio/Radio.css';

export function Radio({
  label = '',
  checked = false,
  disabled = false,
  error = false,
  errorMessage,
  size = 'medium',
  variant = 'default',
  id,
  name,
  value,
  required = false,
  ariaDescribedBy,
  className = '',
  onChange,
  ...props
}: RadioProps & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'onChange' | 'checked'>) {
  const generatedId = useId();
  const inputId = id || `cui-radio-${generatedId}`;
  const errorId = `${inputId}-error`;
  const hasError = Boolean(error && errorMessage);
  // Merge a consumer-supplied aria-describedby with the error message id,
  // so passing one does not silently drop the other.
  const { 'aria-describedby': externalDescribedBy, ...rest } =
    props as React.InputHTMLAttributes<HTMLInputElement> & { 'aria-describedby'?: string };
  const describedBy =
    hasError || externalDescribedBy || ariaDescribedBy
      ? [externalDescribedBy, ariaDescribedBy, hasError ? errorId : ''].filter(Boolean).join(' ')
      : undefined;

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.(event.target.value || 'on', event);
  };

  const classNames = [
    'cui-radio-wrapper',
    hasError ? 'cui-radio-wrapper--has-error' : '',
    error ? 'cui-radio--error' : '',
    disabled ? 'cui-radio--disabled' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <label className={classNames}>
      <input
        id={inputId}
        type="radio"
        name={name}
        value={value || 'on'}
        checked={checked}
        disabled={disabled}
        required={required}
        onChange={handleChange}
        className="cui-radio-input"
        aria-invalid={error}
        aria-describedby={describedBy}
        {...rest}
      />
      <span
        className={`cui-radio cui-radio--${size} cui-radio--${variant}`}
        aria-hidden="true"
      />
      {label && <span className="cui-radio-label">{label}</span>}
      {hasError && (
        <span id={errorId} className="cui-radio-error-message" role="alert">
          {errorMessage}
        </span>
      )}
    </label>
  );
}
