import modalTemplate from './Modal.twig';
import type { ModalArgs } from '../../components/Modal/Modal.types';
import { initModal } from '../../components/Modal/Modal.behavior';

function Modal(args: ModalArgs): string {
  return modalTemplate(args);
}

export default Modal;
export { modalTemplate, initModal };
export type { ModalArgs } from '../../components/Modal/Modal.types';
