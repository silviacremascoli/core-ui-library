import React from 'react';
import type { InputProps } from '../../components/Input/Input.types';
import { Icon } from '../Icon/Icon';
import '../../components/Input/Input.css';

export function Input({
  label,
  type = 'text',
  placeholder,
  disabled = false,
  readOnly = false,
  required = false,
  value,
  defaultValue,
  variant = 'default',
  errorMessage,
  shape = 'default',
  size = 'medium',
  fullWidth = false,
  iconLeft,
  iconRight,
  clearable = false,
  onClear,
  id,
  name,
  autoComplete,
  ariaDescribedBy,
  ariaInvalid,
  onChange,
  onInput,
  className = '',
  ...props
}: InputProps & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>) {
  const hasWrapper = Boolean(iconLeft || iconRight || clearable || fullWidth);

  // useId() is SSR-safe: server and client render the same id, keeping the
  // error message's aria-describedby reference intact under hydration.
  const generatedId = React.useId();
  const inputId = id || `cui-input-${generatedId}`;
  const errorId = `${inputId}-error`;
  const hasError = variant === 'error' && Boolean(errorMessage);
  const describedBy = [ariaDescribedBy, hasError ? errorId : ''].filter(Boolean).join(' ') || undefined;

  const inputClassNames = [
    'cui-input',
    variant !== 'default' ? `cui-input--${variant}` : '',
    size !== 'medium' ? `cui-input--${size}` : '',
    shape === 'rounded' ? 'cui-input--rounded' : '',
    shape === 'pill' ? 'cui-input--pill' : '',
    fullWidth && !hasWrapper ? 'cui-input--full-width' : '',
    iconLeft ? 'cui-input--has-icon-left' : '',
    iconRight || clearable ? 'cui-input--has-icon-right' : '',
    !hasWrapper ? className : '',
  ]
    .filter(Boolean)
    .join(' ');

  const inputElement = (
    <input
      id={inputId}
      name={name}
      type={type}
      className={inputClassNames}
      aria-label={label}
      aria-invalid={ariaInvalid || variant === 'error' ? true : undefined}
      aria-describedby={describedBy}
      placeholder={placeholder}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      autoComplete={autoComplete}
      value={value}
      defaultValue={defaultValue}
      onChange={onChange}
      onInput={onInput}
      {...props}
    />
  );

  const errorMessageElement = hasError ? (
    <span id={errorId} className="cui-input-error-message" role="alert">
      {errorMessage}
    </span>
  ) : null;

  if (!hasWrapper) {
    return (
      <>
        {inputElement}
        {errorMessageElement}
      </>
    );
  }

  const wrapperClassNames = [
    'cui-input-wrapper',
    fullWidth ? 'cui-input-wrapper--full-width' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <div className={wrapperClassNames}>
        {iconLeft && <span className="cui-input--icon-left"><Icon icon={iconLeft} ariaHidden /></span>}
        {inputElement}
        {clearable && (
          <button
            type="button"
            className="cui-input__clear-btn"
            aria-label="Clear search input"
            onClick={onClear}
          >
            &#x2715;
          </button>
        )}
        {!clearable && iconRight && <span className="cui-input--icon-right"><Icon icon={iconRight} ariaHidden /></span>}
      </div>
      {errorMessageElement}
    </>
  );
}
