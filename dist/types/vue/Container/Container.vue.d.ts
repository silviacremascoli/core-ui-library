import { PropType } from 'vue';
import type { ContainerSize, ContainerAlign } from "../../components/Container/Container.types.js";
declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: import("vue").DefineComponent<import("vue").ExtractPropTypes<{
    content: {
        type: StringConstructor;
        default: string;
    };
    size: {
        type: PropType<ContainerSize>;
        default: string;
    };
    align: {
        type: PropType<ContainerAlign>;
        default: string;
    };
    noPadding: {
        type: BooleanConstructor;
        default: boolean;
    };
    fluid: {
        type: BooleanConstructor;
        default: boolean;
    };
    queryable: {
        type: BooleanConstructor;
        default: boolean;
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
    content: {
        type: StringConstructor;
        default: string;
    };
    size: {
        type: PropType<ContainerSize>;
        default: string;
    };
    align: {
        type: PropType<ContainerAlign>;
        default: string;
    };
    noPadding: {
        type: BooleanConstructor;
        default: boolean;
    };
    fluid: {
        type: BooleanConstructor;
        default: boolean;
    };
    queryable: {
        type: BooleanConstructor;
        default: boolean;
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
    size: ContainerSize;
    className: string;
    content: string;
    align: ContainerAlign;
    noPadding: boolean;
    fluid: boolean;
    queryable: boolean;
    as: string;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, true, {}, any>;
