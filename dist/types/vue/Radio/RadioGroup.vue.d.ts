import { PropType } from 'vue';
import type { RadioSize, RadioVariant, RadioOption } from "../../components/Radio/Radio.types.js";
declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: import("vue").DefineComponent<import("vue").ExtractPropTypes<{
    options: {
        type: PropType<RadioOption[]>;
        default: () => never[];
    };
    label: {
        type: StringConstructor;
        default: string;
    };
    modelValue: {
        type: StringConstructor;
        default: string;
    };
    name: {
        type: StringConstructor;
        default: string;
    };
    size: {
        type: PropType<RadioSize>;
        default: string;
    };
    variant: {
        type: PropType<RadioVariant>;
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
    orientation: {
        type: PropType<"horizontal" | "vertical">;
        default: string;
    };
    required: {
        type: BooleanConstructor;
        default: boolean;
    };
    className: {
        type: StringConstructor;
        default: string;
    };
}>, {
    labelId: string;
    errorId: string;
    hasError: import("vue").ComputedRef<boolean>;
    groupClasses: import("vue").ComputedRef<string>;
    handleChange: (value: string, event: Event) => void;
}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, ("change" | "update:modelValue")[], "change" | "update:modelValue", import("vue").PublicProps, Readonly<import("vue").ExtractPropTypes<{
    options: {
        type: PropType<RadioOption[]>;
        default: () => never[];
    };
    label: {
        type: StringConstructor;
        default: string;
    };
    modelValue: {
        type: StringConstructor;
        default: string;
    };
    name: {
        type: StringConstructor;
        default: string;
    };
    size: {
        type: PropType<RadioSize>;
        default: string;
    };
    variant: {
        type: PropType<RadioVariant>;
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
    orientation: {
        type: PropType<"horizontal" | "vertical">;
        default: string;
    };
    required: {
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
    label: string;
    error: boolean;
    disabled: boolean;
    size: RadioSize;
    className: string;
    variant: RadioVariant;
    required: boolean;
    errorMessage: string;
    options: RadioOption[];
    orientation: "horizontal" | "vertical";
    modelValue: string;
}, {}, {
    Radio: import("vue").DefineComponent<import("vue").ExtractPropTypes<{
        label: {
            type: StringConstructor;
            default: string;
        };
        checked: {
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
            type: PropType<RadioSize>;
            default: string;
        };
        variant: {
            type: PropType<RadioVariant>;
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
        ariaDescribedBy: {
            type: StringConstructor;
            default: string;
        };
        className: {
            type: StringConstructor;
            default: string;
        };
    }>, {
        inputId: import("vue").ComputedRef<string>;
        errorId: import("vue").ComputedRef<string>;
        hasError: import("vue").ComputedRef<boolean>;
        describedBy: import("vue").ComputedRef<string | undefined>;
        wrapperClasses: import("vue").ComputedRef<string>;
        handleChange: (event: Event) => void;
    }, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, "change"[], "change", import("vue").PublicProps, Readonly<import("vue").ExtractPropTypes<{
        label: {
            type: StringConstructor;
            default: string;
        };
        checked: {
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
            type: PropType<RadioSize>;
            default: string;
        };
        variant: {
            type: PropType<RadioVariant>;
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
        ariaDescribedBy: {
            type: StringConstructor;
            default: string;
        };
        className: {
            type: StringConstructor;
            default: string;
        };
    }>> & Readonly<{
        onChange?: ((...args: any[]) => any) | undefined;
    }>, {
        name: string;
        value: string;
        label: string;
        error: boolean;
        disabled: boolean;
        size: RadioSize;
        className: string;
        id: string;
        variant: RadioVariant;
        checked: boolean;
        required: boolean;
        errorMessage: string;
        ariaDescribedBy: string;
    }, {}, {}, {}, string, import("vue").ComponentProvideOptions, true, {}, any>;
}, {}, string, import("vue").ComponentProvideOptions, true, {}, any>;
