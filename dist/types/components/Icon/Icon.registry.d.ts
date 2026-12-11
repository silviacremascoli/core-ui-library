import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
export declare const fontAwesomeIcons: Record<string, IconDefinition>;
export type FontAwesomeIconName = keyof typeof fontAwesomeIcons;
export declare const fontAwesomeIconNames: FontAwesomeIconName[];
export declare function resolveIconMarkup(name: string): string | undefined;
