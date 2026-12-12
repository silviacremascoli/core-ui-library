import React from 'react';
import type { CheckboxProps } from "../../components/Checkbox/Checkbox.types.js";
export declare function Checkbox({ label, checked, disabled, error, errorMessage, size, variant, id, name, value, required, indeterminate, className, onChange, ...props }: CheckboxProps & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'onChange'>): React.JSX.Element;
