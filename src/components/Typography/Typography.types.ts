// Typography Component - Shared TypeScript Types
// Used by all framework implementations (React, Vue, Twig)

export type TypographyVariant = 
  | 'display1' | 'display2'
  | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' 
  | 'subtitle1' | 'subtitle2' 
  | 'body1' | 'body2' 
  | 'caption' | 'overline';

export type TypographyAlign = 'left' | 'center' | 'right' | 'justify';
export type TypographyWeight = 'normal' | 'medium' | 'bold' | 'strong';
export type TypographyLineHeight = 'compact' | 'tight' | 'normal' | 'relaxed';
export type TypographyTextWrap = 'wrap' | 'balance' | 'pretty';
export type TypographyFontFamily = 'text' | 'heading' | (string & {});
export type TypographyTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div' | 'blockquote' | 'small' | 'strong' | 'em';
export type TypographyColor = 
  | 'primary' | 'secondary' | 'danger' | 'success' | 'warning' | 'info' 
  | 'text' | 'text-light' | 'inverse';

export interface TypographyProps {
  /** The text content to display */
  children?: string;
  
  /** Semantic element. Defaults to the element matching the resolved variant (e.g. variant "h2" renders an h2). */
  tag?: TypographyTag;
  
  /** Typography variant for styling. Defaults to "body1", or to the matching heading when tag is h1–h6. */
  variant?: TypographyVariant;
  
  /** Text alignment */
  align?: TypographyAlign;
  
  /** Font weight */
  weight?: TypographyWeight;

  /** Line height step */
  lineHeight?: TypographyLineHeight;

  /** Text wrapping behaviour (noWrap still available for white-space: nowrap) */
  textWrap?: TypographyTextWrap;

  /** Theme text or heading font, or a custom CSS font-family value */
  fontFamily?: TypographyFontFamily;
  
  /** Text color */
  color?: TypographyColor;
  
  /** Whether to truncate text with ellipsis */
  truncate?: boolean;
  
  /** Whether to prevent wrapping */
  noWrap?: boolean;
  
  /** Additional CSS class name(s) */
  className?: string;
}

export interface TypographyArgs {
  content?: string;
  tag?: TypographyTag;
  variant?: TypographyVariant;
  align?: TypographyAlign;
  weight?: TypographyWeight;
  lineHeight?: TypographyLineHeight;
  textWrap?: TypographyTextWrap;
  fontFamily?: TypographyFontFamily;
  color?: TypographyColor;
  truncate?: boolean;
  noWrap?: boolean;
  className?: string;
  id?: string;
  lang?: string;
  dir?: 'ltr' | 'rtl' | 'auto';
  ariaLabel?: string;
  ariaDescribedby?: string;
}