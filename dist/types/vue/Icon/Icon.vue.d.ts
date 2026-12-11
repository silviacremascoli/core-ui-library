import { PropType } from 'vue';
import type { IconSize, IconColor } from "../../components/Icon/Icon.types.js";
declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: import("vue").DefineComponent<import("vue").ExtractPropTypes<{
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
        type: PropType<IconColor>;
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
        type: PropType<IconColor>;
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
    color: IconColor;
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
