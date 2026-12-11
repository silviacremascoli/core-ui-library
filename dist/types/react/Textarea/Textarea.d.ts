import React from 'react';
import type { TextareaProps } from "../../components/Textarea/Textarea.types.js";
export declare function Textarea({ value, label, ariaLabel, ariaDescribedBy, placeholder, size, disabled, error, errorMessage, rows, cols, readOnly, required, id, name, maxLength, minLength, className, onChange, onFocus, onBlur, ...props }: TextareaProps & Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'onChange' | 'onFocus' | 'onBlur'>): React.JSX.Element;
