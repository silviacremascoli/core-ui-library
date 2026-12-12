import { PropType } from 'vue';
import type { ModalSize, ModalPosition } from "../../components/Modal/Modal.types.js";
declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: import("vue").DefineComponent<import("vue").ExtractPropTypes<{
    content: {
        type: StringConstructor;
        default: string;
    };
    isOpen: {
        type: BooleanConstructor;
        default: boolean;
    };
    title: {
        type: StringConstructor;
        default: string;
    };
    size: {
        type: PropType<ModalSize>;
        default: string;
    };
    position: {
        type: PropType<ModalPosition>;
        default: string;
    };
    closeOnOutsideClick: {
        type: BooleanConstructor;
        default: boolean;
    };
    closeOnEscape: {
        type: BooleanConstructor;
        default: boolean;
    };
    showCloseButton: {
        type: BooleanConstructor;
        default: boolean;
    };
    className: {
        type: StringConstructor;
        default: string;
    };
    overlayClassName: {
        type: StringConstructor;
        default: string;
    };
}>, {
    modalRef: import("vue").Ref<HTMLElement | null, HTMLElement | null>;
    titleId: string;
    overlayClasses: import("vue").ComputedRef<string>;
    modalClasses: import("vue").ComputedRef<string>;
    handleOutsideClick: (event: MouseEvent) => void;
    handleKeyDown: (event: KeyboardEvent) => void;
    onModalOpen: () => void;
    onClose: () => void;
}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, ("close" | "open")[], "close" | "open", import("vue").PublicProps, Readonly<import("vue").ExtractPropTypes<{
    content: {
        type: StringConstructor;
        default: string;
    };
    isOpen: {
        type: BooleanConstructor;
        default: boolean;
    };
    title: {
        type: StringConstructor;
        default: string;
    };
    size: {
        type: PropType<ModalSize>;
        default: string;
    };
    position: {
        type: PropType<ModalPosition>;
        default: string;
    };
    closeOnOutsideClick: {
        type: BooleanConstructor;
        default: boolean;
    };
    closeOnEscape: {
        type: BooleanConstructor;
        default: boolean;
    };
    showCloseButton: {
        type: BooleanConstructor;
        default: boolean;
    };
    className: {
        type: StringConstructor;
        default: string;
    };
    overlayClassName: {
        type: StringConstructor;
        default: string;
    };
}>> & Readonly<{
    onClose?: ((...args: any[]) => any) | undefined;
    onOpen?: ((...args: any[]) => any) | undefined;
}>, {
    size: ModalSize;
    className: string;
    title: string;
    content: string;
    isOpen: boolean;
    position: ModalPosition;
    closeOnOutsideClick: boolean;
    closeOnEscape: boolean;
    showCloseButton: boolean;
    overlayClassName: string;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, true, {}, any>;
