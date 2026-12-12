import { PropType } from 'vue';
import type { CardSize, CardVariant, CardPadding } from "../../components/Card/Card.types.js";
declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: import("vue").DefineComponent<import("vue").ExtractPropTypes<{
    content: {
        type: StringConstructor;
        default: string;
    };
    size: {
        type: PropType<CardSize>;
        default: string;
    };
    variant: {
        type: PropType<CardVariant>;
        default: string;
    };
    padding: {
        type: PropType<CardPadding>;
        default: string;
    };
    interactive: {
        type: BooleanConstructor;
        default: boolean;
    };
    className: {
        type: StringConstructor;
        default: string;
    };
    onClick: {
        type: PropType<(event: MouseEvent) => void>;
        default: undefined;
    };
}>, {
    classNames: import("vue").ComputedRef<string>;
    handleKeyDown: (event: KeyboardEvent) => void;
}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<import("vue").ExtractPropTypes<{
    content: {
        type: StringConstructor;
        default: string;
    };
    size: {
        type: PropType<CardSize>;
        default: string;
    };
    variant: {
        type: PropType<CardVariant>;
        default: string;
    };
    padding: {
        type: PropType<CardPadding>;
        default: string;
    };
    interactive: {
        type: BooleanConstructor;
        default: boolean;
    };
    className: {
        type: StringConstructor;
        default: string;
    };
    onClick: {
        type: PropType<(event: MouseEvent) => void>;
        default: undefined;
    };
}>> & Readonly<{}>, {
    size: CardSize;
    className: string;
    onClick: (event: MouseEvent) => void;
    content: string;
    variant: CardVariant;
    padding: CardPadding;
    interactive: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, true, {}, any>;
