import { n as e, t } from "./Select.behavior-D9mtSxm0.js";
import { Fragment as n, computed as r, createBlock as i, createCommentVNode as a, createElementBlock as o, createElementVNode as s, createTextVNode as c, defineComponent as l, mergeProps as u, normalizeClass as d, openBlock as f, ref as p, renderList as m, renderSlot as h, resolveComponent as g, resolveDynamicComponent as _, toDisplayString as v, useId as y, vModelSelect as ee, watch as te, withCtx as b, withDirectives as ne } from "vue";
//#region src/vue/Icon/Icon.vue?vue&type=script&lang.ts
var re = l({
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
			classNames: r(() => [
				"cui-icon",
				`cui-icon--${t.size}`,
				t.color ? `cui-icon--color-${t.color}` : "",
				t.asLink ? "cui-icon--link" : "",
				t.className
			].filter(Boolean).join(" ")),
			iconMarkup: r(() => e(t.icon))
		};
	}
}), x = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, ie = ["innerHTML"];
function ae(e, t, n, r, s, c) {
	return f(), i(_(e.asLink ? "a" : "span"), u({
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
		default: b(() => [e.iconMarkup ? (f(), o("span", {
			key: 0,
			innerHTML: e.iconMarkup
		}, null, 8, ie)) : a("", !0)]),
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
var S = /*#__PURE__*/ x(re, [["render", ae]]), oe = {
	small: "xs",
	medium: "sm",
	large: "md"
}, C = l({
	name: "Button",
	components: { Icon: S },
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
			return this.iconSize || oe[this.size] || "md";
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
}), w = [
	"href",
	"aria-label",
	"aria-busy",
	"aria-disabled",
	"tabindex"
], T = {
	key: 1,
	class: "cui-btn--icon"
}, E = { key: 2 }, D = {
	key: 4,
	class: "cui-btn--icon"
}, O = [
	"type",
	"disabled",
	"aria-label",
	"aria-busy"
], k = {
	key: 1,
	class: "cui-btn--icon"
}, A = { key: 2 }, j = {
	key: 4,
	class: "cui-btn--icon"
};
function M(e, t, n, r, s, l) {
	let d = g("Icon");
	return e.href === void 0 ? (f(), o("button", u({ key: 1 }, e.$attrs, {
		type: e.type,
		class: e.buttonClasses,
		disabled: e.unavailable,
		"aria-label": e.accessibleLabel,
		"aria-busy": e.busyState,
		onClick: t[1] ||= (...t) => e.onClick && e.onClick(...t)
	}), [
		e.iconLeft && !e.$slots.iconLeft ? (f(), i(d, {
			key: 0,
			icon: e.iconLeft,
			size: e.resolvedIconSize,
			ariaHidden: "",
			class: "cui-btn--icon"
		}, null, 8, ["icon", "size"])) : a("", !0),
		e.$slots.iconLeft ? (f(), o("span", k, [h(e.$slots, "iconLeft")])) : a("", !0),
		e.iconOnly ? a("", !0) : (f(), o("span", A, [h(e.$slots, "default", {}, () => [c(v(e.label), 1)])])),
		e.iconRight && !e.$slots.iconRight ? (f(), i(d, {
			key: 3,
			icon: e.iconRight,
			size: e.resolvedIconSize,
			ariaHidden: "",
			class: "cui-btn--icon"
		}, null, 8, ["icon", "size"])) : a("", !0),
		e.$slots.iconRight ? (f(), o("span", j, [h(e.$slots, "iconRight")])) : a("", !0)
	], 16, O)) : (f(), o("a", u({ key: 0 }, e.$attrs, {
		href: e.unavailable ? void 0 : e.href,
		class: e.buttonClasses,
		"aria-label": e.accessibleLabel,
		"aria-busy": e.busyState,
		"aria-disabled": e.disabledState,
		tabindex: e.linkTabindex,
		onClick: t[0] ||= (...t) => e.onClick && e.onClick(...t)
	}), [
		e.iconLeft && !e.$slots.iconLeft ? (f(), i(d, {
			key: 0,
			icon: e.iconLeft,
			size: e.resolvedIconSize,
			ariaHidden: "",
			class: "cui-btn--icon"
		}, null, 8, ["icon", "size"])) : a("", !0),
		e.$slots.iconLeft ? (f(), o("span", T, [h(e.$slots, "iconLeft")])) : a("", !0),
		e.iconOnly ? a("", !0) : (f(), o("span", E, [h(e.$slots, "default", {}, () => [c(v(e.label), 1)])])),
		e.iconRight && !e.$slots.iconRight ? (f(), i(d, {
			key: 3,
			icon: e.iconRight,
			size: e.resolvedIconSize,
			ariaHidden: "",
			class: "cui-btn--icon"
		}, null, 8, ["icon", "size"])) : a("", !0),
		e.$slots.iconRight ? (f(), o("span", D, [h(e.$slots, "iconRight")])) : a("", !0)
	], 16, w));
}
//#endregion
//#region src/vue/Button/index.ts
var N = /* @__PURE__ */ x(C, [["render", M]]), P = l({
	name: "Input",
	components: { Icon: S },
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
		return { generatedId: y() };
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
}), F = {
	key: 0,
	class: "cui-input--icon-left"
}, I = [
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
], L = {
	key: 2,
	class: "cui-input--icon-right"
}, R = [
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
], z = ["id"];
function B(e, t, r, c, l, p) {
	let m = g("Icon");
	return f(), o(n, null, [e.hasWrapper ? (f(), o("div", {
		key: 0,
		class: d(e.wrapperClasses)
	}, [
		e.$slots.iconLeft || e.iconLeft ? (f(), o("span", F, [h(e.$slots, "iconLeft", {}, () => [e.iconLeft ? (f(), i(m, {
			key: 0,
			icon: e.iconLeft,
			"aria-hidden": !0
		}, null, 8, ["icon"])) : a("", !0)])])) : a("", !0),
		s("input", u({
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
		}, e.$attrs), null, 16, I),
		e.clearable ? (f(), o("button", {
			key: 1,
			type: "button",
			class: "cui-input__clear-btn",
			"aria-label": "Clear search input",
			onClick: t[1] ||= (...t) => e.onClear && e.onClear(...t)
		}, " ✕ ")) : e.$slots.iconRight || e.iconRight ? (f(), o("span", L, [h(e.$slots, "iconRight", {}, () => [e.iconRight ? (f(), i(m, {
			key: 0,
			icon: e.iconRight,
			"aria-hidden": !0
		}, null, 8, ["icon"])) : a("", !0)])])) : a("", !0)
	], 2)) : (f(), o("input", u({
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
	}, e.$attrs), null, 16, R)), e.hasError ? (f(), o("span", {
		key: 2,
		id: e.errorId,
		class: "cui-input-error-message",
		role: "alert"
	}, v(e.errorMessage), 9, z)) : a("", !0)], 64);
}
//#endregion
//#region src/vue/Input/index.ts
var V = /* @__PURE__ */ x(P, [["render", B]]), H = l({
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
		return { classNames: r(() => [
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
}), U = ["for"], W = {
	key: 0,
	"aria-hidden": "true"
};
function G(e, t, n, r, i, s) {
	return f(), o("label", u({
		for: e.htmlFor,
		class: e.classNames
	}, e.$attrs), [h(e.$slots, "default", {}, () => [c(v(e.content), 1)]), e.required && !e.content.includes("*") ? (f(), o("span", W, "*")) : a("", !0)], 16, U);
}
//#endregion
//#region src/vue/Label/index.ts
var K = /* @__PURE__ */ x(H, [["render", G]]), q = l({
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
		let t = r(() => e.variant || se(e.tag) || "body1"), n = r(() => e.tag || ce(t.value)), i = r(() => {
			if (e.fontFamily) return e.fontFamily === "text" ? { fontFamily: "var(--cui-font-family)" } : e.fontFamily === "heading" ? { fontFamily: "var(--cui-font-family-heading, var(--cui-font-family))" } : { fontFamily: e.fontFamily };
		});
		return {
			computedTag: n,
			classNames: r(() => [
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
			fontFamilyStyle: i
		};
	}
});
function se(e) {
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
function ce(e) {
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
function le(e, t, n, r, a, o) {
	return f(), i(_(e.computedTag), u({
		class: e.classNames,
		style: e.fontFamilyStyle
	}, e.$attrs), {
		default: b(() => [h(e.$slots, "default", {}, () => [c(v(e.content), 1)])]),
		_: 3
	}, 16, ["class", "style"]);
}
//#endregion
//#region src/vue/Typography/index.ts
var ue = /* @__PURE__ */ x(q, [["render", le]]), de = l({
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
		return { classNames: r(() => [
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
function fe(e, t, n, r, a, o) {
	return f(), i(_(e.as), u({ class: e.classNames }, e.$attrs), {
		default: b(() => [h(e.$slots, "default", {}, () => [c(v(e.content), 1)])]),
		_: 3
	}, 16, ["class"]);
}
//#endregion
//#region src/vue/Container/index.ts
var pe = /* @__PURE__ */ x(de, [["render", fe]]), me = l({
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
		return { classNames: r(() => {
			let t = ["cui-row"];
			return e.cols && t.push(`cui-row--cols-${e.cols}`), e.colsSm && t.push(`cui-row--cols-sm-${e.colsSm}`), e.colsMd && t.push(`cui-row--cols-md-${e.colsMd}`), e.colsLg && t.push(`cui-row--cols-lg-${e.colsLg}`), e.colsXl && t.push(`cui-row--cols-xl-${e.colsXl}`), e.colsXxl && t.push(`cui-row--cols-xxl-${e.colsXxl}`), e.g && t.push(`cui-row--g-${e.g}`), e.gSm && t.push(`cui-row--g-sm-${e.gSm}`), e.gMd && t.push(`cui-row--g-md-${e.gMd}`), e.gLg && t.push(`cui-row--g-lg-${e.gLg}`), e.gXl && t.push(`cui-row--g-xl-${e.gXl}`), e.gXxl && t.push(`cui-row--g-xxl-${e.gXxl}`), e.gx && t.push(`cui-row--gx-${e.gx}`), e.gxSm && t.push(`cui-row--gx-sm-${e.gxSm}`), e.gxMd && t.push(`cui-row--gx-md-${e.gxMd}`), e.gxLg && t.push(`cui-row--gx-lg-${e.gxLg}`), e.gxXl && t.push(`cui-row--gx-xl-${e.gxXl}`), e.gxXxl && t.push(`cui-row--gx-xxl-${e.gxXxl}`), e.gy && t.push(`cui-row--gy-${e.gy}`), e.gySm && t.push(`cui-row--gy-sm-${e.gySm}`), e.gyMd && t.push(`cui-row--gy-md-${e.gyMd}`), e.gyLg && t.push(`cui-row--gy-lg-${e.gyLg}`), e.gyXl && t.push(`cui-row--gy-xl-${e.gyXl}`), e.gyXxl && t.push(`cui-row--gy-xxl-${e.gyXxl}`), e.alignItems && t.push(`cui-row--align-items-${e.alignItems}`), e.justifyContent && t.push(`cui-row--justify-content-${e.justifyContent}`), e.auto && t.push("cui-row--auto"), e.className && t.push(e.className), t.join(" ");
		}) };
	}
});
//#endregion
//#region src/vue/Grid/Row.vue
function he(e, t, n, r, a, o) {
	return f(), i(_(e.as), u({ class: e.classNames }, e.$attrs), {
		default: b(() => [h(e.$slots, "default")]),
		_: 3
	}, 16, ["class"]);
}
var ge = /*#__PURE__*/ x(me, [["render", he]]);
//#endregion
//#region src/vue/Grid/Col.vue?vue&type=script&lang.ts
function J(e) {
	return e === "auto" || typeof e == "number" && e >= 1 && e <= 12;
}
function Y(e) {
	return e === "first" || e === "last" || typeof e == "number" && e >= 0 && e <= 5;
}
function X(e, t) {
	return t ? t === "auto" ? `${e}-auto` : `${e}-${t}` : "";
}
function Z(e, t) {
	return t == null ? "" : `cui-col--offset-${e ? e + "-" : ""}${t}`;
}
function Q(e, t) {
	return t == null ? "" : `cui-col--order-${e ? e + "-" : ""}${t}`;
}
var _e = l({
	name: "Col",
	props: {
		span: {
			type: [Number, String],
			default: void 0,
			validator: J
		},
		sm: {
			type: [Number, String],
			default: void 0,
			validator: J
		},
		md: {
			type: [Number, String],
			default: void 0,
			validator: J
		},
		lg: {
			type: [Number, String],
			default: void 0,
			validator: J
		},
		xl: {
			type: [Number, String],
			default: void 0,
			validator: J
		},
		xxl: {
			type: [Number, String],
			default: void 0,
			validator: J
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
			validator: Y
		},
		orderSm: {
			type: [Number, String],
			default: void 0,
			validator: Y
		},
		orderMd: {
			type: [Number, String],
			default: void 0,
			validator: Y
		},
		orderLg: {
			type: [Number, String],
			default: void 0,
			validator: Y
		},
		orderXl: {
			type: [Number, String],
			default: void 0,
			validator: Y
		},
		orderXxl: {
			type: [Number, String],
			default: void 0,
			validator: Y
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
		return { classNames: r(() => {
			let t = ["cui-col"], n = X("cui-col", e.span);
			n && t.push(n);
			let r = X("cui-col-sm", e.sm);
			r && t.push(r);
			let i = X("cui-col-md", e.md);
			i && t.push(i);
			let a = X("cui-col-lg", e.lg);
			a && t.push(a);
			let o = X("cui-col-xl", e.xl);
			o && t.push(o);
			let s = X("cui-col-xxl", e.xxl);
			s && t.push(s);
			let c = Z("", e.offset);
			c && t.push(c);
			let l = Z("sm", e.offsetSm);
			l && t.push(l);
			let u = Z("md", e.offsetMd);
			u && t.push(u);
			let d = Z("lg", e.offsetLg);
			d && t.push(d);
			let f = Z("xl", e.offsetXl);
			f && t.push(f);
			let p = Z("xxl", e.offsetXxl);
			p && t.push(p);
			let m = Q("", e.order);
			m && t.push(m);
			let h = Q("sm", e.orderSm);
			h && t.push(h);
			let g = Q("md", e.orderMd);
			g && t.push(g);
			let _ = Q("lg", e.orderLg);
			_ && t.push(_);
			let v = Q("xl", e.orderXl);
			v && t.push(v);
			let y = Q("xxl", e.orderXxl);
			return y && t.push(y), e.hide && t.push("cui-col--hide"), e.hideBelow && t.push(`cui-col--hide-below-${e.hideBelow}`), e.showBelow && t.push(`cui-col--show-below-${e.showBelow}`), e.className && t.push(e.className), t.filter(Boolean).join(" ");
		}) };
	}
});
//#endregion
//#region src/vue/Grid/Col.vue
function ve(e, t, n, r, a, o) {
	return f(), i(_(e.as), u({ class: e.classNames }, e.$attrs), {
		default: b(() => [h(e.$slots, "default")]),
		_: 3
	}, 16, ["class"]);
}
var ye = /*#__PURE__*/ x(_e, [["render", ve]]), be = l({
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
	setup(n, { emit: i }) {
		let a = y(), o = r(() => n.id || `cui-select-${a}`), s = r(() => `${o.value}-error`);
		return {
			selectId: o,
			errorId: s,
			selected: r({
				get: () => n.modelValue,
				set: (e) => i("update:modelValue", e)
			}),
			describedBy: r(() => [n.ariaDescribedBy, n.error && n.errorMessage ? s.value : ""].filter(Boolean).join(" ") || void 0),
			classNames: r(() => [
				"cui-select",
				`cui-select--${n.size}`,
				n.error ? "cui-select--error" : "",
				n.className
			].filter(Boolean).join(" ")),
			wrapperClass: r(() => ["cui-select-wrapper", n.fullWidth ? "cui-select-wrapper--full-width" : ""].filter(Boolean).join(" ")),
			arrowMarkup: e("chevron-down") ?? "",
			handleChange: (e) => {
				let t = e.target;
				i("change", t.value, e);
			},
			handleKeydown: (e) => {
				t(e);
			}
		};
	}
}), xe = ["for"], Se = {
	key: 0,
	"aria-hidden": "true"
}, Ce = { class: "cui-select-control" }, we = [
	"id",
	"name",
	"disabled",
	"required",
	"aria-label",
	"aria-invalid",
	"aria-describedby"
], Te = {
	value: "",
	disabled: "",
	hidden: ""
}, Ee = ["value", "disabled"], De = ["innerHTML"], $ = ["id"];
function Oe(e, t, r, i, l, p) {
	return f(), o("div", { class: d(e.wrapperClass) }, [
		e.label ? (f(), o("label", {
			key: 0,
			for: e.selectId,
			class: "cui-select-label"
		}, [c(v(e.label) + " ", 1), e.required ? (f(), o("span", Se, "*")) : a("", !0)], 8, xe)) : a("", !0),
		s("div", Ce, [ne(s("select", u({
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
		}, e.$attrs), [s("option", Te, v(e.placeholder), 1), (f(!0), o(n, null, m(e.options, (e) => (f(), o("option", {
			key: e.value,
			value: e.value,
			disabled: e.disabled
		}, v(e.label), 9, Ee))), 128))], 16, we), [[ee, e.selected]]), s("div", {
			class: "cui-select-arrow",
			"aria-hidden": "true",
			innerHTML: e.arrowMarkup
		}, null, 8, De)]),
		e.error && e.errorMessage ? (f(), o("span", {
			key: 1,
			id: e.errorId,
			class: "cui-select-error-message",
			role: "alert"
		}, v(e.errorMessage), 9, $)) : a("", !0)
	], 2);
}
//#endregion
//#region src/vue/Select/index.ts
var ke = /* @__PURE__ */ x(be, [["render", Oe]]), Ae = l({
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
		let n = y(), i = r(() => e.id || `cui-textarea-${n}`), a = p(e.modelValue.length), o = r(() => [e.ariaDescribedBy, e.error && e.errorMessage ? `${i.value}-error` : ""].filter(Boolean).join(" ") || void 0), s = r(() => [
			"cui-textarea",
			`cui-textarea--${e.size}`,
			e.error ? "cui-textarea--error" : "",
			e.readOnly ? "cui-textarea--read-only" : "",
			e.className
		].filter(Boolean).join(" "));
		return te(() => e.modelValue, (e) => {
			a.value = e.length;
		}), {
			textareaId: i,
			describedBy: o,
			classNames: s,
			characterCount: a,
			handleInput: (e) => {
				let n = e.target;
				a.value = n.value.length, t("update:modelValue", n.value), t("change", n.value, e);
			}
		};
	}
}), je = { class: "cui-textarea-wrapper" }, Me = ["for"], Ne = {
	key: 0,
	"aria-hidden": "true"
}, Pe = [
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
], Fe = ["id"];
function Ie(e, t, n, r, i, l) {
	return f(), o("div", je, [
		e.label ? (f(), o("label", {
			key: 0,
			for: e.textareaId,
			class: "cui-textarea-label"
		}, [c(v(e.label) + " ", 1), e.required ? (f(), o("span", Ne, "*")) : a("", !0)], 8, Me)) : a("", !0),
		s("textarea", u({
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
		}, e.$attrs), null, 16, Pe),
		e.error && e.errorMessage ? (f(), o("span", {
			key: 1,
			id: e.textareaId + "-error",
			class: "cui-textarea-error-message",
			role: "alert"
		}, v(e.errorMessage), 9, Fe)) : a("", !0),
		e.maxLength ? (f(), o("div", {
			key: 2,
			class: d(["cui-textarea-counter", { "cui-textarea-counter--error": e.characterCount > e.maxLength }]),
			role: "status",
			"aria-live": "polite"
		}, v(e.characterCount) + "/" + v(e.maxLength), 3)) : a("", !0)
	]);
}
//#endregion
//#region src/vue/Textarea/index.ts
var Le = /* @__PURE__ */ x(Ae, [["render", Ie]]);
//#endregion
export { pe as a, V as c, ge as i, N as l, ke as n, ue as o, ye as r, K as s, Le as t, S as u };
