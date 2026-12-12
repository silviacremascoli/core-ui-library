import { PropType } from 'vue';
import type { CheckboxSize, CheckboxVariant } from "../../components/Checkbox/Checkbox.types.js";
declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: import("vue").DefineComponent<import("vue").ExtractPropTypes<{
    label: {
        type: StringConstructor;
        default: string;
    };
    modelValue: {
        type: BooleanConstructor;
        default: boolean;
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
    size: {
        type: PropType<CheckboxSize>;
        default: string;
    };
    variant: {
        type: PropType<CheckboxVariant>;
        default: string;
    };
    id: {
        type: StringConstructor;
        default: string;
    };
    name: {
        type: StringConstructor;
        default: string;
    };
    value: {
        type: StringConstructor;
        default: string;
    };
    required: {
        type: BooleanConstructor;
        default: boolean;
    };
    indeterminate: {
        type: BooleanConstructor;
        default: boolean;
    };
    className: {
        type: StringConstructor;
        default: string;
    };
}>, {
    checkboxRef: import("vue").Ref<HTMLInputElement | null, HTMLInputElement | null>;
    inputId: import("vue").ComputedRef<string>;
    errorId: import("vue").ComputedRef<string>;
    hasError: import("vue").ComputedRef<boolean>;
    describedBy: import("vue").ComputedRef<string | undefined>;
    wrapperClasses: import("vue").ComputedRef<string>;
    handleChange: (event: Event) => void;
}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, ("change" | "update:modelValue")[], "change" | "update:modelValue", import("vue").PublicProps, Readonly<import("vue").ExtractPropTypes<{
    label: {
        type: StringConstructor;
        default: string;
    };
    modelValue: {
        type: BooleanConstructor;
        default: boolean;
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
    size: {
        type: PropType<CheckboxSize>;
        default: string;
    };
    variant: {
        type: PropType<CheckboxVariant>;
        default: string;
    };
    id: {
        type: StringConstructor;
        default: string;
    };
    name: {
        type: StringConstructor;
        default: string;
    };
    value: {
        type: StringConstructor;
        default: string;
    };
    required: {
        type: BooleanConstructor;
        default: boolean;
    };
    indeterminate: {
        type: BooleanConstructor;
        default: boolean;
    };
    className: {
        type: StringConstructor;
        default: string;
    };
}>> & Readonly<{
    onChange?: ((...args: any[]) => any) | undefined;
    "onUpdate:modelValue"?: ((...args: any[]) => any) | undefined;
}>, {
    name: string;
    value: string;
    label: string;
    error: boolean;
    disabled: boolean;
    size: CheckboxSize;
    className: string;
    id: string;
    variant: CheckboxVariant;
    required: boolean;
    errorMessage: string;
    indeterminate: boolean;
    modelValue: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, true, {}, any>;
