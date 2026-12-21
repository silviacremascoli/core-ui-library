// Core UI Library - Main Entry Point
// This exports all components from all frameworks for convenience

import './design/global.css';
import './design/themes.css';

// Re-export shared types (the single source of truth for all component types)
export type * from './components/Button/Button.types';
export type * from './components/Grid/Grid.types';
export type * from './components/Input/Input.types';
export type * from './components/Label/Label.types';
export type * from './components/Fieldset/Fieldset.types';
export type * from './components/Typography/Typography.types';
export type * from './components/Select/Select.types';
export type * from './components/Textarea/Textarea.types';
export type * from './components/Card/Card.types';
export type * from './components/Checkbox/Checkbox.types';
export type * from './components/Radio/Radio.types';
export type * from './components/Modal/Modal.types';
export type * from './components/Image/Image.types';

// Preserve framework-qualified names at the combined package root.
export {
	Button as ReactButton,
	Input as ReactInput,
	Label as ReactLabel,
	Fieldset as ReactFieldset,
	Typography as ReactTypography,
	Image as ReactImage,
} from './react';
export {
	Button as VueButton,
	Input as VueInput,
	Label as VueLabel,
	Fieldset as VueFieldset,
	Typography as VueTypography,
	Image as VueImage,
} from './vue';
export {
	Button as TwigButton,
	Input as TwigInput,
	Label as TwigLabel,
	Fieldset as TwigFieldset,
	Typography as TwigTypography,
	Image as TwigImage,
} from './twig';


// Preloads the Font Awesome registry for server-side rendering setups.
export { loadIconRegistry } from './components/Icon/Icon.lazy';
