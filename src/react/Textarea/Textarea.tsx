import React, { useId, useState } from 'react';
import type { TextareaProps } from '../../components/Textarea/Textarea.types';
import '../../components/Textarea/Textarea.css';

export function Textarea({
  value = '',
  label,
  ariaLabel,
  ariaDescribedBy,
  placeholder = '',
  size = 'medium',
  variant = 'default',
  disabled = false,
  error = false,
  errorMessage,
  rows = 4,
  cols,
  readOnly = false,
  required = false,
  id,
  name,
  maxLength,
  minLength,
  className = '',
  onChange,
  onFocus,
  onBlur,
  ...props
}: TextareaProps & Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'onChange' | 'onFocus' | 'onBlur'>) {
  // useId() is SSR-safe: server and client render the same id, keeping the
  // <label htmlFor> association intact under hydration.
  const generatedId = useId();
  const textareaId = id || `cui-textarea-${generatedId}`;
  const [characterCount, setCharacterCount] = useState(value.length);
  const describedBy = [ariaDescribedBy, error && errorMessage ? `${textareaId}-error` : ''].filter(Boolean).join(' ') || undefined;

  const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = event.target.value;
    setCharacterCount(newValue.length);
    onChange?.(newValue, event.nativeEvent);
  };

  const handleFocus = (event: React.FocusEvent<HTMLTextAreaElement>) => {
    onFocus?.(event.nativeEvent);
  };

  const handleBlur = (event: React.FocusEvent<HTMLTextAreaElement>) => {
    onBlur?.(event.nativeEvent);
  };

  const classNames = [
    'cui-textarea',
    `cui-textarea--${size}`,
    variant !== 'default' ? `cui-textarea--${variant}` : '',
    error ? 'cui-textarea--error' : '',
    readOnly ? 'cui-textarea--read-only' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className="cui-textarea-wrapper">
      {label && (
        <label htmlFor={textareaId} className="cui-textarea-label">
          {label}
          {required && <span aria-hidden="true">*</span>}
        </label>
      )}
      
      <textarea
        id={textareaId}
        name={name}
        className={classNames}
        value={value}
        placeholder={placeholder}
        rows={rows}
        cols={cols}
        disabled={disabled}
        readOnly={readOnly}
        required={required}
        maxLength={maxLength}
        minLength={minLength}
        onChange={handleChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        aria-label={label ? undefined : ariaLabel}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        {...props}
      />

      {error && errorMessage && (
        <span id={`${textareaId}-error`} className="cui-textarea-error-message" role="alert">
          {errorMessage}
        </span>
      )}

      {maxLength && (
        <div
          className={`cui-textarea-counter ${characterCount > maxLength ? 'cui-textarea-counter--error' : ''}`}
          role="status"
          aria-live="polite"
        >
          {characterCount}/{maxLength}
        </div>
      )}
    </div>
  );
}