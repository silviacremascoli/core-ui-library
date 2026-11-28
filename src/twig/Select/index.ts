import selectTemplate from './Select.twig';
import type { SelectArgs } from '../../components/Select/Select.types';

function Select(args: SelectArgs): string {
  return selectTemplate(args);
}

export default Select;
export { selectTemplate };
export type { SelectArgs } from '../../components/Select/Select.types';