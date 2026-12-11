import { PropType } from 'vue';
import type { TextareaSize } from "../../components/Textarea/Textarea.types.js";
declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: import("vue").DefineComponent<import("vue").ExtractPropTypes<{
    modelValue: {
        type: StringConstructor;
        default: string;
    };
    label: {
        type: StringConstructor;
        default: string;
    };
    ariaLabel: {
        type: StringConstructor;
        default: string;
    };
    ariaDescribedBy: {
        type: StringConstructor;
        default: string;
    };
    placeholder: {
        type: StringConstructor;
        default: string;
    };
    size: {
        type: PropType<TextareaSize>;
        default: string;
    };
    disabled: {
        type: BooleanConstructor;
        default: boolean;
    };
    error: {
        type: BooleanConstructor;
        default: boolean;
    };
    errorMessage: {
        type: StringConstructor;
        default: string;
    };
    rows: {
        type: NumberConstructor;
        default: number;
    };
    cols: {
        type: NumberConstructor;
        default: undefined;
    };
    readOnly: {
        type: BooleanConstructor;
        default: boolean;
    };
    required: {
        type: BooleanConstructor;
        default: boolean;
    };
    id: {
        type: StringConstructor;
        default: string;
    };
    name: {
        type: StringConstructor;
        default: string;
    };
    maxLength: {
        type: NumberConstructor;
        default: undefined;
    };
    minLength: {
        type: NumberConstructor;
        default: undefined;
    };
    className: {
        type: StringConstructor;
        default: string;
    };
}>, {
    textareaId: import("vue").ComputedRef<string>;
    describedBy: import("vue").ComputedRef<string | undefined>;
    classNames: import("vue").ComputedRef<string>;
    characterCount: import("vue").Ref<number, number>;
    handleInput: (event: Event) => void;
}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, ("focus" | "blur" | "change" | "update:modelValue")[], "focus" | "blur" | "change" | "update:modelValue", import("vue").PublicProps, Readonly<import("vue").ExtractPropTypes<{
    modelValue: {
        type: StringConstructor;
        default: string;
    };
    label: {
        type: StringConstructor;
        default: string;
    };
    ariaLabel: {
        type: StringConstructor;
        default: string;
    };
    ariaDescribedBy: {
        type: StringConstructor;
        default: string;
    };
    placeholder: {
        type: StringConstructor;
        default: string;
    };
    size: {
        type: PropType<TextareaSize>;
        default: string;
    };
    disabled: {
        type: BooleanConstructor;
        default: boolean;
    };
    error: {
        type: BooleanConstructor;
        default: boolean;
    };
    errorMessage: {
        type: StringConstructor;
        default: string;
    };
    rows: {
        type: NumberConstructor;
        default: number;
    };
    cols: {
        type: NumberConstructor;
        default: undefined;
    };
    readOnly: {
        type: BooleanConstructor;
        default: boolean;
    };
    required: {
        type: BooleanConstructor;
        default: boolean;
    };
    id: {
        type: StringConstructor;
        default: string;
    };
    name: {
        type: StringConstructor;
        default: string;
    };
    maxLength: {
        type: NumberConstructor;
        default: undefined;
    };
    minLength: {
        type: NumberConstructor;
        default: undefined;
    };
    className: {
        type: StringConstructor;
        default: string;
    };
}>> & Readonly<{
    onFocus?: ((...args: any[]) => any) | undefined;
    onBlur?: ((...args: any[]) => any) | undefined;
    onChange?: ((...args: any[]) => any) | undefined;
    "onUpdate:modelValue"?: ((...args: any[]) => any) | undefined;
}>, {
    name: string;
    label: string;
    rows: number;
    error: boolean;
    disabled: boolean;
    size: TextareaSize;
    className: string;
    ariaLabel: string;
    id: string;
    maxLength: number;
    minLength: number;
    placeholder: string;
    readOnly: boolean;
    required: boolean;
    errorMessage: string;
    ariaDescribedBy: string;
    cols: number;
    modelValue: string;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, true, {}, any>;
