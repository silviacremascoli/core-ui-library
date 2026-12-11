import cardTemplate from './Card.twig';
import type { CardArgs } from '../../components/Card/Card.types';
import { initCardKeyboard } from '../../components/Card/Card.behavior';

function Card(args: CardArgs): string {
  return cardTemplate(args);
}

export default Card;
export { cardTemplate, initCardKeyboard };
export type { CardArgs } from '../../components/Card/Card.types';
