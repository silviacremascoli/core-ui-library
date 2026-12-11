import { PropType } from 'vue';
import type { TypographyVariant, TypographyAlign, TypographyWeight, TypographyLineHeight, TypographyTextWrap, TypographyFontFamily, TypographyColor, TypographyTag } from "../../components/Typography/Typography.types.js";
declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: import("vue").DefineComponent<import("vue").ExtractPropTypes<{
    content: {
        type: StringConstructor;
        default: string;
    };
    tag: {
        type: PropType<TypographyTag>;
        default: string;
    };
    variant: {
        type: PropType<TypographyVariant>;
        default: string;
    };
    align: {
        type: PropType<TypographyAlign>;
        default: string;
    };
    weight: {
        type: PropType<TypographyWeight>;
        default: string;
    };
    lineHeight: {
        type: PropType<TypographyLineHeight>;
        default: string;
    };
    textWrap: {
        type: PropType<TypographyTextWrap>;
        default: string;
    };
    fontFamily: {
        type: PropType<TypographyFontFamily>;
        default: string;
    };
    color: {
        type: PropType<TypographyColor>;
        default: string;
    };
    truncate: {
        type: BooleanConstructor;
        default: boolean;
    };
    noWrap: {
        type: BooleanConstructor;
        default: boolean;
    };
    className: {
        type: StringConstructor;
        default: string;
    };
}>, {
    computedTag: import("vue").ComputedRef<TypographyTag>;
    classNames: import("vue").ComputedRef<string>;
    fontFamilyStyle: import("vue").ComputedRef<{
        fontFamily: string;
    } | undefined>;
}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<import("vue").ExtractPropTypes<{
    content: {
        type: StringConstructor;
        default: string;
    };
    tag: {
        type: PropType<TypographyTag>;
        default: string;
    };
    variant: {
        type: PropType<TypographyVariant>;
        default: string;
    };
    align: {
        type: PropType<TypographyAlign>;
        default: string;
    };
    weight: {
        type: PropType<TypographyWeight>;
        default: string;
    };
    lineHeight: {
        type: PropType<TypographyLineHeight>;
        default: string;
    };
    textWrap: {
        type: PropType<TypographyTextWrap>;
        default: string;
    };
    fontFamily: {
        type: PropType<TypographyFontFamily>;
        default: string;
    };
    color: {
        type: PropType<TypographyColor>;
        default: string;
    };
    truncate: {
        type: BooleanConstructor;
        default: boolean;
    };
    noWrap: {
        type: BooleanConstructor;
        default: boolean;
    };
    className: {
        type: StringConstructor;
        default: string;
    };
}>> & Readonly<{}>, {
    tag: TypographyTag;
    weight: TypographyWeight;
    color: TypographyColor;
    className: string;
    content: string;
    variant: TypographyVariant;
    align: TypographyAlign;
    lineHeight: TypographyLineHeight;
    textWrap: TypographyTextWrap;
    fontFamily: TypographyFontFamily;
    truncate: boolean;
    noWrap: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, true, {}, any>;
