import selectTemplate from './Select.twig';
import type { SelectArgs } from '../../components/Select/Select.types';
import { resolveIconMarkup } from '../../components/Icon/Icon.registry';
import { handleSelectKeydown } from '../../components/Select/Select.behavior';

function Select(args: SelectArgs): string {
  return selectTemplate({ ...args, arrowMarkup: resolveIconMarkup('chevron-down') ?? '' });
}

// Initialize keyboard support for <select> elements with the "cui-select" class.
// This is a no-op if the browser doesn't support programmatic opening of the native picker.
export function initSelectKeyboard(root: ParentNode = document): void {
  root.addEventListener('keydown', (event) => {
    const target = event.target as HTMLElement | null;
    if (target?.tagName === 'SELECT' && target.classList.contains('cui-select')) {
      handleSelectKeydown(event as KeyboardEvent);
    }
  });
}

export default Select;
export { selectTemplate };
export type { SelectArgs } from '../../components/Select/Select.types';