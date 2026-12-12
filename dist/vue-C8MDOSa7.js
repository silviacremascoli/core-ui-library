import { n as e, t } from "./Select.behavior-D9mtSxm0.js";
import { Fragment as n, Transition as r, computed as i, createBlock as a, createCommentVNode as o, createElementBlock as s, createElementVNode as c, createTextVNode as l, createVNode as u, defineComponent as d, mergeProps as f, nextTick as p, normalizeClass as m, onUnmounted as h, openBlock as g, ref as _, renderList as v, renderSlot as y, resolveComponent as b, resolveDynamicComponent as x, toDisplayString as S, useId as C, vModelSelect as ee, watch as w, withCtx as T, withDirectives as te } from "vue";
//#region src/vue/Icon/Icon.vue?vue&type=script&lang.ts
var ne = d({
	name: "Icon",
	props: {
		icon: {
			type: String,
			required: !0,
			description: "Registered Font Awesome name"
		},
		size: {
			type: String,
			default: "md"
		},
		color: {
			type: String,
			default: ""
		},
		asLink: {
			type: Boolean,
			default: !1
		},
		href: {
			type: String,
			default: "#"
		},
		target: {
			type: String,
			default: "_blank"
		},
		rel: {
			type: String,
			default: "noopener noreferrer"
		},
		className: {
			type: String,
			default: ""
		},
		ariaLabel: {
			type: String,
			default: ""
		},
		ariaHidden: {
			type: Boolean,
			default: !1
		},
		aria: {
			type: Object,
			default: () => ({})
		},
		onClick: {
			type: Function,
			default: void 0
		}
	},
	setup(t) {
		return {
			classNames: i(() => [
				"cui-icon",
				`cui-icon--${t.size}`,
				t.color ? `cui-icon--color-${t.color}` : "",
				t.asLink ? "cui-icon--link" : "",
				t.className
			].filter(Boolean).join(" ")),
			iconMarkup: i(() => e(t.icon))
		};
	}
}), E = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, re = ["innerHTML"];
function ie(e, t, n, r, i, c) {
	return g(), a(x(e.asLink ? "a" : "span"), f({
		class: e.classNames,
		href: e.asLink ? e.href : void 0,
		target: e.asLink ? e.target : void 0,
		rel: e.asLink ? e.rel : void 0,
		"aria-label": e.ariaLabel,
		"aria-hidden": e.ariaHidden,
		role: e.asLink && !e.ariaLabel && !e.iconMarkup ? "img" : void 0,
		onClick: e.onClick
	}, {
		...e.aria,
		...e.$attrs
	}), {
		default: T(() => [e.iconMarkup ? (g(), s("span", {
			key: 0,
			innerHTML: e.iconMarkup
		}, null, 8, re)) : o("", !0)]),
		_: 1
	}, 16, [
		"class",
		"href",
		"target",
		"rel",
		"aria-label",
		"aria-hidden",
		"role",
		"onClick"
	]);
}
var D = /*#__PURE__*/ E(ne, [["render", ie]]), ae = {
	small: "xs",
	medium: "sm",
	large: "md"
}, oe = d({
	name: "Button",
	components: { Icon: D },
	inheritAttrs: !1,
	emits: ["click"],
	props: {
		label: {
			type: String,
			default: ""
		},
		variant: {
			type: String,
			default: "primary",
			validator: (e) => [
				"primary",
				"danger",
				"outline",
				"ghost"
			].includes(e)
		},
		shape: {
			type: String,
			default: "default",
			validator: (e) => [
				"default",
				"rounded",
				"pill"
			].includes(e)
		},
		size: {
			type: String,
			default: "medium",
			validator: (e) => [
				"small",
				"medium",
				"large"
			].includes(e)
		},
		iconSize: {
			type: String,
			default: void 0,
			validator: (e) => [
				"xs",
				"sm",
				"md",
				"lg",
				"xl",
				"2xl"
			].includes(e)
		},
		href: {
			type: String,
			default: void 0
		},
		iconLeft: {
			type: String,
			default: ""
		},
		iconRight: {
			type: String,
			default: ""
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		fullWidth: {
			type: Boolean,
			default: !1
		},
		loading: {
			type: Boolean,
			default: !1
		},
		iconOnly: {
			type: Boolean,
			default: !1
		},
		ariaLabel: {
			type: String,
			default: ""
		},
		type: {
			type: String,
			default: "button",
			validator: (e) => [
				"button",
				"submit",
				"reset"
			].includes(e)
		}
	},
	computed: {
		unavailable() {
			return this.disabled || this.loading;
		},
		accessibleLabel() {
			let e = this.$attrs["aria-label"];
			return this.ariaLabel || e || (this.iconOnly ? this.label : void 0);
		},
		busyState() {
			let e = this.$attrs["aria-busy"];
			return this.loading ? !0 : e === !0 || e === !1 || e === "true" || e === "false" ? e : void 0;
		},
		disabledState() {
			let e = this.$attrs["aria-disabled"];
			return this.unavailable ? !0 : e === !0 || e === !1 || e === "true" || e === "false" ? e : void 0;
		},
		linkTabindex() {
			let e = this.$attrs.tabindex ?? this.$attrs.tabIndex;
			return this.unavailable ? -1 : typeof e == "string" || typeof e == "number" ? e : void 0;
		},
		resolvedIconSize() {
			return this.iconSize || ae[this.size] || "md";
		},
		buttonClasses() {
			return {
				"cui-btn": !0,
				[`cui-btn--${this.variant}`]: !0,
				[`cui-btn--${this.size}`]: !0,
				"cui-btn--rounded": this.shape === "rounded",
				"cui-btn--pill": this.shape === "pill",
				"cui-btn--full-width": this.fullWidth,
				"cui-btn--icon-only": this.iconOnly,
				"cui-btn--icon-only-link": this.href !== void 0 && this.iconOnly,
				"cui-btn--loading": this.loading,
				"cui-btn--disabled": this.href !== void 0 && this.unavailable
			};
		}
	},
	methods: { onClick(e) {
		!this.disabled && !this.loading && this.$emit("click", e);
	} }
}), se = [
	"href",
	"aria-label",
	"aria-busy",
	"aria-disabled",
	"tabindex"
], O = {
	key: 1,
	class: "cui-btn--icon"
}, k = { key: 2 }, A = {
	key: 4,
	class: "cui-btn--icon"
}, j = [
	"type",
	"disabled",
	"aria-label",
	"aria-busy"
], M = {
	key: 1,
	class: "cui-btn--icon"
}, N = { key: 2 }, P = {
	key: 4,
	class: "cui-btn--icon"
};
function F(e, t, n, r, i, c) {
	let u = b("Icon");
	return e.href === void 0 ? (g(), s("button", f({ key: 1 }, e.$attrs, {
		type: e.type,
		class: e.buttonClasses,
		disabled: e.unavailable,
		"aria-label": e.accessibleLabel,
		"aria-busy": e.busyState,
		onClick: t[1] ||= (...t) => e.onClick && e.onClick(...t)
	}), [
		e.iconLeft && !e.$slots.iconLeft ? (g(), a(u, {
			key: 0,
			icon: e.iconLeft,
			size: e.resolvedIconSize,
			ariaHidden: "",
			class: "cui-btn--icon"
		}, null, 8, ["icon", "size"])) : o("", !0),
		e.$slots.iconLeft ? (g(), s("span", M, [y(e.$slots, "iconLeft")])) : o("", !0),
		e.iconOnly ? o("", !0) : (g(), s("span", N, [y(e.$slots, "default", {}, () => [l(S(e.label), 1)])])),
		e.iconRight && !e.$slots.iconRight ? (g(), a(u, {
			key: 3,
			icon: e.iconRight,
			size: e.resolvedIconSize,
			ariaHidden: "",
			class: "cui-btn--icon"
		}, null, 8, ["icon", "size"])) : o("", !0),
		e.$slots.iconRight ? (g(), s("span", P, [y(e.$slots, "iconRight")])) : o("", !0)
	], 16, j)) : (g(), s("a", f({ key: 0 }, e.$attrs, {
		href: e.unavailable ? void 0 : e.href,
		class: e.buttonClasses,
		"aria-label": e.accessibleLabel,
		"aria-busy": e.busyState,
		"aria-disabled": e.disabledState,
		tabindex: e.linkTabindex,
		onClick: t[0] ||= (...t) => e.onClick && e.onClick(...t)
	}), [
		e.iconLeft && !e.$slots.iconLeft ? (g(), a(u, {
			key: 0,
			icon: e.iconLeft,
			size: e.resolvedIconSize,
			ariaHidden: "",
			class: "cui-btn--icon"
		}, null, 8, ["icon", "size"])) : o("", !0),
		e.$slots.iconLeft ? (g(), s("span", O, [y(e.$slots, "iconLeft")])) : o("", !0),
		e.iconOnly ? o("", !0) : (g(), s("span", k, [y(e.$slots, "default", {}, () => [l(S(e.label), 1)])])),
		e.iconRight && !e.$slots.iconRight ? (g(), a(u, {
			key: 3,
			icon: e.iconRight,
			size: e.resolvedIconSize,
			ariaHidden: "",
			class: "cui-btn--icon"
		}, null, 8, ["icon", "size"])) : o("", !0),
		e.$slots.iconRight ? (g(), s("span", A, [y(e.$slots, "iconRight")])) : o("", !0)
	], 16, se));
}
//#endregion
//#region src/vue/Button/index.ts
var I = /* @__PURE__ */ E(oe, [["render", F]]), L = d({
	name: "Input",
	components: { Icon: D },
	props: {
		label: {
			type: String,
			default: ""
		},
		type: {
			type: String,
			default: "text",
			validator: (e) => [
				"text",
				"date",
				"time",
				"search",
				"email",
				"password",
				"number",
				"tel",
				"url"
			].includes(e)
		},
		placeholder: {
			type: String,
			default: ""
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		readOnly: {
			type: Boolean,
			default: !1
		},
		required: {
			type: Boolean,
			default: !1
		},
		value: {
			type: String,
			default: ""
		},
		variant: {
			type: String,
			default: "default",
			validator: (e) => [
				"default",
				"error",
				"success"
			].includes(e)
		},
		errorMessage: {
			type: String,
			default: ""
		},
		id: {
			type: String,
			default: ""
		},
		ariaDescribedBy: {
			type: String,
			default: ""
		},
		shape: {
			type: String,
			default: "default",
			validator: (e) => [
				"default",
				"rounded",
				"pill"
			].includes(e)
		},
		size: {
			type: String,
			default: "medium",
			validator: (e) => [
				"small",
				"medium",
				"large"
			].includes(e)
		},
		fullWidth: {
			type: Boolean,
			default: !1
		},
		clearable: {
			type: Boolean,
			default: !1
		},
		iconLeft: {
			type: String,
			default: ""
		},
		iconRight: {
			type: String,
			default: ""
		},
		className: {
			type: String,
			default: ""
		}
	},
	setup() {
		return { generatedId: C() };
	},
	computed: {
		hasWrapper() {
			return !!(this.iconLeft || this.iconRight || this.$slots.iconLeft || this.$slots.iconRight || this.clearable || this.fullWidth);
		},
		inputId() {
			return this.id || `cui-input-${this.generatedId}`;
		},
		errorId() {
			return `${this.inputId}-error`;
		},
		hasError() {
			return this.variant === "error" && !!this.errorMessage;
		},
		describedBy() {
			return [this.ariaDescribedBy, this.hasError ? this.errorId : ""].filter(Boolean).join(" ") || void 0;
		},
		inputClasses() {
			return {
				"cui-input": !0,
				[`cui-input--${this.variant}`]: this.variant !== "default",
				[`cui-input--${this.size}`]: this.size !== "medium",
				"cui-input--rounded": this.shape === "rounded",
				"cui-input--pill": this.shape === "pill",
				"cui-input--full-width": this.fullWidth && !this.hasWrapper,
				"cui-input--has-icon-left": !!(this.iconLeft || this.$slots.iconLeft),
				"cui-input--has-icon-right": !!(this.iconRight || this.$slots.iconRight || this.clearable),
				[this.className]: !this.hasWrapper && !!this.className
			};
		},
		wrapperClasses() {
			return {
				"cui-input-wrapper": !0,
				"cui-input-wrapper--full-width": this.fullWidth,
				[this.className]: !!this.className
			};
		}
	},
	methods: {
		onInput(e) {
			this.$emit("input", e.target.value);
		},
		onClear() {
			this.$emit("clear"), this.$emit("input", "");
		}
	}
}), R = {
	key: 0,
	class: "cui-input--icon-left"
}, z = [
	"id",
	"type",
	"aria-label",
	"aria-invalid",
	"aria-describedby",
	"placeholder",
	"disabled",
	"readonly",
	"required",
	"value"
], B = {
	key: 2,
	class: "cui-input--icon-right"
}, V = [
	"id",
	"type",
	"aria-label",
	"aria-invalid",
	"aria-describedby",
	"placeholder",
	"disabled",
	"readonly",
	"required",
	"value"
], H = ["id"];
function U(e, t, r, i, l, u) {
	let d = b("Icon");
	return g(), s(n, null, [e.hasWrapper ? (g(), s("div", {
		key: 0,
		class: m(e.wrapperClasses)
	}, [
		e.$slots.iconLeft || e.iconLeft ? (g(), s("span", R, [y(e.$slots, "iconLeft", {}, () => [e.iconLeft ? (g(), a(d, {
			key: 0,
			icon: e.iconLeft,
			"aria-hidden": !0
		}, null, 8, ["icon"])) : o("", !0)])])) : o("", !0),
		c("input", f({
			id: e.inputId,
			type: e.type,
			class: e.inputClasses,
			"aria-label": e.label,
			"aria-invalid": e.variant === "error" || void 0,
			"aria-describedby": e.describedBy,
			placeholder: e.placeholder,
			disabled: e.disabled,
			readonly: e.readOnly,
			required: e.required,
			value: e.value,
			onInput: t[0] ||= (...t) => e.onInput && e.onInput(...t)
		}, e.$attrs), null, 16, z),
		e.clearable ? (g(), s("button", {
			key: 1,
			type: "button",
			class: "cui-input__clear-btn",
			"aria-label": "Clear search input",
			onClick: t[1] ||= (...t) => e.onClear && e.onClear(...t)
		}, " ✕ ")) : e.$slots.iconRight || e.iconRight ? (g(), s("span", B, [y(e.$slots, "iconRight", {}, () => [e.iconRight ? (g(), a(d, {
			key: 0,
			icon: e.iconRight,
			"aria-hidden": !0
		}, null, 8, ["icon"])) : o("", !0)])])) : o("", !0)
	], 2)) : (g(), s("input", f({
		key: 1,
		id: e.inputId,
		type: e.type,
		class: e.inputClasses,
		"aria-label": e.label,
		"aria-invalid": e.variant === "error" || void 0,
		"aria-describedby": e.describedBy,
		placeholder: e.placeholder,
		disabled: e.disabled,
		readonly: e.readOnly,
		required: e.required,
		value: e.value,
		onInput: t[2] ||= (...t) => e.onInput && e.onInput(...t)
	}, e.$attrs), null, 16, V)), e.hasError ? (g(), s("span", {
		key: 2,
		id: e.errorId,
		class: "cui-input-error-message",
		role: "alert"
	}, S(e.errorMessage), 9, H)) : o("", !0)], 64);
}
//#endregion
//#region src/vue/Input/index.ts
var W = /* @__PURE__ */ E(L, [["render", U]]), G = d({
	name: "Label",
	props: {
		content: {
			type: String,
			default: ""
		},
		htmlFor: {
			type: String,
			default: ""
		},
		size: {
			type: String,
			default: "medium"
		},
		weight: {
			type: String,
			default: ""
		},
		color: {
			type: String,
			default: ""
		},
		required: {
			type: Boolean,
			default: !1
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		visuallyHidden: {
			type: Boolean,
			default: !1
		},
		className: {
			type: String,
			default: ""
		}
	},
	setup(e) {
		return { classNames: i(() => [
			"cui-label",
			`cui-label--${e.size}`,
			e.weight ? `cui-label--weight-${e.weight}` : "",
			e.color ? `cui-label--color-${e.color}` : "",
			e.required ? "cui-label--required" : "",
			e.disabled ? "cui-label--disabled" : "",
			e.visuallyHidden ? "cui-label--visually-hidden" : "",
			e.className
		].filter(Boolean).join(" ")) };
	}
}), K = ["for"], ce = {
	key: 0,
	"aria-hidden": "true"
};
function le(e, t, n, r, i, a) {
	return g(), s("label", f({
		for: e.htmlFor,
		class: e.classNames
	}, e.$attrs), [y(e.$slots, "default", {}, () => [l(S(e.content), 1)]), e.required && !e.content.includes("*") ? (g(), s("span", ce, "*")) : o("", !0)], 16, K);
}
//#endregion
//#region src/vue/Label/index.ts
var ue = /* @__PURE__ */ E(G, [["render", le]]), de = d({
	name: "Typography",
	props: {
		content: {
			type: String,
			default: ""
		},
		tag: {
			type: String,
			default: ""
		},
		variant: {
			type: String,
			default: ""
		},
		align: {
			type: String,
			default: ""
		},
		weight: {
			type: String,
			default: ""
		},
		lineHeight: {
			type: String,
			default: ""
		},
		textWrap: {
			type: String,
			default: ""
		},
		fontFamily: {
			type: String,
			default: ""
		},
		color: {
			type: String,
			default: ""
		},
		truncate: {
			type: Boolean,
			default: !1
		},
		noWrap: {
			type: Boolean,
			default: !1
		},
		className: {
			type: String,
			default: ""
		}
	},
	setup(e) {
		let t = i(() => e.variant || fe(e.tag) || "body1"), n = i(() => e.tag || pe(t.value)), r = i(() => {
			if (e.fontFamily) return e.fontFamily === "text" ? { fontFamily: "var(--cui-font-family)" } : e.fontFamily === "heading" ? { fontFamily: "var(--cui-font-family-heading, var(--cui-font-family))" } : { fontFamily: e.fontFamily };
		});
		return {
			computedTag: n,
			classNames: i(() => [
				"cui-typography",
				`cui-typography--${t.value}`,
				e.align ? `cui-typography--align-${e.align}` : "",
				e.weight ? `cui-typography--weight-${e.weight}` : "",
				e.lineHeight ? `cui-typography--line-height-${e.lineHeight}` : "",
				e.textWrap ? `cui-typography--text-wrap-${e.textWrap}` : "",
				e.color ? `cui-typography--color-${e.color}` : "",
				e.truncate ? "cui-typography--truncate" : "",
				e.noWrap ? "cui-typography--no-wrap" : "",
				e.className
			].filter(Boolean).join(" ")),
			fontFamilyStyle: r
		};
	}
});
function fe(e) {
	switch (e) {
		case "h1": return "h1";
		case "h2": return "h2";
		case "h3": return "h3";
		case "h4": return "h4";
		case "h5": return "h5";
		case "h6": return "h6";
		default: return "";
	}
}
function pe(e) {
	switch (e) {
		case "display1":
		case "display2":
		case "h1": return "h1";
		case "h2": return "h2";
		case "h3": return "h3";
		case "h4": return "h4";
		case "h5": return "h5";
		case "h6": return "h6";
		case "subtitle1":
		case "subtitle2":
		case "body1":
		case "body2": return "p";
		default: return "span";
	}
}
//#endregion
//#region src/vue/Typography/Typography.vue
function me(e, t, n, r, i, o) {
	return g(), a(x(e.computedTag), f({
		class: e.classNames,
		style: e.fontFamilyStyle
	}, e.$attrs), {
		default: T(() => [y(e.$slots, "default", {}, () => [l(S(e.content), 1)])]),
		_: 3
	}, 16, ["class", "style"]);
}
//#endregion
//#region src/vue/Typography/index.ts
var he = /* @__PURE__ */ E(de, [["render", me]]), ge = d({
	name: "Container",
	props: {
		content: {
			type: String,
			default: ""
		},
		size: {
			type: String,
			default: "large"
		},
		align: {
			type: String,
			default: "center"
		},
		noPadding: {
			type: Boolean,
			default: !1
		},
		fluid: {
			type: Boolean,
			default: !1
		},
		queryable: {
			type: Boolean,
			default: !1
		},
		as: {
			type: String,
			default: "div"
		},
		className: {
			type: String,
			default: ""
		}
	},
	setup(e) {
		return { classNames: i(() => [
			"cui-container",
			`cui-container--${e.size}`,
			e.align === "center" ? "" : `cui-container--align-${e.align}`,
			e.noPadding ? "cui-container--no-padding" : "",
			e.fluid ? "cui-container--fluid" : "",
			e.queryable ? "cui-container--queryable" : "",
			e.className
		].filter(Boolean).join(" ")) };
	}
});
//#endregion
//#region src/vue/Container/Container.vue
function _e(e, t, n, r, i, o) {
	return g(), a(x(e.as), f({ class: e.classNames }, e.$attrs), {
		default: T(() => [y(e.$slots, "default", {}, () => [l(S(e.content), 1)])]),
		_: 3
	}, 16, ["class"]);
}
//#endregion
//#region src/vue/Container/index.ts
var ve = /* @__PURE__ */ E(ge, [["render", _e]]), ye = d({
	name: "Row",
	props: {
		cols: {
			type: Number,
			default: 0
		},
		colsSm: {
			type: Number,
			default: 0
		},
		colsMd: {
			type: Number,
			default: 0
		},
		colsLg: {
			type: Number,
			default: 0
		},
		colsXl: {
			type: Number,
			default: 0
		},
		colsXxl: {
			type: Number,
			default: 0
		},
		g: {
			type: Number,
			default: void 0
		},
		gSm: {
			type: Number,
			default: void 0
		},
		gMd: {
			type: Number,
			default: void 0
		},
		gLg: {
			type: Number,
			default: void 0
		},
		gXl: {
			type: Number,
			default: void 0
		},
		gXxl: {
			type: Number,
			default: void 0
		},
		gx: {
			type: Number,
			default: void 0
		},
		gxSm: {
			type: Number,
			default: void 0
		},
		gxMd: {
			type: Number,
			default: void 0
		},
		gxLg: {
			type: Number,
			default: void 0
		},
		gxXl: {
			type: Number,
			default: void 0
		},
		gxXxl: {
			type: Number,
			default: void 0
		},
		gy: {
			type: Number,
			default: void 0
		},
		gySm: {
			type: Number,
			default: void 0
		},
		gyMd: {
			type: Number,
			default: void 0
		},
		gyLg: {
			type: Number,
			default: void 0
		},
		gyXl: {
			type: Number,
			default: void 0
		},
		gyXxl: {
			type: Number,
			default: void 0
		},
		alignItems: {
			type: String,
			default: void 0
		},
		justifyContent: {
			type: String,
			default: void 0
		},
		auto: {
			type: Boolean,
			default: !1
		},
		as: {
			type: String,
			default: "div"
		},
		className: {
			type: String,
			default: ""
		}
	},
	setup(e) {
		return { classNames: i(() => {
			let t = ["cui-row"];
			return e.cols && t.push(`cui-row--cols-${e.cols}`), e.colsSm && t.push(`cui-row--cols-sm-${e.colsSm}`), e.colsMd && t.push(`cui-row--cols-md-${e.colsMd}`), e.colsLg && t.push(`cui-row--cols-lg-${e.colsLg}`), e.colsXl && t.push(`cui-row--cols-xl-${e.colsXl}`), e.colsXxl && t.push(`cui-row--cols-xxl-${e.colsXxl}`), e.g && t.push(`cui-row--g-${e.g}`), e.gSm && t.push(`cui-row--g-sm-${e.gSm}`), e.gMd && t.push(`cui-row--g-md-${e.gMd}`), e.gLg && t.push(`cui-row--g-lg-${e.gLg}`), e.gXl && t.push(`cui-row--g-xl-${e.gXl}`), e.gXxl && t.push(`cui-row--g-xxl-${e.gXxl}`), e.gx && t.push(`cui-row--gx-${e.gx}`), e.gxSm && t.push(`cui-row--gx-sm-${e.gxSm}`), e.gxMd && t.push(`cui-row--gx-md-${e.gxMd}`), e.gxLg && t.push(`cui-row--gx-lg-${e.gxLg}`), e.gxXl && t.push(`cui-row--gx-xl-${e.gxXl}`), e.gxXxl && t.push(`cui-row--gx-xxl-${e.gxXxl}`), e.gy && t.push(`cui-row--gy-${e.gy}`), e.gySm && t.push(`cui-row--gy-sm-${e.gySm}`), e.gyMd && t.push(`cui-row--gy-md-${e.gyMd}`), e.gyLg && t.push(`cui-row--gy-lg-${e.gyLg}`), e.gyXl && t.push(`cui-row--gy-xl-${e.gyXl}`), e.gyXxl && t.push(`cui-row--gy-xxl-${e.gyXxl}`), e.alignItems && t.push(`cui-row--align-items-${e.alignItems}`), e.justifyContent && t.push(`cui-row--justify-content-${e.justifyContent}`), e.auto && t.push("cui-row--auto"), e.className && t.push(e.className), t.join(" ");
		}) };
	}
});
//#endregion
//#region src/vue/Grid/Row.vue
function be(e, t, n, r, i, o) {
	return g(), a(x(e.as), f({ class: e.classNames }, e.$attrs), {
		default: T(() => [y(e.$slots, "default")]),
		_: 3
	}, 16, ["class"]);
}
var xe = /*#__PURE__*/ E(ye, [["render", be]]);
//#endregion
//#region src/vue/Grid/Col.vue?vue&type=script&lang.ts
function q(e) {
	return e === "auto" || typeof e == "number" && e >= 1 && e <= 12;
}
function J(e) {
	return e === "first" || e === "last" || typeof e == "number" && e >= 0 && e <= 5;
}
function Y(e, t) {
	return t ? t === "auto" ? `${e}-auto` : `${e}-${t}` : "";
}
function X(e, t) {
	return t == null ? "" : `cui-col--offset-${e ? e + "-" : ""}${t}`;
}
function Z(e, t) {
	return t == null ? "" : `cui-col--order-${e ? e + "-" : ""}${t}`;
}
var Se = d({
	name: "Col",
	props: {
		span: {
			type: [Number, String],
			default: void 0,
			validator: q
		},
		sm: {
			type: [Number, String],
			default: void 0,
			validator: q
		},
		md: {
			type: [Number, String],
			default: void 0,
			validator: q
		},
		lg: {
			type: [Number, String],
			default: void 0,
			validator: q
		},
		xl: {
			type: [Number, String],
			default: void 0,
			validator: q
		},
		xxl: {
			type: [Number, String],
			default: void 0,
			validator: q
		},
		offset: {
			type: Number,
			default: void 0
		},
		offsetSm: {
			type: Number,
			default: void 0
		},
		offsetMd: {
			type: Number,
			default: void 0
		},
		offsetLg: {
			type: Number,
			default: void 0
		},
		offsetXl: {
			type: Number,
			default: void 0
		},
		offsetXxl: {
			type: Number,
			default: void 0
		},
		order: {
			type: [Number, String],
			default: void 0,
			validator: J
		},
		orderSm: {
			type: [Number, String],
			default: void 0,
			validator: J
		},
		orderMd: {
			type: [Number, String],
			default: void 0,
			validator: J
		},
		orderLg: {
			type: [Number, String],
			default: void 0,
			validator: J
		},
		orderXl: {
			type: [Number, String],
			default: void 0,
			validator: J
		},
		orderXxl: {
			type: [Number, String],
			default: void 0,
			validator: J
		},
		hide: {
			type: Boolean,
			default: !1
		},
		hideBelow: {
			type: String,
			default: void 0
		},
		showBelow: {
			type: String,
			default: void 0
		},
		as: {
			type: String,
			default: "div"
		},
		className: {
			type: String,
			default: ""
		}
	},
	setup(e) {
		return { classNames: i(() => {
			let t = ["cui-col"], n = Y("cui-col", e.span);
			n && t.push(n);
			let r = Y("cui-col-sm", e.sm);
			r && t.push(r);
			let i = Y("cui-col-md", e.md);
			i && t.push(i);
			let a = Y("cui-col-lg", e.lg);
			a && t.push(a);
			let o = Y("cui-col-xl", e.xl);
			o && t.push(o);
			let s = Y("cui-col-xxl", e.xxl);
			s && t.push(s);
			let c = X("", e.offset);
			c && t.push(c);
			let l = X("sm", e.offsetSm);
			l && t.push(l);
			let u = X("md", e.offsetMd);
			u && t.push(u);
			let d = X("lg", e.offsetLg);
			d && t.push(d);
			let f = X("xl", e.offsetXl);
			f && t.push(f);
			let p = X("xxl", e.offsetXxl);
			p && t.push(p);
			let m = Z("", e.order);
			m && t.push(m);
			let h = Z("sm", e.orderSm);
			h && t.push(h);
			let g = Z("md", e.orderMd);
			g && t.push(g);
			let _ = Z("lg", e.orderLg);
			_ && t.push(_);
			let v = Z("xl", e.orderXl);
			v && t.push(v);
			let y = Z("xxl", e.orderXxl);
			return y && t.push(y), e.hide && t.push("cui-col--hide"), e.hideBelow && t.push(`cui-col--hide-below-${e.hideBelow}`), e.showBelow && t.push(`cui-col--show-below-${e.showBelow}`), e.className && t.push(e.className), t.filter(Boolean).join(" ");
		}) };
	}
});
//#endregion
//#region src/vue/Grid/Col.vue
function Ce(e, t, n, r, i, o) {
	return g(), a(x(e.as), f({ class: e.classNames }, e.$attrs), {
		default: T(() => [y(e.$slots, "default")]),
		_: 3
	}, 16, ["class"]);
}
var we = /*#__PURE__*/ E(Se, [["render", Ce]]), Te = d({
	name: "Select",
	props: {
		options: {
			type: Array,
			default: () => []
		},
		modelValue: {
			type: String,
			default: ""
		},
		label: {
			type: String,
			default: ""
		},
		ariaLabel: {
			type: String,
			default: ""
		},
		placeholder: {
			type: String,
			default: "Select an option"
		},
		id: {
			type: String,
			default: ""
		},
		name: {
			type: String,
			default: ""
		},
		required: {
			type: Boolean,
			default: !1
		},
		ariaDescribedBy: {
			type: String,
			default: ""
		},
		size: {
			type: String,
			default: "medium"
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		error: {
			type: Boolean,
			default: !1
		},
		errorMessage: {
			type: String,
			default: ""
		},
		className: {
			type: String,
			default: ""
		},
		fullWidth: {
			type: Boolean,
			default: !1
		}
	},
	emits: [
		"update:modelValue",
		"change",
		"focus",
		"blur"
	],
	setup(n, { emit: r }) {
		let a = C(), o = i(() => n.id || `cui-select-${a}`), s = i(() => `${o.value}-error`);
		return {
			selectId: o,
			errorId: s,
			selected: i({
				get: () => n.modelValue,
				set: (e) => r("update:modelValue", e)
			}),
			describedBy: i(() => [n.ariaDescribedBy, n.error && n.errorMessage ? s.value : ""].filter(Boolean).join(" ") || void 0),
			classNames: i(() => [
				"cui-select",
				`cui-select--${n.size}`,
				n.error ? "cui-select--error" : "",
				n.className
			].filter(Boolean).join(" ")),
			wrapperClass: i(() => ["cui-select-wrapper", n.fullWidth ? "cui-select-wrapper--full-width" : ""].filter(Boolean).join(" ")),
			arrowMarkup: e("chevron-down") ?? "",
			handleChange: (e) => {
				let t = e.target;
				r("change", t.value, e);
			},
			handleKeydown: (e) => {
				t(e);
			}
		};
	}
}), Ee = ["for"], De = {
	key: 0,
	"aria-hidden": "true"
}, Oe = { class: "cui-select-control" }, ke = [
	"id",
	"name",
	"disabled",
	"required",
	"aria-label",
	"aria-invalid",
	"aria-describedby"
], Ae = {
	value: "",
	disabled: "",
	hidden: ""
}, je = ["value", "disabled"], Me = ["innerHTML"], Ne = ["id"];
function Pe(e, t, r, i, a, u) {
	return g(), s("div", { class: m(e.wrapperClass) }, [
		e.label ? (g(), s("label", {
			key: 0,
			for: e.selectId,
			class: "cui-select-label"
		}, [l(S(e.label) + " ", 1), e.required ? (g(), s("span", De, "*")) : o("", !0)], 8, Ee)) : o("", !0),
		c("div", Oe, [te(c("select", f({
			id: e.selectId,
			name: e.name || void 0,
			class: e.classNames,
			"onUpdate:modelValue": t[0] ||= (t) => e.selected = t,
			disabled: e.disabled,
			required: e.required,
			"aria-label": e.label ? void 0 : e.ariaLabel || void 0,
			"aria-invalid": e.error ? !0 : void 0,
			"aria-describedby": e.describedBy || void 0,
			onChange: t[1] ||= (...t) => e.handleChange && e.handleChange(...t),
			onKeydown: t[2] ||= (...t) => e.handleKeydown && e.handleKeydown(...t),
			onFocus: t[3] ||= (t) => e.$emit("focus", t),
			onBlur: t[4] ||= (t) => e.$emit("blur", t)
		}, e.$attrs), [c("option", Ae, S(e.placeholder), 1), (g(!0), s(n, null, v(e.options, (e) => (g(), s("option", {
			key: e.value,
			value: e.value,
			disabled: e.disabled
		}, S(e.label), 9, je))), 128))], 16, ke), [[ee, e.selected]]), c("div", {
			class: "cui-select-arrow",
			"aria-hidden": "true",
			innerHTML: e.arrowMarkup
		}, null, 8, Me)]),
		e.error && e.errorMessage ? (g(), s("span", {
			key: 1,
			id: e.errorId,
			class: "cui-select-error-message",
			role: "alert"
		}, S(e.errorMessage), 9, Ne)) : o("", !0)
	], 2);
}
//#endregion
//#region src/vue/Select/index.ts
var Fe = /* @__PURE__ */ E(Te, [["render", Pe]]), Ie = d({
	name: "Textarea",
	props: {
		modelValue: {
			type: String,
			default: ""
		},
		label: {
			type: String,
			default: ""
		},
		ariaLabel: {
			type: String,
			default: ""
		},
		ariaDescribedBy: {
			type: String,
			default: ""
		},
		placeholder: {
			type: String,
			default: ""
		},
		size: {
			type: String,
			default: "medium"
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		error: {
			type: Boolean,
			default: !1
		},
		errorMessage: {
			type: String,
			default: ""
		},
		rows: {
			type: Number,
			default: 4
		},
		cols: {
			type: Number,
			default: void 0
		},
		readOnly: {
			type: Boolean,
			default: !1
		},
		required: {
			type: Boolean,
			default: !1
		},
		id: {
			type: String,
			default: ""
		},
		name: {
			type: String,
			default: ""
		},
		maxLength: {
			type: Number,
			default: void 0
		},
		minLength: {
			type: Number,
			default: void 0
		},
		className: {
			type: String,
			default: ""
		}
	},
	emits: [
		"update:modelValue",
		"change",
		"focus",
		"blur"
	],
	setup(e, { emit: t }) {
		let n = C(), r = i(() => e.id || `cui-textarea-${n}`), a = _(e.modelValue.length), o = i(() => [e.ariaDescribedBy, e.error && e.errorMessage ? `${r.value}-error` : ""].filter(Boolean).join(" ") || void 0), s = i(() => [
			"cui-textarea",
			`cui-textarea--${e.size}`,
			e.error ? "cui-textarea--error" : "",
			e.readOnly ? "cui-textarea--read-only" : "",
			e.className
		].filter(Boolean).join(" "));
		return w(() => e.modelValue, (e) => {
			a.value = e.length;
		}), {
			textareaId: r,
			describedBy: o,
			classNames: s,
			characterCount: a,
			handleInput: (e) => {
				let n = e.target;
				a.value = n.value.length, t("update:modelValue", n.value), t("change", n.value, e);
			}
		};
	}
}), Le = { class: "cui-textarea-wrapper" }, Re = ["for"], ze = {
	key: 0,
	"aria-hidden": "true"
}, Be = [
	"id",
	"name",
	"value",
	"placeholder",
	"rows",
	"cols",
	"disabled",
	"readonly",
	"required",
	"maxlength",
	"minlength",
	"aria-label",
	"aria-invalid",
	"aria-describedby"
], Ve = ["id"];
function He(e, t, n, r, i, a) {
	return g(), s("div", Le, [
		e.label ? (g(), s("label", {
			key: 0,
			for: e.textareaId,
			class: "cui-textarea-label"
		}, [l(S(e.label) + " ", 1), e.required ? (g(), s("span", ze, "*")) : o("", !0)], 8, Re)) : o("", !0),
		c("textarea", f({
			id: e.textareaId,
			name: e.name || void 0,
			class: e.classNames,
			value: e.modelValue,
			placeholder: e.placeholder,
			rows: e.rows,
			cols: e.cols,
			disabled: e.disabled,
			readonly: e.readOnly,
			required: e.required,
			maxlength: e.maxLength,
			minlength: e.minLength,
			"aria-label": e.label ? void 0 : e.ariaLabel || void 0,
			"aria-invalid": e.error ? !0 : void 0,
			"aria-describedby": e.describedBy || void 0,
			onInput: t[0] ||= (...t) => e.handleInput && e.handleInput(...t),
			onFocus: t[1] ||= (t) => e.$emit("focus", t),
			onBlur: t[2] ||= (t) => e.$emit("blur", t)
		}, e.$attrs), null, 16, Be),
		e.error && e.errorMessage ? (g(), s("span", {
			key: 1,
			id: e.textareaId + "-error",
			class: "cui-textarea-error-message",
			role: "alert"
		}, S(e.errorMessage), 9, Ve)) : o("", !0),
		e.maxLength ? (g(), s("div", {
			key: 2,
			class: m(["cui-textarea-counter", { "cui-textarea-counter--error": e.characterCount > e.maxLength }]),
			role: "status",
			"aria-live": "polite"
		}, S(e.characterCount) + "/" + S(e.maxLength), 3)) : o("", !0)
	]);
}
//#endregion
//#region src/vue/Textarea/index.ts
var Ue = /* @__PURE__ */ E(Ie, [["render", He]]), We = d({
	name: "Card",
	props: {
		content: {
			type: String,
			default: ""
		},
		size: {
			type: String,
			default: "medium"
		},
		variant: {
			type: String,
			default: "default"
		},
		padding: {
			type: String,
			default: ""
		},
		interactive: {
			type: Boolean,
			default: !1
		},
		className: {
			type: String,
			default: ""
		},
		onClick: {
			type: Function,
			default: void 0
		}
	},
	setup(e) {
		return {
			classNames: i(() => [
				"cui-card",
				`cui-card--${e.variant}`,
				e.padding ? `cui-card--padding-${e.padding}` : `cui-card--${e.size}`,
				e.interactive ? "cui-card--interactive" : "",
				e.className
			].filter(Boolean).join(" ")),
			handleKeyDown: (t) => {
				e.interactive && e.onClick && (t.key === "Enter" || t.key === " ") && (t.preventDefault(), e.onClick(t));
			}
		};
	}
}), Ge = ["role", "tabindex"];
function Ke(e, t, n, r, i, a) {
	return g(), s("div", f({
		class: e.classNames,
		onClick: t[0] ||= (...t) => e.onClick && e.onClick(...t),
		onKeydown: t[1] ||= (...t) => e.handleKeyDown && e.handleKeyDown(...t),
		role: e.interactive ? "button" : void 0,
		tabindex: e.interactive ? 0 : void 0
	}, e.$attrs), [y(e.$slots, "default", {}, () => [l(S(e.content), 1)])], 16, Ge);
}
//#endregion
//#region src/vue/Card/index.ts
var qe = /* @__PURE__ */ E(We, [["render", Ke]]), Je = d({
	name: "Checkbox",
	props: {
		label: {
			type: String,
			default: ""
		},
		modelValue: {
			type: Boolean,
			default: !1
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		error: {
			type: Boolean,
			default: !1
		},
		errorMessage: {
			type: String,
			default: ""
		},
		size: {
			type: String,
			default: "medium"
		},
		variant: {
			type: String,
			default: "default"
		},
		id: {
			type: String,
			default: ""
		},
		name: {
			type: String,
			default: ""
		},
		value: {
			type: String,
			default: ""
		},
		required: {
			type: Boolean,
			default: !1
		},
		indeterminate: {
			type: Boolean,
			default: !1
		},
		className: {
			type: String,
			default: ""
		}
	},
	emits: ["update:modelValue", "change"],
	setup(e, { emit: t, attrs: n }) {
		let r = _(null), a = C(), o = i(() => e.id || `cui-checkbox-${a}`), s = i(() => `${o.value}-error`), c = i(() => !!(e.error && e.errorMessage)), l = i(() => [n["aria-describedby"] ?? "", c.value ? s.value : ""].filter(Boolean).join(" ") || void 0);
		return w(() => e.indeterminate, (e) => {
			r.value && (r.value.indeterminate = e);
		}, { immediate: !0 }), {
			checkboxRef: r,
			inputId: o,
			errorId: s,
			hasError: c,
			describedBy: l,
			wrapperClasses: i(() => [
				"cui-checkbox-wrapper",
				c.value ? "cui-checkbox-wrapper--has-error" : "",
				e.error ? "cui-checkbox--error" : "",
				e.disabled ? "cui-checkbox--disabled" : "",
				e.className
			].filter(Boolean).join(" ")),
			handleChange: (n) => {
				n.target;
				let r = !e.modelValue || e.indeterminate;
				t("update:modelValue", r), t("change", r, n);
			}
		};
	}
}), Ye = [
	"id",
	"name",
	"value",
	"checked",
	"disabled",
	"required",
	"aria-invalid",
	"aria-checked",
	"aria-describedby"
], Xe = {
	key: 0,
	class: "cui-checkbox-label"
}, Ze = ["id"];
function Qe(e, t, n, r, i, a) {
	return g(), s("label", { class: m(e.wrapperClasses) }, [
		c("input", f({
			ref: "checkboxRef",
			id: e.inputId,
			type: "checkbox",
			name: e.name,
			value: e.value,
			checked: e.modelValue,
			disabled: e.disabled,
			required: e.required,
			onChange: t[0] ||= (...t) => e.handleChange && e.handleChange(...t),
			class: "cui-checkbox-input",
			"aria-invalid": e.error,
			"aria-checked": e.indeterminate ? "mixed" : e.modelValue
		}, e.$attrs, { "aria-describedby": e.describedBy }), null, 16, Ye),
		c("span", {
			class: m(`cui-checkbox cui-checkbox--${e.size} cui-checkbox--${e.variant}`),
			"aria-hidden": "true"
		}, null, 2),
		e.label ? (g(), s("span", Xe, S(e.label), 1)) : o("", !0),
		e.hasError ? (g(), s("span", {
			key: 1,
			id: e.errorId,
			class: "cui-checkbox-error-message",
			role: "alert"
		}, S(e.errorMessage), 9, Ze)) : o("", !0)
	], 2);
}
//#endregion
//#region src/vue/Checkbox/index.ts
var $e = /* @__PURE__ */ E(Je, [["render", Qe]]), et = d({
	name: "Radio",
	props: {
		label: {
			type: String,
			default: ""
		},
		checked: {
			type: Boolean,
			default: !1
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		error: {
			type: Boolean,
			default: !1
		},
		errorMessage: {
			type: String,
			default: ""
		},
		size: {
			type: String,
			default: "medium"
		},
		variant: {
			type: String,
			default: "default"
		},
		id: {
			type: String,
			default: ""
		},
		name: {
			type: String,
			default: ""
		},
		value: {
			type: String,
			default: ""
		},
		required: {
			type: Boolean,
			default: !1
		},
		ariaDescribedBy: {
			type: String,
			default: ""
		},
		className: {
			type: String,
			default: ""
		}
	},
	emits: ["change"],
	setup(e, { emit: t, attrs: n }) {
		let r = C(), a = i(() => e.id || `cui-radio-${r}`), o = i(() => `${a.value}-error`), s = i(() => !!(e.error && e.errorMessage));
		return {
			inputId: a,
			errorId: o,
			hasError: s,
			describedBy: i(() => [(n["aria-describedby"] ?? "") || e.ariaDescribedBy, s.value ? o.value : ""].filter(Boolean).join(" ") || void 0),
			wrapperClasses: i(() => [
				"cui-radio-wrapper",
				s.value ? "cui-radio-wrapper--has-error" : "",
				e.error ? "cui-radio--error" : "",
				e.disabled ? "cui-radio--disabled" : "",
				e.className
			].filter(Boolean).join(" ")),
			handleChange: (e) => {
				let n = e.target;
				t("change", n.value || "on", e);
			}
		};
	}
}), tt = [
	"id",
	"name",
	"value",
	"checked",
	"disabled",
	"required",
	"aria-invalid",
	"aria-describedby"
], nt = {
	key: 0,
	class: "cui-radio-label"
}, Q = ["id"];
function rt(e, t, n, r, i, a) {
	return g(), s("label", { class: m(e.wrapperClasses) }, [
		c("input", f({
			id: e.inputId,
			type: "radio",
			name: e.name,
			value: e.value || "on",
			checked: e.checked,
			disabled: e.disabled,
			required: e.required,
			onChange: t[0] ||= (...t) => e.handleChange && e.handleChange(...t),
			class: "cui-radio-input",
			"aria-invalid": e.error,
			"aria-describedby": e.describedBy
		}, e.$attrs), null, 16, tt),
		c("span", {
			class: m(`cui-radio cui-radio--${e.size} cui-radio--${e.variant}`),
			"aria-hidden": "true"
		}, null, 2),
		e.label ? (g(), s("span", nt, S(e.label), 1)) : o("", !0),
		e.hasError ? (g(), s("span", {
			key: 1,
			id: e.errorId,
			class: "cui-radio-error-message",
			role: "alert"
		}, S(e.errorMessage), 9, Q)) : o("", !0)
	], 2);
}
var $ = /*#__PURE__*/ E(et, [["render", rt]]), it = d({
	name: "RadioGroup",
	components: { Radio: $ },
	props: {
		options: {
			type: Array,
			default: () => []
		},
		label: {
			type: String,
			default: ""
		},
		modelValue: {
			type: String,
			default: ""
		},
		name: {
			type: String,
			default: ""
		},
		size: {
			type: String,
			default: "medium"
		},
		variant: {
			type: String,
			default: "default"
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		error: {
			type: Boolean,
			default: !1
		},
		errorMessage: {
			type: String,
			default: ""
		},
		orientation: {
			type: String,
			default: "vertical"
		},
		required: {
			type: Boolean,
			default: !1
		},
		className: {
			type: String,
			default: ""
		}
	},
	emits: ["update:modelValue", "change"],
	setup(e, { emit: t }) {
		let n = C(), r = `cui-radio-group-${n}-label`, a = `cui-radio-group-${n}-error`, o = i(() => !!(e.error && e.errorMessage));
		return {
			labelId: r,
			errorId: a,
			hasError: o,
			groupClasses: i(() => [
				"cui-radio-group",
				`cui-radio-group--${e.orientation}`,
				o.value ? "cui-radio-group--has-error" : "",
				e.error ? "cui-radio-group--error" : "",
				e.disabled ? "cui-radio-group--disabled" : "",
				e.className
			].filter(Boolean).join(" ")),
			handleChange: (e, n) => {
				t("update:modelValue", e), t("change", e, n);
			}
		};
	}
}), at = ["aria-labelledby"], ot = ["id"], st = ["id"];
function ct(e, t, r, i, c, l) {
	let u = b("Radio");
	return g(), s("div", {
		class: m(e.groupClasses),
		role: "radiogroup",
		"aria-labelledby": e.label ? e.labelId : void 0
	}, [
		e.label ? (g(), s("span", {
			key: 0,
			id: e.labelId,
			class: "cui-radio-group__label"
		}, S(e.label), 9, ot)) : o("", !0),
		(g(!0), s(n, null, v(e.options, (t) => (g(), a(u, {
			key: t.value,
			label: t.label,
			checked: e.modelValue === t.value,
			disabled: e.disabled || t.disabled,
			error: e.error,
			size: e.size,
			variant: e.variant,
			name: e.name,
			value: t.value,
			required: e.required,
			ariaDescribedBy: e.hasError ? e.errorId : "",
			onChange: e.handleChange
		}, null, 8, [
			"label",
			"checked",
			"disabled",
			"error",
			"size",
			"variant",
			"name",
			"value",
			"required",
			"ariaDescribedBy",
			"onChange"
		]))), 128)),
		e.hasError ? (g(), s("span", {
			key: 1,
			id: e.errorId,
			class: "cui-radio-group__error-message",
			role: "alert"
		}, S(e.errorMessage), 9, st)) : o("", !0)
	], 10, at);
}
var lt = /*#__PURE__*/ E(it, [["render", ct]]), ut = "button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex=\"-1\"])", dt = d({
	name: "Modal",
	props: {
		content: {
			type: String,
			default: ""
		},
		isOpen: {
			type: Boolean,
			default: !1
		},
		title: {
			type: String,
			default: ""
		},
		size: {
			type: String,
			default: "medium"
		},
		position: {
			type: String,
			default: "center"
		},
		closeOnOutsideClick: {
			type: Boolean,
			default: !0
		},
		closeOnEscape: {
			type: Boolean,
			default: !0
		},
		showCloseButton: {
			type: Boolean,
			default: !0
		},
		className: {
			type: String,
			default: ""
		},
		overlayClassName: {
			type: String,
			default: ""
		}
	},
	emits: ["close", "open"],
	setup(e, { emit: t }) {
		let n = _(null), r = _(null), a = `cui-modal-title-${C()}`, o = i(() => [
			"cui-modal-overlay",
			"cui-modal-overlay--visible",
			`cui-modal-overlay--position-${e.position}`,
			e.overlayClassName
		].filter(Boolean).join(" ")), s = i(() => [
			"cui-modal",
			`cui-modal--${e.size}`,
			e.className
		].filter(Boolean).join(" ")), c = () => t("close");
		return w(() => e.isOpen, (e) => {
			e ? (r.value = document.activeElement, document.body.style.overflow = "hidden", p(() => {
				n.value?.focus();
			})) : (document.body.style.overflow = "", r.value?.focus(), r.value = null);
		}, { immediate: !0 }), h(() => {
			document.body.style.overflow = "", r.value?.focus();
		}), {
			modalRef: n,
			titleId: a,
			overlayClasses: o,
			modalClasses: s,
			handleOutsideClick: (t) => {
				e.closeOnOutsideClick && e.isOpen && n.value && !n.value.contains(t.target) && c();
			},
			handleKeyDown: (t) => {
				if (e.closeOnEscape && e.isOpen && t.key === "Escape") {
					t.preventDefault(), c();
					return;
				}
				if (t.key !== "Tab") return;
				let r = Array.from(n.value?.querySelectorAll(ut) ?? []);
				if (r.length === 0) {
					t.preventDefault(), n.value?.focus();
					return;
				}
				let i = r[0], a = r[r.length - 1];
				t.shiftKey && document.activeElement === i ? (t.preventDefault(), a.focus()) : !t.shiftKey && document.activeElement === a && (t.preventDefault(), i.focus());
			},
			onModalOpen: () => {
				t("open");
			},
			onClose: c
		};
	}
}), ft = ["aria-labelledby", "aria-label"], pt = {
	key: 0,
	class: "cui-modal-header"
}, mt = ["id"], ht = { class: "cui-modal-body" };
function gt(e, t, n, i, d, f) {
	return g(), a(r, {
		name: "cui-modal-fade",
		onAfterEnter: e.onModalOpen
	}, {
		default: T(() => [e.isOpen ? (g(), s("div", {
			key: 0,
			class: m(e.overlayClasses),
			onMousedown: t[2] ||= (...t) => e.handleOutsideClick && e.handleOutsideClick(...t)
		}, [u(r, { name: "cui-modal-slide" }, {
			default: T(() => [c("div", {
				class: m(e.modalClasses),
				ref: "modalRef",
				role: "dialog",
				"aria-modal": "true",
				"aria-labelledby": e.title ? e.titleId : void 0,
				"aria-label": e.title ? void 0 : "Dialog",
				tabindex: "-1",
				onKeydown: t[1] ||= (...t) => e.handleKeyDown && e.handleKeyDown(...t)
			}, [e.title || e.showCloseButton ? (g(), s("div", pt, [e.title ? (g(), s("h2", {
				key: 0,
				id: e.titleId,
				class: "cui-modal-title"
			}, S(e.title), 9, mt)) : o("", !0), e.showCloseButton ? (g(), s("button", {
				key: 1,
				type: "button",
				class: "cui-modal-close-button",
				onClick: t[0] ||= (...t) => e.onClose && e.onClose(...t),
				"aria-label": "Close modal"
			}, " × ")) : o("", !0)])) : o("", !0), c("div", ht, [y(e.$slots, "default", {}, () => [l(S(e.content), 1)])])], 42, ft)]),
			_: 3
		})], 34)) : o("", !0)]),
		_: 3
	}, 8, ["onAfterEnter"]);
}
//#endregion
//#region src/vue/Modal/index.ts
var _t = /* @__PURE__ */ E(dt, [["render", gt]]);
//#endregion
export { qe as a, we as c, he as d, ue as f, D as h, $e as i, xe as l, I as m, lt as n, Ue as o, W as p, $ as r, Fe as s, _t as t, ve as u };
