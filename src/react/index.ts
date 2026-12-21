// React Components Entry Point
// Import global styles for React applications
import '../design/global.css';

export { Button } from './Button';
export { Card } from './Card';
export { Image } from './Image';
export { Checkbox } from './Checkbox';
export { Radio, RadioGroup } from './Radio';
export { Modal } from './Modal';
export { Icon } from './Icon/Icon';
export { Input } from './Input';
export { Label } from './Label';
export { Fieldset } from './Fieldset';
export { Typography } from './Typography';
export { Container } from './Container';
export { Row, Col } from './Grid';
export { Select } from './Select';
export { Textarea } from './Textarea';
export type { ReactTypographyProps } from './Typography';
export type { IconProps, IconSize, IconColor, IconTarget } from '../components/Icon/Icon.types';
export type { TypographyProps, TypographyTag, TypographyVariant, TypographyAlign, TypographyWeight, TypographyLineHeight, TypographyTextWrap, TypographyColor } from '../components/Typography/Typography.types';
export type { SelectProps, SelectOption, SelectSize } from '../components/Select/Select.types';
export type { TextareaProps, TextareaSize } from '../components/Textarea/Textarea.types';
export type { CardProps, CardSize, CardVariant, CardPadding } from '../components/Card/Card.types';
export type { ImageProps, ImageFit, ImageRadius, ImageLoading } from '../components/Image/Image.types';
export type { CheckboxProps } from '../components/Checkbox/Checkbox.types';
export type { RadioProps, RadioArgs, RadioOption, RadioGroupProps, RadioGroupArgs } from '../components/Radio/Radio.types';
export type { ModalProps, ModalSize, ModalPosition } from '../components/Modal/Modal.types';


// Preloads the Font Awesome registry so server-side rendering (Next.js, Astro)
// can resolve icons synchronously during the build.
export { loadIconRegistry } from '../components/Icon/Icon.lazy';
