declare const cardTemplate: (params?: Record<string, any>) => string;

import type { CardArgs } from "../../components/Card/Card.types.js";
import { initCardKeyboard } from "../../components/Card/Card.behavior.js";
declare function Card(args: CardArgs): string;
export default Card;
export { cardTemplate, initCardKeyboard };
export type { CardArgs } from "../../components/Card/Card.types.js";
