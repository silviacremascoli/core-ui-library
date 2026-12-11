declare const containerTemplate: (params?: Record<string, any>) => string;

import type { ContainerArgs } from "../../components/Container/Container.types.js";
declare function Container(args: ContainerArgs): string;
export default Container;
export { containerTemplate };
export type { ContainerArgs } from "../../components/Container/Container.types.js";
