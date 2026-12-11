import React from 'react';
import type { InputProps } from "../../components/Input/Input.types.js";
export declare function Input({ label, type, placeholder, disabled, readOnly, required, value, defaultValue, variant, errorMessage, shape, size, fullWidth, iconLeft, iconRight, clearable, onClear, id, name, autoComplete, ariaDescribedBy, ariaInvalid, onChange, onInput, className, ...props }: InputProps & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>): React.JSX.Element;
