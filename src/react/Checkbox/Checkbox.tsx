import React, { useId, useRef, useEffect } from 'react';
import type { CheckboxProps } from '../../components/Checkbox/Checkbox.types';
import '../../components/Checkbox/Checkbox.css';

export function Checkbox({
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
  indeterminate = false,
  className = '',
  onChange,
  ...props
}: CheckboxProps & React.InputHTMLAttributes<HTMLInputElement>) {
  const checkboxRef = useRef<HTMLInputElement>(null);
  // useId() is SSR-safe: server and client render the same id (the label
  // association stays intact under hydration), consistent with Input/Select.
  const generatedId = useId();
  const inputId = id || `cui-checkbox-${generatedId}`;
  // Same error-message pattern as Select/Textarea/Input: the message gets a
  // stable id derived from the input id so aria-describedby can reference it,
  // and it is announced through role="alert".
  const errorId = `${inputId}-error`;
  const hasError = Boolean(error && errorMessage);
  // Merge a consumer-supplied aria-describedby with the error message id,
  // so passing one does not silently drop the other.
  const { 'aria-describedby': externalDescribedBy, ...rest } =
    props as React.InputHTMLAttributes<HTMLInputElement> & { 'aria-describedby'?: string };
  const describedBy =
    hasError || externalDescribedBy
      ? [externalDescribedBy, hasError ? errorId : ''].filter(Boolean).join(' ')
      : undefined;

  // Handle indeterminate state
  useEffect(() => {
    if (checkboxRef.current) {
      checkboxRef.current.indeterminate = indeterminate;
    }
  }, [indeterminate]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const isChecked = !checked || indeterminate;
    onChange?.(isChecked, event);
  };

  const classNames = [
    'cui-checkbox-wrapper',
    hasError ? 'cui-checkbox-wrapper--has-error' : '',
    error ? 'cui-checkbox--error' : '',
    disabled ? 'cui-checkbox--disabled' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <label className={classNames}>
      <input
        ref={checkboxRef}
        id={inputId}
        type="checkbox"
        name={name}
        value={value}
        checked={checked}
        disabled={disabled}
        required={required}
        onChange={handleChange}
        className="cui-checkbox-input"
        aria-invalid={error}
        aria-describedby={describedBy}
        aria-checked={indeterminate ? 'mixed' : checked}
        {...rest}
      />
      <span
        className={`cui-checkbox cui-checkbox--${size} cui-checkbox--${variant}`}
        aria-hidden="true"
      />
      {label && <span className="cui-checkbox-label">{label}</span>}
      {hasError && (
        <span id={errorId} className="cui-checkbox-error-message" role="alert">
          {errorMessage}
        </span>
      )}
    </label>
  );
}