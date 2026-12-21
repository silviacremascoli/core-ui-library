// Vue Components Entry Point
// Import global styles for Vue applications
import '../design/global.css';

export { default as Button } from './Button';
export { default as Icon } from './Icon/Icon.vue';
export { default as Input } from './Input';
export { default as Label } from './Label';
export { default as Fieldset } from './Fieldset';
export { default as Typography } from './Typography';
export { default as Container } from './Container';
export { Row, Col } from './Grid';
export { default as Select } from './Select';
export { default as Textarea } from './Textarea';
export { default as Card } from './Card';
export { default as Image } from './Image';
export { default as Checkbox } from './Checkbox';
export { Radio, RadioGroup } from './Radio';
export { default as Modal } from './Modal';
export type { CardProps, CardArgs } from '../components/Card/Card.types';
export type { ImageProps, ImageArgs, ImageFit, ImageRadius, ImageLoading } from '../components/Image/Image.types';
export type { CheckboxProps, CheckboxArgs } from '../components/Checkbox/Checkbox.types';
export type { RadioProps, RadioArgs, RadioOption, RadioGroupProps, RadioGroupArgs } from '../components/Radio/Radio.types';
export type { ModalProps, ModalArgs } from '../components/Modal/Modal.types';
export type { IconProps, IconSize, IconColor, IconTarget, IconArgs } from '../components/Icon/Icon.types';
export type { TypographyProps, TypographyTag, TypographyVariant, TypographyAlign, TypographyWeight, TypographyLineHeight, TypographyTextWrap, TypographyColor } from '../components/Typography/Typography.types';
export type { SelectProps, SelectArgs, SelectOption, SelectSize } from '../components/Select/Select.types';
export type { TextareaProps, TextareaArgs, TextareaSize } from '../components/Textarea/Textarea.types';


// Preloads the Font Awesome registry so server-side rendering (Astro, Nuxt)
// can resolve icons synchronously during the build.
export { loadIconRegistry } from '../components/Icon/Icon.lazy';
