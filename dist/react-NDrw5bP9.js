import { n as e, t } from "./Select.behavior-D9mtSxm0.js";
import n, { useCallback as r, useEffect as i, useId as a, useRef as o, useState as s } from "react";
import { Fragment as c, jsx as l, jsxs as u } from "react/jsx-runtime";
//#region src/react/Icon/Icon.tsx
function d({ icon: t, size: n = "md", color: r, asLink: i = !1, href: a = "#", target: o = "_blank", rel: s = "noopener noreferrer", className: c = "", ariaLabel: u, ariaHidden: d = !1, aria: f = {}, onClick: p, ...m }) {
	let h = [
		"cui-icon",
		`cui-icon--${n}`,
		r ? `cui-icon--color-${r}` : "",
		i ? "cui-icon--link" : "",
		c
	].filter(Boolean).join(" "), g = e(t), _ = {
		className: h,
		"aria-label": u,
		"aria-hidden": d,
		onClick: p,
		...f,
		...m
	};
	return i ? /* @__PURE__ */ l("a", {
		href: a,
		target: o,
		rel: s,
		role: !u && !g ? "img" : void 0,
		..._,
		children: g && /* @__PURE__ */ l("span", { dangerouslySetInnerHTML: { __html: g } })
	}) : /* @__PURE__ */ l("span", {
		..._,
		children: g && /* @__PURE__ */ l("span", { dangerouslySetInnerHTML: { __html: g } })
	});
}
//#endregion
//#region src/react/Button/Button.tsx
var f = {
	small: "xs",
	medium: "sm",
	large: "md"
};
function p(e, t, n) {
	return /* @__PURE__ */ l(d, {
		icon: e,
		size: n || f[t] || "md",
		ariaHidden: !0,
		className: "cui-btn--icon"
	});
}
function m(e) {
	let { label: t, children: n, variant: r = "primary", shape: i = "default", size: a = "medium", href: o, disabled: s = !1, fullWidth: d = !1, loading: f = !1, iconLeft: m, iconRight: h, iconOnly: g = !1, ariaLabel: _, className: v = "", iconSize: y, onClick: b, type: x = "button", ...S } = e, C = [
		"cui-btn",
		`cui-btn--${r}`,
		`cui-btn--${a}`,
		i === "rounded" ? "cui-btn--rounded" : "",
		i === "pill" ? "cui-btn--pill" : "",
		d ? "cui-btn--full-width" : "",
		g ? "cui-btn--icon-only" : "",
		o !== void 0 && g ? "cui-btn--icon-only-link" : "",
		f ? "cui-btn--loading" : "",
		o !== void 0 && (s || f) ? "cui-btn--disabled" : "",
		v
	].filter(Boolean).join(" "), w = n ?? t, T = s || f, E = _ || S["aria-label"] || (g && typeof w == "string" ? w : void 0), D = /* @__PURE__ */ u(c, { children: [
		m && p(m, a, y),
		!g && w,
		h && p(h, a, y)
	] });
	if (o !== void 0) {
		let e = S;
		return /* @__PURE__ */ l("a", {
			...e,
			href: T ? void 0 : o,
			className: C,
			"aria-label": E,
			"aria-busy": f || e["aria-busy"],
			"aria-disabled": T || e["aria-disabled"],
			tabIndex: T ? -1 : e.tabIndex,
			onClick: T ? void 0 : b,
			children: D
		});
	}
	let O = S;
	return /* @__PURE__ */ l("button", {
		...O,
		type: x,
		className: C,
		disabled: T,
		"aria-label": E,
		"aria-busy": f || O["aria-busy"],
		onClick: b,
		children: D
	});
}
//#endregion
//#region src/react/Card/Card.tsx
function h({ children: e, size: t = "medium", variant: n = "default", padding: r, interactive: i = !1, onClick: a, onKeyDown: o, className: s = "", ...c }) {
	let u = [
		"cui-card",
		`cui-card--${n}`,
		r ? `cui-card--padding-${r}` : `cui-card--${t}`,
		i ? "cui-card--interactive" : "",
		s
	].filter(Boolean).join(" ");
	return /* @__PURE__ */ l("div", {
		className: u,
		onClick: a,
		onKeyDown: i && a ? (e) => {
			o?.(e), i && a && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), a(e));
		} : o,
		role: i ? "button" : void 0,
		tabIndex: i ? 0 : void 0,
		...c,
		children: e
	});
}
//#endregion
//#region src/react/Checkbox/Checkbox.tsx
function g({ label: e = "", checked: t = !1, disabled: n = !1, error: r = !1, errorMessage: s, size: c = "medium", variant: d = "default", id: f, name: p, value: m, required: h = !1, indeterminate: g = !1, className: _ = "", onChange: v, ...y }) {
	let b = o(null), x = a(), S = f || `cui-checkbox-${x}`, C = `${S}-error`, w = !!(r && s), { "aria-describedby": T, ...E } = y, D = w || T ? [T, w ? C : ""].filter(Boolean).join(" ") : void 0;
	i(() => {
		b.current && (b.current.indeterminate = g);
	}, [g]);
	let O = (e) => {
		v?.(!t || g, e);
	}, k = [
		"cui-checkbox-wrapper",
		w ? "cui-checkbox-wrapper--has-error" : "",
		r ? "cui-checkbox--error" : "",
		n ? "cui-checkbox--disabled" : "",
		_
	].filter(Boolean).join(" ");
	return /* @__PURE__ */ u("label", {
		className: k,
		children: [
			/* @__PURE__ */ l("input", {
				ref: b,
				id: S,
				type: "checkbox",
				name: p,
				value: m,
				checked: t,
				disabled: n,
				required: h,
				onChange: O,
				className: "cui-checkbox-input",
				"aria-invalid": r,
				"aria-describedby": D,
				"aria-checked": g ? "mixed" : t,
				...E
			}),
			/* @__PURE__ */ l("span", {
				className: `cui-checkbox cui-checkbox--${c} cui-checkbox--${d}`,
				"aria-hidden": "true"
			}),
			e && /* @__PURE__ */ l("span", {
				className: "cui-checkbox-label",
				children: e
			}),
			w && /* @__PURE__ */ l("span", {
				id: C,
				className: "cui-checkbox-error-message",
				role: "alert",
				children: s
			})
		]
	});
}
//#endregion
//#region src/react/Radio/Radio.tsx
function _({ label: e = "", checked: t = !1, disabled: n = !1, error: r = !1, errorMessage: i, size: o = "medium", variant: s = "default", id: c, name: d, value: f, required: p = !1, ariaDescribedBy: m, className: h = "", onChange: g, ..._ }) {
	let v = a(), y = c || `cui-radio-${v}`, b = `${y}-error`, x = !!(r && i), { "aria-describedby": S, ...C } = _, w = x || S || m ? [
		S,
		m,
		x ? b : ""
	].filter(Boolean).join(" ") : void 0, T = (e) => {
		g?.(e.target.value || "on", e);
	}, E = [
		"cui-radio-wrapper",
		x ? "cui-radio-wrapper--has-error" : "",
		r ? "cui-radio--error" : "",
		n ? "cui-radio--disabled" : "",
		h
	].filter(Boolean).join(" ");
	return /* @__PURE__ */ u("label", {
		className: E,
		children: [
			/* @__PURE__ */ l("input", {
				id: y,
				type: "radio",
				name: d,
				value: f || "on",
				checked: t,
				disabled: n,
				required: p,
				onChange: T,
				className: "cui-radio-input",
				"aria-invalid": r,
				"aria-describedby": w,
				...C
			}),
			/* @__PURE__ */ l("span", {
				className: `cui-radio cui-radio--${o} cui-radio--${s}`,
				"aria-hidden": "true"
			}),
			e && /* @__PURE__ */ l("span", {
				className: "cui-radio-label",
				children: e
			}),
			x && /* @__PURE__ */ l("span", {
				id: b,
				className: "cui-radio-error-message",
				role: "alert",
				children: i
			})
		]
	});
}
//#endregion
//#region src/react/Radio/RadioGroup.tsx
function v({ options: e = [], label: t, value: n, name: r, size: i = "medium", variant: o = "default", disabled: s = !1, error: c = !1, errorMessage: d, orientation: f = "vertical", className: p = "", onChange: m, ...h }) {
	let g = a(), v = `cui-radio-group-${g}-label`, y = `cui-radio-group-${g}-error`, b = !!(c && d), x = [
		"cui-radio-group",
		`cui-radio-group--${f}`,
		b ? "cui-radio-group--has-error" : "",
		c ? "cui-radio-group--error" : "",
		s ? "cui-radio-group--disabled" : "",
		p
	].filter(Boolean).join(" "), S = (e, t) => {
		m?.(e, t);
	};
	return /* @__PURE__ */ u("div", {
		className: x,
		role: "radiogroup",
		"aria-labelledby": t ? v : void 0,
		...h,
		children: [
			t && /* @__PURE__ */ l("span", {
				id: v,
				className: "cui-radio-group__label",
				children: t
			}),
			e.map((e) => /* @__PURE__ */ l(_, {
				label: e.label,
				checked: n === e.value,
				disabled: s || e.disabled,
				error: c,
				size: i,
				variant: o,
				name: r,
				value: e.value,
				ariaDescribedBy: b ? y : void 0,
				onChange: S
			}, e.value)),
			b && /* @__PURE__ */ l("span", {
				id: y,
				className: "cui-radio-group__error-message",
				role: "alert",
				children: d
			})
		]
	});
}
//#endregion
//#region src/react/Modal/Modal.tsx
var y = "button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex=\"-1\"])";
function b({ children: e, isOpen: t = !1, title: n, size: s = "medium", position: c = "center", closeOnOutsideClick: d = !0, closeOnEscape: f = !0, showCloseButton: p = !0, className: m = "", overlayClassName: h = "", onClose: g, onOpen: _ }) {
	let v = o(null), b = o(null), x = `cui-modal-title-${a()}`, S = r((e) => {
		if (f && e.key === "Escape" && t) {
			g?.();
			return;
		}
		if (e.key !== "Tab") return;
		let n = Array.from(v.current?.querySelectorAll(y) ?? []);
		if (n.length === 0) {
			e.preventDefault(), v.current?.focus();
			return;
		}
		let r = n[0], i = n[n.length - 1];
		e.shiftKey && document.activeElement === r ? (e.preventDefault(), i.focus()) : !e.shiftKey && document.activeElement === i && (e.preventDefault(), r.focus());
	}, [
		f,
		t,
		g
	]), C = r((e) => {
		d && t && v.current && !v.current.contains(e.target) && g?.();
	}, [
		d,
		t,
		g
	]);
	if (i(() => {
		if (t) return document.addEventListener("keydown", S), document.addEventListener("mousedown", C), () => {
			document.removeEventListener("keydown", S), document.removeEventListener("mousedown", C);
		};
	}, [
		t,
		S,
		C
	]), i(() => {
		if (t) return b.current = document.activeElement, document.body.style.overflow = "hidden", requestAnimationFrame(() => {
			v.current?.focus();
		}), _?.(), () => {
			document.body.style.overflow = "", b.current?.focus(), b.current = null;
		};
	}, [t]), !t) return null;
	let w = [
		"cui-modal-overlay",
		"cui-modal-overlay--visible",
		`cui-modal-overlay--position-${c}`,
		h
	].filter(Boolean).join(" "), T = [
		"cui-modal",
		`cui-modal--${s}`,
		m
	].filter(Boolean).join(" ");
	return /* @__PURE__ */ l("div", {
		className: w,
		children: /* @__PURE__ */ u("div", {
			className: T,
			ref: v,
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": n ? x : void 0,
			"aria-label": n ? void 0 : "Dialog",
			tabIndex: -1,
			children: [(n || p) && /* @__PURE__ */ u("div", {
				className: "cui-modal-header",
				children: [n && /* @__PURE__ */ l("h2", {
					id: x,
					className: "cui-modal-title",
					children: n
				}), p && /* @__PURE__ */ l("button", {
					className: "cui-modal-close-button",
					onClick: g,
					"aria-label": "Close modal",
					children: "×"
				})]
			}), /* @__PURE__ */ l("div", {
				className: "cui-modal-body",
				children: e
			})]
		})
	});
}
//#endregion
//#region src/react/Input/Input.tsx
function x({ label: e, type: t = "text", placeholder: r, disabled: i = !1, readOnly: a = !1, required: o = !1, value: s, defaultValue: f, variant: p = "default", errorMessage: m, shape: h = "default", size: g = "medium", fullWidth: _ = !1, iconLeft: v, iconRight: y, clearable: b = !1, onClear: x, id: S, name: C, autoComplete: w, ariaDescribedBy: T, ariaInvalid: E, onChange: D, onInput: O, className: k = "", ...A }) {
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
	].filter(Boolean).join(" "), R = /* @__PURE__ */ l("input", {
		id: N,
		name: C,
		type: t,
		className: L,
		"aria-label": e,
		"aria-invalid": E || p === "error" ? !0 : void 0,
		"aria-describedby": I,
		placeholder: r,
		disabled: i,
		readOnly: a,
		required: o,
		autoComplete: w,
		value: s,
		defaultValue: f,
		onChange: D,
		onInput: O,
		...A
	}), z = F ? /* @__PURE__ */ l("span", {
		id: P,
		className: "cui-input-error-message",
		role: "alert",
		children: m
	}) : null;
	if (!j) return /* @__PURE__ */ u(c, { children: [R, z] });
	let B = [
		"cui-input-wrapper",
		_ ? "cui-input-wrapper--full-width" : "",
		k
	].filter(Boolean).join(" ");
	return /* @__PURE__ */ u(c, { children: [/* @__PURE__ */ u("div", {
		className: B,
		children: [
			v && /* @__PURE__ */ l("span", {
				className: "cui-input--icon-left",
				children: /* @__PURE__ */ l(d, {
					icon: v,
					ariaHidden: !0
				})
			}),
			R,
			b && /* @__PURE__ */ l("button", {
				type: "button",
				className: "cui-input__clear-btn",
				"aria-label": "Clear search input",
				onClick: x,
				children: "✕"
			}),
			!b && y && /* @__PURE__ */ l("span", {
				className: "cui-input--icon-right",
				children: /* @__PURE__ */ l(d, {
					icon: y,
					ariaHidden: !0
				})
			})
		]
	}), z] });
}
//#endregion
//#region src/react/Label/Label.tsx
function S({ children: e = "", htmlFor: t, size: n = "medium", weight: r, color: i, required: a = !1, disabled: o = !1, visuallyHidden: s = !1, className: c = "", ...d }) {
	let f = [
		"cui-label",
		`cui-label--${n}`,
		r ? `cui-label--weight-${r}` : "",
		i ? `cui-label--color-${i}` : "",
		a ? "cui-label--required" : "",
		o ? "cui-label--disabled" : "",
		s ? "cui-label--visually-hidden" : "",
		c
	].filter(Boolean).join(" ");
	return /* @__PURE__ */ u("label", {
		htmlFor: t,
		className: f,
		...d,
		children: [e, a && !e.includes("*") && /* @__PURE__ */ l("span", {
			"aria-hidden": "true",
			children: "*"
		})]
	});
}
//#endregion
//#region src/react/Typography/Typography.tsx
function C({ children: e = "", tag: t, variant: n, align: r, weight: i, lineHeight: a, textWrap: o, fontFamily: s, color: c, truncate: u = !1, noWrap: d = !1, className: f = "", style: p, ...m }) {
	let h = n || w(t) || "body1", g = t || T(h), _ = s === "text" ? "var(--cui-font-family)" : s === "heading" ? "var(--cui-font-family-heading, var(--cui-font-family))" : s, v = [
		"cui-typography",
		`cui-typography--${h}`,
		r ? `cui-typography--align-${r}` : "",
		i ? `cui-typography--weight-${i}` : "",
		a ? `cui-typography--line-height-${a}` : "",
		o ? `cui-typography--text-wrap-${o}` : "",
		c ? `cui-typography--color-${c}` : "",
		u ? "cui-typography--truncate" : "",
		d ? "cui-typography--no-wrap" : "",
		f
	].filter(Boolean).join(" ");
	return /* @__PURE__ */ l(g, {
		className: v,
		style: _ ? {
			...p,
			fontFamily: _
		} : p,
		...m,
		children: e
	});
}
function w(e) {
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
function T(e) {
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
function E({ children: e, size: t = "large", align: n = "center", noPadding: r = !1, fluid: i = !1, queryable: a = !1, as: o, className: s = "", ...c }) {
	let u = [
		"cui-container",
		`cui-container--${t}`,
		n === "center" ? "" : `cui-container--align-${n}`,
		r ? "cui-container--no-padding" : "",
		i ? "cui-container--fluid" : "",
		a ? "cui-container--queryable" : "",
		s
	].filter(Boolean).join(" ");
	return /* @__PURE__ */ l(o || "div", {
		className: u,
		...c,
		children: e
	});
}
//#endregion
//#region src/react/Grid/Row.tsx
function D({ cols: e, colsSm: t, colsMd: n, colsLg: r, colsXl: i, colsXxl: a, g: o, gSm: s, gMd: c, gLg: u, gXl: d, gXxl: f, gx: p, gxSm: m, gxMd: h, gxLg: g, gxXl: _, gxXxl: v, gy: y, gySm: b, gyMd: x, gyLg: S, gyXl: C, gyXxl: w, alignItems: T, justifyContent: E, auto: D = !1, as: O, className: k = "", children: A, ...j }) {
	let M = [
		"cui-row",
		e ? `cui-row--cols-${e}` : "",
		t ? `cui-row--cols-sm-${t}` : "",
		n ? `cui-row--cols-md-${n}` : "",
		r ? `cui-row--cols-lg-${r}` : "",
		i ? `cui-row--cols-xl-${i}` : "",
		a ? `cui-row--cols-xxl-${a}` : "",
		o ? `cui-row--g-${o}` : "",
		s ? `cui-row--g-sm-${s}` : "",
		c ? `cui-row--g-md-${c}` : "",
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
	return /* @__PURE__ */ l(O || "div", {
		className: M,
		...j,
		children: A
	});
}
//#endregion
//#region src/react/Grid/Col.tsx
function O(e, t) {
	return t ? t === "auto" ? `${e}-auto` : `${e}-${t}` : "";
}
function k(e, t) {
	return t == null ? "" : `cui-col--offset-${e ? e + "-" : ""}${t}`;
}
function A(e, t) {
	return t == null ? "" : `cui-col--order-${e ? e + "-" : ""}${t}`;
}
function j({ span: e, sm: t, md: n, lg: r, xl: i, xxl: a, offset: o, offsetSm: s, offsetMd: c, offsetLg: u, offsetXl: d, offsetXxl: f, order: p, orderSm: m, orderMd: h, orderLg: g, orderXl: _, orderXxl: v, hide: y = !1, hideBelow: b, showBelow: x, as: S, className: C = "", children: w, ...T }) {
	let E = [
		"cui-col",
		O("cui-col", e),
		O("cui-col-sm", t),
		O("cui-col-md", n),
		O("cui-col-lg", r),
		O("cui-col-xl", i),
		O("cui-col-xxl", a),
		k("", o),
		k("sm", s),
		k("md", c),
		k("lg", u),
		k("xl", d),
		k("xxl", f),
		A("", p),
		A("sm", m),
		A("md", h),
		A("lg", g),
		A("xl", _),
		A("xxl", v),
		y ? "cui-col--hide" : "",
		b ? `cui-col--hide-below-${b}` : "",
		x ? `cui-col--show-below-${x}` : "",
		C
	].filter(Boolean).join(" ");
	return /* @__PURE__ */ l(S || "div", {
		className: E,
		...T,
		children: w
	});
}
//#endregion
//#region src/react/Select/Select.tsx
function M({ options: n = [], value: r, label: i, ariaLabel: o, placeholder: s = "Select an option", id: c, name: d, required: f = !1, ariaDescribedBy: p, size: m = "medium", disabled: h = !1, error: g = !1, errorMessage: _, className: v = "", fullWidth: y = !1, onChange: b, onFocus: x, onBlur: S, onKeyDown: C, ...w }) {
	let T = a(), E = c || `cui-select-${T}`, D = `${E}-error`, O = [p, g && _ ? D : ""].filter(Boolean).join(" ") || void 0, k = (e) => {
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
	return /* @__PURE__ */ u("div", {
		className: y ? "cui-select-wrapper cui-select-wrapper--full-width" : "cui-select-wrapper",
		children: [
			i && /* @__PURE__ */ u("label", {
				htmlFor: E,
				className: "cui-select-label",
				children: [i, f && /* @__PURE__ */ l("span", {
					"aria-hidden": "true",
					children: "*"
				})]
			}),
			/* @__PURE__ */ u("div", {
				className: "cui-select-control",
				children: [/* @__PURE__ */ u("select", {
					id: E,
					name: d,
					className: M,
					value: r,
					disabled: h,
					required: f,
					"aria-label": i ? void 0 : o,
					"aria-invalid": g ? !0 : void 0,
					"aria-describedby": O,
					onChange: k,
					onFocus: A,
					onBlur: j,
					onKeyDown: (e) => {
						t(e.nativeEvent), C?.(e);
					},
					...w,
					children: [/* @__PURE__ */ l("option", {
						value: "",
						disabled: !0,
						hidden: !0,
						children: s
					}), n.map((e) => /* @__PURE__ */ l("option", {
						value: e.value,
						disabled: e.disabled,
						children: e.label
					}, e.value))]
				}), /* @__PURE__ */ l("div", {
					className: "cui-select-arrow",
					"aria-hidden": "true",
					dangerouslySetInnerHTML: { __html: e("chevron-down") ?? "" }
				})]
			}),
			g && _ && /* @__PURE__ */ l("span", {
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
function N({ value: e = "", label: t, ariaLabel: n, ariaDescribedBy: r, placeholder: i = "", size: o = "medium", disabled: c = !1, error: d = !1, errorMessage: f, rows: p = 4, cols: m, readOnly: h = !1, required: g = !1, id: _, name: v, maxLength: y, minLength: b, className: x = "", onChange: S, onFocus: C, onBlur: w, ...T }) {
	let E = a(), D = _ || `cui-textarea-${E}`, [O, k] = s(e.length), A = [r, d && f ? `${D}-error` : ""].filter(Boolean).join(" ") || void 0, j = (e) => {
		let t = e.target.value;
		k(t.length), S?.(t, e.nativeEvent);
	}, M = (e) => {
		C?.(e.nativeEvent);
	}, N = (e) => {
		w?.(e.nativeEvent);
	}, P = [
		"cui-textarea",
		`cui-textarea--${o}`,
		d ? "cui-textarea--error" : "",
		h ? "cui-textarea--read-only" : "",
		x
	].filter(Boolean).join(" ");
	return /* @__PURE__ */ u("div", {
		className: "cui-textarea-wrapper",
		children: [
			t && /* @__PURE__ */ u("label", {
				htmlFor: D,
				className: "cui-textarea-label",
				children: [t, g && /* @__PURE__ */ l("span", {
					"aria-hidden": "true",
					children: "*"
				})]
			}),
			/* @__PURE__ */ l("textarea", {
				id: D,
				name: v,
				className: P,
				value: e,
				placeholder: i,
				rows: p,
				cols: m,
				disabled: c,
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
			d && f && /* @__PURE__ */ l("span", {
				id: `${D}-error`,
				className: "cui-textarea-error-message",
				role: "alert",
				children: f
			}),
			y && /* @__PURE__ */ u("div", {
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
export { E as a, x as c, _ as d, g as f, d as h, D as i, b as l, m, M as n, C as o, h as p, j as r, S as s, N as t, v as u };
