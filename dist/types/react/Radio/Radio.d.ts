import React from 'react';
import type { RadioProps } from "../../components/Radio/Radio.types.js";
export declare function Radio({ label, checked, disabled, error, errorMessage, size, variant, id, name, value, required, ariaDescribedBy, className, onChange, ...props }: RadioProps & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'onChange' | 'checked'>): React.JSX.Element;
