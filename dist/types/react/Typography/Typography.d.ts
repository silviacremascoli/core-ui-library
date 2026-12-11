import React from 'react';
import type { TypographyProps } from "../../components/Typography/Typography.types.js";
export type ReactTypographyProps = Omit<TypographyProps, 'children'> & React.HTMLAttributes<HTMLElement>;
export declare function Typography({ children, tag, variant, align, weight, lineHeight, textWrap, fontFamily, color, truncate, noWrap, className, style, ...props }: ReactTypographyProps): React.JSX.Element;
