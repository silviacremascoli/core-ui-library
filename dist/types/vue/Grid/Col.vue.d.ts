import { PropType } from 'vue';
import type { GridColSize, GridOffset, GridOrder, GridBreakpoint } from "../../components/Grid/Grid.types.js";
declare function isValidSize(value: unknown): boolean;
declare function isValidOrder(value: unknown): boolean;
declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: import("vue").DefineComponent<import("vue").ExtractPropTypes<{
    span: {
        type: PropType<GridColSize>;
        default: undefined;
        validator: typeof isValidSize;
    };
    sm: {
        type: PropType<GridColSize>;
        default: undefined;
        validator: typeof isValidSize;
    };
    md: {
        type: PropType<GridColSize>;
        default: undefined;
        validator: typeof isValidSize;
    };
    lg: {
        type: PropType<GridColSize>;
        default: undefined;
        validator: typeof isValidSize;
    };
    xl: {
        type: PropType<GridColSize>;
        default: undefined;
        validator: typeof isValidSize;
    };
    xxl: {
        type: PropType<GridColSize>;
        default: undefined;
        validator: typeof isValidSize;
    };
    offset: {
        type: PropType<GridOffset>;
        default: undefined;
    };
    offsetSm: {
        type: PropType<GridOffset>;
        default: undefined;
    };
    offsetMd: {
        type: PropType<GridOffset>;
        default: undefined;
    };
    offsetLg: {
        type: PropType<GridOffset>;
        default: undefined;
    };
    offsetXl: {
        type: PropType<GridOffset>;
        default: undefined;
    };
    offsetXxl: {
        type: PropType<GridOffset>;
        default: undefined;
    };
    order: {
        type: PropType<GridOrder>;
        default: undefined;
        validator: typeof isValidOrder;
    };
    orderSm: {
        type: PropType<GridOrder>;
        default: undefined;
        validator: typeof isValidOrder;
    };
    orderMd: {
        type: PropType<GridOrder>;
        default: undefined;
        validator: typeof isValidOrder;
    };
    orderLg: {
        type: PropType<GridOrder>;
        default: undefined;
        validator: typeof isValidOrder;
    };
    orderXl: {
        type: PropType<GridOrder>;
        default: undefined;
        validator: typeof isValidOrder;
    };
    orderXxl: {
        type: PropType<GridOrder>;
        default: undefined;
        validator: typeof isValidOrder;
    };
    hide: {
        type: BooleanConstructor;
        default: boolean;
    };
    hideBelow: {
        type: PropType<GridBreakpoint>;
        default: undefined;
    };
    showBelow: {
        type: PropType<GridBreakpoint>;
        default: undefined;
    };
    as: {
        type: StringConstructor;
        default: string;
    };
    className: {
        type: StringConstructor;
        default: string;
    };
}>, {
    classNames: import("vue").ComputedRef<string>;
}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<import("vue").ExtractPropTypes<{
    span: {
        type: PropType<GridColSize>;
        default: undefined;
        validator: typeof isValidSize;
    };
    sm: {
        type: PropType<GridColSize>;
        default: undefined;
        validator: typeof isValidSize;
    };
    md: {
        type: PropType<GridColSize>;
        default: undefined;
        validator: typeof isValidSize;
    };
    lg: {
        type: PropType<GridColSize>;
        default: undefined;
        validator: typeof isValidSize;
    };
    xl: {
        type: PropType<GridColSize>;
        default: undefined;
        validator: typeof isValidSize;
    };
    xxl: {
        type: PropType<GridColSize>;
        default: undefined;
        validator: typeof isValidSize;
    };
    offset: {
        type: PropType<GridOffset>;
        default: undefined;
    };
    offsetSm: {
        type: PropType<GridOffset>;
        default: undefined;
    };
    offsetMd: {
        type: PropType<GridOffset>;
        default: undefined;
    };
    offsetLg: {
        type: PropType<GridOffset>;
        default: undefined;
    };
    offsetXl: {
        type: PropType<GridOffset>;
        default: undefined;
    };
    offsetXxl: {
        type: PropType<GridOffset>;
        default: undefined;
    };
    order: {
        type: PropType<GridOrder>;
        default: undefined;
        validator: typeof isValidOrder;
    };
    orderSm: {
        type: PropType<GridOrder>;
        default: undefined;
        validator: typeof isValidOrder;
    };
    orderMd: {
        type: PropType<GridOrder>;
        default: undefined;
        validator: typeof isValidOrder;
    };
    orderLg: {
        type: PropType<GridOrder>;
        default: undefined;
        validator: typeof isValidOrder;
    };
    orderXl: {
        type: PropType<GridOrder>;
        default: undefined;
        validator: typeof isValidOrder;
    };
    orderXxl: {
        type: PropType<GridOrder>;
        default: undefined;
        validator: typeof isValidOrder;
    };
    hide: {
        type: BooleanConstructor;
        default: boolean;
    };
    hideBelow: {
        type: PropType<GridBreakpoint>;
        default: undefined;
    };
    showBelow: {
        type: PropType<GridBreakpoint>;
        default: undefined;
    };
    as: {
        type: StringConstructor;
        default: string;
    };
    className: {
        type: StringConstructor;
        default: string;
    };
}>> & Readonly<{}>, {
    sm: GridColSize;
    md: GridColSize;
    lg: GridColSize;
    xl: GridColSize;
    xxl: GridColSize;
    span: GridColSize;
    className: string;
    hide: boolean;
    as: string;
    offset: GridOffset;
    offsetSm: GridOffset;
    offsetMd: GridOffset;
    offsetLg: GridOffset;
    offsetXl: GridOffset;
    offsetXxl: GridOffset;
    order: GridOrder;
    orderSm: GridOrder;
    orderMd: GridOrder;
    orderLg: GridOrder;
    orderXl: GridOrder;
    orderXxl: GridOrder;
    hideBelow: GridBreakpoint;
    showBelow: GridBreakpoint;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, true, {}, any>;
