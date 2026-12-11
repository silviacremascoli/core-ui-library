declare const selectTemplate: (params?: Record<string, any>) => string;

import type { SelectArgs } from "../../components/Select/Select.types.js";
declare function Select(args: SelectArgs): string;
export declare function initSelectKeyboard(root?: ParentNode): void;
export default Select;
export { selectTemplate };
export type { SelectArgs } from "../../components/Select/Select.types.js";
