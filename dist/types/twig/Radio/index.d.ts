declare const radioTemplate: (params?: Record<string, any>) => string;
declare const radioGroupTemplate: (params?: Record<string, any>) => string;

import type { RadioArgs, RadioGroupArgs } from "../../components/Radio/Radio.types.js";
declare function Radio(args: RadioArgs): string;
declare function RadioGroup(args: RadioGroupArgs): string;
export default Radio;
export { RadioGroup, radioTemplate, radioGroupTemplate };
export type { RadioArgs, RadioGroupArgs, RadioOption } from "../../components/Radio/Radio.types.js";
