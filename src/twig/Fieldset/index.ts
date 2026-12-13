import renderFieldsetTemplate from './Fieldset.twig';
import type { FieldsetArgs } from '../../components/Fieldset/Fieldset.types';

function fieldsetTemplate(args?: FieldsetArgs): string {
  return renderFieldsetTemplate(args);
}

function Fieldset(args: FieldsetArgs): string {
  return fieldsetTemplate(args);
}

export default Fieldset;
export { fieldsetTemplate };
export type { FieldsetArgs } from '../../components/Fieldset/Fieldset.types';
