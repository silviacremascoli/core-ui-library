import { PropType } from 'vue';
import { InputType, InputVariant, InputShape, InputSize } from "../../components/Input/Input.types.js";
import type { FontAwesomeIconName } from "../../components/Icon/Icon.types.js";
declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: import("vue").DefineComponent<import("vue").ExtractPropTypes<{
    label: {
        type: StringConstructor;
        default: string;
    };
    type: {
        type: PropType<InputType>;
        default: string;
        validator: (value: string) => boolean;
    };
    placeholder: {
        type: StringConstructor;
        default: string;
    };
    disabled: {
        type: BooleanConstructor;
        default: boolean;
    };
    readOnly: {
        type: BooleanConstructor;
        default: boolean;
    };
    required: {
        type: BooleanConstructor;
        default: boolean;
    };
    value: {
        type: StringConstructor;
        default: string;
    };
    variant: {
        type: PropType<InputVariant>;
        default: string;
        validator: (value: string) => boolean;
    };
    errorMessage: {
        type: StringConstructor;
        default: string;
    };
    id: {
        type: StringConstructor;
        default: string;
    };
    ariaDescribedBy: {
        type: StringConstructor;
        default: string;
    };
    shape: {
        type: PropType<InputShape>;
        default: string;
        validator: (value: string) => boolean;
    };
    size: {
        type: PropType<InputSize>;
        default: string;
        validator: (value: string) => boolean;
    };
    fullWidth: {
        type: BooleanConstructor;
        default: boolean;
    };
    clearable: {
        type: BooleanConstructor;
        default: boolean;
    };
    iconLeft: {
        type: PropType<FontAwesomeIconName>;
        default: string;
    };
    iconRight: {
        type: PropType<FontAwesomeIconName>;
        default: string;
    };
    className: {
        type: StringConstructor;
        default: string;
    };
}>, {
    generatedId: string;
}, {}, {
    hasWrapper(): boolean;
    inputId(): string;
    errorId(): string;
    hasError(): boolean;
    describedBy(): string | undefined;
    inputClasses(): Record<string, boolean>;
    wrapperClasses(): Record<string, boolean>;
}, {
    onInput(event: Event): void;
    onClear(): void;
}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<import("vue").ExtractPropTypes<{
    label: {
        type: StringConstructor;
        default: string;
    };
    type: {
        type: PropType<InputType>;
        default: string;
        validator: (value: string) => boolean;
    };
    placeholder: {
        type: StringConstructor;
        default: string;
    };
    disabled: {
        type: BooleanConstructor;
        default: boolean;
    };
    readOnly: {
        type: BooleanConstructor;
        default: boolean;
    };
    required: {
        type: BooleanConstructor;
        default: boolean;
    };
    value: {
        type: StringConstructor;
        default: string;
    };
    variant: {
        type: PropType<InputVariant>;
        default: string;
        validator: (value: string) => boolean;
    };
    errorMessage: {
        type: StringConstructor;
        default: string;
    };
    id: {
        type: StringConstructor;
        default: string;
    };
    ariaDescribedBy: {
        type: StringConstructor;
        default: string;
    };
    shape: {
        type: PropType<InputShape>;
        default: string;
        validator: (value: string) => boolean;
    };
    size: {
        type: PropType<InputSize>;
        default: string;
        validator: (value: string) => boolean;
    };
    fullWidth: {
        type: BooleanConstructor;
        default: boolean;
    };
    clearable: {
        type: BooleanConstructor;
        default: boolean;
    };
    iconLeft: {
        type: PropType<FontAwesomeIconName>;
        default: string;
    };
    iconRight: {
        type: PropType<FontAwesomeIconName>;
        default: string;
    };
    className: {
        type: StringConstructor;
        default: string;
    };
}>> & Readonly<{}>, {
    value: string;
    label: string;
    disabled: boolean;
    size: InputSize;
    className: string;
    id: string;
    variant: InputVariant;
    shape: InputShape;
    fullWidth: boolean;
    iconLeft: string;
    iconRight: string;
    type: InputType;
    placeholder: string;
    readOnly: boolean;
    required: boolean;
    errorMessage: string;
    ariaDescribedBy: string;
    clearable: boolean;
}, {}, {
    Icon: import("vue").DefineComponent<import("vue").ExtractPropTypes<{
        icon: {
            type: StringConstructor;
            required: true;
            description: string;
        };
        size: {
            type: PropType<import("../index.js").IconSize>;
            default: string;
        };
        color: {
            type: PropType<import("../index.js").IconColor>;
            default: string;
        };
        asLink: {
            type: BooleanConstructor;
            default: boolean;
        };
        href: {
            type: StringConstructor;
            default: string;
        };
        target: {
            type: PropType<"_blank" | "_self" | "_parent" | "_top">;
            default: string;
        };
        rel: {
            type: StringConstructor;
            default: string;
        };
        className: {
            type: StringConstructor;
            default: string;
        };
        ariaLabel: {
            type: StringConstructor;
            default: string;
        };
        ariaHidden: {
            type: BooleanConstructor;
            default: boolean;
        };
        aria: {
            type: PropType<Record<string, string>>;
            default: () => {};
        };
        onClick: {
            type: PropType<(event: MouseEvent) => void>;
            default: undefined;
        };
    }>, {
        classNames: import("vue").ComputedRef<string>;
        iconMarkup: import("vue").ComputedRef<string | undefined>;
    }, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<import("vue").ExtractPropTypes<{
        icon: {
            type: StringConstructor;
            required: true;
            description: string;
        };
        size: {
            type: PropType<import("../index.js").IconSize>;
            default: string;
        };
        color: {
            type: PropType<import("../index.js").IconColor>;
            default: string;
        };
        asLink: {
            type: BooleanConstructor;
            default: boolean;
        };
        href: {
            type: StringConstructor;
            default: string;
        };
        target: {
            type: PropType<"_blank" | "_self" | "_parent" | "_top">;
            default: string;
        };
        rel: {
            type: StringConstructor;
            default: string;
        };
        className: {
            type: StringConstructor;
            default: string;
        };
        ariaLabel: {
            type: StringConstructor;
            default: string;
        };
        ariaHidden: {
            type: BooleanConstructor;
            default: boolean;
        };
        aria: {
            type: PropType<Record<string, string>>;
            default: () => {};
        };
        onClick: {
            type: PropType<(event: MouseEvent) => void>;
            default: undefined;
        };
    }>> & Readonly<{}>, {
        size: import("../index.js").IconSize;
        color: import("../index.js").IconColor;
        asLink: boolean;
        href: string;
        target: "_blank" | "_self" | "_parent" | "_top";
        rel: string;
        className: string;
        ariaLabel: string;
        ariaHidden: boolean;
        aria: Record<string, string>;
        onClick: (event: MouseEvent) => void;
    }, {}, {}, {}, string, import("vue").ComponentProvideOptions, true, {}, any>;
}, {}, string, import("vue").ComponentProvideOptions, true, {}, any>;
