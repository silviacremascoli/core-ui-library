import radioTemplate from './Radio.twig';
import radioGroupTemplate from './RadioGroup.twig';
import type { RadioArgs, RadioGroupArgs, RadioOption } from '../../components/Radio/Radio.types';

function Radio(args: RadioArgs): string {
  return radioTemplate(args);
}

function RadioGroup(args: RadioGroupArgs): string {
  return radioGroupTemplate(args);
}

export default Radio;
export { RadioGroup, radioTemplate, radioGroupTemplate };
export type { RadioArgs, RadioGroupArgs, RadioOption } from '../../components/Radio/Radio.types';