import React from 'react';
import type { FieldsetProps } from '../../components/Fieldset/Fieldset.types';
import '../../components/Fieldset/Fieldset.css';

export function Fieldset({
  legend,
  children,
  disabled,
  className = '',
  ...props
}: FieldsetProps & React.FieldsetHTMLAttributes<HTMLFieldSetElement>) {
  const classNames = [
    'cui-fieldset',
    className
  ].filter(Boolean).join(' ');

  return (
    <fieldset className={classNames} disabled={disabled} {...props}>
      {legend && <legend className="cui-fieldset__legend cui-label cui-label--medium">{legend}</legend>}
      {children}
    </fieldset>
  );
}
