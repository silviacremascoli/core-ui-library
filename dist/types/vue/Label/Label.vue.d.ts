import { PropType } from 'vue';
import type { LabelSize, LabelWeight, LabelColor } from "../../components/Label/Label.types.js";
declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: import("vue").DefineComponent<import("vue").ExtractPropTypes<{
    content: {
        type: StringConstructor;
        default: string;
    };
    htmlFor: {
        type: StringConstructor;
        default: string;
    };
    size: {
        type: PropType<LabelSize>;
        default: string;
    };
    weight: {
        type: PropType<LabelWeight>;
        default: string;
    };
    color: {
        type: PropType<LabelColor>;
        default: string;
    };
    required: {
        type: BooleanConstructor;
        default: boolean;
    };
    disabled: {
        type: BooleanConstructor;
        default: boolean;
    };
    visuallyHidden: {
        type: BooleanConstructor;
        default: boolean;
    };
    className: {
        type: StringConstructor;
        default: string;
    };
}>, {
    classNames: import("vue").ComputedRef<string>;
}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<import("vue").ExtractPropTypes<{
    content: {
        type: StringConstructor;
        default: string;
    };
    htmlFor: {
        type: StringConstructor;
        default: string;
    };
    size: {
        type: PropType<LabelSize>;
        default: string;
    };
    weight: {
        type: PropType<LabelWeight>;
        default: string;
    };
    color: {
        type: PropType<LabelColor>;
        default: string;
    };
    required: {
        type: BooleanConstructor;
        default: boolean;
    };
    disabled: {
        type: BooleanConstructor;
        default: boolean;
    };
    visuallyHidden: {
        type: BooleanConstructor;
        default: boolean;
    };
    className: {
        type: StringConstructor;
        default: string;
    };
}>> & Readonly<{}>, {
    weight: LabelWeight;
    disabled: boolean;
    size: LabelSize;
    color: LabelColor;
    className: string;
    content: string;
    required: boolean;
    htmlFor: string;
    visuallyHidden: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, true, {}, any>;
