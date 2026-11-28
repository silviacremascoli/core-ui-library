import textareaTemplate from './Textarea.twig';
import type { TextareaArgs } from '../../components/Textarea/Textarea.types';

function Textarea(args: TextareaArgs): string {
  return textareaTemplate(args);
}

export default Textarea;
export { textareaTemplate };
export type { TextareaArgs } from '../../components/Textarea/Textarea.types';