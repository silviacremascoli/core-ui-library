import { PropType } from 'vue';
import { ButtonVariant, ButtonShape, ButtonSize, ButtonType } from "../../components/Button/Button.types.js";
import type { IconSize } from "../../components/Icon/Icon.types.js";
declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: import("vue").DefineComponent<import("vue").ExtractPropTypes<{
    label: {
        type: StringConstructor;
        default: string;
    };
    variant: {
        type: PropType<ButtonVariant>;
        default: string;
        validator: (value: string) => boolean;
    };
    shape: {
        type: PropType<ButtonShape>;
        default: string;
        validator: (value: string) => boolean;
    };
    size: {
        type: PropType<ButtonSize>;
        default: string;
        validator: (value: string) => boolean;
    };
    iconSize: {
        type: PropType<IconSize>;
        default: undefined;
        validator: (value: string) => boolean;
    };
    href: {
        type: StringConstructor;
        default: undefined;
    };
    iconLeft: {
        type: StringConstructor;
        default: string;
    };
    iconRight: {
        type: StringConstructor;
        default: string;
    };
    disabled: {
        type: BooleanConstructor;
        default: boolean;
    };
    fullWidth: {
        type: BooleanConstructor;
        default: boolean;
    };
    loading: {
        type: BooleanConstructor;
        default: boolean;
    };
    iconOnly: {
        type: BooleanConstructor;
        default: boolean;
    };
    ariaLabel: {
        type: StringConstructor;
        default: string;
    };
    type: {
        type: PropType<ButtonType>;
        default: string;
        validator: (value: string) => boolean;
    };
}>, {}, {}, {
    unavailable(): boolean;
    accessibleLabel(): string | undefined;
    busyState(): boolean | "true" | "false" | undefined;
    disabledState(): boolean | "true" | "false" | undefined;
    linkTabindex(): string | number | undefined;
    resolvedIconSize(): IconSize;
    buttonClasses(): {
        [x: string]: boolean;
        'cui-btn': boolean;
        'cui-btn--rounded': boolean;
        'cui-btn--pill': boolean;
        'cui-btn--full-width': boolean;
        'cui-btn--icon-only': boolean;
        'cui-btn--icon-only-link': boolean;
        'cui-btn--loading': boolean;
        'cui-btn--disabled': boolean;
    };
}, {
    onClick(event: Event): void;
}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, "click"[], "click", import("vue").PublicProps, Readonly<import("vue").ExtractPropTypes<{
    label: {
        type: StringConstructor;
        default: string;
    };
    variant: {
        type: PropType<ButtonVariant>;
        default: string;
        validator: (value: string) => boolean;
    };
    shape: {
        type: PropType<ButtonShape>;
        default: string;
        validator: (value: string) => boolean;
    };
    size: {
        type: PropType<ButtonSize>;
        default: string;
        validator: (value: string) => boolean;
    };
    iconSize: {
        type: PropType<IconSize>;
        default: undefined;
        validator: (value: string) => boolean;
    };
    href: {
        type: StringConstructor;
        default: undefined;
    };
    iconLeft: {
        type: StringConstructor;
        default: string;
    };
    iconRight: {
        type: StringConstructor;
        default: string;
    };
    disabled: {
        type: BooleanConstructor;
        default: boolean;
    };
    fullWidth: {
        type: BooleanConstructor;
        default: boolean;
    };
    loading: {
        type: BooleanConstructor;
        default: boolean;
    };
    iconOnly: {
        type: BooleanConstructor;
        default: boolean;
    };
    ariaLabel: {
        type: StringConstructor;
        default: string;
    };
    type: {
        type: PropType<ButtonType>;
        default: string;
        validator: (value: string) => boolean;
    };
}>> & Readonly<{
    onClick?: ((...args: any[]) => any) | undefined;
}>, {
    label: string;
    disabled: boolean;
    size: ButtonSize;
    href: string;
    ariaLabel: string;
    variant: ButtonVariant;
    shape: ButtonShape;
    fullWidth: boolean;
    loading: boolean;
    iconLeft: string;
    iconRight: string;
    iconOnly: boolean;
    iconSize: IconSize;
    type: ButtonType;
}, {}, {
    Icon: import("vue").DefineComponent<import("vue").ExtractPropTypes<{
        icon: {
            type: StringConstructor;
            required: true;
            description: string;
        };
        size: {
            type: PropType<IconSize>;
            default: string;
        };
        color: {
            type: PropType<import("..").IconColor>;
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
            type: PropType<IconSize>;
            default: string;
        };
        color: {
            type: PropType<import("..").IconColor>;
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
        size: IconSize;
        color: import("..").IconColor;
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
