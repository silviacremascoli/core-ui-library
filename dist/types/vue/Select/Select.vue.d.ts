import { PropType } from 'vue';
import type { SelectOption, SelectSize } from "../../components/Select/Select.types.js";
declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: import("vue").DefineComponent<import("vue").ExtractPropTypes<{
    options: {
        type: PropType<SelectOption[]>;
        default: () => never[];
    };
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
    placeholder: {
        type: StringConstructor;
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
    required: {
        type: BooleanConstructor;
        default: boolean;
    };
    ariaDescribedBy: {
        type: StringConstructor;
        default: string;
    };
    size: {
        type: PropType<SelectSize>;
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
    className: {
        type: StringConstructor;
        default: string;
    };
    fullWidth: {
        type: BooleanConstructor;
        default: boolean;
    };
}>, {
    selectId: import("vue").ComputedRef<string>;
    errorId: import("vue").ComputedRef<string>;
    selected: import("vue").WritableComputedRef<string, string>;
    describedBy: import("vue").ComputedRef<string | undefined>;
    classNames: import("vue").ComputedRef<string>;
    wrapperClass: import("vue").ComputedRef<string>;
    arrowMarkup: string;
    handleChange: (event: Event) => void;
    handleKeydown: (event: KeyboardEvent) => void;
}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, ("focus" | "blur" | "change" | "update:modelValue")[], "focus" | "blur" | "change" | "update:modelValue", import("vue").PublicProps, Readonly<import("vue").ExtractPropTypes<{
    options: {
        type: PropType<SelectOption[]>;
        default: () => never[];
    };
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
    placeholder: {
        type: StringConstructor;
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
    required: {
        type: BooleanConstructor;
        default: boolean;
    };
    ariaDescribedBy: {
        type: StringConstructor;
        default: string;
    };
    size: {
        type: PropType<SelectSize>;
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
    className: {
        type: StringConstructor;
        default: string;
    };
    fullWidth: {
        type: BooleanConstructor;
        default: boolean;
    };
}>> & Readonly<{
    onFocus?: ((...args: any[]) => any) | undefined;
    onBlur?: ((...args: any[]) => any) | undefined;
    onChange?: ((...args: any[]) => any) | undefined;
    "onUpdate:modelValue"?: ((...args: any[]) => any) | undefined;
}>, {
    name: string;
    label: string;
    error: boolean;
    disabled: boolean;
    size: SelectSize;
    className: string;
    ariaLabel: string;
    id: string;
    fullWidth: boolean;
    placeholder: string;
    required: boolean;
    errorMessage: string;
    ariaDescribedBy: string;
    options: SelectOption[];
    modelValue: string;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, true, {}, any>;
