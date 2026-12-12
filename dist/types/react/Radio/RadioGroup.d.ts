import React from 'react';
import type { RadioGroupProps } from "../../components/Radio/Radio.types.js";
export declare function RadioGroup({ options, label, value, name, size, variant, disabled, error, errorMessage, orientation, className, onChange, ...props }: RadioGroupProps & Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'label'>): React.JSX.Element;
