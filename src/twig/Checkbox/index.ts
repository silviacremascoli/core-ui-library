import checkboxTemplate from './Checkbox.twig';
import type { CheckboxArgs } from '../../components/Checkbox/Checkbox.types';

function Checkbox(args: CheckboxArgs): string {
  return checkboxTemplate(args);
}

export default Checkbox;
export { checkboxTemplate };
export type { CheckboxArgs } from '../../components/Checkbox/Checkbox.types';