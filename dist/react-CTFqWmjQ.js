import { n as e, t } from "./Select.behavior-D9mtSxm0.js";
import n, { useId as r, useState as i } from "react";
import { Fragment as a, jsx as o, jsxs as s } from "react/jsx-runtime";
//#region src/react/Icon/Icon.tsx
function c({ icon: t, size: n = "md", color: r, asLink: i = !1, href: a = "#", target: s = "_blank", rel: c = "noopener noreferrer", className: l = "", ariaLabel: u, ariaHidden: d = !1, aria: f = {}, onClick: p, ...m }) {
	let h = [
		"cui-icon",
		`cui-icon--${n}`,
		r ? `cui-icon--color-${r}` : "",
		i ? "cui-icon--link" : "",
		l
	].filter(Boolean).join(" "), g = e(t), _ = {
		className: h,
		"aria-label": u,
		"aria-hidden": d,
		onClick: p,
		...f,
		...m
	};
	return i ? /* @__PURE__ */ o("a", {
		href: a,
		target: s,
		rel: c,
		role: !u && !g ? "img" : void 0,
		..._,
		children: g && /* @__PURE__ */ o("span", { dangerouslySetInnerHTML: { __html: g } })
	}) : /* @__PURE__ */ o("span", {
		..._,
		children: g && /* @__PURE__ */ o("span", { dangerouslySetInnerHTML: { __html: g } })
	});
}
//#endregion
//#region src/react/Button/Button.tsx
var l = {
	small: "xs",
	medium: "sm",
	large: "md"
};
function u(e, t, n) {
	return /* @__PURE__ */ o(c, {
		icon: e,
		size: n || l[t] || "md",
		ariaHidden: !0,
		className: "cui-btn--icon"
	});
}
function d(e) {
	let { label: t, children: n, variant: r = "primary", shape: i = "default", size: c = "medium", href: l, disabled: d = !1, fullWidth: f = !1, loading: p = !1, iconLeft: m, iconRight: h, iconOnly: g = !1, ariaLabel: _, className: v = "", iconSize: y, onClick: b, type: x = "button", ...S } = e, C = [
		"cui-btn",
		`cui-btn--${r}`,
		`cui-btn--${c}`,
		i === "rounded" ? "cui-btn--rounded" : "",
		i === "pill" ? "cui-btn--pill" : "",
		f ? "cui-btn--full-width" : "",
		g ? "cui-btn--icon-only" : "",
		l !== void 0 && g ? "cui-btn--icon-only-link" : "",
		p ? "cui-btn--loading" : "",
		l !== void 0 && (d || p) ? "cui-btn--disabled" : "",
		v
	].filter(Boolean).join(" "), w = n ?? t, T = d || p, E = _ || S["aria-label"] || (g && typeof w == "string" ? w : void 0), D = /* @__PURE__ */ s(a, { children: [
		m && u(m, c, y),
		!g && w,
		h && u(h, c, y)
	] });
	if (l !== void 0) {
		let e = S;
		return /* @__PURE__ */ o("a", {
			...e,
			href: T ? void 0 : l,
			className: C,
			"aria-label": E,
			"aria-busy": p || e["aria-busy"],
			"aria-disabled": T || e["aria-disabled"],
			tabIndex: T ? -1 : e.tabIndex,
			onClick: T ? void 0 : b,
			children: D
		});
	}
	let O = S;
	return /* @__PURE__ */ o("button", {
		...O,
		type: x,
		className: C,
		disabled: T,
		"aria-label": E,
		"aria-busy": p || O["aria-busy"],
		onClick: b,
		children: D
	});
}
//#endregion
//#region src/react/Input/Input.tsx
function f({ label: e, type: t = "text", placeholder: r, disabled: i = !1, readOnly: l = !1, required: u = !1, value: d, defaultValue: f, variant: p = "default", errorMessage: m, shape: h = "default", size: g = "medium", fullWidth: _ = !1, iconLeft: v, iconRight: y, clearable: b = !1, onClear: x, id: S, name: C, autoComplete: w, ariaDescribedBy: T, ariaInvalid: E, onChange: D, onInput: O, className: k = "", ...A }) {
	let j = !!(v || y || b || _), M = n.useId(), N = S || `cui-input-${M}`, P = `${N}-error`, F = p === "error" && !!m, I = [T, F ? P : ""].filter(Boolean).join(" ") || void 0, L = [
		"cui-input",
		p === "default" ? "" : `cui-input--${p}`,
		g === "medium" ? "" : `cui-input--${g}`,
		h === "rounded" ? "cui-input--rounded" : "",
		h === "pill" ? "cui-input--pill" : "",
		_ && !j ? "cui-input--full-width" : "",
		v ? "cui-input--has-icon-left" : "",
		y || b ? "cui-input--has-icon-right" : "",
		j ? "" : k
	].filter(Boolean).join(" "), R = /* @__PURE__ */ o("input", {
		id: N,
		name: C,
		type: t,
		className: L,
		"aria-label": e,
		"aria-invalid": E || p === "error" ? !0 : void 0,
		"aria-describedby": I,
		placeholder: r,
		disabled: i,
		readOnly: l,
		required: u,
		autoComplete: w,
		value: d,
		defaultValue: f,
		onChange: D,
		onInput: O,
		...A
	}), z = F ? /* @__PURE__ */ o("span", {
		id: P,
		className: "cui-input-error-message",
		role: "alert",
		children: m
	}) : null;
	if (!j) return /* @__PURE__ */ s(a, { children: [R, z] });
	let B = [
		"cui-input-wrapper",
		_ ? "cui-input-wrapper--full-width" : "",
		k
	].filter(Boolean).join(" ");
	return /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ s("div", {
		className: B,
		children: [
			v && /* @__PURE__ */ o("span", {
				className: "cui-input--icon-left",
				children: /* @__PURE__ */ o(c, {
					icon: v,
					ariaHidden: !0
				})
			}),
			R,
			b && /* @__PURE__ */ o("button", {
				type: "button",
				className: "cui-input__clear-btn",
				"aria-label": "Clear search input",
				onClick: x,
				children: "✕"
			}),
			!b && y && /* @__PURE__ */ o("span", {
				className: "cui-input--icon-right",
				children: /* @__PURE__ */ o(c, {
					icon: y,
					ariaHidden: !0
				})
			})
		]
	}), z] });
}
//#endregion
//#region src/react/Label/Label.tsx
function p({ children: e = "", htmlFor: t, size: n = "medium", weight: r, color: i, required: a = !1, disabled: c = !1, visuallyHidden: l = !1, className: u = "", ...d }) {
	let f = [
		"cui-label",
		`cui-label--${n}`,
		r ? `cui-label--weight-${r}` : "",
		i ? `cui-label--color-${i}` : "",
		a ? "cui-label--required" : "",
		c ? "cui-label--disabled" : "",
		l ? "cui-label--visually-hidden" : "",
		u
	].filter(Boolean).join(" ");
	return /* @__PURE__ */ s("label", {
		htmlFor: t,
		className: f,
		...d,
		children: [e, a && !e.includes("*") && /* @__PURE__ */ o("span", {
			"aria-hidden": "true",
			children: "*"
		})]
	});
}
//#endregion
//#region src/react/Typography/Typography.tsx
function m({ children: e = "", tag: t, variant: n, align: r, weight: i, lineHeight: a, textWrap: s, fontFamily: c, color: l, truncate: u = !1, noWrap: d = !1, className: f = "", style: p, ...m }) {
	let _ = n || h(t) || "body1", v = t || g(_), y = c === "text" ? "var(--cui-font-family)" : c === "heading" ? "var(--cui-font-family-heading, var(--cui-font-family))" : c, b = [
		"cui-typography",
		`cui-typography--${_}`,
		r ? `cui-typography--align-${r}` : "",
		i ? `cui-typography--weight-${i}` : "",
		a ? `cui-typography--line-height-${a}` : "",
		s ? `cui-typography--text-wrap-${s}` : "",
		l ? `cui-typography--color-${l}` : "",
		u ? "cui-typography--truncate" : "",
		d ? "cui-typography--no-wrap" : "",
		f
	].filter(Boolean).join(" ");
	return /* @__PURE__ */ o(v, {
		className: b,
		style: y ? {
			...p,
			fontFamily: y
		} : p,
		...m,
		children: e
	});
}
function h(e) {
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
function g(e) {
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
//#region src/react/Container/Container.tsx
function _({ children: e, size: t = "large", align: n = "center", noPadding: r = !1, fluid: i = !1, queryable: a = !1, as: s, className: c = "", ...l }) {
	let u = [
		"cui-container",
		`cui-container--${t}`,
		n === "center" ? "" : `cui-container--align-${n}`,
		r ? "cui-container--no-padding" : "",
		i ? "cui-container--fluid" : "",
		a ? "cui-container--queryable" : "",
		c
	].filter(Boolean).join(" ");
	return /* @__PURE__ */ o(s || "div", {
		className: u,
		...l,
		children: e
	});
}
//#endregion
//#region src/react/Grid/Row.tsx
function v({ cols: e, colsSm: t, colsMd: n, colsLg: r, colsXl: i, colsXxl: a, g: s, gSm: c, gMd: l, gLg: u, gXl: d, gXxl: f, gx: p, gxSm: m, gxMd: h, gxLg: g, gxXl: _, gxXxl: v, gy: y, gySm: b, gyMd: x, gyLg: S, gyXl: C, gyXxl: w, alignItems: T, justifyContent: E, auto: D = !1, as: O, className: k = "", children: A, ...j }) {
	let M = [
		"cui-row",
		e ? `cui-row--cols-${e}` : "",
		t ? `cui-row--cols-sm-${t}` : "",
		n ? `cui-row--cols-md-${n}` : "",
		r ? `cui-row--cols-lg-${r}` : "",
		i ? `cui-row--cols-xl-${i}` : "",
		a ? `cui-row--cols-xxl-${a}` : "",
		s ? `cui-row--g-${s}` : "",
		c ? `cui-row--g-sm-${c}` : "",
		l ? `cui-row--g-md-${l}` : "",
		u ? `cui-row--g-lg-${u}` : "",
		d ? `cui-row--g-xl-${d}` : "",
		f ? `cui-row--g-xxl-${f}` : "",
		p ? `cui-row--gx-${p}` : "",
		m ? `cui-row--gx-sm-${m}` : "",
		h ? `cui-row--gx-md-${h}` : "",
		g ? `cui-row--gx-lg-${g}` : "",
		_ ? `cui-row--gx-xl-${_}` : "",
		v ? `cui-row--gx-xxl-${v}` : "",
		y ? `cui-row--gy-${y}` : "",
		b ? `cui-row--gy-sm-${b}` : "",
		x ? `cui-row--gy-md-${x}` : "",
		S ? `cui-row--gy-lg-${S}` : "",
		C ? `cui-row--gy-xl-${C}` : "",
		w ? `cui-row--gy-xxl-${w}` : "",
		T ? `cui-row--align-items-${T}` : "",
		E ? `cui-row--justify-content-${E}` : "",
		D ? "cui-row--auto" : "",
		k
	].filter(Boolean).join(" ");
	return /* @__PURE__ */ o(O || "div", {
		className: M,
		...j,
		children: A
	});
}
//#endregion
//#region src/react/Grid/Col.tsx
function y(e, t) {
	return t ? t === "auto" ? `${e}-auto` : `${e}-${t}` : "";
}
function b(e, t) {
	return t == null ? "" : `cui-col--offset-${e ? e + "-" : ""}${t}`;
}
function x(e, t) {
	return t == null ? "" : `cui-col--order-${e ? e + "-" : ""}${t}`;
}
function S({ span: e, sm: t, md: n, lg: r, xl: i, xxl: a, offset: s, offsetSm: c, offsetMd: l, offsetLg: u, offsetXl: d, offsetXxl: f, order: p, orderSm: m, orderMd: h, orderLg: g, orderXl: _, orderXxl: v, hide: S = !1, hideBelow: C, showBelow: w, as: T, className: E = "", children: D, ...O }) {
	let k = [
		"cui-col",
		y("cui-col", e),
		y("cui-col-sm", t),
		y("cui-col-md", n),
		y("cui-col-lg", r),
		y("cui-col-xl", i),
		y("cui-col-xxl", a),
		b("", s),
		b("sm", c),
		b("md", l),
		b("lg", u),
		b("xl", d),
		b("xxl", f),
		x("", p),
		x("sm", m),
		x("md", h),
		x("lg", g),
		x("xl", _),
		x("xxl", v),
		S ? "cui-col--hide" : "",
		C ? `cui-col--hide-below-${C}` : "",
		w ? `cui-col--show-below-${w}` : "",
		E
	].filter(Boolean).join(" ");
	return /* @__PURE__ */ o(T || "div", {
		className: k,
		...O,
		children: D
	});
}
//#endregion
//#region src/react/Select/Select.tsx
function C({ options: n = [], value: i, label: a, ariaLabel: c, placeholder: l = "Select an option", id: u, name: d, required: f = !1, ariaDescribedBy: p, size: m = "medium", disabled: h = !1, error: g = !1, errorMessage: _, className: v = "", fullWidth: y = !1, onChange: b, onFocus: x, onBlur: S, onKeyDown: C, ...w }) {
	let T = r(), E = u || `cui-select-${T}`, D = `${E}-error`, O = [p, g && _ ? D : ""].filter(Boolean).join(" ") || void 0, k = (e) => {
		b?.(e.target.value, e.nativeEvent);
	}, A = (e) => {
		x?.(e.nativeEvent);
	}, j = (e) => {
		S?.(e.nativeEvent);
	}, M = [
		"cui-select",
		`cui-select--${m}`,
		g ? "cui-select--error" : "",
		v
	].filter(Boolean).join(" ");
	return /* @__PURE__ */ s("div", {
		className: y ? "cui-select-wrapper cui-select-wrapper--full-width" : "cui-select-wrapper",
		children: [
			a && /* @__PURE__ */ s("label", {
				htmlFor: E,
				className: "cui-select-label",
				children: [a, f && /* @__PURE__ */ o("span", {
					"aria-hidden": "true",
					children: "*"
				})]
			}),
			/* @__PURE__ */ s("div", {
				className: "cui-select-control",
				children: [/* @__PURE__ */ s("select", {
					id: E,
					name: d,
					className: M,
					value: i,
					disabled: h,
					required: f,
					"aria-label": a ? void 0 : c,
					"aria-invalid": g ? !0 : void 0,
					"aria-describedby": O,
					onChange: k,
					onFocus: A,
					onBlur: j,
					onKeyDown: (e) => {
						t(e.nativeEvent), C?.(e);
					},
					...w,
					children: [/* @__PURE__ */ o("option", {
						value: "",
						disabled: !0,
						hidden: !0,
						children: l
					}), n.map((e) => /* @__PURE__ */ o("option", {
						value: e.value,
						disabled: e.disabled,
						children: e.label
					}, e.value))]
				}), /* @__PURE__ */ o("div", {
					className: "cui-select-arrow",
					"aria-hidden": "true",
					dangerouslySetInnerHTML: { __html: e("chevron-down") ?? "" }
				})]
			}),
			g && _ && /* @__PURE__ */ o("span", {
				id: D,
				className: "cui-select-error-message",
				role: "alert",
				children: _
			})
		]
	});
}
//#endregion
//#region src/react/Textarea/Textarea.tsx
function w({ value: e = "", label: t, ariaLabel: n, ariaDescribedBy: a, placeholder: c = "", size: l = "medium", disabled: u = !1, error: d = !1, errorMessage: f, rows: p = 4, cols: m, readOnly: h = !1, required: g = !1, id: _, name: v, maxLength: y, minLength: b, className: x = "", onChange: S, onFocus: C, onBlur: w, ...T }) {
	let E = r(), D = _ || `cui-textarea-${E}`, [O, k] = i(e.length), A = [a, d && f ? `${D}-error` : ""].filter(Boolean).join(" ") || void 0, j = (e) => {
		let t = e.target.value;
		k(t.length), S?.(t, e.nativeEvent);
	}, M = (e) => {
		C?.(e.nativeEvent);
	}, N = (e) => {
		w?.(e.nativeEvent);
	}, P = [
		"cui-textarea",
		`cui-textarea--${l}`,
		d ? "cui-textarea--error" : "",
		h ? "cui-textarea--read-only" : "",
		x
	].filter(Boolean).join(" ");
	return /* @__PURE__ */ s("div", {
		className: "cui-textarea-wrapper",
		children: [
			t && /* @__PURE__ */ s("label", {
				htmlFor: D,
				className: "cui-textarea-label",
				children: [t, g && /* @__PURE__ */ o("span", {
					"aria-hidden": "true",
					children: "*"
				})]
			}),
			/* @__PURE__ */ o("textarea", {
				id: D,
				name: v,
				className: P,
				value: e,
				placeholder: c,
				rows: p,
				cols: m,
				disabled: u,
				readOnly: h,
				required: g,
				maxLength: y,
				minLength: b,
				onChange: j,
				onFocus: M,
				onBlur: N,
				"aria-label": t ? void 0 : n,
				"aria-invalid": d ? !0 : void 0,
				"aria-describedby": A,
				...T
			}),
			d && f && /* @__PURE__ */ o("span", {
				id: `${D}-error`,
				className: "cui-textarea-error-message",
				role: "alert",
				children: f
			}),
			y && /* @__PURE__ */ s("div", {
				className: `cui-textarea-counter ${O > y ? "cui-textarea-counter--error" : ""}`,
				role: "status",
				"aria-live": "polite",
				children: [
					O,
					"/",
					y
				]
			})
		]
	});
}
//#endregion
export { _ as a, f as c, v as i, d as l, C as n, m as o, S as r, p as s, w as t, c as u };
