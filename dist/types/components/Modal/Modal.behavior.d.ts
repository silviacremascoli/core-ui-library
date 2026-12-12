export interface ModalBehaviorOptions {
    /** Called after the dialog closes (overlay hidden). */
    onClose?: () => void;
    /** Close on Escape (default true). */
    closeOnEscape?: boolean;
    /** Close when clicking the overlay outside the dialog (default true). */
    closeOnOutsideClick?: boolean;
}
export declare function initModal(root?: ParentNode, options?: ModalBehaviorOptions): void;
