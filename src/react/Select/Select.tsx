import React, { useEffect, useId, useState } from 'react';
import type { SelectProps, SelectOption } from '../../components/Select/Select.types';
import { resolveIconMarkupAsync, resolveIconMarkupSyncIfLoaded } from '../../components/Icon/Icon.lazy';
import { handleSelectKeydown } from '../../components/Select/Select.behavior';
import '../../components/Select/Select.css';

export function Select({
  options = [],
  value,
  label,
  ariaLabel,
  placeholder = 'Select an option',
  id,
  name,
  required = false,
  ariaDescribedBy,
  size = 'medium',
  disabled = false,
  error = false,
  errorMessage,
  className = '',
  fullWidth = false,
  onChange,
  onFocus,
  onBlur,
  onKeyDown,
  ...props
}: SelectProps & Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'size' | 'onChange' | 'onFocus' | 'onBlur'>) {
  // useId() is SSR-safe: server and client render the same id, keeping the
  // <label htmlFor> association intact under hydration.
  const generatedId = useId();
  const selectId = id || `cui-select-${generatedId}`;
  const errorId = `${selectId}-error`;
  const describedBy = [ariaDescribedBy, error && errorMessage ? errorId : ''].filter(Boolean).join(' ') || undefined;

  // The chevron comes from the lazily loaded icon registry chunk, so the
  // markup resolves asynchronously after the first render.
  const [arrowMarkup, setArrowMarkup] = useState(() =>
    resolveIconMarkupSyncIfLoaded('chevron-down') ?? ''
  );

  useEffect(() => {
    let cancelled = false;
    resolveIconMarkupAsync('chevron-down')
      .then((markup) => {
        if (!cancelled) setArrowMarkup(markup ?? '');
      })
      .catch(() => {
        // Registry unavailable; the select stays usable without the arrow.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    onChange?.(event.target.value, event.nativeEvent);
  };

  const handleFocus = (event: React.FocusEvent<HTMLSelectElement>) => {
    onFocus?.(event.nativeEvent);
  };

  const handleBlur = (event: React.FocusEvent<HTMLSelectElement>) => {
    onBlur?.(event.nativeEvent);
  };

  const classNames = [
    'cui-select',
    `cui-select--${size}`,
    error ? 'cui-select--error' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={fullWidth ? 'cui-select-wrapper cui-select-wrapper--full-width' : 'cui-select-wrapper'}>
      {label && (
        <label htmlFor={selectId} className="cui-select-label">
          {label}
          {required && <span aria-hidden="true">*</span>}
        </label>
      )}

      <div className="cui-select-control">
        <select
          id={selectId}
          name={name}
          className={classNames}
          value={value}
          disabled={disabled}
          required={required}
          aria-label={label ? undefined : ariaLabel}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onKeyDown={(event) => {
            handleSelectKeydown(event.nativeEvent);
            onKeyDown?.(event);
          }}
          {...props}
        >
          <option value="" disabled hidden>
            {placeholder}
          </option>
          {options.map((option: SelectOption) => (
            <option
              key={option.value}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </option>
          ))}
        </select>

        <div
          className="cui-select-arrow"
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: arrowMarkup }}
        />
      </div>

      {error && errorMessage && (
        <span id={errorId} className="cui-select-error-message" role="alert">
          {errorMessage}
        </span>
      )}
    </div>
  );
}
