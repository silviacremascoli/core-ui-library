import React from 'react';
import type { SelectProps } from "../../components/Select/Select.types.js";
export declare function Select({ options, value, label, ariaLabel, placeholder, id, name, required, ariaDescribedBy, size, disabled, error, errorMessage, className, fullWidth, onChange, onFocus, onBlur, onKeyDown, ...props }: SelectProps & Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'size' | 'onChange' | 'onFocus' | 'onBlur'>): React.JSX.Element;
