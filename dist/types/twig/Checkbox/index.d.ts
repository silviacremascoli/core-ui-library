declare const checkboxTemplate: (params?: Record<string, any>) => string;

import type { CheckboxArgs } from "../../components/Checkbox/Checkbox.types.js";
declare function Checkbox(args: CheckboxArgs): string;
export default Checkbox;
export { checkboxTemplate };
export type { CheckboxArgs } from "../../components/Checkbox/Checkbox.types.js";
