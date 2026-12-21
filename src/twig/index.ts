// Twig Components Entry Point
// Import global styles for Twig applications
import '../design/global.css';

export { default as Button, buttonTemplate } from './Button';
export { default as Icon, iconTemplate } from './Icon';
export { default as Input, inputTemplate } from './Input';
export { default as Label, labelTemplate } from './Label';
export { default as Fieldset, fieldsetTemplate } from './Fieldset';
export { default as Typography, typographyTemplate } from './Typography';
export { default as Container, containerTemplate } from './Container';
export { rowTemplate, colTemplate } from './Grid';
export { default as Select, selectTemplate, initSelectKeyboard } from './Select';
export { default as Textarea, textareaTemplate } from './Textarea';
export { default as Card, cardTemplate, initCardKeyboard } from './Card';
export { default as Image, imageTemplate, initImageLightbox } from './Image';
export { default as Checkbox, checkboxTemplate } from './Checkbox';
export { default as Radio, RadioGroup, radioTemplate, radioGroupTemplate } from './Radio';
export { default as Modal, modalTemplate, initModal } from './Modal';
export type { CardArgs } from '../components/Card/Card.types';
export type { ImageArgs, ImageFit, ImageRadius, ImageLoading } from '../components/Image/Image.types';
export type { CheckboxArgs } from '../components/Checkbox/Checkbox.types';
export type { RadioArgs, RadioGroupArgs, RadioOption } from '../components/Radio/Radio.types';
export type { ModalArgs } from '../components/Modal/Modal.types';
export type { RowArgs, ColArgs } from '../components/Grid/Grid.types';
export type { IconArgs } from '../components/Icon/Icon.types';
export type { TypographyArgs, TypographyTag, TypographyVariant, TypographyAlign, TypographyWeight, TypographyLineHeight, TypographyTextWrap, TypographyColor } from '../components/Typography/Typography.types';
export type { SelectArgs } from '../components/Select/Select.types';
export type { TextareaArgs } from '../components/Textarea/Textarea.types';

// Utilities must be imported only here, from the last lib entry: the bundler emits
// each entry's CSS in entry order (see vite.config.js), so keeping this the sole
// import puts utilities last in the bundled core-ui.css, where utility classes
// override component styles at equal specificity.
import '../design/utilities.css';
