declare const textareaTemplate: (params?: Record<string, any>) => string;

import type { TextareaArgs } from "../../components/Textarea/Textarea.types.js";
declare function Textarea(args: TextareaArgs): string;
export default Textarea;
export { textareaTemplate };
export type { TextareaArgs } from "../../components/Textarea/Textarea.types.js";
