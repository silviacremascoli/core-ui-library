declare const modalTemplate: (params?: Record<string, any>) => string;

import type { ModalArgs } from "../../components/Modal/Modal.types.js";
import { initModal } from "../../components/Modal/Modal.behavior.js";
declare function Modal(args: ModalArgs): string;
export default Modal;
export { modalTemplate, initModal };
export type { ModalArgs } from "../../components/Modal/Modal.types.js";
