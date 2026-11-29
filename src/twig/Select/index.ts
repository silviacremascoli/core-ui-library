import selectTemplate from './Select.twig';
import type { SelectArgs } from '../../components/Select/Select.types';
import { resolveIconMarkup } from '../../components/Icon/Icon.registry';

function Select(args: SelectArgs): string {
  return selectTemplate({ ...args, arrowMarkup: resolveIconMarkup('chevron-down') ?? '' });
}

export default Select;
export { selectTemplate };
export type { SelectArgs } from '../../components/Select/Select.types';