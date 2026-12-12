import { i as e, n as t, r as n, t as r } from "./Select.behavior-D9mtSxm0.js";
//#region node_modules/twig/src/twig.core.js
var i = /* @__PURE__ */ n(((e, t) => {
	t.exports = function(e) {
		e.trace = !1, e.debug = !1, e.cache = !0, e.noop = function() {}, e.merge = function(e, t, n) {
			return Object.keys(t).forEach((r) => {
				(!n || r in e) && (e[r] = t[r]);
			}), e;
		}, e.Error = function(e, t) {
			this.message = e, this.name = "TwigException", this.type = "TwigException", this.file = t;
		}, e.Error.prototype.toString = function() {
			return this.name + ": " + this.message;
		}, e.log = {
			trace(...t) {
				e.trace && console && console.log(Array.prototype.slice.call(t));
			},
			debug(...t) {
				e.debug && console && console.log(Array.prototype.slice.call(t));
			}
		}, typeof console > "u" ? e.log.error = function() {} : console.error === void 0 ? console.log !== void 0 && (e.log.error = function(...e) {
			console.log(...e);
		}) : e.log.error = function(...e) {
			console.error(...e);
		}, e.token = {}, e.token.type = {
			output: "output",
			logic: "logic",
			comment: "comment",
			raw: "raw",
			outputWhitespacePre: "output_whitespace_pre",
			outputWhitespacePost: "output_whitespace_post",
			outputWhitespaceBoth: "output_whitespace_both",
			logicWhitespacePre: "logic_whitespace_pre",
			logicWhitespacePost: "logic_whitespace_post",
			logicWhitespaceBoth: "logic_whitespace_both"
		}, e.token.definitions = [
			{
				type: e.token.type.raw,
				open: "{% raw %}",
				close: "{% endraw %}"
			},
			{
				type: e.token.type.raw,
				open: "{% verbatim %}",
				close: "{% endverbatim %}"
			},
			{
				type: e.token.type.outputWhitespacePre,
				open: "{{-",
				close: "}}"
			},
			{
				type: e.token.type.outputWhitespacePost,
				open: "{{",
				close: "-}}"
			},
			{
				type: e.token.type.outputWhitespaceBoth,
				open: "{{-",
				close: "-}}"
			},
			{
				type: e.token.type.logicWhitespacePre,
				open: "{%-",
				close: "%}"
			},
			{
				type: e.token.type.logicWhitespacePost,
				open: "{%",
				close: "-%}"
			},
			{
				type: e.token.type.logicWhitespaceBoth,
				open: "{%-",
				close: "-%}"
			},
			{
				type: e.token.type.output,
				open: "{{",
				close: "}}"
			},
			{
				type: e.token.type.logic,
				open: "{%",
				close: "%}"
			},
			{
				type: e.token.type.comment,
				open: "{#",
				close: "#}"
			}
		], e.token.strings = ["\"", "'"], e.token.findStart = function(t) {
			let n = {
				position: null,
				def: null
			}, r = null, i = e.token.definitions.length, a, o, s, c;
			for (a = 0; a < i; a++) o = e.token.definitions[a], s = t.indexOf(o.open), c = t.indexOf(o.close), e.log.trace("Twig.token.findStart: ", "Searching for ", o.open, " found at ", s), !(s >= 0 && o.open.length !== o.close.length && c < 0) && (s >= 0 && (n.position === null || s < n.position) ? (n.position = s, n.def = o, r = c) : s >= 0 && n.position !== null && s === n.position && (o.open.length > n.def.open.length ? (n.position = s, n.def = o, r = c) : o.open.length === n.def.open.length && (o.close.length, n.def.close.length, c >= 0 && c < r && (n.position = s, n.def = o, r = c))));
			return n;
		}, e.token.findEnd = function(t, n, r) {
			let i = null, a = !1, o = 0, s = null, c = null, l = null, u = null, d = null, f = null, p, m;
			for (; !a;) {
				if (s = null, c = null, l = t.indexOf(n.close, o), l >= 0) i = l, a = !0;
				else throw new e.Error("Unable to find closing bracket '" + n.close + "' opened near template position " + r);
				if (n.type === e.token.type.comment || n.type === e.token.type.raw) break;
				for (m = e.token.strings.length, p = 0; p < m; p += 1) d = t.indexOf(e.token.strings[p], o), d > 0 && d < l && (s === null || d < s) && (s = d, c = e.token.strings[p]);
				if (s !== null) for (u = s + 1, i = null, a = !1;;) {
					if (f = t.indexOf(c, u), f < 0) throw e.Error("Unclosed string in template");
					if (t.slice(f - 1, f) === "\\") u = f + 1;
					else {
						o = f + 1;
						break;
					}
				}
			}
			return i;
		}, e.tokenize = function(t) {
			let n = [], r = 0, i = null, a = null;
			for (; t.length > 0;) if (i = e.token.findStart(t), e.log.trace("Twig.tokenize: ", "Found token: ", i), i.position === null) n.push({
				type: e.token.type.raw,
				value: t,
				position: {
					start: r,
					end: r + i.position
				}
			}), t = "";
			else {
				if (i.position > 0 && n.push({
					type: e.token.type.raw,
					value: t.slice(0, Math.max(0, i.position)),
					position: {
						start: r,
						end: r + Math.max(0, i.position)
					}
				}), t = t.slice(i.position + i.def.open.length), r += i.position + i.def.open.length, a = e.token.findEnd(t, i.def, r), e.log.trace("Twig.tokenize: ", "Token ends at ", a), n.push({
					type: i.def.type,
					value: t.slice(0, Math.max(0, a)).trim(),
					position: {
						start: r - i.def.open.length,
						end: r + a + i.def.close.length
					}
				}), t.slice(a + i.def.close.length, a + i.def.close.length + 1) === "\n") switch (i.def.type) {
					case "logic_whitespace_pre":
					case "logic_whitespace_post":
					case "logic_whitespace_both":
					case "logic": a += 1;
				}
				t = t.slice(a + i.def.close.length), r += a + i.def.close.length;
			}
			return n;
		}, e.compile = function(t) {
			let n = this;
			try {
				let r = [], i = [], a = [], o = null, s = null, c = null, l = null, u = null, d = null, f = null, p = null, m = null, h = null, g = null, _ = null, v = function(t) {
					e.expression.compile.call(n, t), i.length > 0 ? a.push(t) : r.push(t);
				}, y = function(t) {
					if (s = e.logic.compile.call(n, t), s.position = t.position, h = s.type, g = e.logic.handler[h].open, _ = e.logic.handler[h].next, e.log.trace("Twig.compile: ", "Compiled logic token to ", s, " next is: ", _, " open is : ", g), g !== void 0 && !g) {
						if (l = i.pop(), f = e.logic.handler[l.type], !f.next.includes(h)) throw Error(h + " not expected after a " + l.type);
						l.output = l.output || [], l.output = l.output.concat(a), a = [], m = {
							type: e.token.type.logic,
							token: l,
							position: {
								open: l.position,
								close: t.position
							}
						}, i.length > 0 ? a.push(m) : r.push(m);
					}
					_ !== void 0 && _.length > 0 ? (e.log.trace("Twig.compile: ", "Pushing ", s, " to logic stack."), i.length > 0 && (l = i.pop(), l.output = l.output || [], l.output = l.output.concat(a), i.push(l), a = []), i.push(s)) : g !== void 0 && g && (m = {
						type: e.token.type.logic,
						token: s,
						position: s.position
					}, i.length > 0 ? a.push(m) : r.push(m));
				};
				for (; t.length > 0;) {
					switch (o = t.shift(), u = r[r.length - 1], d = a[a.length - 1], p = t[0], e.log.trace("Compiling token ", o), o.type) {
						case e.token.type.raw:
							i.length > 0 ? a.push(o) : r.push(o);
							break;
						case e.token.type.logic:
							y.call(n, o);
							break;
						case e.token.type.comment: break;
						case e.token.type.output:
							v.call(n, o);
							break;
						case e.token.type.logicWhitespacePre:
						case e.token.type.logicWhitespacePost:
						case e.token.type.logicWhitespaceBoth:
						case e.token.type.outputWhitespacePre:
						case e.token.type.outputWhitespacePost:
						case e.token.type.outputWhitespaceBoth:
							switch (o.type !== e.token.type.outputWhitespacePost && o.type !== e.token.type.logicWhitespacePost && (u && u.type === e.token.type.raw && (r.pop(), u.value = u.value.trimEnd(), r.push(u)), d && d.type === e.token.type.raw && (a.pop(), d.value = d.value.trimEnd(), a.push(d))), o.type) {
								case e.token.type.outputWhitespacePre:
								case e.token.type.outputWhitespacePost:
								case e.token.type.outputWhitespaceBoth:
									v.call(n, o);
									break;
								case e.token.type.logicWhitespacePre:
								case e.token.type.logicWhitespacePost:
								case e.token.type.logicWhitespaceBoth: y.call(n, o);
							}
							o.type !== e.token.type.outputWhitespacePre && o.type !== e.token.type.logicWhitespacePre && p && p.type === e.token.type.raw && (t.shift(), p.value = p.value.trimStart(), t.unshift(p));
					}
					e.log.trace("Twig.compile: ", " Output: ", r, " Logic Stack: ", i, " Pending Output: ", a);
				}
				if (i.length > 0) throw c = i.pop(), Error("Unable to find an end tag for " + c.type + ", expecting one of " + c.next);
				return r;
			} catch (t) {
				if (n.options.rethrow) throw t.type === "TwigException" && !t.file && (t.file = n.id), t;
				e.log.error("Error compiling twig template " + n.id + ": "), t.stack ? e.log.error(t.stack) : e.log.error(t.toString());
			}
		};
		function t(t, n) {
			if (t.template.options.rethrow) throw typeof n == "string" && (n = new e.Error(n)), n.type === "TwigException" && !n.file && (n.file = t.template.id), n;
			if (e.log.error("Error parsing twig template " + t.template.id + ": "), n.stack ? e.log.error(n.stack) : e.log.error(n.toString()), e.debug) return n.toString();
		}
		e.prepare = function(t) {
			e.log.debug("Twig.prepare: ", "Tokenizing ", t);
			let n = e.tokenize.call(this, t);
			e.log.debug("Twig.prepare: ", "Compiling ", n);
			let r = e.compile.call(this, n);
			return e.log.debug("Twig.prepare: ", "Compiled ", r), r;
		}, e.output = function(t) {
			let { autoescape: n } = this.options;
			if (!n) return t.join("");
			let r = typeof n == "string" ? n : "html", i = t.map((t) => (t && t.twigMarkup !== !0 && t.twigMarkup !== r && (r !== "html" || t.twigMarkup !== "html_attr") && (t = e.filters.escape(t, [r])), t));
			if (i.length === 0) return "";
			let a = i.join("");
			return a.length === 0 ? "" : new e.Markup(a, !0);
		}, e.Templates = {
			loaders: {},
			parsers: {},
			registry: {}
		}, e.validateId = function(t) {
			if (t === "prototype") throw new e.Error(t + " is not a valid twig identifier");
			if (e.cache && Object.hasOwnProperty.call(e.Templates.registry, t)) throw new e.Error("There is already a template with the ID " + t);
			return !0;
		}, e.Templates.registerLoader = function(t, n, r) {
			if (typeof n != "function") throw new e.Error("Unable to add loader for " + t + ": Invalid function reference given.");
			r && (n = n.bind(r)), this.loaders[t] = n;
		}, e.Templates.unRegisterLoader = function(e) {
			this.isRegisteredLoader(e) && delete this.loaders[e];
		}, e.Templates.isRegisteredLoader = function(e) {
			return Object.hasOwnProperty.call(this.loaders, e);
		}, e.Templates.registerParser = function(t, n, r) {
			if (typeof n != "function") throw new e.Error("Unable to add parser for " + t + ": Invalid function regerence given.");
			r && (n = n.bind(r)), this.parsers[t] = n;
		}, e.Templates.unRegisterParser = function(e) {
			this.isRegisteredParser(e) && delete this.parsers[e];
		}, e.Templates.isRegisteredParser = function(e) {
			return Object.hasOwnProperty.call(this.parsers, e);
		}, e.Templates.save = function(t) {
			if (t.id === void 0) throw new e.Error("Unable to save template with no id");
			e.Templates.registry[t.id] = t;
		}, e.Templates.load = function(t) {
			return Object.hasOwnProperty.call(e.Templates.registry, t) ? e.Templates.registry[t] : null;
		}, e.Templates.loadRemote = function(t, n, r, i) {
			let a = n.id === void 0 ? t : n.id, o = e.Templates.registry[a];
			return e.cache && o !== void 0 ? (typeof r == "function" && r(o), o) : (n.parser = n.parser || "twig", n.id = a, n.async === void 0 && (n.async = !0), (this.loaders[n.method] || this.loaders.fs).call(this, t, n, r, i));
		};
		function n(e, t) {
			let n = Object.prototype.toString.call(t).slice(8, -1);
			return t != null && n === e;
		}
		return e.Block = function(e, t) {
			this.template = e, this.token = t;
		}, e.Block.prototype.render = function(t, n) {
			let r = t.template, i;
			return t.template = this.template, i = this.token.expression ? e.expression.parseAsync.call(t, this.token.output, n) : t.parseAsync(this.token.output, n), i.then((r) => e.expression.parseAsync.call(t, {
				type: e.expression.type.string,
				value: r
			}, n)).then((e) => (t.template = r, e));
		}, e.ParseState = function(e, t, n) {
			this.renderedBlocks = {}, this.overrideBlocks = t === void 0 ? {} : t, this.context = n === void 0 ? {} : n, this.macros = {}, this.nestingStack = [], this.template = e;
		}, e.ParseState.prototype.getBlock = function(e, t) {
			let n;
			return t !== !0 && (n = this.overrideBlocks[e]), n === void 0 && (n = this.template.getBlock(e, t)), n === void 0 && this.template.parentTemplate !== null && (n = this.template.parentTemplate.getBlock(e)), n;
		}, e.ParseState.prototype.getBlocks = function(e) {
			let t = {};
			return e !== !1 && this.template.parentTemplate !== null && this.template.parentTemplate !== this.template && (t = this.template.parentTemplate.getBlocks()), t = {
				...t,
				...this.template.getBlocks(),
				...this.overrideBlocks
			}, t;
		}, e.ParseState.prototype.getNestingStackToken = function(e) {
			let t;
			return this.nestingStack.forEach((n) => {
				t === void 0 && n.type === e && (t = n);
			}), t;
		}, e.ParseState.prototype.parse = function(n, r, i) {
			let a = this, o = [], s = null, c = !0, l = null, u = !0;
			r && (a.context = r);
			function d(e) {
				o.push(e);
			}
			function f(e) {
				e.chain !== void 0 && (u = e.chain), e.context !== void 0 && (a.context = e.context), e.output !== void 0 && o.push(e.output);
			}
			if (l = e.async.forEach(n, (t) => {
				switch (e.log.debug("Twig.ParseState.parse: ", "Parsing token: ", t), t.type) {
					case e.token.type.raw:
						o.push(e.filters.raw(t.value));
						break;
					case e.token.type.logic: return e.logic.parseAsync.call(a, t.token, a.context, u).then(f);
					case e.token.type.comment: break;
					case e.token.type.outputWhitespacePre:
					case e.token.type.outputWhitespacePost:
					case e.token.type.outputWhitespaceBoth:
					case e.token.type.output: return e.log.debug("Twig.ParseState.parse: ", "Output token: ", t.stack), e.expression.parseAsync.call(a, t.stack, a.context).then(d);
				}
			}).then(() => (o = e.output.call(a.template, o), c = !1, o)).catch((e) => {
				i && t(a, e), s = e;
			}), i) return l;
			if (s !== null) return t(a, s);
			if (c) throw new e.Error("You are using Twig.js in sync mode in combination with async extensions.");
			return o;
		}, e.Template = function(t) {
			let { data: r, id: i, base: a, path: o, url: s, name: c, method: l, options: u } = t;
			this.base = a, this.blocks = {
				defined: {},
				imported: {}
			}, this.id = i, this.method = l, this.name = c, this.options = u, this.parentTemplate = null, this.path = o, this.url = s, this.tokens = n("String", r) ? e.prepare.call(this, r) : r, i !== void 0 && e.Templates.save(this);
		}, e.Template.prototype.getBlock = function(e, t, n = !0) {
			let r;
			return t !== !0 && (r = this.blocks.defined[e]), n && r === void 0 && (r = this.blocks.imported[e]), r === void 0 && this.parentTemplate !== null && (r = this.parentTemplate.getBlock(e, t, n = !1)), r;
		}, e.Template.prototype.getBlocks = function() {
			let e = {};
			return e = {
				...e,
				...this.blocks.imported,
				...this.blocks.defined
			}, e;
		}, e.Template.prototype.render = function(t, n, r) {
			let i = this;
			return n ||= {}, e.async.potentiallyAsync(i, r, () => {
				let r = new e.ParseState(i, n.blocks, t);
				return r.parseAsync(i.tokens).then((t) => {
					let a, o;
					return i.parentTemplate === null ? n.isInclude === !0 ? t : t.valueOf() : (i.options.allowInlineIncludes && (a = e.Templates.load(i.parentTemplate), a && (a.options = i.options)), a ||= (o = e.path.parsePath(i, i.parentTemplate), e.Templates.loadRemote(o, {
						method: i.getLoaderMethod(),
						base: i.base,
						async: !1,
						id: o,
						options: i.options
					})), i.parentTemplate = a, i.parentTemplate.renderAsync(r.context, {
						blocks: r.getBlocks(!1),
						isInclude: !0
					}));
				});
			});
		}, e.Template.prototype.importFile = function(t) {
			let n = null, r;
			if (!this.url && this.options.allowInlineIncludes) {
				if (t = this.path ? e.path.parsePath(this, t) : t, r = e.Templates.load(t), !r && (r = e.Templates.loadRemote(n, {
					id: t,
					method: this.getLoaderMethod(),
					async: !1,
					path: t,
					options: this.options
				}), !r)) throw new e.Error("Unable to find the template " + t);
				return r.options = this.options, r;
			}
			return n = e.path.parsePath(this, t), r = e.Templates.loadRemote(n, {
				method: this.getLoaderMethod(),
				base: this.base,
				async: !1,
				options: this.options,
				id: n
			}), r;
		}, e.Template.prototype.getLoaderMethod = function() {
			return this.path ? "fs" : this.url ? "ajax" : this.method || "fs";
		}, e.Template.prototype.compile = function(t) {
			return e.compiler.compile(this, t);
		}, e.Markup = function(e, t) {
			if (typeof e != "string") return e;
			let n = new String(e);
			return n.twigMarkup = t === void 0 || t, n;
		}, e;
	};
})), a = /* @__PURE__ */ n(((e, t) => {
	t.exports = function(e) {
		return e.compiler = { module: {} }, e.compiler.compile = function(t, n) {
			let r = JSON.stringify(t.tokens), { id: i } = t, a = null;
			if (n.module) {
				if (e.compiler.module[n.module] === void 0) throw new e.Error("Unable to find module type " + n.module);
				a = e.compiler.module[n.module](i, r, n.twig);
			} else a = e.compiler.wrap(i, r);
			return a;
		}, e.compiler.module = {
			amd(t, n, r) {
				return "define([\"" + r + "\"], function (Twig) {\n	var twig, templates;\ntwig = Twig.twig;\ntemplates = " + e.compiler.wrap(t, n) + "\n	return templates;\n});";
			},
			node(t, n) {
				return "var twig = require(\"twig\").twig;\nexports.template = " + e.compiler.wrap(t, n);
			},
			cjs2(t, n, r) {
				return "module.declare([{ twig: \"" + r + "\" }], function (require, exports, module) {\n	var twig = require(\"twig\").twig;\n	exports.template = " + e.compiler.wrap(t, n) + "\n});";
			}
		}, e.compiler.wrap = function(e, t) {
			return "twig({id:\"" + e.replace("\"", "\\\"") + "\", data:" + t + ", precompiled: true});\n";
		}, e;
	};
})), o = /* @__PURE__ */ n(((e, t) => {
	t.exports = function(e) {
		e.expression.operator = {
			leftToRight: "leftToRight",
			rightToLeft: "rightToLeft"
		};
		let t = function(e, t) {
			if (t == null) return null;
			if (t.indexOf !== void 0) return (e === t || e !== "") && t.includes(e);
			let n;
			for (n in t) if (Object.hasOwnProperty.call(t, n) && t[n] === e) return !0;
			return !1;
		};
		return e.expression.operator.lookup = function(t, n) {
			switch (t) {
				case "..":
					n.precidence = 20, n.associativity = e.expression.operator.leftToRight;
					break;
				case ",":
					n.precidence = 18, n.associativity = e.expression.operator.leftToRight;
					break;
				case "?:":
				case "?":
				case ":":
					n.precidence = 16, n.associativity = e.expression.operator.rightToLeft;
					break;
				case "??":
					n.precidence = 15, n.associativity = e.expression.operator.rightToLeft;
					break;
				case "or":
					n.precidence = 14, n.associativity = e.expression.operator.leftToRight;
					break;
				case "and":
					n.precidence = 13, n.associativity = e.expression.operator.leftToRight;
					break;
				case "b-or":
					n.precidence = 12, n.associativity = e.expression.operator.leftToRight;
					break;
				case "b-xor":
					n.precidence = 11, n.associativity = e.expression.operator.leftToRight;
					break;
				case "b-and":
					n.precidence = 10, n.associativity = e.expression.operator.leftToRight;
					break;
				case "==":
				case "!=":
					n.precidence = 9, n.associativity = e.expression.operator.leftToRight;
					break;
				case "<=>":
					n.precidence = 9, n.associativity = e.expression.operator.leftToRight;
					break;
				case "<":
				case "<=":
				case ">":
				case ">=":
				case "not in":
				case "in":
					n.precidence = 8, n.associativity = e.expression.operator.leftToRight;
					break;
				case "~":
				case "+":
				case "-":
					n.precidence = 6, n.associativity = e.expression.operator.leftToRight;
					break;
				case "//":
				case "**":
				case "*":
				case "/":
				case "%":
					n.precidence = 5, n.associativity = e.expression.operator.leftToRight;
					break;
				case "not":
					n.precidence = 3, n.associativity = e.expression.operator.rightToLeft;
					break;
				case "matches":
					n.precidence = 8, n.associativity = e.expression.operator.leftToRight;
					break;
				case "starts with":
					n.precidence = 8, n.associativity = e.expression.operator.leftToRight;
					break;
				case "ends with":
					n.precidence = 8, n.associativity = e.expression.operator.leftToRight;
					break;
				default: throw new e.Error("Failed to lookup operator: " + t + " is an unknown operator.");
			}
			return n.operator = t, n;
		}, e.expression.operator.parse = function(n, r) {
			e.log.trace("Twig.expression.operator.parse: ", "Handling ", n);
			let i, a, o;
			if (n === "?" && (o = r.pop()), a = r.pop(), n !== "not" && (i = r.pop()), n !== "in" && n !== "not in" && n !== "??" && (i && Array.isArray(i) && (i = i.length), n !== "?" && a && Array.isArray(a) && (a = a.length)), n === "matches" && a && typeof a == "string") {
				let e = a.match(/^\/(.*)\/([gims]?)$/), t = e[1], n = e[2];
				a = new RegExp(t, n);
			}
			switch (n) {
				case ":": break;
				case "??":
					i === void 0 && (i = a, a = o, o = void 0), i == null ? r.push(a) : r.push(i);
					break;
				case "?:":
					e.lib.boolval(i) ? r.push(i) : r.push(a);
					break;
				case "?":
					i === void 0 && (i = a, a = o, o = void 0), e.lib.boolval(i) ? r.push(a) : r.push(o);
					break;
				case "+":
					a = parseFloat(a), i = parseFloat(i), r.push(i + a);
					break;
				case "-":
					a = parseFloat(a), i = parseFloat(i), r.push(i - a);
					break;
				case "*":
					a = parseFloat(a), i = parseFloat(i), r.push(i * a);
					break;
				case "/":
					a = parseFloat(a), i = parseFloat(i), r.push(i / a);
					break;
				case "//":
					a = parseFloat(a), i = parseFloat(i), r.push(Math.floor(i / a));
					break;
				case "%":
					a = parseFloat(a), i = parseFloat(i), r.push(i % a);
					break;
				case "~":
					r.push((i == null ? "" : i.toString()) + (a == null ? "" : a.toString()));
					break;
				case "not":
				case "!":
					r.push(!e.lib.boolval(a));
					break;
				case "<=>":
					r.push(i === a ? 0 : i < a ? -1 : 1);
					break;
				case "<":
					r.push(i < a);
					break;
				case "<=":
					r.push(i <= a);
					break;
				case ">":
					r.push(i > a);
					break;
				case ">=":
					r.push(i >= a);
					break;
				case "===":
					r.push(i === a);
					break;
				case "==":
					r.push(i == a);
					break;
				case "!==":
					r.push(i !== a);
					break;
				case "!=":
					r.push(i != a);
					break;
				case "or":
					r.push(e.lib.boolval(i) || e.lib.boolval(a));
					break;
				case "b-or":
					r.push(i | a);
					break;
				case "b-xor":
					r.push(i ^ a);
					break;
				case "and":
					r.push(e.lib.boolval(i) && e.lib.boolval(a));
					break;
				case "b-and":
					r.push(i & a);
					break;
				case "**":
					r.push(i ** a);
					break;
				case "not in":
					r.push(!t(i, a));
					break;
				case "in":
					r.push(t(i, a));
					break;
				case "matches":
					r.push(a.test(i));
					break;
				case "starts with":
					r.push(typeof i == "string" && i.indexOf(a) === 0);
					break;
				case "ends with":
					r.push(typeof i == "string" && i.includes(a, i.length - a.length));
					break;
				case "..":
					r.push(e.functions.range(i, a));
					break;
				default: throw new e.Error("Failed to parse operator: " + n + " is an unknown operator.");
			}
		}, e;
	};
})), s = /* @__PURE__ */ n(((e, t) => {
	t.exports = function(e) {
		function t(t, n, r) {
			return n ? e.expression.parseAsync.call(t, n, r) : e.Promise.resolve(!1);
		}
		for (e.expression = {}, o()(e), e.expression.reservedWords = [
			"true",
			"false",
			"null",
			"TRUE",
			"FALSE",
			"NULL",
			"_context",
			"and",
			"b-and",
			"or",
			"b-or",
			"b-xor",
			"in",
			"not in",
			"if",
			"matches",
			"starts",
			"ends",
			"with"
		], e.expression.type = {
			comma: "Twig.expression.type.comma",
			operator: {
				unary: "Twig.expression.type.operator.unary",
				binary: "Twig.expression.type.operator.binary"
			},
			string: "Twig.expression.type.string",
			bool: "Twig.expression.type.bool",
			slice: "Twig.expression.type.slice",
			array: {
				start: "Twig.expression.type.array.start",
				end: "Twig.expression.type.array.end"
			},
			object: {
				start: "Twig.expression.type.object.start",
				end: "Twig.expression.type.object.end"
			},
			parameter: {
				start: "Twig.expression.type.parameter.start",
				end: "Twig.expression.type.parameter.end"
			},
			subexpression: {
				start: "Twig.expression.type.subexpression.start",
				end: "Twig.expression.type.subexpression.end"
			},
			key: {
				period: "Twig.expression.type.key.period",
				brackets: "Twig.expression.type.key.brackets"
			},
			filter: "Twig.expression.type.filter",
			_function: "Twig.expression.type._function",
			variable: "Twig.expression.type.variable",
			number: "Twig.expression.type.number",
			_null: "Twig.expression.type.null",
			context: "Twig.expression.type.context",
			test: "Twig.expression.type.test"
		}, e.expression.set = {
			operations: [
				e.expression.type.filter,
				e.expression.type.operator.unary,
				e.expression.type.operator.binary,
				e.expression.type.array.end,
				e.expression.type.object.end,
				e.expression.type.parameter.end,
				e.expression.type.subexpression.end,
				e.expression.type.comma,
				e.expression.type.test
			],
			expressions: [
				e.expression.type._function,
				e.expression.type.bool,
				e.expression.type.string,
				e.expression.type.variable,
				e.expression.type.number,
				e.expression.type._null,
				e.expression.type.context,
				e.expression.type.parameter.start,
				e.expression.type.array.start,
				e.expression.type.object.start,
				e.expression.type.subexpression.start,
				e.expression.type.operator.unary
			]
		}, e.expression.set.operationsExtended = e.expression.set.operations.concat([
			e.expression.type.key.period,
			e.expression.type.key.brackets,
			e.expression.type.slice
		]), e.expression.fn = {
			compile: {
				push(e, t, n) {
					n.push(e);
				},
				pushBoth(e, t, n) {
					n.push(e), t.push(e);
				}
			},
			parse: {
				push(e, t) {
					t.push(e);
				},
				pushValue(e, t) {
					t.push(e.value);
				}
			}
		}, e.expression.definitions = [
			{
				type: e.expression.type.test,
				regex: /^is\s+(not)?\s*([a-zA-Z_]\w*(\s?(?:as|by))?)/,
				next: e.expression.set.operations.concat([e.expression.type.parameter.start]),
				compile(e, t, n) {
					e.filter = e.match[2], e.modifier = e.match[1], delete e.match, delete e.value, n.push(e);
				},
				parse(n, r, i) {
					let a = r.pop();
					return t(this, n.params, i).then((t) => {
						let i = e.test(n.filter, a, t);
						n.modifier === "not" ? r.push(!i) : r.push(i);
					});
				}
			},
			{
				type: e.expression.type.comma,
				regex: /^,/,
				next: e.expression.set.expressions.concat([e.expression.type.array.end, e.expression.type.object.end]),
				compile(t, n, r) {
					let i = n.length - 1, a;
					for (delete t.match, delete t.value; i >= 0; i--) {
						if (a = n.pop(), a.type === e.expression.type.object.start || a.type === e.expression.type.parameter.start || a.type === e.expression.type.array.start) {
							n.push(a);
							break;
						}
						r.push(a);
					}
					r.push(t);
				}
			},
			{
				type: e.expression.type.number,
				regex: /^-?\d+(\.\d+)?/,
				next: e.expression.set.operations,
				compile(e, t, n) {
					e.value = Number(e.value), n.push(e);
				},
				parse: e.expression.fn.parse.pushValue
			},
			{
				type: e.expression.type.operator.binary,
				regex: /(^\?\?|^\?\s*:|^(b-and)|^(b-or)|^(b-xor)|^[+\-~%?]|^(<=>)|^[:](?!\d\])|^[!=]==?|^[!<>]=?|^\*\*?|^\/\/?|^(and)[(|\s+]|^(or)[(|\s+]|^(in)[(|\s+]|^(not in)[(|\s+]|^(matches)|^(starts with)|^(ends with)|^\.\.)/,
				next: e.expression.set.expressions,
				transform(e, t) {
					switch (e[0]) {
						case "and(":
						case "or(":
						case "in(":
						case "not in(": return t[t.length - 1].value = e[2], e[0];
						default: return "";
					}
				},
				compile(t, n, r) {
					delete t.match, t.value.match(/^\?\s*:/) && (t.value = "?:"), t.value = t.value.trim();
					let { value: i } = t, a = e.expression.operator.lookup(i, t);
					for (e.log.trace("Twig.expression.compile: ", "Operator: ", a, " from ", i); n.length > 0 && (n[n.length - 1].type === e.expression.type.operator.unary || n[n.length - 1].type === e.expression.type.operator.binary) && (a.associativity === e.expression.operator.leftToRight && a.precidence >= n[n.length - 1].precidence || a.associativity === e.expression.operator.rightToLeft && a.precidence > n[n.length - 1].precidence);) {
						let e = n.pop();
						r.push(e);
					}
					if (i === ":") {
						if (!(n[n.length - 1] && n[n.length - 1].value === "?")) {
							let n = r.pop();
							if (n.type === e.expression.type.string || n.type === e.expression.type.variable) t.key = n.value;
							else if (n.type === e.expression.type.number) t.key = n.value.toString();
							else if (n.expression && (n.type === e.expression.type.parameter.end || n.type === e.expression.type.subexpression.end)) t.params = n.params;
							else throw new e.Error("Unexpected value before ':' of " + n.type + " = " + n.value);
							r.push(t);
						}
					} else n.push(a);
				},
				parse(t, n, r) {
					let i = this;
					if (t.key) n.push(t);
					else if (t.params) return e.expression.parseAsync.call(i, t.params, r).then((e) => {
						t.key = e, n.push(t), r.loop || delete t.params;
					});
					else e.expression.operator.parse(t.value, n);
				}
			},
			{
				type: e.expression.type.operator.unary,
				regex: /(^not\s+)/,
				next: e.expression.set.expressions,
				compile(t, n, r) {
					delete t.match, t.value = t.value.trim();
					let { value: i } = t, a = e.expression.operator.lookup(i, t);
					for (e.log.trace("Twig.expression.compile: ", "Operator: ", a, " from ", i); n.length > 0 && (n[n.length - 1].type === e.expression.type.operator.unary || n[n.length - 1].type === e.expression.type.operator.binary) && (a.associativity === e.expression.operator.leftToRight && a.precidence >= n[n.length - 1].precidence || a.associativity === e.expression.operator.rightToLeft && a.precidence > n[n.length - 1].precidence);) {
						let e = n.pop();
						r.push(e);
					}
					n.push(a);
				},
				parse(t, n) {
					e.expression.operator.parse(t.value, n);
				}
			},
			{
				type: e.expression.type.string,
				regex: /^(["'])(?:(?=(\\?))\2[\s\S])*?\1/,
				next: e.expression.set.operationsExtended,
				compile(t, n, r) {
					let { value: i } = t;
					delete t.match, i = i.slice(0, 1) === "\"" ? i.replace("\\\"", "\"") : i.replace("\\'", "'"), t.value = i.slice(1, -1).replace(/\\n/g, "\n").replace(/\\r/g, "\r"), e.log.trace("Twig.expression.compile: ", "String value: ", t.value), r.push(t);
				},
				parse: e.expression.fn.parse.pushValue
			},
			{
				type: e.expression.type.subexpression.start,
				regex: /^\(/,
				next: e.expression.set.expressions.concat([e.expression.type.subexpression.end]),
				compile(e, t, n) {
					e.value = "(", n.push(e), t.push(e);
				},
				parse: e.expression.fn.parse.push
			},
			{
				type: e.expression.type.subexpression.end,
				regex: /^\)/,
				next: e.expression.set.operationsExtended,
				validate(t, n) {
					let r = n.length - 1, i = !1, a = !1, o = 0;
					for (; !i && r >= 0;) {
						let t = n[r];
						i = t.type === e.expression.type.subexpression.start, i && a && (a = !1, i = !1), t.type === e.expression.type.parameter.start ? o++ : t.type === e.expression.type.parameter.end ? o-- : t.type === e.expression.type.subexpression.end && (a = !0), r--;
					}
					return i && o === 0;
				},
				compile(t, n, r) {
					let i, a = t;
					for (i = n.pop(); n.length > 0 && i.type !== e.expression.type.subexpression.start;) r.push(i), i = n.pop();
					let o = [];
					for (; t.type !== e.expression.type.subexpression.start;) o.unshift(t), t = r.pop();
					o.unshift(t), i = n[n.length - 1], i === void 0 || i.type !== e.expression.type._function && i.type !== e.expression.type.filter && i.type !== e.expression.type.test && i.type !== e.expression.type.key.brackets ? (a.expression = !0, o.pop(), o.shift(), a.params = o, r.push(a)) : (a.expression = !1, i.params = o);
				},
				parse(t, n, r) {
					let i = this;
					if (t.expression) return e.expression.parseAsync.call(i, t.params, r).then((e) => {
						n.push(e);
					});
					throw new e.Error("Unexpected subexpression end when token is not marked as an expression");
				}
			},
			{
				type: e.expression.type.parameter.start,
				regex: /^\(/,
				next: e.expression.set.expressions.concat([e.expression.type.parameter.end]),
				validate(t, n) {
					let r = n[n.length - 1];
					return r && !e.expression.reservedWords.includes(r.value.trim());
				},
				compile: e.expression.fn.compile.pushBoth,
				parse: e.expression.fn.parse.push
			},
			{
				type: e.expression.type.parameter.end,
				regex: /^\)/,
				next: e.expression.set.operationsExtended,
				compile(t, n, r) {
					let i, a = t;
					for (i = n.pop(); n.length > 0 && i.type !== e.expression.type.parameter.start;) r.push(i), i = n.pop();
					let o = [];
					for (; t.type !== e.expression.type.parameter.start;) o.unshift(t), t = r.pop();
					o.unshift(t), t = r[r.length - 1], t === void 0 || t.type !== e.expression.type._function && t.type !== e.expression.type.filter && t.type !== e.expression.type.test && t.type !== e.expression.type.key.brackets ? (a.expression = !0, o.pop(), o.shift(), a.params = o, r.push(a)) : (a.expression = !1, t.params = o);
				},
				parse(t, n, r) {
					let i = [], a = !1, o = null, s = this;
					if (t.expression) return e.expression.parseAsync.call(s, t.params, r).then((e) => {
						n.push(e);
					});
					for (; n.length > 0;) {
						if (o = n.pop(), o && o.type && o.type === e.expression.type.parameter.start) {
							a = !0;
							break;
						}
						i.unshift(o);
					}
					if (!a) throw new e.Error("Expected end of parameter set.");
					n.push(i);
				}
			},
			{
				type: e.expression.type.slice,
				regex: /^\[(-?\w*:-?\w*)\]/,
				next: e.expression.set.operationsExtended,
				compile(e, t, n) {
					let r = e.match[1].split(":"), i = r[0], a = r[1];
					e.value = "slice", e.params = [i, a], a || (e.params = [i]), n.push(e);
				},
				parse(t, n, r) {
					let i = n.pop(), { params: a } = t, o = this;
					if (parseInt(a[0], 10).toString() === a[0]) a[0] = parseInt(a[0], 10);
					else {
						let t = r[a[0]];
						if (o.template.options.strictVariables && t === void 0) throw new e.Error("Variable \"" + a[0] + "\" does not exist.");
						a[0] = t;
					}
					if (a[1]) {
						if (parseInt(a[1], 10).toString() === a[1]) a[1] = parseInt(a[1], 10);
						else {
							let t = r[a[1]];
							if (o.template.options.strictVariables && t === void 0) throw new e.Error("Variable \"" + a[1] + "\" does not exist.");
							t === void 0 ? a = [a[0]] : a[1] = t;
						}
					}
					n.push(e.filter.call(o, t.value, i, a));
				}
			},
			{
				type: e.expression.type.array.start,
				regex: /^\[/,
				next: e.expression.set.expressions.concat([e.expression.type.array.end]),
				compile: e.expression.fn.compile.pushBoth,
				parse: e.expression.fn.parse.push
			},
			{
				type: e.expression.type.array.end,
				regex: /^\]/,
				next: e.expression.set.operationsExtended,
				compile(t, n, r) {
					let i = n.length - 1, a;
					for (; i >= 0 && (a = n.pop(), a.type !== e.expression.type.array.start); i--) r.push(a);
					r.push(t);
				},
				parse(t, n) {
					let r = [], i = !1, a = null;
					for (; n.length > 0;) {
						if (a = n.pop(), a && a.type && a.type === e.expression.type.array.start) {
							i = !0;
							break;
						}
						r.unshift(a);
					}
					if (!i) throw new e.Error("Expected end of array.");
					n.push(r);
				}
			},
			{
				type: e.expression.type.object.start,
				regex: /^\{/,
				next: e.expression.set.expressions.concat([e.expression.type.object.end]),
				compile: e.expression.fn.compile.pushBoth,
				parse: e.expression.fn.parse.push
			},
			{
				type: e.expression.type.object.end,
				regex: /^\}/,
				next: e.expression.set.operationsExtended,
				compile(t, n, r) {
					let i = n.length - 1, a;
					for (; i >= 0 && (a = n.pop(), !(a && a.type === e.expression.type.object.start)); i--) r.push(a);
					r.push(t);
				},
				parse(t, n) {
					let r = {}, i = !1, a = null, o = !1, s = null;
					for (; n.length > 0;) {
						if (a = n.pop(), a && a.type && a.type === e.expression.type.object.start) {
							i = !0;
							break;
						}
						if (a && a.type && (a.type === e.expression.type.operator.binary || a.type === e.expression.type.operator.unary) && a.key) {
							if (!o) throw new e.Error("Missing value for key '" + a.key + "' in object definition.");
							r[a.key] = s, r._keys === void 0 && (r._keys = []), r._keys.unshift(a.key), s = null, o = !1;
						} else o = !0, s = a;
					}
					if (!i) throw new e.Error("Unexpected end of object.");
					n.push(r);
				}
			},
			{
				type: e.expression.type.filter,
				regex: /^\|\s?([a-zA-Z_][a-zA-Z0-9_-]*)/,
				next: e.expression.set.operationsExtended.concat([e.expression.type.parameter.start]),
				compile(e, t, n) {
					e.value = e.match[1], n.push(e);
				},
				parse(n, r, i) {
					let a = r.pop(), o = this;
					return t(o, n.params, i).then((t) => e.filter.call(o, n.value, a, t)).then((e) => {
						r.push(e);
					});
				}
			},
			{
				type: e.expression.type._function,
				regex: /^([a-zA-Z_]\w*)\s*\(/,
				next: e.expression.type.parameter.start,
				validate(t) {
					return t[1] && !e.expression.reservedWords.includes(t[1]);
				},
				transform() {
					return "(";
				},
				compile(e, t, n) {
					e.fn = e.match[1], delete e.match, delete e.value, n.push(e);
				},
				parse(n, r, i) {
					let a = this, { fn: o } = n, s;
					return t(a, n.params, i).then((t) => {
						if (e.functions[o]) s = e.functions[o].apply(a, t);
						else if (typeof i[o] == "function") s = i[o](...t);
						else throw new e.Error(o + " function does not exist and is not defined in the context");
						return s;
					}).then((e) => {
						r.push(e);
					});
				}
			},
			{
				type: e.expression.type.variable,
				regex: /^[a-zA-Z_]\w*/,
				next: e.expression.set.operationsExtended.concat([e.expression.type.parameter.start]),
				compile: e.expression.fn.compile.push,
				validate(t) {
					return !e.expression.reservedWords.includes(t[0]);
				},
				parse(t, n, r) {
					let i = this;
					return e.expression.resolveAsync.call(i, r[t.value], r).then((r) => {
						if (i.template.options.strictVariables && r === void 0) throw new e.Error("Variable \"" + t.value + "\" does not exist.");
						n.push(r);
					});
				}
			},
			{
				type: e.expression.type.key.period,
				regex: /^\.(\w+)/,
				next: e.expression.set.operationsExtended.concat([e.expression.type.parameter.start]),
				compile(e, t, n) {
					e.key = e.match[1], delete e.match, delete e.value, n.push(e);
				},
				parse(n, r, i, a) {
					let o = this, { key: s } = n, c = r.pop(), l;
					if (c && !Object.prototype.hasOwnProperty.call(c, s) && o.template.options.strictVariables) throw Object.keys(c).length > 0 ? new e.Error("Key \"" + s + "\" for object with keys \"" + Object.keys(c).join(", ") + "\" does not exist.") : new e.Error("Key \"" + s + "\" does not exist as the object is empty.");
					return t(o, n.params, i).then((t) => {
						if (c == null) l = void 0;
						else {
							let e = function(e) {
								return e.slice(0, 1).toUpperCase() + e.slice(1);
							};
							l = typeof c == "object" && s in c ? c[s] : c["get" + e(s)] ? c["get" + e(s)] : c["is" + e(s)] ? c["is" + e(s)] : void 0;
						}
						return e.expression.resolveAsync.call(o, l, i, t, a, c);
					}).then((e) => {
						r.push(e);
					});
				}
			},
			{
				type: e.expression.type.key.brackets,
				regex: /^\[([^\]]*)\]/,
				next: e.expression.set.operationsExtended.concat([e.expression.type.parameter.start]),
				compile(t, n, r) {
					let i = t.match[1];
					delete t.value, delete t.match, t.stack = e.expression.compile({ value: i }).stack, r.push(t);
				},
				parse(n, r, i, a) {
					let o = this, s = null, c, l;
					return t(o, n.params, i).then((t) => (s = t, e.expression.parseAsync.call(o, n.stack, i))).then((t) => {
						if (c = r.pop(), c && !Object.prototype.hasOwnProperty.call(c, t) && o.template.options.strictVariables) {
							let n = Object.keys(c);
							throw n.length > 0 ? new e.Error("Key \"" + t + "\" for array with keys \"" + n.join(", ") + "\" does not exist.") : new e.Error("Key \"" + t + "\" does not exist as the array is empty.");
						}
						return c == null ? null : (l = typeof c == "object" && t in c ? c[t] : null, e.expression.resolveAsync.call(o, l, c, s, a));
					}).then((e) => {
						r.push(e);
					});
				}
			},
			{
				type: e.expression.type._null,
				regex: /^(null|NULL|none|NONE)/,
				next: e.expression.set.operations,
				compile(e, t, n) {
					delete e.match, e.value = null, n.push(e);
				},
				parse: e.expression.fn.parse.pushValue
			},
			{
				type: e.expression.type.context,
				regex: /^_context/,
				next: e.expression.set.operationsExtended.concat([e.expression.type.parameter.start]),
				compile: e.expression.fn.compile.push,
				parse(e, t, n) {
					t.push(n);
				}
			},
			{
				type: e.expression.type.bool,
				regex: /^(true|TRUE|false|FALSE)/,
				next: e.expression.set.operations,
				compile(e, t, n) {
					e.value = e.match[0].toLowerCase() === "true", delete e.match, n.push(e);
				},
				parse: e.expression.fn.parse.pushValue
			}
		], e.expression.resolveAsync = function(t, n, r, i, a) {
			let o = this;
			if (typeof t != "function") return e.Promise.resolve(t);
			let s = e.Promise.resolve(r);
			return i && i.type === e.expression.type.parameter.end && (s = s.then(() => i.params && e.expression.parseAsync.call(o, i.params, n, !0)).then((e) => (i.cleanup = !0, e))), s.then((e) => t.apply(a || n, e || []));
		}, e.expression.resolve = function(t, n, r, i, a) {
			return e.async.potentiallyAsync(this, !1, function() {
				return e.expression.resolveAsync.call(this, t, n, r, i, a);
			});
		}, e.expression.handler = {}, e.expression.extendType = function(t) {
			e.expression.type[t] = "Twig.expression.type." + t;
		}, e.expression.extend = function(t) {
			if (!t.type) throw new e.Error("Unable to extend logic definition. No type provided for " + t);
			e.expression.handler[t.type] = t;
		}; e.expression.definitions.length > 0;) e.expression.extend(e.expression.definitions.shift());
		return e.expression.tokenize = function(t) {
			let n = t.value, r = [], i = 0, a = null, o, s, c, l, u, d = [], f = function(...n) {
				let s = arguments.length - 2, c = Array(s);
				for (; s-- > 0;) c[s] = n[s];
				if (e.log.trace("Twig.expression.tokenize", "Matched a ", o, " regular expression of ", c), a && !a.includes(o)) return d.push(o + " cannot follow a " + r[r.length - 1].type + " at template:" + i + " near '" + c[0].slice(0, 20) + "...'"), c[0];
				let f = e.expression.handler[o];
				if (f.validate && !f.validate(c, r)) return c[0];
				d = [];
				let p = {
					type: o,
					value: c[0],
					match: c
				};
				return t.position && (p.position = t.position), r.push(p), u = !0, a = l, i += c[0].length, f.transform ? f.transform(c, r) : "";
			};
			for (e.log.debug("Twig.expression.tokenize", "Tokenizing expression ", n); n.length > 0;) {
				for (o in n = n.trim(), e.expression.handler) if (Object.hasOwnProperty.call(e.expression.handler, o)) {
					if (l = e.expression.handler[o].next, s = e.expression.handler[o].regex, e.log.trace("Checking type ", o, " on ", n), u = !1, Array.isArray(s)) for (c = s.length; c-- > 0;) n = n.replace(s[c], f);
					else n = n.replace(s, f);
					if (u) break;
				}
				if (!u) throw d.length > 0 ? new e.Error(d.join(" OR ")) : new e.Error("Unable to parse '" + n + "' at template position" + i);
			}
			return e.log.trace("Twig.expression.tokenize", "Tokenized to ", r), r;
		}, e.expression.compile = function(t) {
			let n = e.expression.tokenize(t), r = null, i = [], a = [], o = null;
			for (e.log.trace("Twig.expression.compile: ", "Compiling ", t.value); n.length > 0;) r = n.shift(), o = e.expression.handler[r.type], e.log.trace("Twig.expression.compile: ", "Compiling ", r), o.compile(r, a, i), e.log.trace("Twig.expression.compile: ", "Stack is", a), e.log.trace("Twig.expression.compile: ", "Output is", i);
			for (; a.length > 0;) i.push(a.pop());
			return e.log.trace("Twig.expression.compile: ", "Final output is", i), t.stack = i, delete t.value, t;
		}, e.expression.parse = function(t, n, r, i) {
			let a = this;
			Array.isArray(t) || (t = [t]);
			let o = [], s = [], c = e.expression.type.operator.binary;
			return e.async.potentiallyAsync(a, i, () => e.async.forEach(t, (r, i) => {
				let l = null, u = null, d;
				if (!r.cleanup) return t.length > i + 1 && (u = t[i + 1]), l = e.expression.handler[r.type], l.parse && (d = l.parse.call(a, r, o, n, u)), r.type === c && n.loop && s.push(r), d;
			}).then(() => {
				let e = s.length, t = null;
				for (; e-- > 0;) t = s[e], t.params && t.key && delete t.key;
				if (r) {
					let e = o.splice(0);
					o.push(e);
				}
				return o.pop();
			}));
		}, e;
	};
})), c = /* @__PURE__ */ n(((e, t) => {
	t.exports = function(e) {
		function t(e, t) {
			let n = Object.prototype.toString.call(t).slice(8, -1);
			return t != null && n === e;
		}
		return e.filters = {
			upper(e) {
				return typeof e == "string" ? e.toUpperCase() : e;
			},
			lower(e) {
				return typeof e == "string" ? e.toLowerCase() : e;
			},
			capitalize(e) {
				return typeof e == "string" ? e.slice(0, 1).toUpperCase() + e.toLowerCase().slice(1) : e;
			},
			title(e) {
				return typeof e == "string" ? e.toLowerCase().replace(/(^|\s)([a-z])/g, (e, t, n) => t + n.toUpperCase()) : e;
			},
			length(t) {
				return e.lib.is("Array", t) || typeof t == "string" ? t.length : e.lib.is("Object", t) ? t._keys === void 0 ? Object.keys(t).length : t._keys.length : 0;
			},
			reverse(e) {
				if (t("Array", e)) return e.reverse();
				if (t("String", e)) return e.split("").reverse().join("");
				if (t("Object", e)) return e._keys = e._keys || Object.keys(e).reverse(), e;
			},
			sort(e) {
				if (t("Array", e)) return e.sort();
				if (t("Object", e)) return delete e._keys, e._keys = Object.keys(e).sort((t, n) => {
					let r, i;
					return e[t] > e[n] == !(e[t] <= e[n]) ? e[t] > e[n] ? 1 : e[t] < e[n] ? -1 : 0 : !isNaN(r = parseFloat(e[t])) && !isNaN(i = parseFloat(e[n])) ? r > i ? 1 : r < i ? -1 : 0 : typeof e[t] == "string" ? e[t] > e[n].toString() ? 1 : e[t] < e[n].toString() ? -1 : 0 : typeof e[n] == "string" ? e[t].toString() > e[n] ? 1 : e[t].toString() < e[n] ? -1 : 0 : null;
				}), e;
			},
			keys(e) {
				if (e == null) return;
				let t = e._keys || Object.keys(e), n = [];
				return t.forEach((t) => {
					t !== "_keys" && Object.hasOwnProperty.call(e, t) && n.push(t);
				}), n;
			},
			url_encode(t) {
				if (t == null) return;
				if (e.lib.is("Object", t)) {
					let n = function(t, r) {
						let i = [];
						return (t._keys || Object.keys(t)).forEach((a) => {
							if (!Object.prototype.hasOwnProperty.call(t, a)) return;
							let o = r ? r + "[" + a + "]" : a, s = t[a];
							i.push(e.lib.is("Object", s) || Array.isArray(s) ? n(s, o) : encodeURIComponent(o) + "=" + encodeURIComponent(s));
						}), i.join("&amp;");
					};
					return n(t);
				}
				let n = encodeURIComponent(t);
				return n = n.replace("'", "%27"), n;
			},
			join(e, n) {
				if (e == null) return;
				let r = "", i = [], a = null;
				return n && n[0] && (r = n[0]), t("Array", e) ? i = e : (a = e._keys || Object.keys(e), a.forEach((t) => {
					t !== "_keys" && Object.hasOwnProperty.call(e, t) && i.push(e[t]);
				})), i.join(r);
			},
			default(t, n) {
				if (n !== void 0 && n.length > 1) throw new e.Error("default filter expects one argument");
				return t == null || t === "" ? n === void 0 ? "" : n[0] : t;
			},
			json_encode(n) {
				if (n == null) return "null";
				if (typeof n == "object" && t("Array", n)) {
					let t = [];
					return n.forEach((n) => {
						t.push(e.filters.json_encode(n));
					}), "[" + t.join(",") + "]";
				}
				if (typeof n == "object" && t("Date", n)) return "\"" + n.toISOString() + "\"";
				if (typeof n == "object") {
					let t = n._keys || Object.keys(n), r = [];
					return t.forEach((t) => {
						r.push(JSON.stringify(t) + ":" + e.filters.json_encode(n[t]));
					}), "{" + r.join(",") + "}";
				}
				return JSON.stringify(n);
			},
			merge(n, r) {
				let i = [], a = 0, o = [];
				if (t("Array", n) ? r.forEach((e) => {
					t("Array", e) || (i = {});
				}) : i = {}, t("Array", i) || (i._keys = []), t("Array", n) ? n.forEach((e) => {
					i._keys && i._keys.push(a), i[a] = e, a++;
				}) : (o = n._keys || Object.keys(n), o.forEach((e) => {
					i[e] = n[e], i._keys.push(e);
					let t = parseInt(e, 10);
					!isNaN(t) && t >= a && (a = t + 1);
				})), r.forEach((e) => {
					t("Array", e) ? e.forEach((e) => {
						i._keys && i._keys.push(a), i[a] = e, a++;
					}) : (o = e._keys || Object.keys(e), o.forEach((t) => {
						i[t] || i._keys.push(t), i[t] = e[t];
						let n = parseInt(t, 10);
						!isNaN(n) && n >= a && (a = n + 1);
					}));
				}), r.length === 0) throw new e.Error("Filter merge expects at least one parameter");
				return i;
			},
			date(t, n) {
				let r = e.functions.date(t), i = n && n.length ? n[0] : "F j, Y H:i";
				return e.lib.date(i.replace(/\\\\/g, "\\"), r);
			},
			date_modify(t, n) {
				if (t == null) return;
				if (n === void 0 || n.length !== 1) throw new e.Error("date_modify filter expects 1 argument");
				let r = n[0], i;
				return e.lib.is("Date", t) && (i = e.lib.strtotime(r, t.getTime() / 1e3)), e.lib.is("String", t) && (i = e.lib.strtotime(r, e.lib.strtotime(t))), e.lib.is("Number", t) && (i = e.lib.strtotime(r, t)), /* @__PURE__ */ new Date(i * 1e3);
			},
			replace(t, n) {
				if (t == null) return;
				let r = n[0], i;
				for (i in r) Object.hasOwnProperty.call(r, i) && i !== "_keys" && (t = e.lib.replaceAll(t, i, r[i]));
				return t;
			},
			format(t, n) {
				if (t != null && t !== "") return e.lib.vsprintf(t, n);
			},
			striptags(t, n) {
				if (t != null) return e.lib.stripTags(t, n);
			},
			escape(t, n) {
				if (t == null || t === "") return;
				let r = "html";
				if (n && n.length && n[0] !== !0 && (r = n[0]), r === "html") {
					let n = t.toString().replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
					return new e.Markup(n, "html");
				}
				if (r === "js") {
					let n = t.toString(), r = "";
					for (let t = 0; t < n.length; t++) if (n[t].match(/^[a-zA-Z0-9,._]$/)) r += n[t];
					else {
						let i = n.charAt(t), a = n.charCodeAt(t), o = {
							"\\": "\\\\",
							"/": "\\/",
							"\b": "\\b",
							"\f": "\\f",
							"\n": "\\n",
							"\r": "\\r",
							"	": "\\t"
						};
						o[i] ? r += o[i] : r += e.lib.sprintf("\\u%04s", a.toString(16).toUpperCase());
					}
					return new e.Markup(r, "js");
				}
				if (r === "css") {
					let n = t.toString(), r = "";
					for (let e = 0; e < n.length; e++) if (n[e].match(/^[a-zA-Z0-9]$/)) r += n[e];
					else {
						let t = n.charCodeAt(e);
						r += "\\" + t.toString(16).toUpperCase() + " ";
					}
					return new e.Markup(r, "css");
				}
				if (r === "url") {
					let n = e.filters.url_encode(t);
					return new e.Markup(n, "url");
				}
				if (r === "html_attr") {
					let n = t.toString(), r = "";
					for (let t = 0; t < n.length; t++) if (n[t].match(/^[a-zA-Z0-9,.\-_]$/)) r += n[t];
					else if (n[t].match(/^[&<>"]$/)) r += n[t].replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
					else {
						let i = n.charCodeAt(t);
						r += i <= 31 && i !== 9 && i !== 10 && i !== 13 ? "&#xFFFD;" : i < 128 ? e.lib.sprintf("&#x%02s;", i.toString(16).toUpperCase()) : e.lib.sprintf("&#x%04s;", i.toString(16).toUpperCase());
					}
					return new e.Markup(r, "html_attr");
				}
				throw new e.Error("escape strategy unsupported");
			},
			e(t, n) {
				return e.filters.escape(t, n);
			},
			nl2br(t) {
				if (t == null || t === "") return;
				let n = "BACKSLASH_n_replace", r = "<br />" + n;
				return t = e.filters.escape(t).replace(/\r\n/g, r).replace(/\r/g, r).replace(/\n/g, r), t = e.lib.replaceAll(t, n, "\n"), new e.Markup(t);
			},
			number_format(e, t) {
				let n = e, r = t && t[0] ? t[0] : void 0, i = t && t[1] !== void 0 ? t[1] : ".", a = t && t[2] !== void 0 ? t[2] : ",";
				n = String(n).replace(/[^0-9+\-Ee.]/g, "");
				let o = isFinite(Number(n)) ? Number(n) : 0, s = isFinite(Number(r)) ? Math.abs(r) : 0, c = "";
				return c = (s ? function(e, t) {
					let n = 10 ** t;
					return String(Math.round(e * n) / n);
				}(o, s) : String(Math.round(o))).split("."), c[0].length > 3 && (c[0] = c[0].replace(/\B(?=(?:\d{3})+(?!\d))/g, a)), (c[1] || "").length < s && (c[1] = c[1] || "", c[1] += Array(s - c[1].length + 1).join("0")), c.join(i);
			},
			trim(e, t) {
				if (e == null) return;
				let n = String(e), r;
				r = t && t[0] ? String(t[0]) : " \n\r	\f\v\xA0           ​\u2028\u2029　";
				for (let e = 0; e < n.length; e++) if (!r.includes(n.charAt(e))) {
					n = n.slice(Math.max(0, e));
					break;
				}
				for (let e = n.length - 1; e >= 0; e--) if (!r.includes(n.charAt(e))) {
					n = n.slice(0, Math.max(0, e + 1));
					break;
				}
				return r.includes(n.charAt(0)) ? "" : n;
			},
			truncate(e, t) {
				let n = 30, r = !1, i = "...";
				if (e = String(e), t && (t[0] && (n = t[0]), t[1] && (r = t[1]), t[2] && (i = t[2])), e.length > n) {
					if (r && (n = e.indexOf(" ", n), n === -1)) return e;
					e = e.slice(0, n) + i;
				}
				return e;
			},
			slice(t, n) {
				if (t == null) return;
				if (n === void 0 || n.length === 0) throw new e.Error("slice filter expects at least 1 argument");
				let r = n[0] || 0, i = n.length > 1 ? n[1] : t.length, a = r >= 0 ? r : Math.max(t.length + r, 0);
				if (i < 0 && (i = t.length - a + i), e.lib.is("Array", t)) {
					let e = [];
					for (let n = a; n < a + i && n < t.length; n++) e.push(t[n]);
					return e;
				}
				if (e.lib.is("String", t)) return t.slice(a, a + i);
				throw new e.Error("slice filter expects value to be an array or string");
			},
			abs(e) {
				if (e != null) return Math.abs(e);
			},
			first(e) {
				if (t("Array", e)) return e[0];
				if (t("Object", e)) {
					if ("_keys" in e) return e[e._keys[0]];
				} else if (typeof e == "string") return e.slice(0, 1);
			},
			split(t, n) {
				if (t != null) {
					if (n === void 0 || n.length === 0 || n.length > 2) throw new e.Error("split filter expects 1 or 2 argument");
					if (e.lib.is("String", t)) {
						let e = n[0], r = n[1], i = t.split(e);
						if (r === void 0) return i;
						if (r < 0) return t.split(e, i.length + r);
						let a = [];
						if (e === "") for (; i.length > 0;) {
							let e = "";
							for (let t = 0; t < r && i.length > 0; t++) e += i.shift();
							a.push(e);
						}
						else {
							for (let e = 0; e < r - 1 && i.length > 0; e++) a.push(i.shift());
							i.length > 0 && a.push(i.join(e));
						}
						return a;
					}
					throw new e.Error("split filter expects value to be a string");
				}
			},
			last(t) {
				if (e.lib.is("Object", t)) {
					let e;
					return e = t._keys === void 0 ? Object.keys(t) : t._keys, t[e[e.length - 1]];
				}
				return e.lib.is("Number", t) ? t.toString().slice(-1) : t[t.length - 1];
			},
			raw(t) {
				return new e.Markup(t || "");
			},
			batch(t, n) {
				let r = n.shift(), i = n.shift(), a, o;
				if (!e.lib.is("Array", t)) throw new e.Error("batch filter expects items to be an array");
				if (!e.lib.is("Number", r)) throw new e.Error("batch filter expects size to be a number");
				r = Math.ceil(r);
				let s = e.lib.chunkArray(t, r);
				if (i && t.length % r !== 0) {
					for (a = s.pop(), o = r - a.length; o--;) a.push(i);
					s.push(a);
				}
				return s;
			},
			round(t, n) {
				n ||= [];
				let r = n.length > 0 ? n[0] : 0, i = n.length > 1 ? n[1] : "common";
				if (t = parseFloat(t), r && !e.lib.is("Number", r)) throw new e.Error("round filter expects precision to be a number");
				if (i === "common") return e.lib.round(t, r);
				if (!e.lib.is("Function", Math[i])) throw new e.Error("round filter expects method to be 'floor', 'ceil', or 'common'");
				return Math[i](t * 10 ** r) / 10 ** r;
			},
			spaceless(e) {
				return e.replace(/>\s+</g, "><").trim();
			}
		}, e.filter = function(t, n, r) {
			let i = this;
			if (!e.filters[t]) throw new e.Error("Unable to find filter " + t);
			return e.filters[t].call(i, n, r);
		}, e.filter.extend = function(t, n) {
			e.filters[t] = n;
		}, e;
	};
})), l = /* @__PURE__ */ n(((e, t) => {
	t.exports = function(e) {
		return e.functions = {
			range(e, t, n) {
				let r = [], i, a, o = n || 1, s = !1;
				if (!isNaN(e) && !isNaN(t) ? (i = parseInt(e, 10), a = parseInt(t, 10)) : isNaN(e) && isNaN(t) ? (s = !0, i = e.charCodeAt(0), a = t.charCodeAt(0)) : (i = isNaN(e) ? 0 : e, a = isNaN(t) ? 0 : t), i > a) for (; i >= a;) r.push(s ? String.fromCharCode(i) : i), i -= o;
				else for (; i <= a;) r.push(s ? String.fromCharCode(i) : i), i += o;
				return r;
			},
			cycle(e, t) {
				return e[t % e.length];
			},
			dump(...e) {
				let t = [...e], n = this, r = 0, i = "", a = function(e) {
					let t = "";
					for (; e > 0;) e--, t += "  ";
					return t;
				}, o = function(e) {
					i += a(r), typeof e == "object" ? s(e) : typeof e == "function" ? i += "function()\n" : typeof e == "string" ? i += "string(" + e.length + ") \"" + e + "\"\n" : typeof e == "number" ? i += "number(" + e + ")\n" : typeof e == "boolean" && (i += "bool(" + e + ")\n");
				}, s = function(e) {
					let t;
					if (e === null) i += "NULL\n";
					else if (e === void 0) i += "undefined\n";
					else if (typeof e == "object") {
						for (t in i += a(r) + typeof e, r++, i += "(" + (function(e) {
							let t = 0, n;
							for (n in e) Object.hasOwnProperty.call(e, n) && t++;
							return t;
						})(e) + ") {\n", e) Object.hasOwnProperty.call(e, t) && (i += a(r) + "[" + t + "]=> \n", o(e[t]));
						r--, i += a(r) + "}\n";
					} else o(e);
				};
				return t.length === 0 && t.push(n.context), t.forEach((e) => {
					s(e);
				}), i;
			},
			date(t) {
				let n;
				if (t == null || t === "") n = /* @__PURE__ */ new Date();
				else if (e.lib.is("Date", t)) n = t;
				else if (e.lib.is("String", t)) n = t.match(/^\d+$/) ? /* @__PURE__ */ new Date(t * 1e3) : /* @__PURE__ */ new Date(e.lib.strtotime(t) * 1e3);
				else if (e.lib.is("Number", t)) n = /* @__PURE__ */ new Date(t * 1e3);
				else throw new e.Error("Unable to parse date " + t);
				return n;
			},
			block(e) {
				let t = this, n = t.getBlock(e);
				if (n !== void 0) return n.render(t, t.context);
			},
			parent() {
				let t = this;
				return t.getBlock(t.getNestingStackToken(e.logic.type.block).blockName, !0).render(t, t.context);
			},
			attribute(t, n, r) {
				return e.lib.is("Object", t) && Object.hasOwnProperty.call(t, n) ? typeof t[n] == "function" ? t[n].apply(void 0, r) : t[n] : t && t[n] || void 0;
			},
			max(t, ...n) {
				return e.lib.is("Object", t) ? (delete t._keys, e.lib.max(t)) : Reflect.apply(e.lib.max, null, [t, ...n]);
			},
			min(t, ...n) {
				return e.lib.is("Object", t) ? (delete t._keys, e.lib.min(t)) : Reflect.apply(e.lib.min, null, [t, ...n]);
			},
			template_from_string(t) {
				let n = this;
				return t === void 0 && (t = ""), e.Templates.parsers.twig({
					options: n.template.options,
					data: t
				});
			},
			random(t) {
				let n = 2147483648;
				function r(e) {
					let t = Math.floor(Math.random() * n), r = Math.min.call(null, 0, e), i = Math.max.call(null, 0, e);
					return r + Math.floor((i - r + 1) * t / n);
				}
				if (e.lib.is("Number", t)) return r(t);
				if (e.lib.is("String", t)) return t.charAt(r(t.length - 1));
				if (e.lib.is("Array", t)) return t[r(t.length - 1)];
				if (e.lib.is("Object", t)) {
					let e = Object.keys(t);
					return t[e[r(e.length - 1)]];
				}
				return r(2147483647);
			},
			source(n, r) {
				let { namespaces: i } = this.template.options, a, o = !1, s = t !== void 0 && t.exports !== void 0 && typeof window > "u", c, l = n;
				i && typeof i == "object" && (l = e.path.expandNamespace(i, l)), c = s ? "fs" : "ajax";
				let u = {
					id: n,
					path: l,
					method: c,
					parser: "source",
					async: !1,
					fetchTemplateSource: !0
				};
				r === void 0 && (r = !1);
				try {
					a = e.Templates.loadRemote(n, u), a == null ? a = "" : o = !0;
				} catch (t) {
					e.log.debug("Twig.functions.source: ", "Problem loading template  ", t);
				}
				return !o && !r ? "Template \"{name}\" is not defined.".replace("{name}", n) : a;
			}
		}, e._function = function(t, n, r) {
			if (!e.functions[t]) throw new e.Error("Unable to find function " + t);
			return e.functions[t](n, r);
		}, e._function.extend = function(t, n) {
			e.functions[t] = n;
		}, e;
	};
})), u = /* @__PURE__ */ n(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.sprintf = t;
	function t(e, ...t) {
		let n = /%%|%(?:(\d+)\$)?((?:[-+#0 ]|'[\s\S])*)(\d+)?(?:\.(\d*))?([\s\S])/g, r = [e, ...t], i = 1, a = function(e, t, n, r) {
			n ||= " ";
			let i = e.length >= t ? "" : Array(1 + t - e.length >>> 0).join(n);
			return r ? e + i : i + e;
		}, o = function(e, t, n, r, i) {
			let o = r - e.length;
			return o > 0 && (e = !n && i === "0" ? [
				e.slice(0, t.length),
				a("", o, "0", !0),
				e.slice(t.length)
			].join("") : a(e, r, i, n)), e;
		}, s = function(e, t, n, r, i, s) {
			let c = Number(e) >>> 0, l = a(c.toString(t), i || 0, "0", !1);
			return o(l, "", n, r, s);
		}, c = function(e, t, n, r, i) {
			return r != null && (e = e.slice(0, r)), o(e, "", t, n, i);
		}, l = function(e, t, n, l, u, d) {
			let f = 0, p = "", m;
			if (e === "%%") return "%";
			let h = " ", g = !1, _ = "", v = 0, y = 0;
			for (v = 0, y = n.length; v < y; v++) switch (n.charAt(v)) {
				case " ":
				case "0":
					h = n.charAt(v);
					break;
				case "+":
					_ = "+";
					break;
				case "-":
					g = !0;
					break;
				case "'": v + 1 < y && (h = n.charAt(v + 1), v++);
			}
			let b = 0;
			if (b = l ? +l : 0, !isFinite(b)) throw Error("Width must be finite");
			let x;
			if (x = u ? +u : d === "d" ? 0 : "fFeE".includes(d) ? 6 : void 0, t && +t == 0) throw Error("Argument number must be greater than zero");
			if (t && +t >= r.length) throw Error("Too few arguments");
			switch (m = t ? r[+t] : r[i++], d) {
				case "%": return "%";
				case "s": return c(String(m), g, b, x, h);
				case "c": return c(String.fromCharCode(+String(m)), g, b, x, h);
				case "b": return s(m, 2, g, b, x, h);
				case "o": return s(m, 8, g, b, x, h);
				case "x": return s(m, 16, g, b, x, h);
				case "X": return s(m, 16, g, b, x, h).toUpperCase();
				case "u": return s(m, 10, g, b, x, h);
				case "i":
				case "d": return f = +String(m) || 0, f = Math.round(f - f % 1), p = f < 0 ? "-" : _, m = p + a(String(Math.abs(f)), x ?? 0, "0", !1), g && h === "0" && (h = " "), o(String(m), p, g, b, h);
				case "e":
				case "E":
				case "f":
				case "F":
				case "g":
				case "G": {
					f = +String(m), p = f < 0 ? "-" : _;
					let e = "efg".indexOf(d.toLowerCase()), t = Math.abs(f), n = "";
					n = e === 0 ? t.toExponential(x) : e === 1 ? t.toFixed(x) : t.toPrecision(x);
					let r = o(p + n, p, g, b, h);
					return "eEfFgG".indexOf(d) % 2 == 0 ? r : r.toUpperCase();
				}
				default: return "";
			}
		};
		try {
			return e.replace(n, l);
		} catch {
			return !1;
		}
	}
})), d = /* @__PURE__ */ n(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.vsprintf = n;
	var t = u();
	function n(e, n) {
		return (0, t.sprintf)(e, ...n);
	}
})), f = /* @__PURE__ */ n(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e._phpCastString = t;
	function t(e) {
		if (typeof e == "boolean") return e ? "1" : "";
		if (typeof e == "string") return e;
		if (typeof e == "number") return isNaN(e) ? "NAN" : isFinite(e) ? e + "" : (e < 0 ? "-" : "") + "INF";
		if (e === void 0) return "";
		if (typeof e == "object") return Array.isArray(e) ? "Array" : e === null ? "" : "Object";
		throw Error("Unsupported value type");
	}
})), p = /* @__PURE__ */ n(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.strip_tags = n;
	var t = f();
	function n(e, n) {
		n = (((n || "") + "").toLowerCase().match(/<[a-z][a-z0-9]*>/g) || []).join("");
		let r = /<\/?([a-z0-9]*)\b[^>]*>?/gi, i = /<!--[\s\S]*?-->|<\?(?:php)?[\s\S]*?\?>/gi, a = (0, t._phpCastString)(e);
		for (a = a.endsWith("<") ? a.slice(0, -1) : a;;) {
			let e = a;
			if (a = e.replace(i, "").replace(r, function(e, t) {
				return n.includes("<" + t.toLowerCase() + ">") ? e : "";
			}), e === a) return a;
		}
	}
})), m = /* @__PURE__ */ n(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e._php_cast_int = t;
	function t(e) {
		return typeof e == "number" ? isNaN(e) || !isFinite(e) ? 0 : e < 0 ? Math.ceil(e) : Math.floor(e) : typeof e == "string" ? parseInt(e, 10) || 0 : +!!e;
	}
})), h = /* @__PURE__ */ n(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e._php_cast_float = n;
	var t = m();
	function n(e) {
		return typeof e == "number" ? e : typeof e == "string" ? parseFloat(e) || 0 : (0, t._php_cast_int)(e);
	}
})), g = /* @__PURE__ */ n(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.round = i;
	function t(e, t) {
		let n = Math.floor(Math.abs(e) + .5);
		return (t === "PHP_ROUND_HALF_DOWN" && e === n - .5 || t === "PHP_ROUND_HALF_EVEN" && e === .5 + 2 * Math.floor(n / 2) || t === "PHP_ROUND_HALF_ODD" && e === .5 + 2 * Math.floor(n / 2) - 1) && --n, e < 0 ? -n : n;
	}
	var n = h(), r = m();
	function i(e, i = 0, a = "PHP_ROUND_HALF_UP") {
		let o;
		if (e = (0, n._php_cast_float)(e), i = (0, r._php_cast_int)(i), o = 10 ** i, isNaN(e) || !isFinite(e) || Math.trunc(e) === e && i >= 0) return e;
		let s = 14 - Math.floor(Math.log10(Math.abs(e)));
		return s > i && s - 15 < i ? (e = t(e * 10 ** s, a), e /= 10 ** Math.abs(i - s)) : e *= o, e = t(e, a), e / o;
	}
})), _ = /* @__PURE__ */ n(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.min = i;
	var t = (e) => typeof e == "object" && !!e, n = (e) => Array.isArray(e) ? e : Object.values(e).filter((e) => e !== void 0), r = (e, i) => {
		let a = Number(e), o = Number(i);
		if (e === i) return 0;
		if (t(e)) {
			if (t(i)) {
				let t = n(e), a = n(i);
				if (a.length > t.length) return 1;
				if (a.length < t.length) return -1;
				for (let e = 0; e < t.length; e += 1) {
					let n = t[e], i = a[e];
					if (n === void 0 || i === void 0) continue;
					let o = r(n, i);
					if (o !== 0) return o;
				}
				return 0;
			}
			return -1;
		}
		return t(i) ? 1 : Number.isNaN(o) && !Number.isNaN(a) ? e === 0 ? 0 : a < 0 ? 1 : -1 : Number.isNaN(a) && !Number.isNaN(o) ? i === 0 ? 0 : o > 0 ? 1 : -1 : typeof e == "string" && typeof i == "string" && Number.isNaN(a) && Number.isNaN(o) ? i > e ? 1 : -1 : o > a ? 1 : -1;
	};
	function i(...e) {
		if (e.length === 0) throw Error("At least one value should be passed to min()");
		let i;
		if (e.length === 1) {
			let r = e[0];
			if (r === void 0 || !t(r)) throw Error("Wrong parameter count for min()");
			if (i = n(r), i.length === 0) throw Error("Array must contain at least one element for min()");
		} else i = e;
		let a = i[0];
		if (a === void 0) throw Error("Array must contain at least one element for min()");
		let o = a;
		for (let e = 1; e < i.length; e += 1) {
			let t = i[e];
			t !== void 0 && r(o, t) === -1 && (o = t);
		}
		return o;
	}
})), v = /* @__PURE__ */ n(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.max = i;
	var t = (e) => typeof e == "object" && !!e, n = (e) => Array.isArray(e) ? e : Object.values(e).filter((e) => e !== void 0), r = (e, i) => {
		let a = Number(e), o = Number(i);
		if (e === i) return 0;
		if (t(e)) {
			if (t(i)) {
				let t = n(e), a = n(i);
				if (a.length > t.length) return 1;
				if (a.length < t.length) return -1;
				for (let e = 0; e < t.length; e += 1) {
					let n = t[e], i = a[e];
					if (n === void 0 || i === void 0) continue;
					let o = r(n, i);
					if (o !== 0) return o;
				}
				return 0;
			}
			return -1;
		}
		return t(i) ? 1 : Number.isNaN(o) && !Number.isNaN(a) ? e === 0 ? 0 : a < 0 ? 1 : -1 : Number.isNaN(a) && !Number.isNaN(o) ? i === 0 ? 0 : o > 0 ? 1 : -1 : typeof e == "string" && typeof i == "string" && Number.isNaN(a) && Number.isNaN(o) ? i > e ? 1 : -1 : o > a ? 1 : -1;
	};
	function i(...e) {
		if (e.length === 0) throw Error("At least one value should be passed to max()");
		let i;
		if (e.length === 1) {
			let r = e[0];
			if (r === void 0 || !t(r)) throw Error("Wrong parameter count for max()");
			if (i = n(r), i.length === 0) throw Error("Array must contain at least one element for max()");
		} else i = e;
		let a = i[0];
		if (a === void 0) throw Error("Array must contain at least one element for max()");
		let o = a;
		for (let e = 1; e < i.length; e += 1) {
			let t = i[e];
			t !== void 0 && r(o, t) === 1 && (o = t);
		}
		return o;
	}
})), y = /* @__PURE__ */ n(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.strtotime = z;
	var t = "[ \\t]+", n = "[ \\t]*", r = "(?:([ap])\\.?m\\.?([\\t ]|$))", i = "(2[0-4]|[01]?[0-9])", a = "([01][0-9]|2[0-4])", o = "(0?[1-9]|1[0-2])", s = "([0-5]?[0-9])", c = "([0-5][0-9])", l = "(60|[0-5]?[0-9])", u = "(60|[0-5][0-9])", d = "(?:\\.([0-9]+))", f = "sunday|monday|tuesday|wednesday|thursday|friday|saturday", p = "sun|mon|tue|wed|thu|fri|sat", m = f + "|" + p + "|weekdays?", h = "first|second|third|fourth|fifth|sixth|seventh|eighth?|ninth|tenth|eleventh|twelfth", g = "next|last|previous|this", _ = "(?:second|sec|minute|min|hour|day|fortnight|forthnight|month|year)s?|weeks|" + m, v = "([0-9]{1,4})", y = "([0-9]{2})", b = "([0-9]{4})", x = "(1[0-2]|0?[0-9])", S = "(0[0-9]|1[0-2])", C = "(?:(3[01]|[0-2]?[0-9])(?:st|nd|rd|th)?)", w = "(0[0-9]|[1-2][0-9]|3[01])", T = "january|february|march|april|may|june|july|august|september|october|november|december", E = "jan|feb|mar|apr|may|jun|jul|aug|sept?|oct|nov|dec", D = "(" + T + "|" + E + "|i[vx]|vi{0,3}|xi{0,2}|i{1,3})", O = "((?:GMT)?([+-])" + i + ":?" + s + "?)", k = D + "[ .\\t-]*" + C + "[,.stndrh\\t ]*";
	function A(e, t) {
		switch (t?.toLowerCase()) {
			case "a":
				e += e === 12 ? -12 : 0;
				break;
			case "p": e += e === 12 ? 0 : 12;
		}
		return e;
	}
	function j(e) {
		let t = +e;
		return e.length < 4 && t < 100 && (t += t < 70 ? 2e3 : 1900), t;
	}
	function M(e) {
		return {
			jan: 0,
			january: 0,
			i: 0,
			feb: 1,
			february: 1,
			ii: 1,
			mar: 2,
			march: 2,
			iii: 2,
			apr: 3,
			april: 3,
			iv: 3,
			may: 4,
			v: 4,
			jun: 5,
			june: 5,
			vi: 5,
			jul: 6,
			july: 6,
			vii: 6,
			aug: 7,
			august: 7,
			viii: 7,
			sep: 8,
			sept: 8,
			september: 8,
			ix: 8,
			oct: 9,
			october: 9,
			x: 9,
			nov: 10,
			november: 10,
			xi: 10,
			dec: 11,
			december: 11,
			xii: 11
		}[e.toLowerCase()] ?? NaN;
	}
	function N(e, t = 0) {
		return {
			mon: 1,
			monday: 1,
			tue: 2,
			tuesday: 2,
			wed: 3,
			wednesday: 3,
			thu: 4,
			thursday: 4,
			fri: 5,
			friday: 5,
			sat: 6,
			saturday: 6,
			sun: 0,
			sunday: 0
		}[e.toLowerCase()] || t;
	}
	function P(e) {
		let t = {
			last: -1,
			previous: -1,
			this: 0,
			first: 1,
			next: 1,
			second: 2,
			third: 3,
			fourth: 4,
			fifth: 5,
			sixth: 6,
			seventh: 7,
			eight: 8,
			eighth: 8,
			ninth: 9,
			tenth: 10,
			eleventh: 11,
			twelfth: 12
		}, n = { this: 1 }, r = e.toLowerCase();
		return {
			amount: t[r] ?? 0,
			behavior: n[r] || 0
		};
	}
	function F(e, t = NaN) {
		let n = e?.match(/(?:GMT)?([+-])(\d+)(:?)(\d{0,2})/i);
		if (!n) return t;
		let r = n[1] === "-" ? -1 : 1, i = +(n[2] ?? 0), a = +(n[4] ?? 0);
		return !n[4] && !n[3] && (a = Math.floor(i % 100), i = Math.floor(i / 100)), r * (i * 60 + a) * 60;
	}
	var I = {
		acdt: 37800,
		acst: 34200,
		addt: -7200,
		adt: -10800,
		aedt: 39600,
		aest: 36e3,
		ahdt: -32400,
		ahst: -36e3,
		akdt: -28800,
		akst: -32400,
		amt: -13840,
		apt: -10800,
		ast: -14400,
		awdt: 32400,
		awst: 28800,
		awt: -10800,
		bdst: 7200,
		bdt: -36e3,
		bmt: -14309,
		bst: 3600,
		cast: 34200,
		cat: 7200,
		cddt: -14400,
		cdt: -18e3,
		cemt: 10800,
		cest: 7200,
		cet: 3600,
		cmt: -15408,
		cpt: -18e3,
		cst: -21600,
		cwt: -18e3,
		chst: 36e3,
		dmt: -1521,
		eat: 10800,
		eddt: -10800,
		edt: -14400,
		eest: 10800,
		eet: 7200,
		emt: -26248,
		ept: -14400,
		est: -18e3,
		ewt: -14400,
		ffmt: -14660,
		fmt: -4056,
		gdt: 39600,
		gmt: 0,
		gst: 36e3,
		hdt: -34200,
		hkst: 32400,
		hkt: 28800,
		hmt: -19776,
		hpt: -34200,
		hst: -36e3,
		hwt: -34200,
		iddt: 14400,
		idt: 10800,
		imt: 25025,
		ist: 7200,
		jdt: 36e3,
		jmt: 8440,
		jst: 32400,
		kdt: 36e3,
		kmt: 5736,
		kst: 30600,
		lst: 9394,
		mddt: -18e3,
		mdst: 16279,
		mdt: -21600,
		mest: 7200,
		met: 3600,
		mmt: 9017,
		mpt: -21600,
		msd: 14400,
		msk: 10800,
		mst: -25200,
		mwt: -21600,
		nddt: -5400,
		ndt: -9052,
		npt: -9e3,
		nst: -12600,
		nwt: -9e3,
		nzdt: 46800,
		nzmt: 41400,
		nzst: 43200,
		pddt: -21600,
		pdt: -25200,
		pkst: 21600,
		pkt: 18e3,
		plmt: 25590,
		pmt: -13236,
		ppmt: -17340,
		ppt: -25200,
		pst: -28800,
		pwt: -25200,
		qmt: -18840,
		rmt: 5794,
		sast: 7200,
		sdmt: -16800,
		sjmt: -20173,
		smt: -13884,
		sst: -39600,
		tbmt: 10751,
		tmt: 12344,
		uct: 0,
		utc: 0,
		wast: 7200,
		wat: 3600,
		wemt: 7200,
		west: 3600,
		wet: 0,
		wib: 25200,
		wita: 28800,
		wit: 32400,
		wmt: 5040,
		yddt: -25200,
		ydt: -28800,
		ypt: -28800,
		yst: -32400,
		ywt: -28800,
		a: 3600,
		b: 7200,
		c: 10800,
		d: 14400,
		e: 18e3,
		f: 21600,
		g: 25200,
		h: 28800,
		i: 32400,
		k: 36e3,
		l: 39600,
		m: 43200,
		n: -3600,
		o: -7200,
		p: -10800,
		q: -14400,
		r: -18e3,
		s: -21600,
		t: -25200,
		u: -28800,
		v: -32400,
		w: -36e3,
		x: -39600,
		y: -43200,
		z: 0
	}, L = {
		yesterday: {
			regex: /^yesterday/i,
			name: "yesterday",
			callback() {
				return --this.rd, this.resetTime();
			}
		},
		now: {
			regex: /^now/i,
			name: "now"
		},
		noon: {
			regex: /^noon/i,
			name: "noon",
			callback() {
				return this.resetTime() && this.time(12, 0, 0, 0);
			}
		},
		midnightOrToday: {
			regex: /^(midnight|today)/i,
			name: "midnight | today",
			callback() {
				return this.resetTime();
			}
		},
		tomorrow: {
			regex: /^tomorrow/i,
			name: "tomorrow",
			callback() {
				return this.rd += 1, this.resetTime();
			}
		},
		timestamp: {
			regex: /^@(-?\d+)/i,
			name: "timestamp",
			callback(e, t) {
				return this.rs += +t, this.y = 1970, this.m = 0, this.d = 1, this.dates = 0, this.resetTime() && this.zone(0);
			}
		},
		firstOrLastDay: {
			regex: /^(first|last) day of/i,
			name: "firstdayof | lastdayof",
			callback(e, t) {
				this.firstOrLastDayOfMonth = t.toLowerCase() === "first" ? 1 : -1;
			}
		},
		backOrFrontOf: {
			regex: RegExp("^(back|front) of " + i + n + r + "?", "i"),
			name: "backof | frontof",
			callback(e, t, n, r) {
				let i = t.toLowerCase() === "back", a = +n, o = 15;
				return i || (--a, o = 45), a = A(a, r), this.resetTime() && this.time(a, o, 0, 0);
			}
		},
		weekdayOf: {
			regex: RegExp("^(" + h + "|" + g + ")" + t + "(" + f + "|" + p + ")" + t + "of", "i"),
			name: "weekdayof"
		},
		mssqltime: {
			regex: RegExp("^" + o + ":" + c + ":" + u + "[:.]([0-9]+)" + r, "i"),
			name: "mssqltime",
			callback(e, t, n, r, i, a) {
				return this.time(A(+t, a), +n, +r, +i.substr(0, 3));
			}
		},
		oracledate: {
			regex: /^(\d{2})-([A-Z]{3})-(\d{2})$/i,
			name: "d-M-y",
			callback(e, t, n, r) {
				let i = {
					JAN: 0,
					FEB: 1,
					MAR: 2,
					APR: 3,
					MAY: 4,
					JUN: 5,
					JUL: 6,
					AUG: 7,
					SEP: 8,
					OCT: 9,
					NOV: 10,
					DEC: 11
				}[n.toUpperCase()] ?? NaN;
				return this.ymd(2e3 + parseInt(r, 10), i, parseInt(t, 10));
			}
		},
		timeLong12: {
			regex: RegExp("^" + o + "[:.]" + s + "[:.]" + u + n + r, "i"),
			name: "timelong12",
			callback(e, t, n, r, i) {
				return this.time(A(+t, i), +n, +r, 0);
			}
		},
		timeShort12: {
			regex: RegExp("^(0?[1-9]|1[0-2])[:.]([0-5][0-9])[ \\t]*" + r, "i"),
			name: "timeshort12",
			callback(e, t, n, r) {
				return this.time(A(+t, r), +n, 0, 0);
			}
		},
		timeTiny12: {
			regex: RegExp("^" + o + n + r, "i"),
			name: "timetiny12",
			callback(e, t, n) {
				return this.time(A(+t, n), 0, 0, 0);
			}
		},
		soap: {
			regex: RegExp("^([0-9]{4})-" + S + "-" + w + "T" + a + ":" + c + ":" + u + d + O + "?", "i"),
			name: "soap",
			callback(e, t, n, r, i, a, o, s, c) {
				return this.ymd(+t, n - 1, +r) && this.time(+i, +a, +o, +s.substr(0, 3)) && this.zone(F(c));
			}
		},
		wddx: {
			regex: RegExp("^([0-9]{4})-" + x + "-" + C + "T" + i + ":" + s + ":" + l),
			name: "wddx",
			callback(e, t, n, r, i, a, o) {
				return this.ymd(+t, n - 1, +r) && this.time(+i, +a, +o, 0);
			}
		},
		exif: {
			regex: RegExp("^([0-9]{4}):" + S + ":" + w + " " + a + ":" + c + ":" + u, "i"),
			name: "exif",
			callback(e, t, n, r, i, a, o) {
				return this.ymd(+t, n - 1, +r) && this.time(+i, +a, +o, 0);
			}
		},
		xmlRpc: {
			regex: RegExp("^" + b + S + w + "T" + i + ":" + c + ":" + u),
			name: "xmlrpc",
			callback(e, t, n, r, i, a, o) {
				return this.ymd(+t, n - 1, +r) && this.time(+i, +a, +o, 0);
			}
		},
		xmlRpcNoColon: {
			regex: RegExp("^" + b + S + w + "[Tt]" + i + c + u),
			name: "xmlrpcnocolon",
			callback(e, t, n, r, i, a, o) {
				return this.ymd(+t, n - 1, +r) && this.time(+i, +a, +o, 0);
			}
		},
		clf: {
			regex: RegExp("^" + C + "/(" + E + ")/" + b + ":" + a + ":" + c + ":" + u + t + O, "i"),
			name: "clf",
			callback(e, t, n, r, i, a, o, s) {
				return this.ymd(+r, M(n), +t) && this.time(+i, +a, +o, 0) && this.zone(F(s));
			}
		},
		iso8601long: {
			regex: RegExp("^t?" + i + "[:.]" + s + "[:.]" + l + d, "i"),
			name: "iso8601long",
			callback(e, t, n, r, i) {
				return this.time(+t, +n, +r, +i.substr(0, 3));
			}
		},
		dateTextual: {
			regex: RegExp("^" + D + "[ .\\t-]*" + C + "[,.stndrh\\t ]+" + v, "i"),
			name: "datetextual",
			callback(e, t, n, r) {
				return this.ymd(j(r), M(t), +n);
			}
		},
		pointedDate4: {
			regex: RegExp("^" + C + "[.\\t-]" + x + "[.-]" + b),
			name: "pointeddate4",
			callback(e, t, n, r) {
				return this.ymd(+r, n - 1, +t);
			}
		},
		pointedDate2: {
			regex: RegExp("^" + C + "[.\\t]" + x + "\\." + y),
			name: "pointeddate2",
			callback(e, t, n, r) {
				return this.ymd(j(r), n - 1, +t);
			}
		},
		timeLong24: {
			regex: RegExp("^t?" + i + "[:.]" + s + "[:.]" + l),
			name: "timelong24",
			callback(e, t, n, r) {
				return this.time(+t, +n, +r, 0);
			}
		},
		dateNoColon: {
			regex: RegExp("^" + b + S + w),
			name: "datenocolon",
			callback(e, t, n, r) {
				return this.ymd(+t, n - 1, +r);
			}
		},
		pgydotd: {
			regex: /* @__PURE__ */ RegExp("^([0-9]{4})\\.?(00[1-9]|0[1-9][0-9]|[12][0-9][0-9]|3[0-5][0-9]|36[0-6])"),
			name: "pgydotd",
			callback(e, t, n) {
				return this.ymd(+t, 0, +n);
			}
		},
		timeShort24: {
			regex: RegExp("^t?" + i + "[:.]" + s, "i"),
			name: "timeshort24",
			callback(e, t, n) {
				return this.time(+t, +n, 0, 0);
			}
		},
		iso8601noColon: {
			regex: RegExp("^t?" + a + c + u, "i"),
			name: "iso8601nocolon",
			callback(e, t, n, r) {
				return this.time(+t, +n, +r, 0);
			}
		},
		iso8601dateSlash: {
			regex: RegExp("^([0-9]{4})/" + S + "/" + w + "/"),
			name: "iso8601dateslash",
			callback(e, t, n, r) {
				return this.ymd(+t, n - 1, +r);
			}
		},
		dateSlash: {
			regex: RegExp("^([0-9]{4})/" + x + "/" + C),
			name: "dateslash",
			callback(e, t, n, r) {
				return this.ymd(+t, n - 1, +r);
			}
		},
		american: {
			regex: RegExp("^" + x + "/" + C + "/" + v),
			name: "american",
			callback(e, t, n, r) {
				return this.ymd(j(r), t - 1, +n);
			}
		},
		americanShort: {
			regex: RegExp("^" + x + "/" + C),
			name: "americanshort",
			callback(e, t, n) {
				return this.ymd(this.y, t - 1, +n);
			}
		},
		gnuDateShortOrIso8601date2: {
			regex: RegExp("^" + v + "-" + x + "-" + C),
			name: "gnudateshort | iso8601date2",
			callback(e, t, n, r) {
				return this.ymd(j(t), n - 1, +r);
			}
		},
		iso8601date4: {
			regex: RegExp("^([+-]?[0-9]{4})-" + S + "-" + w),
			name: "iso8601date4",
			callback(e, t, n, r) {
				return this.ymd(+t, n - 1, +r);
			}
		},
		gnuNoColon: {
			regex: RegExp("^t?" + a + c, "i"),
			name: "gnunocolon",
			callback(e, t, n) {
				switch (this.times) {
					case 0: return this.time(+t, +n, 0, this.f);
					case 1: return this.y = t * 100 + +n, this.times++, !0;
					default: return !1;
				}
			}
		},
		gnuDateShorter: {
			regex: RegExp("^([0-9]{4})-" + x),
			name: "gnudateshorter",
			callback(e, t, n) {
				return this.ymd(+t, n - 1, 1);
			}
		},
		pgTextReverse: {
			regex: RegExp("^(\\d{3,4}|[4-9]\\d|3[2-9])-(" + E + ")-" + w, "i"),
			name: "pgtextreverse",
			callback(e, t, n, r) {
				return this.ymd(j(t), M(n), +r);
			}
		},
		dateFull: {
			regex: RegExp("^" + C + "[ \\t.-]*" + D + "[ \\t.-]*" + v, "i"),
			name: "datefull",
			callback(e, t, n, r) {
				return this.ymd(j(r), M(n), +t);
			}
		},
		dateNoDay: {
			regex: RegExp("^" + D + "[ .\\t-]*" + b, "i"),
			name: "datenoday",
			callback(e, t, n) {
				return this.ymd(+n, M(t), 1);
			}
		},
		dateNoDayRev: {
			regex: RegExp("^([0-9]{4})[ .\\t-]*" + D, "i"),
			name: "datenodayrev",
			callback(e, t, n) {
				return this.ymd(+t, M(n), 1);
			}
		},
		pgTextShort: {
			regex: RegExp("^(" + E + ")-" + w + "-" + v, "i"),
			name: "pgtextshort",
			callback(e, t, n, r) {
				return this.ymd(j(r), M(t), +n);
			}
		},
		dateNoYear: {
			regex: RegExp("^" + k, "i"),
			name: "datenoyear",
			callback(e, t, n) {
				return this.ymd(this.y, M(t), +n);
			}
		},
		dateNoYearRev: {
			regex: RegExp("^" + C + "[ .\\t-]*" + D, "i"),
			name: "datenoyearrev",
			callback(e, t, n) {
				return this.ymd(this.y, M(n), +t);
			}
		},
		isoWeekDay: {
			regex: /* @__PURE__ */ RegExp("^([0-9]{4})-?W(0[1-9]|[1-4][0-9]|5[0-3])(?:-?([0-7]))?"),
			name: "isoweekday | isoweek",
			callback(e, t, n, r) {
				let i = r ? +r : 1;
				if (!this.ymd(+t, 0, 1)) return !1;
				let a = new Date(this.y, this.m, this.d).getDay();
				return a = 0 - (a > 4 ? a - 7 : a), this.rd += a + (n - 1) * 7 + i, !0;
			}
		},
		relativeText: {
			regex: RegExp("^(" + h + "|" + g + ")" + t + "(" + _ + ")", "i"),
			name: "relativetext",
			callback(e, t, n) {
				let { amount: r, behavior: i } = P(t);
				switch (n.toLowerCase()) {
					case "sec":
					case "secs":
					case "second":
					case "seconds":
						this.rs += r;
						break;
					case "min":
					case "mins":
					case "minute":
					case "minutes":
						this.ri += r;
						break;
					case "hour":
					case "hours":
						this.rh += r;
						break;
					case "day":
					case "days":
						this.rd += r;
						break;
					case "fortnight":
					case "fortnights":
					case "forthnight":
					case "forthnights":
						this.rd += r * 14;
						break;
					case "week":
					case "weeks":
						this.rd += r * 7;
						break;
					case "month":
					case "months":
						this.rm += r;
						break;
					case "year":
					case "years":
						this.ry += r;
						break;
					case "mon":
					case "monday":
					case "tue":
					case "tuesday":
					case "wed":
					case "wednesday":
					case "thu":
					case "thursday":
					case "fri":
					case "friday":
					case "sat":
					case "saturday":
					case "sun":
					case "sunday": this.resetTime(), this.weekday = N(n, 7), this.weekdayBehavior = 1, this.rd += (r > 0 ? r - 1 : r) * 7;
				}
			}
		},
		relative: {
			regex: RegExp("^([+-]*)[ \\t]*(\\d+)[ \\t]*(" + _ + "|week)", "i"),
			name: "relative",
			callback(e, t, n, r) {
				let i = t.replace(/[^-]/g, "").length, a = +n * (-1) ** i;
				switch (r.toLowerCase()) {
					case "sec":
					case "secs":
					case "second":
					case "seconds":
						this.rs += a;
						break;
					case "min":
					case "mins":
					case "minute":
					case "minutes":
						this.ri += a;
						break;
					case "hour":
					case "hours":
						this.rh += a;
						break;
					case "day":
					case "days":
						this.rd += a;
						break;
					case "fortnight":
					case "fortnights":
					case "forthnight":
					case "forthnights":
						this.rd += a * 14;
						break;
					case "week":
					case "weeks":
						this.rd += a * 7;
						break;
					case "month":
					case "months":
						this.rm += a;
						break;
					case "year":
					case "years":
						this.ry += a;
						break;
					case "mon":
					case "monday":
					case "tue":
					case "tuesday":
					case "wed":
					case "wednesday":
					case "thu":
					case "thursday":
					case "fri":
					case "friday":
					case "sat":
					case "saturday":
					case "sun":
					case "sunday": this.resetTime(), this.weekday = N(r, 7), this.weekdayBehavior = 1, this.rd += (a > 0 ? a - 1 : a) * 7;
				}
			}
		},
		dayText: {
			regex: RegExp("^(" + m + ")", "i"),
			name: "daytext",
			callback(e, t) {
				this.resetTime(), this.weekday = N(t, 0), this.weekdayBehavior !== 2 && (this.weekdayBehavior = 1);
			}
		},
		relativeTextWeek: {
			regex: RegExp("^(" + g + ")" + t + "week", "i"),
			name: "relativetextweek",
			callback(e, t) {
				switch (this.weekdayBehavior = 2, t.toLowerCase()) {
					case "this":
						this.rd += 0;
						break;
					case "next":
						this.rd += 7;
						break;
					case "last":
					case "previous": this.rd -= 7;
				}
				isNaN(this.weekday) && (this.weekday = 1);
			}
		},
		monthFullOrMonthAbbr: {
			regex: RegExp("^(" + T + "|" + E + ")", "i"),
			name: "monthfull | monthabbr",
			callback(e, t) {
				return this.ymd(this.y, M(t), this.d);
			}
		},
		tzCorrection: {
			regex: RegExp("^" + O, "i"),
			name: "tzcorrection",
			callback(e) {
				return this.zone(F(e));
			}
		},
		tzAbbr: {
			regex: /* @__PURE__ */ RegExp("^\\(?([a-zA-Z]{1,6})\\)?"),
			name: "tzabbr",
			callback(e, t) {
				let n = I[t.toLowerCase()];
				return n == null || Number.isNaN(n) ? !1 : this.zone(n);
			}
		},
		ago: {
			regex: /^ago/i,
			name: "ago",
			callback() {
				this.ry = -this.ry, this.rm = -this.rm, this.rd = -this.rd, this.rh = -this.rh, this.ri = -this.ri, this.rs = -this.rs, this.rf = -this.rf;
			}
		},
		year4: {
			regex: RegExp("^" + b),
			name: "year4",
			callback(e, t) {
				return this.y = +t, !0;
			}
		},
		whitespace: {
			regex: /^[ .,\t]+/,
			name: "whitespace"
		},
		dateShortWithTimeLong: {
			regex: RegExp("^" + k + "t?" + i + "[:.]" + s + "[:.]" + l, "i"),
			name: "dateshortwithtimelong",
			callback(e, t, n, r, i, a) {
				return this.ymd(this.y, M(t), +n) && this.time(+r, +i, +a, 0);
			}
		},
		dateShortWithTimeLong12: {
			regex: RegExp("^" + k + o + "[:.]" + s + "[:.]" + u + n + r, "i"),
			name: "dateshortwithtimelong12",
			callback(e, t, n, r, i, a, o) {
				return this.ymd(this.y, M(t), +n) && this.time(A(+r, o), +i, +a, 0);
			}
		},
		dateShortWithTimeShort: {
			regex: RegExp("^" + k + "t?" + i + "[:.]" + s, "i"),
			name: "dateshortwithtimeshort",
			callback(e, t, n, r, i) {
				return this.ymd(this.y, M(t), +n) && this.time(+r, +i, 0, 0);
			}
		},
		dateShortWithTimeShort12: {
			regex: RegExp("^" + k + o + "[:.]" + c + n + r, "i"),
			name: "dateshortwithtimeshort12",
			callback(e, t, n, r, i, a) {
				return this.ymd(this.y, M(t), +n) && this.time(A(+r, a), +i, 0, 0);
			}
		}
	}, R = {
		y: NaN,
		m: NaN,
		d: NaN,
		h: NaN,
		i: NaN,
		s: NaN,
		f: NaN,
		ry: 0,
		rm: 0,
		rd: 0,
		rh: 0,
		ri: 0,
		rs: 0,
		rf: 0,
		weekday: NaN,
		weekdayBehavior: 0,
		firstOrLastDayOfMonth: 0,
		z: NaN,
		dates: 0,
		times: 0,
		zones: 0,
		ymd(e, t, n) {
			return this.dates > 0 ? !1 : (this.dates++, this.y = e, this.m = t, this.d = n, !0);
		},
		time(e, t, n, r) {
			return this.times > 0 ? !1 : (this.times++, this.h = e, this.i = t, this.s = n, this.f = r, !0);
		},
		resetTime() {
			return this.h = 0, this.i = 0, this.s = 0, this.f = 0, this.times = 0, !0;
		},
		zone(e) {
			return this.zones <= 1 && (this.zones++, this.z = e, !0);
		},
		toDate(e) {
			switch (this.dates && !this.times && (this.h = this.i = this.s = this.f = 0), isNaN(this.y) && (this.y = e.getFullYear()), isNaN(this.m) && (this.m = e.getMonth()), isNaN(this.d) && (this.d = e.getDate()), isNaN(this.h) && (this.h = e.getHours()), isNaN(this.i) && (this.i = e.getMinutes()), isNaN(this.s) && (this.s = e.getSeconds()), isNaN(this.f) && (this.f = e.getMilliseconds()), this.firstOrLastDayOfMonth) {
				case 1:
					this.d = 1;
					break;
				case -1: this.d = 0, this.m += 1;
			}
			if (!isNaN(this.weekday)) {
				let t = new Date(e.getTime());
				t.setFullYear(this.y, this.m, this.d), t.setHours(this.h, this.i, this.s, this.f);
				let n = t.getDay();
				if (this.weekdayBehavior === 2) n === 0 && this.weekday !== 0 && (this.weekday = -6), this.weekday === 0 && n !== 0 && (this.weekday = 7), this.d -= n, this.d += this.weekday;
				else {
					let e = this.weekday - n;
					(this.rd < 0 && e < 0 || this.rd >= 0 && e <= -this.weekdayBehavior) && (e += 7), this.weekday >= 0 ? this.d += e : this.d -= 7 - (Math.abs(this.weekday) - n), this.weekday = NaN;
				}
			}
			this.y += this.ry, this.m += this.rm, this.d += this.rd, this.h += this.rh, this.i += this.ri, this.s += this.rs, this.f += this.rf, this.ry = this.rm = this.rd = 0, this.rh = this.ri = this.rs = this.rf = 0;
			let t = new Date(e.getTime());
			switch (t.setFullYear(this.y, this.m, this.d), t.setHours(this.h, this.i, this.s, this.f), this.firstOrLastDayOfMonth) {
				case 1:
					t.setDate(1);
					break;
				case -1: t.setMonth(t.getMonth() + 1, 0);
			}
			return !isNaN(this.z) && t.getTimezoneOffset() !== this.z && (t.setUTCFullYear(t.getFullYear(), t.getMonth(), t.getDate()), t.setUTCHours(t.getHours(), t.getMinutes(), t.getSeconds() - this.z, t.getMilliseconds())), t;
		}
	};
	function z(e, t) {
		let n = t ?? Math.floor(Date.now() / 1e3);
		e = String(e);
		let r = [
			L.yesterday,
			L.now,
			L.noon,
			L.midnightOrToday,
			L.tomorrow,
			L.timestamp,
			L.firstOrLastDay,
			L.backOrFrontOf,
			L.timeTiny12,
			L.timeShort12,
			L.timeLong12,
			L.mssqltime,
			L.oracledate,
			L.timeShort24,
			L.timeLong24,
			L.iso8601long,
			L.gnuNoColon,
			L.iso8601noColon,
			L.americanShort,
			L.american,
			L.iso8601date4,
			L.iso8601dateSlash,
			L.dateSlash,
			L.gnuDateShortOrIso8601date2,
			L.gnuDateShorter,
			L.dateFull,
			L.pointedDate4,
			L.pointedDate2,
			L.dateNoDay,
			L.dateNoDayRev,
			L.dateTextual,
			L.dateNoYear,
			L.dateNoYearRev,
			L.dateNoColon,
			L.xmlRpc,
			L.xmlRpcNoColon,
			L.soap,
			L.wddx,
			L.exif,
			L.pgydotd,
			L.isoWeekDay,
			L.pgTextShort,
			L.pgTextReverse,
			L.clf,
			L.year4,
			L.ago,
			L.dayText,
			L.relativeTextWeek,
			L.relativeText,
			L.monthFullOrMonthAbbr,
			L.tzCorrection,
			L.tzAbbr,
			L.dateShortWithTimeShort12,
			L.dateShortWithTimeLong12,
			L.dateShortWithTimeShort,
			L.dateShortWithTimeLong,
			L.relative,
			L.whitespace
		], i = { ...R };
		for (; e.length;) {
			let t = null, n = null;
			for (let i of r) {
				let r = e.match(i.regex);
				r && (!t || r[0].length > t[0].length) && (t = r, n = i);
			}
			if (!n || !t || n.callback && n.callback.apply(i, t) === !1) return !1;
			e = e.substr(t[0].length), n = null, t = null;
		}
		return Math.floor(i.toDate(/* @__PURE__ */ new Date(n * 1e3)).getTime() / 1e3);
	}
})), b = /* @__PURE__ */ n(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.date = t;
	function t(e, t) {
		let n = /* @__PURE__ */ new Date(), r, i = [
			"Sun",
			"Mon",
			"Tues",
			"Wednes",
			"Thurs",
			"Fri",
			"Satur",
			"January",
			"February",
			"March",
			"April",
			"May",
			"June",
			"July",
			"August",
			"September",
			"October",
			"November",
			"December"
		], a = /\\?(.?)/gi, o = (e) => Object.hasOwn(r, e), s = function(e, t) {
			return o(e) ? String(r[e]()) : t;
		}, c = function(e, t) {
			let n = String(e);
			for (; n.length < t;) n = "0" + n;
			return n;
		};
		return r = {
			d: function() {
				return c(r.j(), 2);
			},
			D: function() {
				return String(r.l()).slice(0, 3);
			},
			j: function() {
				return n.getDate();
			},
			l: function() {
				return (i[Number(r.w())] ?? "") + "day";
			},
			N: function() {
				return Number(r.w()) || 7;
			},
			S: function() {
				let e = Number(r.j()), t = e % 10;
				return t <= 3 && Number.parseInt(String(e % 100 / 10), 10) === 1 && (t = 0), [
					"st",
					"nd",
					"rd"
				][t - 1] || "th";
			},
			w: function() {
				return n.getDay();
			},
			z: function() {
				let e = new Date(Number(r.Y()), Number(r.n()) - 1, Number(r.j())), t = new Date(Number(r.Y()), 0, 1);
				return Math.round((e.getTime() - t.getTime()) / 864e5);
			},
			W: function() {
				let e = new Date(Number(r.Y()), Number(r.n()) - 1, Number(r.j()) - Number(r.N()) + 3), t = new Date(e.getFullYear(), 0, 4);
				return c(1 + Math.round((e.getTime() - t.getTime()) / 864e5 / 7), 2);
			},
			F: function() {
				return i[6 + Number(r.n())] ?? "";
			},
			m: function() {
				return c(r.n(), 2);
			},
			M: function() {
				return String(r.F()).slice(0, 3);
			},
			n: function() {
				return n.getMonth() + 1;
			},
			t: function() {
				return new Date(Number(r.Y()), Number(r.n()), 0).getDate();
			},
			L: function() {
				let e = Number(r.Y());
				return +(e % 4 == 0 && e % 100 != 0 || e % 400 == 0);
			},
			o: function() {
				let e = Number(r.n()), t = Number(r.W());
				return Number(r.Y()) + (e === 12 && t < 9 ? 1 : e === 1 && t > 9 ? -1 : 0);
			},
			Y: function() {
				return n.getFullYear();
			},
			y: function() {
				return String(r.Y()).slice(-2);
			},
			a: function() {
				return n.getHours() > 11 ? "pm" : "am";
			},
			A: function() {
				return String(r.a()).toUpperCase();
			},
			B: function() {
				let e = n.getUTCHours() * 3600, t = n.getUTCMinutes() * 60, r = n.getUTCSeconds();
				return c(Math.floor((e + t + r + 3600) / 86.4) % 1e3, 3);
			},
			g: function() {
				return Number(r.G()) % 12 || 12;
			},
			G: function() {
				return n.getHours();
			},
			h: function() {
				return c(r.g(), 2);
			},
			H: function() {
				return c(r.G(), 2);
			},
			i: function() {
				return c(n.getMinutes(), 2);
			},
			s: function() {
				return c(n.getSeconds(), 2);
			},
			u: function() {
				return c(n.getMilliseconds() * 1e3, 6);
			},
			e: function() {
				throw Error("Not supported (see source code of date() for timezone on how to add support)");
			},
			I: function() {
				let e = new Date(Number(r.Y()), 0), t = Date.UTC(Number(r.Y()), 0), n = new Date(Number(r.Y()), 6), i = Date.UTC(Number(r.Y()), 6);
				return e.getTime() - t === n.getTime() - i ? 0 : 1;
			},
			O: function() {
				let e = n.getTimezoneOffset(), t = Math.abs(e);
				return (e > 0 ? "-" : "+") + c(Math.floor(t / 60) * 100 + t % 60, 4);
			},
			P: function() {
				let e = String(r.O());
				return e.slice(0, 3) + ":" + e.slice(3, 5);
			},
			T: function() {
				return "UTC";
			},
			Z: function() {
				return -n.getTimezoneOffset() * 60;
			},
			c: function() {
				return "Y-m-d\\TH:i:sP".replace(a, s);
			},
			r: function() {
				return "D, d M Y H:i:s O".replace(a, s);
			},
			U: function() {
				return n.getTime() / 1e3 | 0;
			}
		}, function(e, t) {
			return n = t === void 0 ? /* @__PURE__ */ new Date() : t instanceof Date ? new Date(t) : /* @__PURE__ */ new Date(Number(t) * 1e3), e.replace(a, s);
		}(e, t);
	}
})), x = /* @__PURE__ */ n(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.boolval = t;
	function t(e) {
		return !(e === !1 || e === 0 || e === 0 || e === "" || e === "0" || Array.isArray(e) && e.length === 0 || e == null);
	}
})), S = /* @__PURE__ */ n(((e, t) => {
	t.exports = function(e) {
		let { sprintf: t } = u(), { vsprintf: n } = d(), { strip_tags: r } = p(), { round: i } = g(), { min: a } = _(), { max: o } = v(), { strtotime: s } = y(), { date: c } = b(), { boolval: l } = x();
		return e.lib = {}, e.lib.sprintf = t, e.lib.vsprintf = n, e.lib.round = i, e.lib.max = o, e.lib.min = a, e.lib.stripTags = r, e.lib.strtotime = s, e.lib.date = c, e.lib.boolval = l, e.lib.is = function(e, t) {
			if (t == null) return !1;
			switch (e) {
				case "Array": return Array.isArray(t);
				case "Date": return t instanceof Date;
				case "String": return typeof t == "string" || t instanceof String;
				case "Number": return typeof t == "number" || t instanceof Number;
				case "Function": return typeof t == "function";
				case "Object": return t instanceof Object;
				default: return !1;
			}
		}, e.lib.replaceAll = function(e, t, n) {
			let r = typeof e == "string" ? e : e.toString(), i = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
			return r.replace(new RegExp(i, "g"), n);
		}, e.lib.chunkArray = function(e, t) {
			let n = [], r = 0, i = e.length;
			if (t < 1 || !Array.isArray(e)) return [];
			for (; r < i;) n.push(e.slice(r, r += t));
			return n;
		}, e;
	};
})), C = /* @__PURE__ */ n(((e, t) => {
	t.exports = function(e) {
		e.Templates.registerLoader("ajax", function(t, n, r, i) {
			let a, { precompiled: o } = n, s = this.parsers[n.parser] || this.parser.twig;
			if (typeof XMLHttpRequest > "u") throw new e.Error("Unsupported platform: Unable to do ajax requests because there is no \"XMLHTTPRequest\" implementation");
			let c = new XMLHttpRequest();
			return c.onreadystatechange = function() {
				let l = null;
				c.readyState === 4 && (c.status === 200 || window.cordova && c.status === 0 ? (e.log.debug("Got template ", c.responseText), l = o === !0 ? JSON.parse(c.responseText) : c.responseText, n.url = t, n.data = l, a = s.call(this, n), typeof r == "function" && r(a)) : typeof i == "function" && i(c));
			}, c.open("GET", t, !!n.async), c.overrideMimeType("text/plain"), c.send(), n.async ? !0 : a;
		});
	};
})), w = /* @__PURE__ */ n(((e, t) => {
	t.exports = {};
})), T = /* @__PURE__ */ n(((e, t) => {
	t.exports = function(e) {
		let t, n;
		try {
			t = w(), n = w();
		} catch (e) {
			console.warn("Missing fs and path modules. " + e);
		}
		e.Templates.registerLoader("fs", function(r, i, a, o) {
			let s, c = null, { precompiled: l } = i, u = this.parsers[i.parser] || this.parser.twig;
			if (!t || !n) throw new e.Error("Unsupported platform: Unable to load from file because there is no \"fs\" or \"path\" implementation");
			let d = function(e, t) {
				if (e) {
					typeof o == "function" && o(e);
					return;
				}
				l === !0 && (t = JSON.parse(t)), i.data = t, i.path = i.path || r, s = u.call(this, i), typeof a == "function" && a(s);
			};
			if (i.path = i.path || r, i.async) return t.stat(i.path, (n, r) => {
				if (n || !r.isFile()) {
					typeof o == "function" && o(new e.Error("Unable to find template file " + i.path));
					return;
				}
				t.readFile(i.path, "utf8", d);
			}), !0;
			try {
				if (!t.statSync(i.path).isFile()) throw new e.Error("Unable to find template file " + i.path);
			} catch (t) {
				throw new e.Error("Unable to find template file " + i.path + ". " + t);
			}
			return c = t.readFileSync(i.path, "utf8"), d(void 0, c), s;
		});
	};
})), E = /* @__PURE__ */ n(((e, t) => {
	t.exports = function(e) {
		for (e.logic = {}, e.logic.type = {
			if_: "Twig.logic.type.if",
			endif: "Twig.logic.type.endif",
			for_: "Twig.logic.type.for",
			endfor: "Twig.logic.type.endfor",
			else_: "Twig.logic.type.else",
			elseif: "Twig.logic.type.elseif",
			set: "Twig.logic.type.set",
			setcapture: "Twig.logic.type.setcapture",
			endset: "Twig.logic.type.endset",
			filter: "Twig.logic.type.filter",
			endfilter: "Twig.logic.type.endfilter",
			apply: "Twig.logic.type.apply",
			endapply: "Twig.logic.type.endapply",
			do: "Twig.logic.type.do",
			shortblock: "Twig.logic.type.shortblock",
			block: "Twig.logic.type.block",
			endblock: "Twig.logic.type.endblock",
			extends_: "Twig.logic.type.extends",
			use: "Twig.logic.type.use",
			include: "Twig.logic.type.include",
			spaceless: "Twig.logic.type.spaceless",
			endspaceless: "Twig.logic.type.endspaceless",
			macro: "Twig.logic.type.macro",
			endmacro: "Twig.logic.type.endmacro",
			import_: "Twig.logic.type.import",
			from: "Twig.logic.type.from",
			embed: "Twig.logic.type.embed",
			endembed: "Twig.logic.type.endembed",
			with: "Twig.logic.type.with",
			endwith: "Twig.logic.type.endwith",
			deprecated: "Twig.logic.type.deprecated"
		}, e.logic.definitions = [
			{
				type: e.logic.type.if_,
				regex: /^if\s?([\s\S]+)$/,
				next: [
					e.logic.type.else_,
					e.logic.type.elseif,
					e.logic.type.endif
				],
				open: !0,
				compile(t) {
					let n = t.match[1];
					return t.stack = e.expression.compile.call(this, {
						type: e.expression.type.expression,
						value: n
					}).stack, delete t.match, t;
				},
				parse(t, n, r) {
					let i = this;
					return e.expression.parseAsync.call(i, t.stack, n).then((a) => (r = !0, e.lib.boolval(a) ? (r = !1, i.parseAsync(t.output, n)) : "")).then((e) => ({
						chain: r,
						output: e
					}));
				}
			},
			{
				type: e.logic.type.elseif,
				regex: /^elseif\s*([^\s].*)$/,
				next: [
					e.logic.type.else_,
					e.logic.type.elseif,
					e.logic.type.endif
				],
				open: !1,
				compile(t) {
					let n = t.match[1];
					return t.stack = e.expression.compile.call(this, {
						type: e.expression.type.expression,
						value: n
					}).stack, delete t.match, t;
				},
				parse(t, n, r) {
					let i = this;
					return e.expression.parseAsync.call(i, t.stack, n).then((a) => r && e.lib.boolval(a) ? (r = !1, i.parseAsync(t.output, n)) : "").then((e) => ({
						chain: r,
						output: e
					}));
				}
			},
			{
				type: e.logic.type.else_,
				regex: /^else$/,
				next: [e.logic.type.endif, e.logic.type.endfor],
				open: !1,
				parse(t, n, r) {
					let i = e.Promise.resolve(""), a = this;
					return r && (i = a.parseAsync(t.output, n)), i.then((e) => ({
						chain: r,
						output: e
					}));
				}
			},
			{
				type: e.logic.type.endif,
				regex: /^endif$/,
				next: [],
				open: !1
			},
			{
				type: e.logic.type.for_,
				regex: /^for\s+([a-zA-Z0-9_,\s]+)\s+in\s+([\S\s]+?)(?:\s+if\s+([^\s].*))?$/,
				next: [e.logic.type.else_, e.logic.type.endfor],
				open: !0,
				compile(t) {
					let n = t.match[1], r = t.match[2], i = t.match[3], a = null;
					if (t.keyVar = null, t.valueVar = null, n.includes(",")) {
						if (a = n.split(","), a.length === 2) t.keyVar = a[0].trim(), t.valueVar = a[1].trim();
						else throw new e.Error("Invalid expression in for loop: " + n);
					} else t.valueVar = n.trim();
					return t.expression = e.expression.compile.call(this, {
						type: e.expression.type.expression,
						value: r
					}).stack, i && (t.conditional = e.expression.compile.call(this, {
						type: e.expression.type.expression,
						value: i
					}).stack), delete t.match, t;
				},
				parse(t, n, r) {
					let i = [], a, o = 0, s, c = this, { conditional: l } = t, u = function(e, t) {
						let r = l !== void 0;
						return {
							index: e + 1,
							index0: e,
							revindex: r ? void 0 : t - e,
							revindex0: r ? void 0 : t - e - 1,
							first: e === 0,
							last: r ? void 0 : e === t - 1,
							length: r ? void 0 : t,
							parent: n
						};
					}, d = function(r, s) {
						let d = { ...n };
						return d[t.valueVar] = s, t.keyVar && (d[t.keyVar] = r), d.loop = u(o, a), (l === void 0 ? e.Promise.resolve(!0) : e.expression.parseAsync.call(c, l, d)).then((e) => {
							if (e) return c.parseAsync(t.output, d).then((e) => {
								i.push(e), o += 1;
							});
						}).then(() => {
							delete d.loop, delete d[t.valueVar], delete d[t.keyVar], e.merge(n, d, !0);
						});
					};
					return e.expression.parseAsync.call(c, t.expression, n).then((t) => {
						if (Array.isArray(t)) return a = t.length, e.async.forEach(t, (e) => d(o, e));
						if (e.lib.is("Object", t)) return s = t._keys === void 0 ? Object.keys(t) : t._keys, a = s.length, e.async.forEach(s, (e) => {
							if (e !== "_keys") return d(e, t[e]);
						});
					}).then(() => (r = i.length === 0, {
						chain: r,
						context: n,
						output: e.output.call(c.template, i)
					}));
				}
			},
			{
				type: e.logic.type.endfor,
				regex: /^endfor$/,
				next: [],
				open: !1
			},
			{
				type: e.logic.type.set,
				regex: /^set\s+([a-zA-Z0-9_,\s]+)\s*=\s*([\s\S]+)$/,
				next: [],
				open: !0,
				compile(t) {
					let n = t.match[1].trim(), r = t.match[2], i = e.expression.compile.call(this, {
						type: e.expression.type.expression,
						value: r
					}).stack;
					return t.key = n, t.expression = i, delete t.match, t;
				},
				parse(t, n, r) {
					let { key: i } = t, a = this;
					return e.expression.parseAsync.call(a, t.expression, n).then((e) => (e === n && (e = { ...e }), n[i] = e, {
						chain: r,
						context: n
					}));
				}
			},
			{
				type: e.logic.type.setcapture,
				regex: /^set\s+([a-zA-Z0-9_,\s]+)$/,
				next: [e.logic.type.endset],
				open: !0,
				compile(e) {
					return e.key = e.match[1].trim(), delete e.match, e;
				},
				parse(e, t, n) {
					let r = this, { key: i } = e;
					return r.parseAsync(e.output, t).then((e) => (r.context[i] = e, t[i] = e, {
						chain: n,
						context: t
					}));
				}
			},
			{
				type: e.logic.type.endset,
				regex: /^endset$/,
				next: [],
				open: !1
			},
			{
				type: e.logic.type.filter,
				regex: /^filter\s+(.+)$/,
				next: [e.logic.type.endfilter],
				open: !0,
				compile(t) {
					let n = "|" + t.match[1].trim();
					return t.stack = e.expression.compile.call(this, {
						type: e.expression.type.expression,
						value: n
					}).stack, delete t.match, t;
				},
				parse(t, n, r) {
					let i = this;
					return i.parseAsync(t.output, n).then((r) => {
						let a = [{
							type: e.expression.type.string,
							value: r
						}].concat(t.stack);
						return e.expression.parseAsync.call(i, a, n);
					}).then((e) => ({
						chain: r,
						output: e
					}));
				}
			},
			{
				type: e.logic.type.endfilter,
				regex: /^endfilter$/,
				next: [],
				open: !1
			},
			{
				type: e.logic.type.apply,
				regex: /^apply\s+(.+)$/,
				next: [e.logic.type.endapply],
				open: !0,
				compile(t) {
					let n = "|" + t.match[1].trim();
					return t.stack = e.expression.compile.call(this, {
						type: e.expression.type.expression,
						value: n
					}).stack, delete t.match, t;
				},
				parse(t, n, r) {
					let i = this;
					return i.parseAsync(t.output, n).then((r) => {
						let a = [{
							type: e.expression.type.string,
							value: r
						}].concat(t.stack);
						return e.expression.parseAsync.call(i, a, n);
					}).then((e) => ({
						chain: r,
						output: e
					}));
				}
			},
			{
				type: e.logic.type.endapply,
				regex: /^endapply$/,
				next: [],
				open: !1
			},
			{
				type: e.logic.type.do,
				regex: /^do\s+([\S\s]+)$/,
				next: [],
				open: !0,
				compile(t) {
					let n = t.match[1];
					return t.expression = e.expression.compile.call(this, {
						type: e.expression.type.expression,
						value: n
					}).stack, delete t.match, t;
				},
				parse(t, n, r) {
					let i = this;
					return e.expression.parseAsync.call(i, t.expression, n).then(() => ({
						chain: r,
						context: n
					}));
				}
			},
			{
				type: e.logic.type.block,
				regex: /^block\s+(\w+)$/,
				next: [e.logic.type.endblock],
				open: !0,
				compile(e) {
					return e.blockName = e.match[1].trim(), delete e.match, e;
				},
				parse(t, n, r) {
					let i = this, a = e.Promise.resolve();
					return i.template.blocks.defined[t.blockName] = new e.Block(i.template, t), (i.template.parentTemplate === null || i.template.parentTemplate instanceof e.Template) && (a = i.getBlock(t.blockName).render(i, n)), a.then((e) => ({
						chain: r,
						output: e
					}));
				}
			},
			{
				type: e.logic.type.shortblock,
				regex: /^block\s+(\w+)\s+(.+)$/,
				next: [],
				open: !0,
				compile(t) {
					let n = this;
					return t.expression = t.match[2].trim(), t.output = e.expression.compile({
						type: e.expression.type.expression,
						value: t.expression
					}).stack, e.logic.handler[e.logic.type.block].compile.apply(n, [t]);
				},
				parse(...t) {
					let n = this;
					return e.logic.handler[e.logic.type.block].parse.apply(n, t);
				}
			},
			{
				type: e.logic.type.endblock,
				regex: /^endblock(?:\s+(\w+))?$/,
				next: [],
				open: !1
			},
			{
				type: e.logic.type.extends_,
				regex: /^extends\s+(.+)$/,
				next: [],
				open: !0,
				compile(t) {
					let n = t.match[1].trim();
					return delete t.match, t.stack = e.expression.compile.call(this, {
						type: e.expression.type.expression,
						value: n
					}).stack, t;
				},
				parse(t, n, r) {
					let i = this;
					return e.expression.parseAsync.call(i, t.stack, n).then((e) => {
						if (Array.isArray(e)) {
							let t = e.reverse().reduce((e, t) => {
								try {
									return {
										render: i.template.importFile(t),
										fileName: t
									};
								} catch {
									return e;
								}
							}, {
								render: null,
								fileName: null
							});
							t.fileName !== null && (i.template.parentTemplate = t.fileName);
						} else i.template.parentTemplate = e;
						return {
							chain: r,
							output: ""
						};
					});
				}
			},
			{
				type: e.logic.type.use,
				regex: /^use\s+(.+)$/,
				next: [],
				open: !0,
				compile(t) {
					let n = t.match[1].trim();
					return delete t.match, t.stack = e.expression.compile.call(this, {
						type: e.expression.type.expression,
						value: n
					}).stack, t;
				},
				parse(t, n, r) {
					let i = this;
					return e.expression.parseAsync.call(i, t.stack, n).then((t) => {
						let n = i.template.importFile(t), r = new e.ParseState(n);
						return r.parseAsync(n.tokens).then(() => {
							i.template.blocks.imported = {
								...i.template.blocks.imported,
								...r.getBlocks()
							};
						});
					}).then(() => ({
						chain: r,
						output: ""
					}));
				}
			},
			{
				type: e.logic.type.include,
				regex: /^include\s+(.+?)(?:\s|$)(ignore missing(?:\s|$))?(?:with\s+([\S\s]+?))?(?:\s|$)(only)?$/,
				next: [],
				open: !0,
				compile(t) {
					let { match: n } = t, r = n[1].trim(), i = n[2] !== void 0, a = n[3], o = n[4] !== void 0 && n[4].length;
					return delete t.match, t.only = o, t.ignoreMissing = i, t.stack = e.expression.compile.call(this, {
						type: e.expression.type.expression,
						value: r
					}).stack, a !== void 0 && (t.withStack = e.expression.compile.call(this, {
						type: e.expression.type.expression,
						value: a.trim()
					}).stack), t;
				},
				parse(t, n, r) {
					let i = t.only ? {} : { ...n }, { ignoreMissing: a } = t, o = this, s = null, c = {
						chain: r,
						output: ""
					};
					return s = t.withStack === void 0 ? e.Promise.resolve() : e.expression.parseAsync.call(o, t.withStack, n).then((e) => {
						i = {
							...i,
							...e
						};
					}), s.then(() => e.expression.parseAsync.call(o, t.stack, n)).then((t) => {
						let n;
						n = Array.isArray(t) ? t : [t];
						let r = n.reduce((t, n) => {
							if (t.render === null) {
								if (n instanceof e.Template) return {
									render: n.renderAsync(i, { isInclude: !0 }),
									lastError: null
								};
								try {
									return {
										render: o.template.importFile(n).renderAsync(i, { isInclude: !0 }),
										lastError: null
									};
								} catch (e) {
									return {
										render: null,
										lastError: e
									};
								}
							}
							return t;
						}, {
							render: null,
							lastError: null
						});
						if (r.render !== null) return r.render;
						if (r.render === null && a) return "";
						throw r.lastError;
					}).then((e) => (e !== "" && (c.output = e), c));
				}
			},
			{
				type: e.logic.type.spaceless,
				regex: /^spaceless$/,
				next: [e.logic.type.endspaceless],
				open: !0,
				parse(t, n, r) {
					return this.parseAsync(t.output, n).then((t) => {
						let n = t.replace(/>\s+</g, "><").trim();
						return n = new e.Markup(n), {
							chain: r,
							output: n
						};
					});
				}
			},
			{
				type: e.logic.type.endspaceless,
				regex: /^endspaceless$/,
				next: [],
				open: !1
			},
			{
				type: e.logic.type.macro,
				regex: /^macro\s+(\w+)\s*\(\s*((?:\w+(?:\s*=\s*([\s\S]+))?(?:,\s*)?)*)\s*\)$/,
				next: [e.logic.type.endmacro],
				open: !0,
				compile(t) {
					let n = t.match[1], r = t.match[2].split(/\s*,\s*/), i = r.map((e) => e.split(/\s*=\s*/)[0]), a = i.length;
					if (a > 1) {
						let t = {};
						for (let n = 0; n < a; n++) {
							let r = i[n];
							if (t[r]) throw new e.Error("Duplicate arguments for parameter: " + r);
							t[r] = 1;
						}
					}
					return t.macroName = n, t.parameters = i, t.defaults = r.reduce(function(t, n) {
						let r = n.split(/\s*=\s*/), i = r[0], a = r[1];
						return t[i] = a ? e.expression.compile.call(this, {
							type: e.expression.type.expression,
							value: a
						}).stack : void 0, t;
					}, {}), delete t.match, t;
				},
				parse(t, n, r) {
					let i = this;
					return i.macros[t.macroName] = function(...r) {
						let a = {
							...i.context,
							_self: i.macros
						};
						return e.async.forEach(t.parameters, function(i, o) {
							return r[o] === void 0 ? t.defaults[i] === void 0 ? (a[i] = void 0, !0) : e.expression.parseAsync.call(this, t.defaults[i], n).then((t) => (a[i] = t, e.Promise.resolve())) : (a[i] = r[o], !0);
						}).then(() => i.parseAsync(t.output, a));
					}, {
						chain: r,
						output: ""
					};
				}
			},
			{
				type: e.logic.type.endmacro,
				regex: /^endmacro$/,
				next: [],
				open: !1
			},
			{
				type: e.logic.type.import_,
				regex: /^import\s+(.+)\s+as\s+(\w+)$/,
				next: [],
				open: !0,
				compile(t) {
					let n = t.match[1].trim(), r = t.match[2].trim();
					return delete t.match, t.expression = n, t.contextName = r, t.stack = e.expression.compile.call(this, {
						type: e.expression.type.expression,
						value: n
					}).stack, t;
				},
				parse(t, n, r) {
					let i = this, a = {
						chain: r,
						output: ""
					};
					return t.expression === "_self" ? (n[t.contextName] = i.macros, a) : e.expression.parseAsync.call(i, t.stack, n).then((e) => i.template.importFile(e || t.expression)).then((r) => {
						let i = new e.ParseState(r);
						return i.parseAsync(r.tokens).then(() => (n[t.contextName] = i.macros, a));
					});
				}
			},
			{
				type: e.logic.type.from,
				regex: /^from\s+(.+)\s+import\s+([a-zA-Z0-9_, ]+)$/,
				next: [],
				open: !0,
				compile(t) {
					let n = t.match[1].trim(), r = t.match[2].trim().split(/\s*,\s*/), i = {};
					for (let e of r) {
						let t = e.match(/^(\w+)\s+as\s+(\w+)$/);
						t ? i[t[1].trim()] = t[2].trim() : e.match(/^(\w+)$/) && (i[e] = e);
					}
					return delete t.match, t.expression = n, t.macroNames = i, t.stack = e.expression.compile.call(this, {
						type: e.expression.type.expression,
						value: n
					}).stack, t;
				},
				parse(t, n, r) {
					let i = this, a;
					return a = t.expression === "_self" ? e.Promise.resolve(i.macros) : e.expression.parseAsync.call(i, t.stack, n).then((e) => i.template.importFile(e || t.expression)).then((t) => {
						let n = new e.ParseState(t);
						return n.parseAsync(t.tokens).then(() => n.macros);
					}), a.then((e) => {
						for (let r in t.macroNames) e[r] !== void 0 && (n[t.macroNames[r]] = e[r]);
						return {
							chain: r,
							output: ""
						};
					});
				}
			},
			{
				type: e.logic.type.embed,
				regex: /^embed\s+(.+?)(?:\s+(ignore missing))?(?:\s+with\s+([\S\s]+?))?(?:\s+(only))?$/,
				next: [e.logic.type.endembed],
				open: !0,
				compile(t) {
					let { match: n } = t, r = n[1].trim(), i = n[2] !== void 0, a = n[3], o = n[4] !== void 0 && n[4].length;
					return delete t.match, t.only = o, t.ignoreMissing = i, t.stack = e.expression.compile.call(this, {
						type: e.expression.type.expression,
						value: r
					}).stack, a !== void 0 && (t.withStack = e.expression.compile.call(this, {
						type: e.expression.type.expression,
						value: a.trim()
					}).stack), t;
				},
				parse(t, n, r) {
					let i = {}, a = e.Promise.resolve(), o = this;
					return t.only || (i = { ...n }), t.withStack !== void 0 && (a = e.expression.parseAsync.call(o, t.withStack, n).then((e) => {
						i = {
							...i,
							...e
						};
					})), a.then(() => e.expression.parseAsync.call(o, t.stack, i)).then((n) => {
						let r = new e.Template({
							data: t.output,
							base: o.template.base,
							path: o.template.path,
							url: o.template.url,
							name: o.template.name,
							method: o.template.method,
							options: o.template.options
						});
						try {
							r.importFile(n);
						} catch (e) {
							if (t.ignoreMissing) return "";
							throw o = null, e;
						}
						return r.parentTemplate = n, r.renderAsync(i, { isInclude: !0 });
					}).then((e) => ({
						chain: r,
						output: e
					}));
				}
			},
			{
				type: e.logic.type.endembed,
				regex: /^endembed$/,
				next: [],
				open: !1
			},
			{
				type: e.logic.type.with,
				regex: /^(?:with(?:\s+([\S\s]+?))?)(?:\s|$)(only)?$/,
				next: [e.logic.type.endwith],
				open: !0,
				compile(t) {
					let { match: n } = t, r = n[1], i = n[2] !== void 0 && n[2].length;
					return delete t.match, t.only = i, r !== void 0 && (t.withStack = e.expression.compile.call(this, {
						type: e.expression.type.expression,
						value: r.trim()
					}).stack), t;
				},
				parse(t, n, r) {
					let i = {}, a, o = this, s = e.Promise.resolve();
					t.only || (i = { ...n }), t.withStack !== void 0 && (s = e.expression.parseAsync.call(o, t.withStack, n).then((e) => {
						for (a in e) Object.hasOwnProperty.call(e, a) && (i[a] = e[a]);
					}));
					let c = new e.ParseState(o.template, void 0, i);
					return s.then(() => c.parseAsync(t.output)).then((e) => ({
						chain: r,
						output: e
					}));
				}
			},
			{
				type: e.logic.type.endwith,
				regex: /^endwith$/,
				next: [],
				open: !1
			},
			{
				type: e.logic.type.deprecated,
				regex: /^deprecated\s+(.+)$/,
				next: [],
				open: !0,
				compile(e) {
					return console.warn("Deprecation notice: " + e.match[1]), e;
				},
				parse() {
					return {};
				}
			}
		], e.logic.handler = {}, e.logic.extendType = function(t, n) {
			n ||= "Twig.logic.type" + t, e.logic.type[t] = n;
		}, e.logic.extend = function(t) {
			if (t.type) e.logic.extendType(t.type);
			else throw new e.Error("Unable to extend logic definition. No type provided for " + t);
			e.logic.handler[t.type] = t;
		}; e.logic.definitions.length > 0;) e.logic.extend(e.logic.definitions.shift());
		return e.logic.compile = function(t) {
			let n = t.value.trim(), r = e.logic.tokenize.call(this, n), i = e.logic.handler[r.type];
			return i.compile && (r = i.compile.call(this, r), e.log.trace("Twig.logic.compile: ", "Compiled logic token to ", r)), r;
		}, e.logic.tokenize = function(t) {
			let n = null, r = null, i = null, a = null, o = null, s = null, c = null;
			for (n in t = t.trim(), e.logic.handler) if (Object.hasOwnProperty.call(e.logic.handler, n)) {
				for (r = e.logic.handler[n].type, i = e.logic.handler[n].regex, a = i, Array.isArray(i) || (a = [i]), o = a.length, s = 0; s < o; s++) if (c = a[s].exec(t), c !== null) return e.log.trace("Twig.logic.tokenize: ", "Matched a ", r, " regular expression of ", c), {
					type: r,
					match: c
				};
			}
			throw new e.Error("Unable to parse '" + t.trim() + "'");
		}, e.logic.parse = function(t, n, r, i) {
			return e.async.potentiallyAsync(this, i, function() {
				e.log.debug("Twig.logic.parse: ", "Parsing logic token ", t);
				let i = e.logic.handler[t.type], a, o = this;
				return i.parse ? (o.nestingStack.unshift(t), a = i.parse.call(o, t, n || {}, r), e.isPromise(a) ? a = a.then((e) => (o.nestingStack.shift(), e)) : o.nestingStack.shift(), a) : "";
			});
		}, e;
	};
})), D = /* @__PURE__ */ n(((e, t) => {
	t.exports = function(e) {
		e.Templates.registerParser("source", (e) => e.data || "");
	};
})), O = /* @__PURE__ */ n(((e, t) => {
	t.exports = function(e) {
		e.Templates.registerParser("twig", (t) => new e.Template(t));
	};
})), k = /* @__PURE__ */ n(((e, t) => {
	t.exports = function(e) {
		return e.path = {}, e.path.expandNamespace = function(e, t) {
			let n = Object.keys(e), r = RegExp(`^(?:@(${n.join("|")})/|(${n.join("|")})::)`);
			return t.replace(r, (t, n, r) => `${e[n === void 0 ? r : n]}/`);
		}, e.path.parsePath = function(t, n) {
			let { namespaces: r } = t.options, i = n || "", a = r && typeof r == "object" ? e.path.expandNamespace(r, i) : i;
			return a === i && (a = e.path.relativePath(t, i)), a;
		}, e.path.relativePath = function(t, n) {
			let r, i, a = "/", o = [], s = n || "", c;
			if (t.url) r = t.base === void 0 ? t.url : t.base.replace(/([^/])$/, "$1/");
			else if (t.path) {
				let e = w(), n = e.sep || a, i = RegExp("^\\.{1,2}" + n.replace("\\", "\\\\"));
				s = s.replace(/\//g, n), t.base !== void 0 && s.match(i) === null ? (s = s.replace(t.base, ""), r = t.base + n) : r = e.normalize(t.path), r = r.replace(n + n, n), a = n;
			} else if ((t.name || t.id) && t.method && t.method !== "fs" && t.method !== "ajax") r = t.base || t.name || t.id;
			else throw new e.Error("Cannot extend an inline template.");
			for (i = r.split(a), i.pop(), i = i.concat(s.split(a)); i.length > 0;) c = i.shift(), c === "." || (c === ".." && o.length > 0 && o[o.length - 1] !== ".." ? o.pop() : o.push(c));
			return o.join(a);
		}, e;
	};
})), A = /* @__PURE__ */ n(((e, t) => {
	t.exports = function(e) {
		return e.tests = {
			empty(e) {
				if (e === !0) return !1;
				if (e == null) return !0;
				if (typeof e == "number" || e.length > 0) return !1;
				for (let t in e) if (Object.hasOwnProperty.call(e, t)) return !1;
				return !0;
			},
			odd(e) {
				return e % 2 == 1;
			},
			even(e) {
				return e % 2 == 0;
			},
			"divisible by"(e, t) {
				return e % t[0] === 0;
			},
			divisibleby(t, n) {
				return console.warn("`divisibleby` is deprecated use `divisible by`"), e.tests["divisible by"](t, n);
			},
			defined(e) {
				return e !== void 0;
			},
			none(e) {
				return e === null;
			},
			null(e) {
				return this.none(e);
			},
			"same as"(e, t) {
				return e === t[0];
			},
			sameas(t, n) {
				return console.warn("`sameas` is deprecated use `same as`"), e.tests["same as"](t, n);
			},
			iterable(t) {
				return t && (e.lib.is("Array", t) || e.lib.is("Object", t));
			}
		}, e.test = function(t, n, r) {
			if (!e.tests[t]) throw e.Error("Test " + t + " is not defined.");
			return e.tests[t](n, r);
		}, e.test.extend = function(t, n) {
			e.tests[t] = n;
		}, e;
	};
})), j = /* @__PURE__ */ n(((e, t) => {
	t.exports = function(e) {
		e.ParseState.prototype.parseAsync = function(e, t) {
			return this.parse(e, t, !0);
		}, e.expression.parseAsync = function(t, n, r) {
			let i = this;
			return e.expression.parse.call(i, t, n, r, !0);
		}, e.logic.parseAsync = function(t, n, r) {
			let i = this;
			return e.logic.parse.call(i, t, n, r, !0);
		}, e.Template.prototype.renderAsync = function(e, t) {
			return this.render(e, t, !0);
		}, e.async = {}, e.isPromise = function(e) {
			return e && e.then && typeof e.then == "function";
		};
		function t(t, n, r) {
			let i = r.call(t), a = null, o = !0;
			if (!e.isPromise(i)) return i;
			if (i.then((e) => {
				i = e, o = !1;
			}).catch((e) => {
				a = e;
			}), a !== null) throw a;
			if (o) throw new e.Error("You are using Twig.js in sync mode in combination with async extensions.");
			return i;
		}
		e.async.potentiallyAsync = function(n, r, i) {
			return r ? e.Promise.resolve(i.call(n)) : t(n, r, i);
		};
		function n(e, t, n) {
			try {
				e(t, n);
			} catch (e) {
				n(e);
			}
		}
		function r(e, t, n) {
			let r = [
				t,
				n,
				-2
			];
			return e ? e[2] === -2 ? e = [e, r] : e.push(r) : e = r, e;
		}
		return e.Thenable = function(e, t, n) {
			this.then = e, this._value = n ? t : null, this._state = n || 0;
		}, e.Thenable.prototype.catch = function(e) {
			return this._state === 1 ? this : this.then(null, e);
		}, e.Thenable.resolvedThen = function(t) {
			try {
				return e.Promise.resolve(t(this._value));
			} catch (t) {
				return e.Promise.reject(t);
			}
		}, e.Thenable.rejectedThen = function(t, n) {
			if (!n || typeof n != "function") return this;
			let r = this._value, i;
			try {
				i = n(r);
			} catch (t) {
				i = e.Promise.reject(t);
			}
			return e.Promise.resolve(i);
		}, e.Promise = function(t) {
			let r = 0, i = null, a = function(e, t) {
				r = e, i = t;
			};
			function o(e) {
				a(1, e);
			}
			function s(e) {
				a(2, e);
			}
			return n(t, o, s), r === 1 ? e.Promise.resolve(i) : r === 2 ? e.Promise.reject(i) : (a = new e.FullPromise(), a.promise);
		}, e.FullPromise = function() {
			let t = null;
			function n(e) {
				e(s._value);
			}
			function i(e, t) {
				t(s._value);
			}
			let a = function(e, n) {
				t = r(t, e, n);
			};
			function o(e, r) {
				if (!s._state && (s._value = r, s._state = e, a = e === 1 ? n : i, t)) {
					if (t[2] === -2) {
						a(t[0], t[1]), t = null;
						return;
					}
					t.forEach((e) => {
						a(e[0], e[1]);
					}), t = null;
				}
			}
			let s = new e.Thenable((t, n) => {
				let r = typeof t == "function";
				if (s._state === 1 && !r) return e.Promise.resolve(s._value);
				if (s._state === 1) try {
					return e.Promise.resolve(t(s._value));
				} catch (t) {
					return e.Promise.reject(t);
				}
				let i = typeof n == "function";
				return new e.Promise((e, o) => {
					a(r ? (n) => {
						try {
							e(t(n));
						} catch (e) {
							o(e);
						}
					} : e, i ? (t) => {
						try {
							e(n(t));
						} catch (e) {
							o(e);
						}
					} : o);
				});
			});
			return o.promise = s, o;
		}, e.Promise.defaultResolved = new e.Thenable(e.Thenable.resolvedThen, void 0, 1), e.Promise.emptyStringResolved = new e.Thenable(e.Thenable.resolvedThen, "", 1), e.Promise.resolve = function(t) {
			return arguments.length === 0 || t === void 0 ? e.Promise.defaultResolved : e.isPromise(t) ? t : t === "" ? e.Promise.emptyStringResolved : new e.Thenable(e.Thenable.resolvedThen, t, 1);
		}, e.Promise.reject = function(t) {
			return new e.Thenable(e.Thenable.rejectedThen, t, 2);
		}, e.Promise.all = function(t) {
			let n = Array(t.length);
			return e.async.forEach(t, (t, r) => {
				if (!e.isPromise(t)) {
					n[r] = t;
					return;
				}
				if (t._state === 1) {
					n[r] = t._value;
					return;
				}
				return t.then((e) => {
					n[r] = e;
				});
			}).then(() => n);
		}, e.async.forEach = function(t, n) {
			let r = t ? t.length : 0, i = 0;
			function a() {
				let o = null;
				do {
					if (i === r) return e.Promise.resolve();
					o = n(t[i], i), i++;
				} while (!o || !e.isPromise(o) || o._state === 1);
				return o.then(a);
			}
			return a();
		}, e;
	};
})), M = /* @__PURE__ */ n(((e, t) => {
	t.exports = function(e) {
		return e.exports = { VERSION: e.VERSION }, e.exports.twig = function(t) {
			let { id: n } = t, r = {
				strictVariables: t.strict_variables || !1,
				autoescape: t.autoescape !== null && t.autoescape || !1,
				allowInlineIncludes: t.allowInlineIncludes || !1,
				rethrow: t.rethrow || !1,
				namespaces: t.namespaces
			};
			if (e.cache && n && e.validateId(n), t.debug !== void 0 && (e.debug = t.debug), t.trace !== void 0 && (e.trace = t.trace), t.data !== void 0) return e.Templates.parsers.twig({
				data: t.data,
				path: Object.hasOwnProperty.call(t, "path") ? t.path : void 0,
				module: t.module,
				id: n,
				options: r
			});
			if (t.ref !== void 0) {
				if (t.id !== void 0) throw new e.Error("Both ref and id cannot be set on a twig.js template.");
				return e.Templates.load(t.ref);
			}
			if (t.method !== void 0) {
				if (!e.Templates.isRegisteredLoader(t.method)) throw new e.Error("Loader for \"" + t.method + "\" is not defined.");
				return e.Templates.loadRemote(t.name || t.href || t.path || n || void 0, {
					id: n,
					method: t.method,
					parser: t.parser || "twig",
					base: t.base,
					module: t.module,
					precompiled: t.precompiled,
					async: t.async,
					options: r
				}, t.load, t.error);
			}
			if (t.href !== void 0) return e.Templates.loadRemote(t.href, {
				id: n,
				method: "ajax",
				parser: t.parser || "twig",
				base: t.base,
				module: t.module,
				precompiled: t.precompiled,
				async: t.async,
				options: r
			}, t.load, t.error);
			if (t.path !== void 0) return e.Templates.loadRemote(t.path, {
				id: n,
				method: "fs",
				parser: t.parser || "twig",
				base: t.base,
				module: t.module,
				precompiled: t.precompiled,
				async: t.async,
				options: r
			}, t.load, t.error);
		}, e.exports.extendFilter = function(t, n) {
			e.filter.extend(t, n);
		}, e.exports.extendFunction = function(t, n) {
			e._function.extend(t, n);
		}, e.exports.extendTest = function(t, n) {
			e.test.extend(t, n);
		}, e.exports.extendTag = function(t) {
			e.logic.extend(t);
		}, e.exports.extend = function(t) {
			t(e);
		}, e.exports.compile = function(t, n) {
			let r = n.filename, i = n.filename, a = new e.Template({
				data: t,
				path: i,
				id: r,
				options: n.settings["twig options"]
			});
			return function(e) {
				return a.render(e);
			};
		}, e.exports.renderFile = function(t, n, r) {
			typeof n == "function" && (r = n, n = {}), n ||= {};
			let i = n.settings || {}, a = i["twig options"], o = {
				path: t,
				base: i.views,
				load(e) {
					if (!a || !a.allowAsync) {
						r(null, String(e.render(n)));
						return;
					}
					e.renderAsync(n).then((e) => r(null, e), r);
				},
				error(e) {
					r(e);
				}
			};
			if (a) for (let e in a) Object.hasOwnProperty.call(a, e) && (o[e] = a[e]);
			e.exports.twig(o);
		}, e.exports.__express = e.exports.renderFile, e.exports.cache = function(t) {
			e.cache = t;
		}, e.exports.path = e.path, e.exports.filters = e.filters, e.exports.tests = e.tests, e.exports.functions = e.functions, e.exports.Promise = e.Promise, e;
	};
})), N = /* @__PURE__ */ n(((e, t) => {
	t.exports = function e() {
		let t = { VERSION: "3.0.0" };
		return i()(t), a()(t), s()(t), c()(t), l()(t), S()(t), C()(t), T()(t), E()(t), D()(t), O()(t), k()(t), A()(t), j()(t), M()(t), t.exports.factory = e, t.exports;
	};
})), P = /* @__PURE__ */ e((/* @__PURE__ */ n(((e, t) => {
	t.exports = N()();
})))(), 1), F = class extends Map {
	getClasses() {
		let e = null, t = this.get("class");
		return t !== void 0 && (e = t), e;
	}
	addClass(...e) {
		let t = this.getClasses();
		return t === null && (t = [], this.set("class", t)), e.forEach((e) => {
			e != null && (typeof e == "string" && (e = [e]), e instanceof Map && (e = Array.from(e.values())), e.forEach(function(e) {
				e != null && e !== "" && (e = String(e), t.indexOf(e) < 0 && t.push(e));
			}));
		}), this;
	}
	removeClass(e) {
		let t = this.getClasses();
		return t !== null && (Array.isArray(e) || (e = [e]), e.forEach(function(e) {
			let n = t.indexOf(e);
			n > -1 && t.splice(n, 1);
		})), this;
	}
	hasClass(e) {
		let t = this.getClasses();
		return t !== null && t.indexOf(e) > -1;
	}
	setAttribute(e, t) {
		return t == null || t === !1 ? (this.delete(e), this) : t === !0 ? (this.set(e, e), this) : e === "class" ? this.addClass(t) : (this.set(e, t), this);
	}
	removeAttribute(e) {
		return this.delete(e), this;
	}
	toString() {
		let e = [];
		for (let t of this.keys()) {
			let n = this.get(t);
			if (n != null && n !== !1 && n !== "") {
				if (Array.isArray(n)) {
					let e = n.filter((e) => e != null && e !== "").map(String);
					if (e.length === 0) continue;
					n = e.join(" ");
				}
				e.push(`${t}="${String(n)}"`);
			}
		}
		return e.length ? " " + e.join(" ") : "";
	}
	merge(e) {
		let t = Object.fromEntries(this), n = Object.fromEntries(e), r = this.mergeDeep(t, n);
		this.clear();
		for (let e in r) this.set(e, r[e]);
		return this;
	}
	mergeDeep(e, t) {
		for (let n in t) t[n] instanceof Array ? (e[n] || (e[n] = []), e[n] = Array.from(new Set(e[n].concat(t[n])))) : t[n] instanceof Object ? (e[n] || (e[n] = {}), Object.assign(t[n], this.mergeDeep(e[n], t[n]))) : e[n] = t[n];
		return e;
	}
}, I = (e, t, n = {}, r = []) => [e, t], L = (e, t = {}, n = []) => I(e, function() {
	return "";
}, t, n), R = (e, t = {}, n = []) => I(e, function(e) {
	return e;
}, t, n), z = (/* @__PURE__ */ n(((e, t) => {
	var n = {};
	t.exports.state = n;
})))().state, ee = "clean_class", te = {}, ne = [];
function re(e, t) {
	let n = String(t);
	return Object.prototype.hasOwnProperty.call(e.cleanClassCache, n) || (e.cleanClassCache[n] = ie(n.toLowerCase())), e.cleanClassCache[n];
}
function ie(e, t) {
	t === void 0 && (t = {
		" ": "-",
		_: "-",
		"/": "-",
		"[": "-",
		"]": ""
	});
	let n = 0;
	return Object.prototype.hasOwnProperty.call(t, "__") || (e = e.replace(/__/g, function() {
		return n += 1, "##";
	})), e = e.replace(new RegExp(Object.keys(t).map(function(e) {
		return "(" + e.replace(/[\\?*+|.^${}[\]()]/g, "\\$&") + ")";
	}).join("|"), "g"), function(e) {
		return t[e];
	}), n > 0 && (e = e.replace(/##/g, "__")), e = e.replace(/(?:[\0-,./:-@[-^`{-\u00A0]|[\uD800-\uDBFF][\uDC00-\uDFFF])/g, ""), e = e.replace(/^\d/g, "_").replace(/^(-\d)|^(--)/g, "__"), e;
}
function ae(e) {
	e.cleanClassCache = {};
}
//#endregion
//#region node_modules/drupal-twig-extensions/lib/filters/clean_class/twig.js
function oe(e) {
	return re(z, e);
}
var se = I(ee, oe, te, ne), ce = "clean_id", le = {}, ue = [];
function de(e) {
	if (!e || !e.toLowerCase) return "";
	let t = {
		" ": "-",
		_: "-",
		"[": "-",
		"]": ""
	};
	return e = e.toLowerCase().replace(new RegExp(Object.keys(t).map(function(e) {
		return `(${e.replace(/[\\?*+|.^${}[\]()]/g, "\\$&")})`;
	}).join("|"), "g"), function(e) {
		return t[e];
	}), e = e.replace(/[^A-Za-z0-9\-_]/g, ""), e = e.replace(/-+/g, "-"), e;
}
var fe = I(ce, de, le, ue), pe = "drupal_escape", me = {
	needs_environment: !0,
	needs_template: !0,
	is_safe: ["html"]
}, B = [{
	name: "strategy",
	defaultValue: "html"
}, {
	name: "charset",
	defaultValue: null
}], V = P.default.filters.escape, he = I(pe, V, me, B), ge = /* @__PURE__ */ e((/* @__PURE__ */ n(((e, t) => {
	t.exports = function(e, t) {
		let n, r, i = [
			"Sun",
			"Mon",
			"Tues",
			"Wednes",
			"Thurs",
			"Fri",
			"Satur",
			"January",
			"February",
			"March",
			"April",
			"May",
			"June",
			"July",
			"August",
			"September",
			"October",
			"November",
			"December"
		], a = /\\?(.?)/gi, o = function(e, t) {
			return r[e] ? r[e]() : t;
		}, s = function(e, t) {
			for (e = String(e); e.length < t;) e = "0" + e;
			return e;
		};
		return r = {
			d: function() {
				return s(r.j(), 2);
			},
			D: function() {
				return r.l().slice(0, 3);
			},
			j: function() {
				return n.getDate();
			},
			l: function() {
				return i[r.w()] + "day";
			},
			N: function() {
				return r.w() || 7;
			},
			S: function() {
				let e = r.j(), t = e % 10;
				return t <= 3 && parseInt(e % 100 / 10, 10) === 1 && (t = 0), [
					"st",
					"nd",
					"rd"
				][t - 1] || "th";
			},
			w: function() {
				return n.getDay();
			},
			z: function() {
				let e = new Date(r.Y(), r.n() - 1, r.j()), t = new Date(r.Y(), 0, 1);
				return Math.round((e - t) / 864e5);
			},
			W: function() {
				let e = new Date(r.Y(), r.n() - 1, r.j() - r.N() + 3), t = new Date(e.getFullYear(), 0, 4);
				return s(1 + Math.round((e - t) / 864e5 / 7), 2);
			},
			F: function() {
				return i[6 + r.n()];
			},
			m: function() {
				return s(r.n(), 2);
			},
			M: function() {
				return r.F().slice(0, 3);
			},
			n: function() {
				return n.getMonth() + 1;
			},
			t: function() {
				return new Date(r.Y(), r.n(), 0).getDate();
			},
			L: function() {
				let e = r.Y();
				return e % 4 == 0 & e % 100 != 0 | e % 400 == 0;
			},
			o: function() {
				let e = r.n(), t = r.W();
				return r.Y() + (e === 12 && t < 9 ? 1 : e === 1 && t > 9 ? -1 : 0);
			},
			Y: function() {
				return n.getFullYear();
			},
			y: function() {
				return r.Y().toString().slice(-2);
			},
			a: function() {
				return n.getHours() > 11 ? "pm" : "am";
			},
			A: function() {
				return r.a().toUpperCase();
			},
			B: function() {
				let e = n.getUTCHours() * 3600, t = n.getUTCMinutes() * 60, r = n.getUTCSeconds();
				return s(Math.floor((e + t + r + 3600) / 86.4) % 1e3, 3);
			},
			g: function() {
				return r.G() % 12 || 12;
			},
			G: function() {
				return n.getHours();
			},
			h: function() {
				return s(r.g(), 2);
			},
			H: function() {
				return s(r.G(), 2);
			},
			i: function() {
				return s(n.getMinutes(), 2);
			},
			s: function() {
				return s(n.getSeconds(), 2);
			},
			u: function() {
				return s(n.getMilliseconds() * 1e3, 6);
			},
			e: function() {
				throw Error("Not supported (see source code of date() for timezone on how to add support)");
			},
			I: function() {
				let e = new Date(r.Y(), 0), t = Date.UTC(r.Y(), 0), n = new Date(r.Y(), 6), i = Date.UTC(r.Y(), 6);
				return e - t === n - i ? 0 : 1;
			},
			O: function() {
				let e = n.getTimezoneOffset(), t = Math.abs(e);
				return (e > 0 ? "-" : "+") + s(Math.floor(t / 60) * 100 + t % 60, 4);
			},
			P: function() {
				let e = r.O();
				return e.substr(0, 3) + ":" + e.substr(3, 2);
			},
			T: function() {
				return "UTC";
			},
			Z: function() {
				return -n.getTimezoneOffset() * 60;
			},
			c: function() {
				return "Y-m-d\\TH:i:sP".replace(a, o);
			},
			r: function() {
				return "D, d M Y H:i:s O".replace(a, o);
			},
			U: function() {
				return n / 1e3 | 0;
			}
		}, function(e, t) {
			return n = t === void 0 ? /* @__PURE__ */ new Date() : t instanceof Date ? new Date(t) : /* @__PURE__ */ new Date(t * 1e3), e.replace(a, o);
		}(e, t);
	};
})))(), 1), H = "format_date", _e = {}, ve = [
	{
		name: "type",
		defaultValue: "medium"
	},
	{
		name: "format",
		defaultValue: ""
	},
	{
		name: "timezone",
		defaultValue: null
	},
	{
		name: "langcode",
		defaultValue: null
	}
];
function ye(e, t, n = "medium", r = "", i = null, a = null) {
	return n !== "custom" && (r = e.dateFormats[n]), r ||= e.dateFormats.fallback, (0, ge.default)(r, t);
}
function be(e, t) {
	e.dateFormats = {
		short: "m/d/Y - H:i",
		medium: "D, m/d/Y - H:i",
		long: "l, F j, Y - H:i",
		html_datetime: "Y-m-dTH:i:sO",
		html_date: "Y-m-d",
		html_time: "H:i:s",
		html_yearless_date: "m-d",
		html_week: "Y-WW",
		html_month: "Y-m",
		html_year: "Y",
		fallback: "D, m/d/Y - H:i"
	}, Object.prototype.hasOwnProperty.call(t, "date_format") && (e.dateFormats = {
		...e.dateFormats,
		...t.date_format
	});
}
//#endregion
//#region node_modules/drupal-twig-extensions/lib/filters/format_date/twig.js
function xe(e, t) {
	let n = t[0], r = t[1], i = t[2], a = t[3];
	return ye(z, e, n, r, i, a);
}
var Se = I(H, xe, _e, ve), Ce = "placeholder", we = {
	is_safe: ["html"],
	needs_environment: !0,
	needs_template: !0
}, Te = [];
function Ee(e) {
	return e ? `<em class="placeholder">${e}</em>` : null;
}
//#endregion
//#region node_modules/drupal-twig-extensions/lib/filters/placeholder/twig.js
function De(e) {
	return Ee(V(e, ["html"]));
}
var Oe = I(Ce, De, we, Te), ke = "render", U = {}, Ae = [];
function je(e) {
	let t = e === null ? "null" : Array.isArray(e) ? "array" : typeof e;
	if (t === "null" || t === "undefined" || t === "array" && e.length === 0 || t === "object" && Object.keys(e).length === 0 || e === "" || e === !1) return "";
	if (e === !0) return "1";
	if (t === "number" || t === "bigint" || t === "string") return e;
	if (t === "symbol") return e.description;
	if (t === "array") return "";
	if (typeof e.toRenderable == "function") return e.toRenderable();
	if (typeof e.__toString == "function") return e.__toString();
	if (t === "function") throw Error("A function cannot be printed.");
	return e["#printed"] && e["#markup"] ? e["#markup"] : (e["#printed"] = !1, `${e}`);
}
var Me = I(ke, je, U, Ae), W = "safe_join", Ne = {
	needs_environment: !0,
	is_safe: ["html"]
}, Pe = [{
	name: "glue",
	defaultValue: ""
}], Fe = P.default.filters.join, Ie = I(W, Fe, Ne, Pe), Le = { is_safe: ["html"] }, Re = [{
	name: "args",
	defaultValue: {}
}, {
	name: "options",
	defaultValue: {}
}], ze = /* @__PURE__ */ e((/* @__PURE__ */ n(((e, t) => {
	var n = "__lodash_hash_undefined__", r = 9007199254740991, i = "[object Arguments]", a = "[object Array]", o = "[object Boolean]", s = "[object Date]", c = "[object Error]", l = "[object Function]", u = "[object GeneratorFunction]", d = "[object Map]", f = "[object Number]", p = "[object Object]", m = "[object Promise]", h = "[object RegExp]", g = "[object Set]", _ = "[object String]", v = "[object Symbol]", y = "[object WeakMap]", b = "[object ArrayBuffer]", x = "[object DataView]", S = "[object Float32Array]", C = "[object Float64Array]", w = "[object Int8Array]", T = "[object Int16Array]", E = "[object Int32Array]", D = "[object Uint8Array]", O = "[object Uint8ClampedArray]", k = "[object Uint16Array]", A = "[object Uint32Array]", j = /[\\^$.*+?()[\]{}|]/g, M = /\w*$/, N = /^\[object .+?Constructor\]$/, P = /^(?:0|[1-9]\d*)$/, F = {};
	F[i] = F[a] = F[b] = F[x] = F[o] = F[s] = F[S] = F[C] = F[w] = F[T] = F[E] = F[d] = F[f] = F[p] = F[h] = F[g] = F[_] = F[v] = F[D] = F[O] = F[k] = F[A] = !0, F[c] = F[l] = F[y] = !1;
	var I = typeof global == "object" && global && global.Object === Object && global, L = typeof self == "object" && self && self.Object === Object && self, R = I || L || Function("return this")(), z = typeof e == "object" && e && !e.nodeType && e, ee = z && typeof t == "object" && t && !t.nodeType && t, te = ee && ee.exports === z;
	function ne(e, t) {
		return e.set(t[0], t[1]), e;
	}
	function re(e, t) {
		return e.add(t), e;
	}
	function ie(e, t) {
		for (var n = -1, r = e ? e.length : 0; ++n < r && t(e[n], n, e) !== !1;);
		return e;
	}
	function ae(e, t) {
		for (var n = -1, r = t.length, i = e.length; ++n < r;) e[i + n] = t[n];
		return e;
	}
	function oe(e, t, n, r) {
		var i = -1, a = e ? e.length : 0;
		for (r && a && (n = e[++i]); ++i < a;) n = t(n, e[i], i, e);
		return n;
	}
	function se(e, t) {
		for (var n = -1, r = Array(e); ++n < e;) r[n] = t(n);
		return r;
	}
	function ce(e, t) {
		return e?.[t];
	}
	function le(e) {
		var t = !1;
		if (e != null && typeof e.toString != "function") try {
			t = !!(e + "");
		} catch {}
		return t;
	}
	function ue(e) {
		var t = -1, n = Array(e.size);
		return e.forEach(function(e, r) {
			n[++t] = [r, e];
		}), n;
	}
	function de(e, t) {
		return function(n) {
			return e(t(n));
		};
	}
	function fe(e) {
		var t = -1, n = Array(e.size);
		return e.forEach(function(e) {
			n[++t] = e;
		}), n;
	}
	var pe = Array.prototype, me = Function.prototype, B = Object.prototype, V = R["__core-js_shared__"], he = function() {
		var e = /[^.]+$/.exec(V && V.keys && V.keys.IE_PROTO || "");
		return e ? "Symbol(src)_1." + e : "";
	}(), ge = me.toString, H = B.hasOwnProperty, _e = B.toString, ve = RegExp("^" + ge.call(H).replace(j, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"), ye = te ? R.Buffer : void 0, be = R.Symbol, xe = R.Uint8Array, Se = de(Object.getPrototypeOf, Object), Ce = Object.create, we = B.propertyIsEnumerable, Te = pe.splice, Ee = Object.getOwnPropertySymbols, De = ye ? ye.isBuffer : void 0, Oe = de(Object.keys, Object), ke = Z(R, "DataView"), U = Z(R, "Map"), Ae = Z(R, "Promise"), je = Z(R, "Set"), Me = Z(R, "WeakMap"), W = Z(Object, "create"), Ne = $(ke), Pe = $(U), Fe = $(Ae), Ie = $(je), Le = $(Me), Re = be ? be.prototype : void 0, ze = Re ? Re.valueOf : void 0;
	function G(e) {
		var t = -1, n = e ? e.length : 0;
		for (this.clear(); ++t < n;) {
			var r = e[t];
			this.set(r[0], r[1]);
		}
	}
	function Be() {
		this.__data__ = W ? W(null) : {};
	}
	function Ve(e) {
		return this.has(e) && delete this.__data__[e];
	}
	function He(e) {
		var t = this.__data__;
		if (W) {
			var r = t[e];
			return r === n ? void 0 : r;
		}
		return H.call(t, e) ? t[e] : void 0;
	}
	function Ue(e) {
		var t = this.__data__;
		return W ? t[e] !== void 0 : H.call(t, e);
	}
	function We(e, t) {
		var r = this.__data__;
		return r[e] = W && t === void 0 ? n : t, this;
	}
	G.prototype.clear = Be, G.prototype.delete = Ve, G.prototype.get = He, G.prototype.has = Ue, G.prototype.set = We;
	function K(e) {
		var t = -1, n = e ? e.length : 0;
		for (this.clear(); ++t < n;) {
			var r = e[t];
			this.set(r[0], r[1]);
		}
	}
	function Ge() {
		this.__data__ = [];
	}
	function Ke(e) {
		var t = this.__data__, n = Y(t, e);
		return n < 0 ? !1 : (n == t.length - 1 ? t.pop() : Te.call(t, n, 1), !0);
	}
	function qe(e) {
		var t = this.__data__, n = Y(t, e);
		return n < 0 ? void 0 : t[n][1];
	}
	function Je(e) {
		return Y(this.__data__, e) > -1;
	}
	function Ye(e, t) {
		var n = this.__data__, r = Y(n, e);
		return r < 0 ? n.push([e, t]) : n[r][1] = t, this;
	}
	K.prototype.clear = Ge, K.prototype.delete = Ke, K.prototype.get = qe, K.prototype.has = Je, K.prototype.set = Ye;
	function q(e) {
		var t = -1, n = e ? e.length : 0;
		for (this.clear(); ++t < n;) {
			var r = e[t];
			this.set(r[0], r[1]);
		}
	}
	function Xe() {
		this.__data__ = {
			hash: new G(),
			map: new (U || K)(),
			string: new G()
		};
	}
	function Ze(e) {
		return X(this, e).delete(e);
	}
	function Qe(e) {
		return X(this, e).get(e);
	}
	function $e(e) {
		return X(this, e).has(e);
	}
	function et(e, t) {
		return X(this, e).set(e, t), this;
	}
	q.prototype.clear = Xe, q.prototype.delete = Ze, q.prototype.get = Qe, q.prototype.has = $e, q.prototype.set = et;
	function J(e) {
		this.__data__ = new K(e);
	}
	function tt() {
		this.__data__ = new K();
	}
	function nt(e) {
		return this.__data__.delete(e);
	}
	function rt(e) {
		return this.__data__.get(e);
	}
	function it(e) {
		return this.__data__.has(e);
	}
	function at(e, t) {
		var n = this.__data__;
		if (n instanceof K) {
			var r = n.__data__;
			if (!U || r.length < 199) return r.push([e, t]), this;
			n = this.__data__ = new q(r);
		}
		return n.set(e, t), this;
	}
	J.prototype.clear = tt, J.prototype.delete = nt, J.prototype.get = rt, J.prototype.has = it, J.prototype.set = at;
	function ot(e, t) {
		var n = Rt(e) || Lt(e) ? se(e.length, String) : [], r = n.length, i = !!r;
		for (var a in e) (t || H.call(e, a)) && (!i || a != "length" && !jt(a, r)) && n.push(a);
		return n;
	}
	function st(e, t, n) {
		var r = e[t];
		(!(H.call(e, t) && It(r, n)) || n === void 0 && !(t in e)) && (e[t] = n);
	}
	function Y(e, t) {
		for (var n = e.length; n--;) if (It(e[n][0], t)) return n;
		return -1;
	}
	function ct(e, t) {
		return e && wt(t, Kt(t), e);
	}
	function lt(e, t, n, r, a, o, s) {
		var c;
		if (r && (c = o ? r(e, a, o, s) : r(e)), c !== void 0) return c;
		if (!Wt(e)) return e;
		var d = Rt(e);
		if (d) {
			if (c = Ot(e), !t) return Ct(e, c);
		} else {
			var f = Q(e), m = f == l || f == u;
			if (Vt(e)) return ht(e, t);
			if (f == p || f == i || m && !o) {
				if (le(e)) return o ? e : {};
				if (c = kt(m ? {} : e), !t) return Tt(e, ct(c, e));
			} else {
				if (!F[f]) return o ? e : {};
				c = At(e, f, lt, t);
			}
		}
		s ||= new J();
		var h = s.get(e);
		if (h) return h;
		if (s.set(e, c), !d) var g = n ? Et(e) : Kt(e);
		return ie(g || e, function(i, a) {
			g && (a = i, i = e[a]), st(c, a, lt(i, t, n, r, a, e, s));
		}), c;
	}
	function ut(e) {
		return Wt(e) ? Ce(e) : {};
	}
	function dt(e, t, n) {
		var r = t(e);
		return Rt(e) ? r : ae(r, n(e));
	}
	function ft(e) {
		return _e.call(e);
	}
	function pt(e) {
		return !Wt(e) || Nt(e) ? !1 : (Ht(e) || le(e) ? ve : N).test($(e));
	}
	function mt(e) {
		if (!Pt(e)) return Oe(e);
		var t = [];
		for (var n in Object(e)) H.call(e, n) && n != "constructor" && t.push(n);
		return t;
	}
	function ht(e, t) {
		if (t) return e.slice();
		var n = new e.constructor(e.length);
		return e.copy(n), n;
	}
	function gt(e) {
		var t = new e.constructor(e.byteLength);
		return new xe(t).set(new xe(e)), t;
	}
	function _t(e, t) {
		var n = t ? gt(e.buffer) : e.buffer;
		return new e.constructor(n, e.byteOffset, e.byteLength);
	}
	function vt(e, t, n) {
		return oe(t ? n(ue(e), !0) : ue(e), ne, new e.constructor());
	}
	function yt(e) {
		var t = new e.constructor(e.source, M.exec(e));
		return t.lastIndex = e.lastIndex, t;
	}
	function bt(e, t, n) {
		return oe(t ? n(fe(e), !0) : fe(e), re, new e.constructor());
	}
	function xt(e) {
		return ze ? Object(ze.call(e)) : {};
	}
	function St(e, t) {
		var n = t ? gt(e.buffer) : e.buffer;
		return new e.constructor(n, e.byteOffset, e.length);
	}
	function Ct(e, t) {
		var n = -1, r = e.length;
		for (t ||= Array(r); ++n < r;) t[n] = e[n];
		return t;
	}
	function wt(e, t, n, r) {
		n ||= {};
		for (var i = -1, a = t.length; ++i < a;) {
			var o = t[i], s = r ? r(n[o], e[o], o, n, e) : void 0;
			st(n, o, s === void 0 ? e[o] : s);
		}
		return n;
	}
	function Tt(e, t) {
		return wt(e, Dt(e), t);
	}
	function Et(e) {
		return dt(e, Kt, Dt);
	}
	function X(e, t) {
		var n = e.__data__;
		return Mt(t) ? n[typeof t == "string" ? "string" : "hash"] : n.map;
	}
	function Z(e, t) {
		var n = ce(e, t);
		return pt(n) ? n : void 0;
	}
	var Dt = Ee ? de(Ee, Object) : qt, Q = ft;
	(ke && Q(new ke(/* @__PURE__ */ new ArrayBuffer(1))) != x || U && Q(new U()) != d || Ae && Q(Ae.resolve()) != m || je && Q(new je()) != g || Me && Q(new Me()) != y) && (Q = function(e) {
		var t = _e.call(e), n = t == p ? e.constructor : void 0, r = n ? $(n) : void 0;
		if (r) switch (r) {
			case Ne: return x;
			case Pe: return d;
			case Fe: return m;
			case Ie: return g;
			case Le: return y;
		}
		return t;
	});
	function Ot(e) {
		var t = e.length, n = e.constructor(t);
		return t && typeof e[0] == "string" && H.call(e, "index") && (n.index = e.index, n.input = e.input), n;
	}
	function kt(e) {
		return typeof e.constructor == "function" && !Pt(e) ? ut(Se(e)) : {};
	}
	function At(e, t, n, r) {
		var i = e.constructor;
		switch (t) {
			case b: return gt(e);
			case o:
			case s: return new i(+e);
			case x: return _t(e, r);
			case S:
			case C:
			case w:
			case T:
			case E:
			case D:
			case O:
			case k:
			case A: return St(e, r);
			case d: return vt(e, r, n);
			case f:
			case _: return new i(e);
			case h: return yt(e);
			case g: return bt(e, r, n);
			case v: return xt(e);
		}
	}
	function jt(e, t) {
		return t ??= r, !!t && (typeof e == "number" || P.test(e)) && e > -1 && e % 1 == 0 && e < t;
	}
	function Mt(e) {
		var t = typeof e;
		return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? e !== "__proto__" : e === null;
	}
	function Nt(e) {
		return !!he && he in e;
	}
	function Pt(e) {
		var t = e && e.constructor;
		return e === (typeof t == "function" && t.prototype || B);
	}
	function $(e) {
		if (e != null) {
			try {
				return ge.call(e);
			} catch {}
			try {
				return e + "";
			} catch {}
		}
		return "";
	}
	function Ft(e) {
		return lt(e, !0, !0);
	}
	function It(e, t) {
		return e === t || e !== e && t !== t;
	}
	function Lt(e) {
		return Bt(e) && H.call(e, "callee") && (!we.call(e, "callee") || _e.call(e) == i);
	}
	var Rt = Array.isArray;
	function zt(e) {
		return e != null && Ut(e.length) && !Ht(e);
	}
	function Bt(e) {
		return Gt(e) && zt(e);
	}
	var Vt = De || Jt;
	function Ht(e) {
		var t = Wt(e) ? _e.call(e) : "";
		return t == l || t == u;
	}
	function Ut(e) {
		return typeof e == "number" && e > -1 && e % 1 == 0 && e <= r;
	}
	function Wt(e) {
		var t = typeof e;
		return !!e && (t == "object" || t == "function");
	}
	function Gt(e) {
		return !!e && typeof e == "object";
	}
	function Kt(e) {
		return zt(e) ? ot(e) : mt(e);
	}
	function qt() {
		return [];
	}
	function Jt() {
		return !1;
	}
	t.exports = Ft;
})))(), 1), G = "without", Be = { is_variadic: !0 };
function Ve(e) {
	if (!e) return {};
	let t = (0, ze.default)(e), n = Array.prototype.slice.call(arguments, 1);
	if (n.length) {
		let e = [];
		n.forEach((t) => {
			Array.isArray(t) ? e = e.concat(t) : e.push(t);
		}), e.forEach((e) => {
			delete t[e];
		});
	}
	return t;
}
//#endregion
//#region node_modules/drupal-twig-extensions/lib/filters/without/twig.js
function He(e, t) {
	return Ve(e, ...t);
}
var Ue = I(G, He, Be), We = [
	se,
	fe,
	he,
	Se,
	Oe,
	Me,
	Ie,
	R("t", Le, Re),
	R("trans", Le, Re),
	Ue
], K = "active_theme", Ge = {}, Ke = [];
function qe(e) {
	return e.activeTheme;
}
function Je(e, t) {
	e.activeTheme = "stark", Object.prototype.hasOwnProperty.call(t, "active_theme") && (e.activeTheme = t.active_theme);
}
//#endregion
//#region node_modules/drupal-twig-extensions/lib/functions/active_theme/twig.js
function Ye() {
	return qe(z);
}
var q = I(K, Ye, Ge, Ke), Xe = "active_theme_path", Ze = {}, Qe = [];
function $e(e) {
	return e.activeThemePath;
}
function et(e, t) {
	if (Object.prototype.hasOwnProperty.call(t, "active_theme_path")) e.activeThemePath = t.active_theme_path;
	else switch (e.activeTheme) {
		case "bartik":
		case "claro":
		case "classy":
		case "olivero":
		case "seven":
		case "stable":
		case "stable9":
		case "stark":
			e.activeThemePath = `core/themes/${e.activeTheme}`;
			break;
		case "umami":
			e.activeThemePath = "core/profiles/demo_umami/themes/umami";
			break;
		default: e.activeThemePath = `themes/custom/${e.activeTheme}`;
	}
}
//#endregion
//#region node_modules/drupal-twig-extensions/lib/functions/active_theme_path/twig.js
function J() {
	return $e(z);
}
var tt = I(Xe, J, Ze, Qe), nt = {}, rt = [{ name: "library" }], it = F, at = "create_attribute", ot = {}, st = [{
	name: "attributes",
	defaultValue: {}
}];
function Y(e = {}) {
	let t;
	return e instanceof Map || Array.isArray(e) ? t = new it(e) : (t = new it(), e && Object.keys(e).forEach((n) => {
		n === "class" && !Array.isArray(e[n]) ? t.setAttribute(n, [e[n]]) : t.setAttribute(n, e[n]);
	})), t;
}
var ct = I(at, Y, ot, st), lt = "file_url", ut = {}, dt = [{ name: "uri" }];
function ft(e, t) {
	let n = `${t}`, r = /^([\w-]+):\/\//;
	return r.test(n) && Object.keys(e.streamWrapper).includes(n.match(r)[0]) ? `${e.baseUrl}${n.replace(r, (t) => e.streamWrapper[t] + "/")}` : (n.slice(0, 1), n);
}
function pt(e, t) {
	e.baseUrl = "/", e.streamWrapper = {
		"public://": "sites/default/files",
		"private://": "sites/default/private",
		"temporary://": "sites/default/tmp"
	}, Object.prototype.hasOwnProperty.call(t, "base_url") && (e.baseUrl = t.base_url, e.baseUrl.slice(-1) !== "/" && (e.baseUrl += "/")), Object.prototype.hasOwnProperty.call(t, "streamWrapper") && (e.streamWrapper = {
		...e.streamWrapper,
		...t.streamWrapper
	});
}
//#endregion
//#region node_modules/drupal-twig-extensions/lib/functions/file_url/twig.js
function mt(e) {
	return ft(z, e);
}
var ht = I(lt, mt, ut, dt), gt = "link", _t = {}, vt = [
	{ name: "text" },
	{ name: "url" },
	{
		name: "attributes",
		defaultValue: {}
	}
];
function yt(e, t, n = {}) {
	return `<a href="${t}"${Y(n)}>${e}</a>`;
}
var bt = I(gt, yt, _t, vt), xt = { is_safe: ["html"] }, St = [
	{ name: "name" },
	{
		name: "parameters",
		defaultValue: {}
	},
	{
		name: "options",
		defaultValue: {}
	}
], Ct = I("render_var", je, {}), wt = [
	q,
	tt,
	L("attach_library", nt, rt),
	ct,
	ht,
	bt,
	R("path", xt, St),
	Ct,
	R("url", { is_safe: ["html"] }, [
		{ name: "name" },
		{
			name: "parameters",
			defaultValue: {}
		},
		{
			name: "options",
			defaultValue: {}
		}
	])
], Tt = [ae, be], Et = [
	Je,
	et,
	pt
];
//#endregion
//#region node_modules/drupal-twig-extensions/lib/twig.js
function X(e, t = {}) {
	We.forEach((t) => {
		e.extendFilter(...t);
	}), wt.forEach((t) => {
		e.extendFunction(...t);
	}), [...Tt, ...Et].forEach((e) => {
		e(z, t);
	});
}
X(P.default), P.default.cache(!1);
var Z = (e) => e, Dt = (e = {}) => {
	let t = (0, P.twig)({
		id: "/Users/silviacremascoli/Development/Repositories/core-ui-library/src/twig/Button/Button.twig",
		data: [
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "unavailable",
					expression: [
						{
							type: "Twig.expression.type.variable",
							value: "disabled",
							match: ["disabled"]
						},
						{
							type: "Twig.expression.type.variable",
							value: "loading",
							match: ["loading"]
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "or",
							precidence: 14,
							associativity: "leftToRight",
							operator: "or"
						}
					],
					position: {
						start: 0,
						end: 43
					}
				},
				position: {
					start: 0,
					end: 43
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "buttonClasses",
					expression: [
						{
							type: "Twig.expression.type.string",
							value: "cui-btn cui-btn--"
						},
						{
							type: "Twig.expression.type.variable",
							value: "variant",
							match: ["variant"]
						},
						{
							type: "Twig.expression.type.filter",
							value: "default",
							match: ["|default", "default"],
							params: [
								{
									type: "Twig.expression.type.parameter.start",
									value: "(",
									match: ["("]
								},
								{
									type: "Twig.expression.type.string",
									value: "primary"
								},
								{
									type: "Twig.expression.type.parameter.end",
									value: ")",
									match: [")"],
									expression: !1
								}
							]
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "~",
							precidence: 6,
							associativity: "leftToRight",
							operator: "~"
						},
						{
							type: "Twig.expression.type.string",
							value: " cui-btn--"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "~",
							precidence: 6,
							associativity: "leftToRight",
							operator: "~"
						},
						{
							type: "Twig.expression.type.variable",
							value: "size",
							match: ["size"]
						},
						{
							type: "Twig.expression.type.filter",
							value: "default",
							match: ["|default", "default"],
							params: [
								{
									type: "Twig.expression.type.parameter.start",
									value: "(",
									match: ["("]
								},
								{
									type: "Twig.expression.type.string",
									value: "medium"
								},
								{
									type: "Twig.expression.type.parameter.end",
									value: ")",
									match: [")"],
									expression: !1
								}
							]
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "~",
							precidence: 6,
							associativity: "leftToRight",
							operator: "~"
						}
					],
					position: {
						start: 44,
						end: 158
					}
				},
				position: {
					start: 44,
					end: 158
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "shape",
							match: ["shape"]
						},
						{
							type: "Twig.expression.type.string",
							value: "rounded"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "==",
							precidence: 9,
							associativity: "leftToRight",
							operator: "=="
						}
					],
					position: {
						start: 159,
						end: 186
					},
					output: [{
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "buttonClasses",
							expression: [
								{
									type: "Twig.expression.type.variable",
									value: "buttonClasses",
									match: ["buttonClasses"]
								},
								{
									type: "Twig.expression.type.string",
									value: " cui-btn--rounded"
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								}
							],
							position: {
								start: 186,
								end: 247
							}
						},
						position: {
							start: 186,
							end: 247
						}
					}]
				},
				position: {
					open: {
						start: 159,
						end: 186
					},
					close: {
						start: 247,
						end: 275
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.elseif",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "shape",
							match: ["shape"]
						},
						{
							type: "Twig.expression.type.string",
							value: "pill"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "==",
							precidence: 9,
							associativity: "leftToRight",
							operator: "=="
						}
					],
					position: {
						start: 247,
						end: 275
					},
					output: [{
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "buttonClasses",
							expression: [
								{
									type: "Twig.expression.type.variable",
									value: "buttonClasses",
									match: ["buttonClasses"]
								},
								{
									type: "Twig.expression.type.string",
									value: " cui-btn--pill"
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								}
							],
							position: {
								start: 275,
								end: 333
							}
						},
						position: {
							start: 275,
							end: 333
						}
					}]
				},
				position: {
					open: {
						start: 247,
						end: 275
					},
					close: {
						start: 333,
						end: 344
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "fullWidth",
						match: ["fullWidth"]
					}],
					position: {
						start: 345,
						end: 363
					},
					output: [{
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "buttonClasses",
							expression: [
								{
									type: "Twig.expression.type.variable",
									value: "buttonClasses",
									match: ["buttonClasses"]
								},
								{
									type: "Twig.expression.type.string",
									value: " cui-btn--full-width"
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								}
							],
							position: {
								start: 363,
								end: 427
							}
						},
						position: {
							start: 363,
							end: 427
						}
					}]
				},
				position: {
					open: {
						start: 345,
						end: 363
					},
					close: {
						start: 427,
						end: 438
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "iconOnly",
						match: ["iconOnly"]
					}],
					position: {
						start: 439,
						end: 456
					},
					output: [{
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "buttonClasses",
							expression: [
								{
									type: "Twig.expression.type.variable",
									value: "buttonClasses",
									match: ["buttonClasses"]
								},
								{
									type: "Twig.expression.type.string",
									value: " cui-btn--icon-only"
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								}
							],
							position: {
								start: 456,
								end: 519
							}
						},
						position: {
							start: 456,
							end: 519
						}
					}]
				},
				position: {
					open: {
						start: 439,
						end: 456
					},
					close: {
						start: 519,
						end: 530
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "href",
							match: ["href"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.variable",
							value: "iconOnly",
							match: ["iconOnly"]
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 531,
						end: 568
					},
					output: [{
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "buttonClasses",
							expression: [
								{
									type: "Twig.expression.type.variable",
									value: "buttonClasses",
									match: ["buttonClasses"]
								},
								{
									type: "Twig.expression.type.string",
									value: " cui-btn--icon-only-link"
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								}
							],
							position: {
								start: 568,
								end: 636
							}
						},
						position: {
							start: 568,
							end: 636
						}
					}]
				},
				position: {
					open: {
						start: 531,
						end: 568
					},
					close: {
						start: 636,
						end: 647
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "loading",
						match: ["loading"]
					}],
					position: {
						start: 648,
						end: 664
					},
					output: [{
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "buttonClasses",
							expression: [
								{
									type: "Twig.expression.type.variable",
									value: "buttonClasses",
									match: ["buttonClasses"]
								},
								{
									type: "Twig.expression.type.string",
									value: " cui-btn--loading"
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								}
							],
							position: {
								start: 664,
								end: 725
							}
						},
						position: {
							start: 664,
							end: 725
						}
					}]
				},
				position: {
					open: {
						start: 648,
						end: 664
					},
					close: {
						start: 725,
						end: 736
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "href",
							match: ["href"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.variable",
							value: "unavailable",
							match: ["unavailable"]
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 737,
						end: 777
					},
					output: [{
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "buttonClasses",
							expression: [
								{
									type: "Twig.expression.type.variable",
									value: "buttonClasses",
									match: ["buttonClasses"]
								},
								{
									type: "Twig.expression.type.string",
									value: " cui-btn--disabled"
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								}
							],
							position: {
								start: 777,
								end: 839
							}
						},
						position: {
							start: 777,
							end: 839
						}
					}]
				},
				position: {
					open: {
						start: 737,
						end: 777
					},
					close: {
						start: 839,
						end: 850
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "className",
						match: ["className"]
					}],
					position: {
						start: 851,
						end: 869
					},
					output: [{
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "buttonClasses",
							expression: [
								{
									type: "Twig.expression.type.variable",
									value: "buttonClasses",
									match: ["buttonClasses"]
								},
								{
									type: "Twig.expression.type.string",
									value: " "
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								},
								{
									type: "Twig.expression.type.variable",
									value: "className",
									match: ["className"]
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								}
							],
							position: {
								start: 869,
								end: 926
							}
						},
						position: {
							start: 869,
							end: 926
						}
					}]
				},
				position: {
					open: {
						start: 851,
						end: 869
					},
					close: {
						start: 926,
						end: 937
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "attributes",
					expression: [{
						type: "Twig.expression.type.variable",
						value: "attributes",
						match: ["attributes"]
					}, {
						type: "Twig.expression.type.filter",
						value: "default",
						match: ["|default", "default"],
						params: [
							{
								type: "Twig.expression.type.parameter.start",
								value: "(",
								match: ["("]
							},
							{
								type: "Twig.expression.type.object.start",
								value: "{",
								match: ["{"]
							},
							{
								type: "Twig.expression.type.object.end",
								value: "}",
								match: ["}"]
							},
							{
								type: "Twig.expression.type.parameter.end",
								value: ")",
								match: [")"],
								expression: !1
							}
						]
					}],
					position: {
						start: 938,
						end: 983
					}
				},
				position: {
					start: 938,
					end: 983
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "accessibleLabel",
					expression: [{
						type: "Twig.expression.type.variable",
						value: "ariaLabel",
						match: ["ariaLabel"]
					}, {
						type: "Twig.expression.type.filter",
						value: "default",
						match: ["|default", "default"],
						params: [
							{
								type: "Twig.expression.type.parameter.start",
								value: "(",
								match: ["("]
							},
							{
								type: "Twig.expression.type.variable",
								value: "attributes",
								match: ["attributes"]
							},
							{
								type: "Twig.expression.type.key.brackets",
								stack: [{
									type: "Twig.expression.type.string",
									value: "aria-label"
								}]
							},
							{
								type: "Twig.expression.type.filter",
								value: "default",
								match: ["|default", "default"],
								params: [
									{
										type: "Twig.expression.type.parameter.start",
										value: "(",
										match: ["("]
									},
									{
										type: "Twig.expression.type.variable",
										value: "iconOnly",
										match: ["iconOnly"]
									},
									{
										type: "Twig.expression.type.variable",
										value: "label",
										match: ["label"]
									},
									{
										type: "Twig.expression.type.string",
										value: ""
									},
									{
										type: "Twig.expression.type.operator.binary",
										value: "?",
										precidence: 16,
										associativity: "rightToLeft",
										operator: "?"
									},
									{
										type: "Twig.expression.type.parameter.end",
										value: ")",
										match: [")"],
										expression: !1
									}
								]
							},
							{
								type: "Twig.expression.type.parameter.end",
								value: ")",
								match: [")"],
								expression: !1
							}
						]
					}],
					position: {
						start: 984,
						end: 1086
					}
				},
				position: {
					start: 984,
					end: 1086
				}
			},
			{
				type: "raw",
				value: "\n",
				position: {
					start: 1087,
					end: 1088
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "href",
						match: ["href"]
					}, {
						type: "Twig.expression.type.test",
						filter: "defined"
					}],
					position: {
						start: 1088,
						end: 1112
					},
					output: [
						{
							type: "raw",
							value: "<a\n  ",
							position: {
								start: 1113,
								end: 1118
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [{
									type: "Twig.expression.type.variable",
									value: "unavailable",
									match: ["unavailable"]
								}, {
									type: "Twig.expression.type.operator.unary",
									value: "not",
									precidence: 3,
									associativity: "rightToLeft",
									operator: "not"
								}],
								position: {
									start: 1118,
									end: 1142
								},
								output: [
									{
										type: "raw",
										value: "href=\"",
										position: {
											start: 1142,
											end: 1148
										}
									},
									{
										type: "output",
										position: {
											start: 1148,
											end: 1173
										},
										stack: [{
											type: "Twig.expression.type.variable",
											value: "href",
											match: ["href"],
											position: {
												start: 1148,
												end: 1173
											}
										}, {
											type: "Twig.expression.type.filter",
											value: "escape",
											match: ["|escape", "escape"],
											position: {
												start: 1148,
												end: 1173
											},
											params: [
												{
													type: "Twig.expression.type.parameter.start",
													value: "(",
													match: ["("],
													position: {
														start: 1148,
														end: 1173
													}
												},
												{
													type: "Twig.expression.type.string",
													value: "html",
													position: {
														start: 1148,
														end: 1173
													}
												},
												{
													type: "Twig.expression.type.parameter.end",
													value: ")",
													match: [")"],
													position: {
														start: 1148,
														end: 1173
													},
													expression: !1
												}
											]
										}]
									},
									{
										type: "raw",
										value: "\"",
										position: {
											start: 1173,
											end: 1174
										}
									}
								]
							},
							position: {
								open: {
									start: 1118,
									end: 1142
								},
								close: {
									start: 1174,
									end: 1185
								}
							}
						},
						{
							type: "raw",
							value: "  class=\"",
							position: {
								start: 1186,
								end: 1195
							}
						},
						{
							type: "output",
							position: {
								start: 1195,
								end: 1229
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "buttonClasses",
								match: ["buttonClasses"],
								position: {
									start: 1195,
									end: 1229
								}
							}, {
								type: "Twig.expression.type.filter",
								value: "escape",
								match: ["|escape", "escape"],
								position: {
									start: 1195,
									end: 1229
								},
								params: [
									{
										type: "Twig.expression.type.parameter.start",
										value: "(",
										match: ["("],
										position: {
											start: 1195,
											end: 1229
										}
									},
									{
										type: "Twig.expression.type.string",
										value: "html",
										position: {
											start: 1195,
											end: 1229
										}
									},
									{
										type: "Twig.expression.type.parameter.end",
										value: ")",
										match: [")"],
										position: {
											start: 1195,
											end: 1229
										},
										expression: !1
									}
								]
							}]
						},
						{
							type: "raw",
							value: "\"\n  ",
							position: {
								start: 1229,
								end: 1233
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [{
									type: "Twig.expression.type.variable",
									value: "unavailable",
									match: ["unavailable"]
								}],
								position: {
									start: 1233,
									end: 1253
								},
								output: [{
									type: "raw",
									value: "aria-disabled=\"true\" tabindex=\"-1\"",
									position: {
										start: 1253,
										end: 1287
									}
								}]
							},
							position: {
								open: {
									start: 1233,
									end: 1253
								},
								close: {
									start: 1287,
									end: 1298
								}
							}
						}
					]
				},
				position: {
					open: {
						start: 1088,
						end: 1112
					},
					close: {
						start: 1299,
						end: 1309
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.else",
					match: ["else"],
					position: {
						start: 1299,
						end: 1309
					},
					output: [
						{
							type: "raw",
							value: "<button\n  type=\"",
							position: {
								start: 1310,
								end: 1326
							}
						},
						{
							type: "output",
							position: {
								start: 1326,
								end: 1369
							},
							stack: [
								{
									type: "Twig.expression.type.variable",
									value: "type",
									match: ["type"],
									position: {
										start: 1326,
										end: 1369
									}
								},
								{
									type: "Twig.expression.type.filter",
									value: "default",
									match: ["|default", "default"],
									position: {
										start: 1326,
										end: 1369
									},
									params: [
										{
											type: "Twig.expression.type.parameter.start",
											value: "(",
											match: ["("],
											position: {
												start: 1326,
												end: 1369
											}
										},
										{
											type: "Twig.expression.type.string",
											value: "button",
											position: {
												start: 1326,
												end: 1369
											}
										},
										{
											type: "Twig.expression.type.parameter.end",
											value: ")",
											match: [")"],
											position: {
												start: 1326,
												end: 1369
											},
											expression: !1
										}
									]
								},
								{
									type: "Twig.expression.type.filter",
									value: "escape",
									match: ["|escape", "escape"],
									position: {
										start: 1326,
										end: 1369
									},
									params: [
										{
											type: "Twig.expression.type.parameter.start",
											value: "(",
											match: ["("],
											position: {
												start: 1326,
												end: 1369
											}
										},
										{
											type: "Twig.expression.type.string",
											value: "html",
											position: {
												start: 1326,
												end: 1369
											}
										},
										{
											type: "Twig.expression.type.parameter.end",
											value: ")",
											match: [")"],
											position: {
												start: 1326,
												end: 1369
											},
											expression: !1
										}
									]
								}
							]
						},
						{
							type: "raw",
							value: "\"\n  class=\"",
							position: {
								start: 1369,
								end: 1380
							}
						},
						{
							type: "output",
							position: {
								start: 1380,
								end: 1414
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "buttonClasses",
								match: ["buttonClasses"],
								position: {
									start: 1380,
									end: 1414
								}
							}, {
								type: "Twig.expression.type.filter",
								value: "escape",
								match: ["|escape", "escape"],
								position: {
									start: 1380,
									end: 1414
								},
								params: [
									{
										type: "Twig.expression.type.parameter.start",
										value: "(",
										match: ["("],
										position: {
											start: 1380,
											end: 1414
										}
									},
									{
										type: "Twig.expression.type.string",
										value: "html",
										position: {
											start: 1380,
											end: 1414
										}
									},
									{
										type: "Twig.expression.type.parameter.end",
										value: ")",
										match: [")"],
										position: {
											start: 1380,
											end: 1414
										},
										expression: !1
									}
								]
							}]
						},
						{
							type: "raw",
							value: "\"\n  ",
							position: {
								start: 1414,
								end: 1418
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [{
									type: "Twig.expression.type.variable",
									value: "unavailable",
									match: ["unavailable"]
								}],
								position: {
									start: 1418,
									end: 1438
								},
								output: [{
									type: "raw",
									value: "disabled",
									position: {
										start: 1438,
										end: 1446
									}
								}]
							},
							position: {
								open: {
									start: 1418,
									end: 1438
								},
								close: {
									start: 1446,
									end: 1457
								}
							}
						}
					]
				},
				position: {
					open: {
						start: 1299,
						end: 1309
					},
					close: {
						start: 1458,
						end: 1469
					}
				}
			},
			{
				type: "raw",
				value: "  ",
				position: {
					start: 1470,
					end: 1472
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "accessibleLabel",
						match: ["accessibleLabel"]
					}],
					position: {
						start: 1472,
						end: 1496
					},
					output: [
						{
							type: "raw",
							value: "aria-label=\"",
							position: {
								start: 1496,
								end: 1508
							}
						},
						{
							type: "output",
							position: {
								start: 1508,
								end: 1544
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "accessibleLabel",
								match: ["accessibleLabel"],
								position: {
									start: 1508,
									end: 1544
								}
							}, {
								type: "Twig.expression.type.filter",
								value: "escape",
								match: ["|escape", "escape"],
								position: {
									start: 1508,
									end: 1544
								},
								params: [
									{
										type: "Twig.expression.type.parameter.start",
										value: "(",
										match: ["("],
										position: {
											start: 1508,
											end: 1544
										}
									},
									{
										type: "Twig.expression.type.string",
										value: "html",
										position: {
											start: 1508,
											end: 1544
										}
									},
									{
										type: "Twig.expression.type.parameter.end",
										value: ")",
										match: [")"],
										position: {
											start: 1508,
											end: 1544
										},
										expression: !1
									}
								]
							}]
						},
						{
							type: "raw",
							value: "\"",
							position: {
								start: 1544,
								end: 1545
							}
						}
					]
				},
				position: {
					open: {
						start: 1472,
						end: 1496
					},
					close: {
						start: 1545,
						end: 1556
					}
				}
			},
			{
				type: "raw",
				value: "  ",
				position: {
					start: 1557,
					end: 1559
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "loading",
						match: ["loading"]
					}],
					position: {
						start: 1559,
						end: 1575
					},
					output: [{
						type: "raw",
						value: "aria-busy=\"true\"",
						position: {
							start: 1575,
							end: 1591
						}
					}]
				},
				position: {
					open: {
						start: 1559,
						end: 1575
					},
					close: {
						start: 1591,
						end: 1683
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.elseif",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "attributes",
							match: ["attributes"]
						},
						{
							type: "Twig.expression.type.key.brackets",
							stack: [{
								type: "Twig.expression.type.string",
								value: "aria-busy"
							}]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.variable",
							value: "attributes",
							match: ["attributes"]
						},
						{
							type: "Twig.expression.type.key.brackets",
							stack: [{
								type: "Twig.expression.type.string",
								value: "aria-busy"
							}]
						},
						{
							type: "Twig.expression.type.test",
							filter: "same as",
							params: [
								{
									type: "Twig.expression.type.parameter.start",
									value: "(",
									match: ["("]
								},
								{
									type: "Twig.expression.type.bool",
									value: !0
								},
								{
									type: "Twig.expression.type.parameter.end",
									value: ")",
									match: [")"],
									expression: !1
								}
							]
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 1591,
						end: 1683
					},
					output: [{
						type: "raw",
						value: "aria-busy=\"true\"",
						position: {
							start: 1683,
							end: 1699
						}
					}]
				},
				position: {
					open: {
						start: 1591,
						end: 1683
					},
					close: {
						start: 1699,
						end: 1837
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.elseif",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "attributes",
							match: ["attributes"]
						},
						{
							type: "Twig.expression.type.key.brackets",
							stack: [{
								type: "Twig.expression.type.string",
								value: "aria-busy"
							}]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.variable",
							value: "attributes",
							match: ["attributes"]
						},
						{
							type: "Twig.expression.type.key.brackets",
							stack: [{
								type: "Twig.expression.type.string",
								value: "aria-busy"
							}]
						},
						{
							type: "Twig.expression.type.test",
							filter: "same as",
							modifier: "not",
							params: [
								{
									type: "Twig.expression.type.parameter.start",
									value: "(",
									match: ["("]
								},
								{
									type: "Twig.expression.type.bool",
									value: !1
								},
								{
									type: "Twig.expression.type.parameter.end",
									value: ")",
									match: [")"],
									expression: !1
								}
							]
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						},
						{
							type: "Twig.expression.type.variable",
							value: "attributes",
							match: ["attributes"]
						},
						{
							type: "Twig.expression.type.key.brackets",
							stack: [{
								type: "Twig.expression.type.string",
								value: "aria-busy"
							}]
						},
						{
							type: "Twig.expression.type.test",
							filter: "empty",
							modifier: "not"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 1699,
						end: 1837
					},
					output: [
						{
							type: "raw",
							value: "aria-busy=\"",
							position: {
								start: 1837,
								end: 1848
							}
						},
						{
							type: "output",
							position: {
								start: 1848,
								end: 1892
							},
							stack: [
								{
									type: "Twig.expression.type.variable",
									value: "attributes",
									match: ["attributes"],
									position: {
										start: 1848,
										end: 1892
									}
								},
								{
									type: "Twig.expression.type.key.brackets",
									position: {
										start: 1848,
										end: 1892
									},
									stack: [{
										type: "Twig.expression.type.string",
										value: "aria-busy"
									}]
								},
								{
									type: "Twig.expression.type.filter",
									value: "escape",
									match: ["|escape", "escape"],
									position: {
										start: 1848,
										end: 1892
									},
									params: [
										{
											type: "Twig.expression.type.parameter.start",
											value: "(",
											match: ["("],
											position: {
												start: 1848,
												end: 1892
											}
										},
										{
											type: "Twig.expression.type.string",
											value: "html",
											position: {
												start: 1848,
												end: 1892
											}
										},
										{
											type: "Twig.expression.type.parameter.end",
											value: ")",
											match: [")"],
											position: {
												start: 1848,
												end: 1892
											},
											expression: !1
										}
									]
								}
							]
						},
						{
							type: "raw",
							value: "\"",
							position: {
								start: 1892,
								end: 1893
							}
						}
					]
				},
				position: {
					open: {
						start: 1699,
						end: 1837
					},
					close: {
						start: 1893,
						end: 1904
					}
				}
			},
			{
				type: "raw",
				value: "  ",
				position: {
					start: 1905,
					end: 1907
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.subexpression.end",
						value: ")",
						match: [")"],
						expression: !0,
						params: [
							{
								type: "Twig.expression.type.variable",
								value: "href",
								match: ["href"]
							},
							{
								type: "Twig.expression.type.test",
								filter: "defined"
							},
							{
								type: "Twig.expression.type.variable",
								value: "unavailable",
								match: ["unavailable"]
							},
							{
								type: "Twig.expression.type.operator.binary",
								value: "and",
								precidence: 13,
								associativity: "leftToRight",
								operator: "and"
							}
						]
					}, {
						type: "Twig.expression.type.operator.unary",
						value: "not",
						precidence: 3,
						associativity: "rightToLeft",
						operator: "not"
					}],
					position: {
						start: 1907,
						end: 1953
					},
					output: [
						{
							type: "raw",
							value: "    ",
							position: {
								start: 1954,
								end: 1958
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [
									{
										type: "Twig.expression.type.variable",
										value: "attributes",
										match: ["attributes"]
									},
									{
										type: "Twig.expression.type.key.brackets",
										stack: [{
											type: "Twig.expression.type.string",
											value: "aria-disabled"
										}]
									},
									{
										type: "Twig.expression.type.test",
										filter: "defined"
									},
									{
										type: "Twig.expression.type.variable",
										value: "attributes",
										match: ["attributes"]
									},
									{
										type: "Twig.expression.type.key.brackets",
										stack: [{
											type: "Twig.expression.type.string",
											value: "aria-disabled"
										}]
									},
									{
										type: "Twig.expression.type.test",
										filter: "same as",
										params: [
											{
												type: "Twig.expression.type.parameter.start",
												value: "(",
												match: ["("]
											},
											{
												type: "Twig.expression.type.bool",
												value: !0
											},
											{
												type: "Twig.expression.type.parameter.end",
												value: ")",
												match: [")"],
												expression: !1
											}
										]
									},
									{
										type: "Twig.expression.type.operator.binary",
										value: "and",
										precidence: 13,
										associativity: "leftToRight",
										operator: "and"
									}
								],
								position: {
									start: 1958,
									end: 2054
								},
								output: [{
									type: "raw",
									value: "aria-disabled=\"true\"",
									position: {
										start: 2054,
										end: 2074
									}
								}]
							},
							position: {
								open: {
									start: 1958,
									end: 2054
								},
								close: {
									start: 2074,
									end: 2224
								}
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.elseif",
								stack: [
									{
										type: "Twig.expression.type.variable",
										value: "attributes",
										match: ["attributes"]
									},
									{
										type: "Twig.expression.type.key.brackets",
										stack: [{
											type: "Twig.expression.type.string",
											value: "aria-disabled"
										}]
									},
									{
										type: "Twig.expression.type.test",
										filter: "defined"
									},
									{
										type: "Twig.expression.type.variable",
										value: "attributes",
										match: ["attributes"]
									},
									{
										type: "Twig.expression.type.key.brackets",
										stack: [{
											type: "Twig.expression.type.string",
											value: "aria-disabled"
										}]
									},
									{
										type: "Twig.expression.type.test",
										filter: "same as",
										modifier: "not",
										params: [
											{
												type: "Twig.expression.type.parameter.start",
												value: "(",
												match: ["("]
											},
											{
												type: "Twig.expression.type.bool",
												value: !1
											},
											{
												type: "Twig.expression.type.parameter.end",
												value: ")",
												match: [")"],
												expression: !1
											}
										]
									},
									{
										type: "Twig.expression.type.operator.binary",
										value: "and",
										precidence: 13,
										associativity: "leftToRight",
										operator: "and"
									},
									{
										type: "Twig.expression.type.variable",
										value: "attributes",
										match: ["attributes"]
									},
									{
										type: "Twig.expression.type.key.brackets",
										stack: [{
											type: "Twig.expression.type.string",
											value: "aria-disabled"
										}]
									},
									{
										type: "Twig.expression.type.test",
										filter: "empty",
										modifier: "not"
									},
									{
										type: "Twig.expression.type.operator.binary",
										value: "and",
										precidence: 13,
										associativity: "leftToRight",
										operator: "and"
									}
								],
								position: {
									start: 2074,
									end: 2224
								},
								output: [
									{
										type: "raw",
										value: "aria-disabled=\"",
										position: {
											start: 2224,
											end: 2239
										}
									},
									{
										type: "output",
										position: {
											start: 2239,
											end: 2287
										},
										stack: [
											{
												type: "Twig.expression.type.variable",
												value: "attributes",
												match: ["attributes"],
												position: {
													start: 2239,
													end: 2287
												}
											},
											{
												type: "Twig.expression.type.key.brackets",
												position: {
													start: 2239,
													end: 2287
												},
												stack: [{
													type: "Twig.expression.type.string",
													value: "aria-disabled"
												}]
											},
											{
												type: "Twig.expression.type.filter",
												value: "escape",
												match: ["|escape", "escape"],
												position: {
													start: 2239,
													end: 2287
												},
												params: [
													{
														type: "Twig.expression.type.parameter.start",
														value: "(",
														match: ["("],
														position: {
															start: 2239,
															end: 2287
														}
													},
													{
														type: "Twig.expression.type.string",
														value: "html",
														position: {
															start: 2239,
															end: 2287
														}
													},
													{
														type: "Twig.expression.type.parameter.end",
														value: ")",
														match: [")"],
														position: {
															start: 2239,
															end: 2287
														},
														expression: !1
													}
												]
											}
										]
									},
									{
										type: "raw",
										value: "\"",
										position: {
											start: 2287,
											end: 2288
										}
									}
								]
							},
							position: {
								open: {
									start: 2074,
									end: 2224
								},
								close: {
									start: 2288,
									end: 2299
								}
							}
						},
						{
							type: "raw",
							value: "    ",
							position: {
								start: 2300,
								end: 2304
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [
									{
										type: "Twig.expression.type.variable",
										value: "attributes",
										match: ["attributes"]
									},
									{
										type: "Twig.expression.type.key.period",
										key: "tabindex"
									},
									{
										type: "Twig.expression.type.test",
										filter: "defined"
									}
								],
								position: {
									start: 2304,
									end: 2343
								},
								output: [
									{
										type: "raw",
										value: "tabindex=\"",
										position: {
											start: 2343,
											end: 2353
										}
									},
									{
										type: "output",
										position: {
											start: 2353,
											end: 2393
										},
										stack: [
											{
												type: "Twig.expression.type.variable",
												value: "attributes",
												match: ["attributes"],
												position: {
													start: 2353,
													end: 2393
												}
											},
											{
												type: "Twig.expression.type.key.period",
												position: {
													start: 2353,
													end: 2393
												},
												key: "tabindex"
											},
											{
												type: "Twig.expression.type.filter",
												value: "escape",
												match: ["|escape", "escape"],
												position: {
													start: 2353,
													end: 2393
												},
												params: [
													{
														type: "Twig.expression.type.parameter.start",
														value: "(",
														match: ["("],
														position: {
															start: 2353,
															end: 2393
														}
													},
													{
														type: "Twig.expression.type.string",
														value: "html",
														position: {
															start: 2353,
															end: 2393
														}
													},
													{
														type: "Twig.expression.type.parameter.end",
														value: ")",
														match: [")"],
														position: {
															start: 2353,
															end: 2393
														},
														expression: !1
													}
												]
											}
										]
									},
									{
										type: "raw",
										value: "\"",
										position: {
											start: 2393,
											end: 2394
										}
									}
								]
							},
							position: {
								open: {
									start: 2304,
									end: 2343
								},
								close: {
									start: 2394,
									end: 2405
								}
							}
						},
						{
							type: "raw",
							value: "  ",
							position: {
								start: 2406,
								end: 2408
							}
						}
					]
				},
				position: {
					open: {
						start: 1907,
						end: 1953
					},
					close: {
						start: 2408,
						end: 2419
					}
				}
			},
			{
				type: "raw",
				value: "  ",
				position: {
					start: 2420,
					end: 2422
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.for",
					keyVar: "name",
					valueVar: "value",
					expression: [{
						type: "Twig.expression.type.variable",
						value: "attributes",
						match: ["attributes"]
					}],
					position: {
						start: 2422,
						end: 2457
					},
					output: [
						{
							type: "raw",
							value: "    ",
							position: {
								start: 2458,
								end: 2462
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [
									{
										type: "Twig.expression.type.variable",
										value: "value",
										match: ["value"]
									},
									{
										type: "Twig.expression.type.test",
										filter: "null",
										modifier: "not"
									},
									{
										type: "Twig.expression.type.variable",
										value: "name",
										match: ["name"]
									},
									{
										type: "Twig.expression.type.array.start",
										value: "[",
										match: ["["]
									},
									{
										type: "Twig.expression.type.string",
										value: "aria-label"
									},
									{ type: "Twig.expression.type.comma" },
									{
										type: "Twig.expression.type.string",
										value: "aria-busy"
									},
									{ type: "Twig.expression.type.comma" },
									{
										type: "Twig.expression.type.string",
										value: "aria-disabled"
									},
									{ type: "Twig.expression.type.comma" },
									{
										type: "Twig.expression.type.string",
										value: "tabindex"
									},
									{
										type: "Twig.expression.type.array.end",
										value: "]",
										match: ["]"]
									},
									{
										type: "Twig.expression.type.operator.binary",
										value: "not in",
										precidence: 8,
										associativity: "leftToRight",
										operator: "not in"
									},
									{
										type: "Twig.expression.type.operator.binary",
										value: "and",
										precidence: 13,
										associativity: "leftToRight",
										operator: "and"
									},
									{
										type: "Twig.expression.type.subexpression.end",
										value: ")",
										match: [")"],
										expression: !0,
										params: [
											{
												type: "Twig.expression.type.variable",
												value: "name",
												match: ["name"]
											},
											{
												type: "Twig.expression.type.array.start",
												value: "[",
												match: ["["]
											},
											{
												type: "Twig.expression.type.string",
												value: "id"
											},
											{ type: "Twig.expression.type.comma" },
											{
												type: "Twig.expression.type.string",
												value: "title"
											},
											{ type: "Twig.expression.type.comma" },
											{
												type: "Twig.expression.type.string",
												value: "target"
											},
											{ type: "Twig.expression.type.comma" },
											{
												type: "Twig.expression.type.string",
												value: "rel"
											},
											{ type: "Twig.expression.type.comma" },
											{
												type: "Twig.expression.type.string",
												value: "download"
											},
											{ type: "Twig.expression.type.comma" },
											{
												type: "Twig.expression.type.string",
												value: "name"
											},
											{ type: "Twig.expression.type.comma" },
											{
												type: "Twig.expression.type.string",
												value: "value"
											},
											{ type: "Twig.expression.type.comma" },
											{
												type: "Twig.expression.type.string",
												value: "form"
											},
											{ type: "Twig.expression.type.comma" },
											{
												type: "Twig.expression.type.string",
												value: "lang"
											},
											{ type: "Twig.expression.type.comma" },
											{
												type: "Twig.expression.type.string",
												value: "dir"
											},
											{ type: "Twig.expression.type.comma" },
											{
												type: "Twig.expression.type.string",
												value: "role"
											},
											{
												type: "Twig.expression.type.array.end",
												value: "]",
												match: ["]"]
											},
											{
												type: "Twig.expression.type.operator.binary",
												value: "in",
												precidence: 8,
												associativity: "leftToRight",
												operator: "in"
											},
											{
												type: "Twig.expression.type.variable",
												value: "name",
												match: ["name"]
											},
											{
												type: "Twig.expression.type.string",
												value: "/^(aria|data)-[a-z0-9_.-]+$/"
											},
											{
												type: "Twig.expression.type.operator.binary",
												value: "matches",
												precidence: 8,
												associativity: "leftToRight",
												operator: "matches"
											},
											{
												type: "Twig.expression.type.operator.binary",
												value: "or",
												precidence: 14,
												associativity: "leftToRight",
												operator: "or"
											}
										]
									},
									{
										type: "Twig.expression.type.operator.binary",
										value: "and",
										precidence: 13,
										associativity: "leftToRight",
										operator: "and"
									}
								],
								position: {
									start: 2462,
									end: 2715
								},
								output: [
									{
										type: "raw",
										value: "      ",
										position: {
											start: 2716,
											end: 2722
										}
									},
									{
										type: "output",
										position: {
											start: 2722,
											end: 2732
										},
										stack: [{
											type: "Twig.expression.type.variable",
											value: "name",
											match: ["name"],
											position: {
												start: 2722,
												end: 2732
											}
										}]
									},
									{
										type: "raw",
										value: "=\"",
										position: {
											start: 2732,
											end: 2734
										}
									},
									{
										type: "output",
										position: {
											start: 2734,
											end: 2760
										},
										stack: [{
											type: "Twig.expression.type.variable",
											value: "value",
											match: ["value"],
											position: {
												start: 2734,
												end: 2760
											}
										}, {
											type: "Twig.expression.type.filter",
											value: "escape",
											match: ["|escape", "escape"],
											position: {
												start: 2734,
												end: 2760
											},
											params: [
												{
													type: "Twig.expression.type.parameter.start",
													value: "(",
													match: ["("],
													position: {
														start: 2734,
														end: 2760
													}
												},
												{
													type: "Twig.expression.type.string",
													value: "html",
													position: {
														start: 2734,
														end: 2760
													}
												},
												{
													type: "Twig.expression.type.parameter.end",
													value: ")",
													match: [")"],
													position: {
														start: 2734,
														end: 2760
													},
													expression: !1
												}
											]
										}]
									},
									{
										type: "raw",
										value: "\"\n    ",
										position: {
											start: 2760,
											end: 2766
										}
									}
								]
							},
							position: {
								open: {
									start: 2462,
									end: 2715
								},
								close: {
									start: 2766,
									end: 2777
								}
							}
						},
						{
							type: "raw",
							value: "  ",
							position: {
								start: 2778,
								end: 2780
							}
						}
					]
				},
				position: {
					open: {
						start: 2422,
						end: 2457
					},
					close: {
						start: 2780,
						end: 2792
					}
				}
			},
			{
				type: "raw",
				value: ">\n  ",
				position: {
					start: 2793,
					end: 2797
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "iconLeftHtml",
						match: ["iconLeftHtml"]
					}],
					position: {
						start: 2797,
						end: 2818
					},
					output: [{
						type: "output",
						position: {
							start: 2818,
							end: 2840
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "iconLeftHtml",
							match: ["iconLeftHtml"],
							position: {
								start: 2818,
								end: 2840
							}
						}, {
							type: "Twig.expression.type.filter",
							value: "raw",
							match: ["|raw", "raw"],
							position: {
								start: 2818,
								end: 2840
							}
						}]
					}]
				},
				position: {
					open: {
						start: 2797,
						end: 2818
					},
					close: {
						start: 2840,
						end: 2851
					}
				}
			},
			{
				type: "raw",
				value: "  ",
				position: {
					start: 2852,
					end: 2854
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "iconLeftTrustedHtml",
							match: ["iconLeftTrustedHtml"]
						},
						{
							type: "Twig.expression.type.variable",
							value: "iconLeftHtml",
							match: ["iconLeftHtml"]
						},
						{
							type: "Twig.expression.type.operator.unary",
							value: "not",
							precidence: 3,
							associativity: "rightToLeft",
							operator: "not"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 2854,
						end: 2903
					},
					output: [
						{
							type: "raw",
							value: "<span class=\"cui-btn--icon\">",
							position: {
								start: 2903,
								end: 2931
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [{
									type: "Twig.expression.type.variable",
									value: "iconLeftTrustedHtml",
									match: ["iconLeftTrustedHtml"]
								}],
								position: {
									start: 2931,
									end: 2959
								},
								output: [{
									type: "output",
									position: {
										start: 2959,
										end: 2988
									},
									stack: [{
										type: "Twig.expression.type.variable",
										value: "iconLeftTrustedHtml",
										match: ["iconLeftTrustedHtml"],
										position: {
											start: 2959,
											end: 2988
										}
									}, {
										type: "Twig.expression.type.filter",
										value: "raw",
										match: ["|raw", "raw"],
										position: {
											start: 2959,
											end: 2988
										}
									}]
								}]
							},
							position: {
								open: {
									start: 2931,
									end: 2959
								},
								close: {
									start: 2988,
									end: 2998
								}
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.else",
								match: ["else"],
								position: {
									start: 2988,
									end: 2998
								},
								output: [{
									type: "output",
									position: {
										start: 2998,
										end: 3027
									},
									stack: [{
										type: "Twig.expression.type.variable",
										value: "iconLeft",
										match: ["iconLeft"],
										position: {
											start: 2998,
											end: 3027
										}
									}, {
										type: "Twig.expression.type.filter",
										value: "escape",
										match: ["|escape", "escape"],
										position: {
											start: 2998,
											end: 3027
										},
										params: [
											{
												type: "Twig.expression.type.parameter.start",
												value: "(",
												match: ["("],
												position: {
													start: 2998,
													end: 3027
												}
											},
											{
												type: "Twig.expression.type.string",
												value: "html",
												position: {
													start: 2998,
													end: 3027
												}
											},
											{
												type: "Twig.expression.type.parameter.end",
												value: ")",
												match: [")"],
												position: {
													start: 2998,
													end: 3027
												},
												expression: !1
											}
										]
									}]
								}]
							},
							position: {
								open: {
									start: 2988,
									end: 2998
								},
								close: {
									start: 3027,
									end: 3038
								}
							}
						},
						{
							type: "raw",
							value: "</span>",
							position: {
								start: 3038,
								end: 3045
							}
						}
					]
				},
				position: {
					open: {
						start: 2854,
						end: 2903
					},
					close: {
						start: 3045,
						end: 3056
					}
				}
			},
			{
				type: "raw",
				value: "  ",
				position: {
					start: 3057,
					end: 3059
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "iconOnly",
						match: ["iconOnly"]
					}, {
						type: "Twig.expression.type.operator.unary",
						value: "not",
						precidence: 3,
						associativity: "rightToLeft",
						operator: "not"
					}],
					position: {
						start: 3059,
						end: 3080
					},
					output: [{
						type: "output",
						position: {
							start: 3080,
							end: 3118
						},
						stack: [
							{
								type: "Twig.expression.type.variable",
								value: "label",
								match: ["label"],
								position: {
									start: 3080,
									end: 3118
								}
							},
							{
								type: "Twig.expression.type.filter",
								value: "default",
								match: ["|default", "default"],
								position: {
									start: 3080,
									end: 3118
								},
								params: [
									{
										type: "Twig.expression.type.parameter.start",
										value: "(",
										match: ["("],
										position: {
											start: 3080,
											end: 3118
										}
									},
									{
										type: "Twig.expression.type.string",
										value: "",
										position: {
											start: 3080,
											end: 3118
										}
									},
									{
										type: "Twig.expression.type.parameter.end",
										value: ")",
										match: [")"],
										position: {
											start: 3080,
											end: 3118
										},
										expression: !1
									}
								]
							},
							{
								type: "Twig.expression.type.filter",
								value: "escape",
								match: ["|escape", "escape"],
								position: {
									start: 3080,
									end: 3118
								},
								params: [
									{
										type: "Twig.expression.type.parameter.start",
										value: "(",
										match: ["("],
										position: {
											start: 3080,
											end: 3118
										}
									},
									{
										type: "Twig.expression.type.string",
										value: "html",
										position: {
											start: 3080,
											end: 3118
										}
									},
									{
										type: "Twig.expression.type.parameter.end",
										value: ")",
										match: [")"],
										position: {
											start: 3080,
											end: 3118
										},
										expression: !1
									}
								]
							}
						]
					}]
				},
				position: {
					open: {
						start: 3059,
						end: 3080
					},
					close: {
						start: 3118,
						end: 3129
					}
				}
			},
			{
				type: "raw",
				value: "  ",
				position: {
					start: 3130,
					end: 3132
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "iconRightHtml",
						match: ["iconRightHtml"]
					}],
					position: {
						start: 3132,
						end: 3154
					},
					output: [{
						type: "output",
						position: {
							start: 3154,
							end: 3177
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "iconRightHtml",
							match: ["iconRightHtml"],
							position: {
								start: 3154,
								end: 3177
							}
						}, {
							type: "Twig.expression.type.filter",
							value: "raw",
							match: ["|raw", "raw"],
							position: {
								start: 3154,
								end: 3177
							}
						}]
					}]
				},
				position: {
					open: {
						start: 3132,
						end: 3154
					},
					close: {
						start: 3177,
						end: 3188
					}
				}
			},
			{
				type: "raw",
				value: "  ",
				position: {
					start: 3189,
					end: 3191
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "iconRightTrustedHtml",
							match: ["iconRightTrustedHtml"]
						},
						{
							type: "Twig.expression.type.variable",
							value: "iconRightHtml",
							match: ["iconRightHtml"]
						},
						{
							type: "Twig.expression.type.operator.unary",
							value: "not",
							precidence: 3,
							associativity: "rightToLeft",
							operator: "not"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 3191,
						end: 3242
					},
					output: [
						{
							type: "raw",
							value: "<span class=\"cui-btn--icon\">",
							position: {
								start: 3242,
								end: 3270
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [{
									type: "Twig.expression.type.variable",
									value: "iconRightTrustedHtml",
									match: ["iconRightTrustedHtml"]
								}],
								position: {
									start: 3270,
									end: 3299
								},
								output: [{
									type: "output",
									position: {
										start: 3299,
										end: 3329
									},
									stack: [{
										type: "Twig.expression.type.variable",
										value: "iconRightTrustedHtml",
										match: ["iconRightTrustedHtml"],
										position: {
											start: 3299,
											end: 3329
										}
									}, {
										type: "Twig.expression.type.filter",
										value: "raw",
										match: ["|raw", "raw"],
										position: {
											start: 3299,
											end: 3329
										}
									}]
								}]
							},
							position: {
								open: {
									start: 3270,
									end: 3299
								},
								close: {
									start: 3329,
									end: 3339
								}
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.else",
								match: ["else"],
								position: {
									start: 3329,
									end: 3339
								},
								output: [{
									type: "output",
									position: {
										start: 3339,
										end: 3369
									},
									stack: [{
										type: "Twig.expression.type.variable",
										value: "iconRight",
										match: ["iconRight"],
										position: {
											start: 3339,
											end: 3369
										}
									}, {
										type: "Twig.expression.type.filter",
										value: "escape",
										match: ["|escape", "escape"],
										position: {
											start: 3339,
											end: 3369
										},
										params: [
											{
												type: "Twig.expression.type.parameter.start",
												value: "(",
												match: ["("],
												position: {
													start: 3339,
													end: 3369
												}
											},
											{
												type: "Twig.expression.type.string",
												value: "html",
												position: {
													start: 3339,
													end: 3369
												}
											},
											{
												type: "Twig.expression.type.parameter.end",
												value: ")",
												match: [")"],
												position: {
													start: 3339,
													end: 3369
												},
												expression: !1
											}
										]
									}]
								}]
							},
							position: {
								open: {
									start: 3329,
									end: 3339
								},
								close: {
									start: 3369,
									end: 3380
								}
							}
						},
						{
							type: "raw",
							value: "</span>",
							position: {
								start: 3380,
								end: 3387
							}
						}
					]
				},
				position: {
					open: {
						start: 3191,
						end: 3242
					},
					close: {
						start: 3387,
						end: 3398
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "href",
						match: ["href"]
					}, {
						type: "Twig.expression.type.test",
						filter: "defined"
					}],
					position: {
						start: 3399,
						end: 3423
					},
					output: [{
						type: "raw",
						value: "</a>",
						position: {
							start: 3423,
							end: 3427
						}
					}]
				},
				position: {
					open: {
						start: 3399,
						end: 3423
					},
					close: {
						start: 3427,
						end: 3437
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.else",
					match: ["else"],
					position: {
						start: 3427,
						end: 3437
					},
					output: [{
						type: "raw",
						value: "</button>",
						position: {
							start: 3437,
							end: 3446
						}
					}]
				},
				position: {
					open: {
						start: 3427,
						end: 3437
					},
					close: {
						start: 3446,
						end: 3457
					}
				}
			}
		],
		precompiled: !0
	});
	t.options.allowInlineIncludes = !0;
	try {
		let n = e.defaultAttributes ? e.defaultAttributes : [];
		return Array.isArray(n) || (n = Object.entries(n)), Z(t.render({
			attributes: new F(n),
			...e
		}));
	} catch (e) {
		return Z("An error occurred whilst rendering /Users/silviacremascoli/Development/Repositories/core-ui-library/src/twig/Button/Button.twig: " + e.toString());
	}
};
X(P.default), P.default.cache(!1);
var Q = (e) => e, Ot = (e = {}) => {
	let t = (0, P.twig)({
		id: "/Users/silviacremascoli/Development/Repositories/core-ui-library/src/twig/Icon/Icon.twig",
		data: [
			{
				type: "raw",
				value: "\n",
				position: {
					start: 36,
					end: 37
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "iconClass",
					expression: [
						{
							type: "Twig.expression.type.string",
							value: "cui-icon cui-icon--"
						},
						{
							type: "Twig.expression.type.subexpression.end",
							value: ")",
							match: [")"],
							expression: !0,
							params: [{
								type: "Twig.expression.type.variable",
								value: "size",
								match: ["size"]
							}, {
								type: "Twig.expression.type.filter",
								value: "default",
								match: ["|default", "default"],
								params: [
									{
										type: "Twig.expression.type.parameter.start",
										value: "(",
										match: ["("]
									},
									{
										type: "Twig.expression.type.string",
										value: "md"
									},
									{
										type: "Twig.expression.type.parameter.end",
										value: ")",
										match: [")"],
										expression: !1
									}
								]
							}]
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "~",
							precidence: 6,
							associativity: "leftToRight",
							operator: "~"
						}
					],
					position: {
						start: 37,
						end: 103
					}
				},
				position: {
					start: 37,
					end: 103
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "color",
						match: ["color"]
					}, {
						type: "Twig.expression.type.test",
						filter: "defined"
					}],
					position: {
						start: 104,
						end: 129
					},
					output: [{
						type: "raw",
						value: "  ",
						position: {
							start: 130,
							end: 132
						}
					}, {
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "iconClass",
							expression: [
								{
									type: "Twig.expression.type.variable",
									value: "iconClass",
									match: ["iconClass"]
								},
								{
									type: "Twig.expression.type.string",
									value: " cui-icon--color-"
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								},
								{
									type: "Twig.expression.type.variable",
									value: "color",
									match: ["color"]
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								}
							],
							position: {
								start: 132,
								end: 193
							}
						},
						position: {
							start: 132,
							end: 193
						}
					}]
				},
				position: {
					open: {
						start: 104,
						end: 129
					},
					close: {
						start: 194,
						end: 205
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "asLink",
						match: ["asLink"]
					}],
					position: {
						start: 206,
						end: 221
					},
					output: [{
						type: "raw",
						value: "  ",
						position: {
							start: 222,
							end: 224
						}
					}, {
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "iconClass",
							expression: [
								{
									type: "Twig.expression.type.variable",
									value: "iconClass",
									match: ["iconClass"]
								},
								{
									type: "Twig.expression.type.string",
									value: " cui-icon--link"
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								}
							],
							position: {
								start: 224,
								end: 275
							}
						},
						position: {
							start: 224,
							end: 275
						}
					}]
				},
				position: {
					open: {
						start: 206,
						end: 221
					},
					close: {
						start: 276,
						end: 287
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "className",
						match: ["className"]
					}, {
						type: "Twig.expression.type.test",
						filter: "defined"
					}],
					position: {
						start: 288,
						end: 317
					},
					output: [{
						type: "raw",
						value: "  ",
						position: {
							start: 318,
							end: 320
						}
					}, {
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "iconClass",
							expression: [
								{
									type: "Twig.expression.type.variable",
									value: "iconClass",
									match: ["iconClass"]
								},
								{
									type: "Twig.expression.type.string",
									value: " "
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								},
								{
									type: "Twig.expression.type.variable",
									value: "className",
									match: ["className"]
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								}
							],
							position: {
								start: 320,
								end: 369
							}
						},
						position: {
							start: 320,
							end: 369
						}
					}]
				},
				position: {
					open: {
						start: 288,
						end: 317
					},
					close: {
						start: 370,
						end: 381
					}
				}
			},
			{
				type: "raw",
				value: "\n",
				position: {
					start: 382,
					end: 383
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "asLink",
						match: ["asLink"]
					}],
					position: {
						start: 383,
						end: 398
					},
					output: [
						{
							type: "raw",
							value: "<a class=\"",
							position: {
								start: 399,
								end: 409
							}
						},
						{
							type: "output",
							position: {
								start: 409,
								end: 424
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "iconClass",
								match: ["iconClass"],
								position: {
									start: 409,
									end: 424
								}
							}]
						},
						{
							type: "raw",
							value: "\" href=\"",
							position: {
								start: 424,
								end: 432
							}
						},
						{
							type: "output",
							position: {
								start: 432,
								end: 470
							},
							stack: [
								{
									type: "Twig.expression.type.variable",
									value: "href",
									match: ["href"],
									position: {
										start: 432,
										end: 470
									}
								},
								{
									type: "Twig.expression.type.filter",
									value: "default",
									match: ["|default", "default"],
									position: {
										start: 432,
										end: 470
									},
									params: [
										{
											type: "Twig.expression.type.parameter.start",
											value: "(",
											match: ["("],
											position: {
												start: 432,
												end: 470
											}
										},
										{
											type: "Twig.expression.type.string",
											value: "#",
											position: {
												start: 432,
												end: 470
											}
										},
										{
											type: "Twig.expression.type.parameter.end",
											value: ")",
											match: [")"],
											position: {
												start: 432,
												end: 470
											},
											expression: !1
										}
									]
								},
								{
									type: "Twig.expression.type.filter",
									value: "escape",
									match: ["|escape", "escape"],
									position: {
										start: 432,
										end: 470
									},
									params: [
										{
											type: "Twig.expression.type.parameter.start",
											value: "(",
											match: ["("],
											position: {
												start: 432,
												end: 470
											}
										},
										{
											type: "Twig.expression.type.string",
											value: "html",
											position: {
												start: 432,
												end: 470
											}
										},
										{
											type: "Twig.expression.type.parameter.end",
											value: ")",
											match: [")"],
											position: {
												start: 432,
												end: 470
											},
											expression: !1
										}
									]
								}
							]
						},
						{
							type: "raw",
							value: "\" target=\"",
							position: {
								start: 470,
								end: 480
							}
						},
						{
							type: "output",
							position: {
								start: 480,
								end: 525
							},
							stack: [
								{
									type: "Twig.expression.type.variable",
									value: "target",
									match: ["target"],
									position: {
										start: 480,
										end: 525
									}
								},
								{
									type: "Twig.expression.type.filter",
									value: "default",
									match: ["|default", "default"],
									position: {
										start: 480,
										end: 525
									},
									params: [
										{
											type: "Twig.expression.type.parameter.start",
											value: "(",
											match: ["("],
											position: {
												start: 480,
												end: 525
											}
										},
										{
											type: "Twig.expression.type.string",
											value: "_blank",
											position: {
												start: 480,
												end: 525
											}
										},
										{
											type: "Twig.expression.type.parameter.end",
											value: ")",
											match: [")"],
											position: {
												start: 480,
												end: 525
											},
											expression: !1
										}
									]
								},
								{
									type: "Twig.expression.type.filter",
									value: "escape",
									match: ["|escape", "escape"],
									position: {
										start: 480,
										end: 525
									},
									params: [
										{
											type: "Twig.expression.type.parameter.start",
											value: "(",
											match: ["("],
											position: {
												start: 480,
												end: 525
											}
										},
										{
											type: "Twig.expression.type.string",
											value: "html",
											position: {
												start: 480,
												end: 525
											}
										},
										{
											type: "Twig.expression.type.parameter.end",
											value: ")",
											match: [")"],
											position: {
												start: 480,
												end: 525
											},
											expression: !1
										}
									]
								}
							]
						},
						{
							type: "raw",
							value: "\" rel=\"",
							position: {
								start: 525,
								end: 532
							}
						},
						{
							type: "output",
							position: {
								start: 532,
								end: 587
							},
							stack: [
								{
									type: "Twig.expression.type.variable",
									value: "rel",
									match: ["rel"],
									position: {
										start: 532,
										end: 587
									}
								},
								{
									type: "Twig.expression.type.filter",
									value: "default",
									match: ["|default", "default"],
									position: {
										start: 532,
										end: 587
									},
									params: [
										{
											type: "Twig.expression.type.parameter.start",
											value: "(",
											match: ["("],
											position: {
												start: 532,
												end: 587
											}
										},
										{
											type: "Twig.expression.type.string",
											value: "noopener noreferrer",
											position: {
												start: 532,
												end: 587
											}
										},
										{
											type: "Twig.expression.type.parameter.end",
											value: ")",
											match: [")"],
											position: {
												start: 532,
												end: 587
											},
											expression: !1
										}
									]
								},
								{
									type: "Twig.expression.type.filter",
									value: "escape",
									match: ["|escape", "escape"],
									position: {
										start: 532,
										end: 587
									},
									params: [
										{
											type: "Twig.expression.type.parameter.start",
											value: "(",
											match: ["("],
											position: {
												start: 532,
												end: 587
											}
										},
										{
											type: "Twig.expression.type.string",
											value: "html",
											position: {
												start: 532,
												end: 587
											}
										},
										{
											type: "Twig.expression.type.parameter.end",
											value: ")",
											match: [")"],
											position: {
												start: 532,
												end: 587
											},
											expression: !1
										}
									]
								}
							]
						},
						{
							type: "raw",
							value: "\"",
							position: {
								start: 587,
								end: 588
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [{
									type: "Twig.expression.type.variable",
									value: "ariaLabel",
									match: ["ariaLabel"]
								}, {
									type: "Twig.expression.type.test",
									filter: "defined"
								}],
								position: {
									start: 588,
									end: 617
								},
								output: [
									{
										type: "raw",
										value: " aria-label=\"",
										position: {
											start: 617,
											end: 630
										}
									},
									{
										type: "output",
										position: {
											start: 630,
											end: 660
										},
										stack: [{
											type: "Twig.expression.type.variable",
											value: "ariaLabel",
											match: ["ariaLabel"],
											position: {
												start: 630,
												end: 660
											}
										}, {
											type: "Twig.expression.type.filter",
											value: "escape",
											match: ["|escape", "escape"],
											position: {
												start: 630,
												end: 660
											},
											params: [
												{
													type: "Twig.expression.type.parameter.start",
													value: "(",
													match: ["("],
													position: {
														start: 630,
														end: 660
													}
												},
												{
													type: "Twig.expression.type.string",
													value: "html",
													position: {
														start: 630,
														end: 660
													}
												},
												{
													type: "Twig.expression.type.parameter.end",
													value: ")",
													match: [")"],
													position: {
														start: 630,
														end: 660
													},
													expression: !1
												}
											]
										}]
									},
									{
										type: "raw",
										value: "\"",
										position: {
											start: 660,
											end: 661
										}
									}
								]
							},
							position: {
								open: {
									start: 588,
									end: 617
								},
								close: {
									start: 661,
									end: 672
								}
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [
									{
										type: "Twig.expression.type.variable",
										value: "ariaHidden",
										match: ["ariaHidden"]
									},
									{
										type: "Twig.expression.type.test",
										filter: "defined"
									},
									{
										type: "Twig.expression.type.variable",
										value: "ariaHidden",
										match: ["ariaHidden"]
									},
									{
										type: "Twig.expression.type.operator.binary",
										value: "and",
										precidence: 13,
										associativity: "leftToRight",
										operator: "and"
									}
								],
								position: {
									start: 672,
									end: 717
								},
								output: [{
									type: "raw",
									value: " aria-hidden=\"true\"",
									position: {
										start: 717,
										end: 736
									}
								}]
							},
							position: {
								open: {
									start: 672,
									end: 717
								},
								close: {
									start: 736,
									end: 747
								}
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [
									{
										type: "Twig.expression.type.variable",
										value: "asLink",
										match: ["asLink"]
									},
									{
										type: "Twig.expression.type.variable",
										value: "ariaLabel",
										match: ["ariaLabel"]
									},
									{
										type: "Twig.expression.type.operator.unary",
										value: "not",
										precidence: 3,
										associativity: "rightToLeft",
										operator: "not"
									},
									{
										type: "Twig.expression.type.operator.binary",
										value: "and",
										precidence: 13,
										associativity: "leftToRight",
										operator: "and"
									}
								],
								position: {
									start: 747,
									end: 780
								},
								output: [{
									type: "raw",
									value: " role=\"img\"",
									position: {
										start: 780,
										end: 791
									}
								}]
							},
							position: {
								open: {
									start: 747,
									end: 780
								},
								close: {
									start: 791,
									end: 802
								}
							}
						},
						{
							type: "raw",
							value: ">\n",
							position: {
								start: 802,
								end: 804
							}
						}
					]
				},
				position: {
					open: {
						start: 383,
						end: 398
					},
					close: {
						start: 804,
						end: 814
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.else",
					match: ["else"],
					position: {
						start: 804,
						end: 814
					},
					output: [
						{
							type: "raw",
							value: "<span class=\"",
							position: {
								start: 815,
								end: 828
							}
						},
						{
							type: "output",
							position: {
								start: 828,
								end: 843
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "iconClass",
								match: ["iconClass"],
								position: {
									start: 828,
									end: 843
								}
							}]
						},
						{
							type: "raw",
							value: "\"",
							position: {
								start: 843,
								end: 844
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [{
									type: "Twig.expression.type.variable",
									value: "ariaLabel",
									match: ["ariaLabel"]
								}, {
									type: "Twig.expression.type.test",
									filter: "defined"
								}],
								position: {
									start: 844,
									end: 873
								},
								output: [
									{
										type: "raw",
										value: " aria-label=\"",
										position: {
											start: 873,
											end: 886
										}
									},
									{
										type: "output",
										position: {
											start: 886,
											end: 916
										},
										stack: [{
											type: "Twig.expression.type.variable",
											value: "ariaLabel",
											match: ["ariaLabel"],
											position: {
												start: 886,
												end: 916
											}
										}, {
											type: "Twig.expression.type.filter",
											value: "escape",
											match: ["|escape", "escape"],
											position: {
												start: 886,
												end: 916
											},
											params: [
												{
													type: "Twig.expression.type.parameter.start",
													value: "(",
													match: ["("],
													position: {
														start: 886,
														end: 916
													}
												},
												{
													type: "Twig.expression.type.string",
													value: "html",
													position: {
														start: 886,
														end: 916
													}
												},
												{
													type: "Twig.expression.type.parameter.end",
													value: ")",
													match: [")"],
													position: {
														start: 886,
														end: 916
													},
													expression: !1
												}
											]
										}]
									},
									{
										type: "raw",
										value: "\"",
										position: {
											start: 916,
											end: 917
										}
									}
								]
							},
							position: {
								open: {
									start: 844,
									end: 873
								},
								close: {
									start: 917,
									end: 928
								}
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [
									{
										type: "Twig.expression.type.variable",
										value: "ariaHidden",
										match: ["ariaHidden"]
									},
									{
										type: "Twig.expression.type.test",
										filter: "defined"
									},
									{
										type: "Twig.expression.type.variable",
										value: "ariaHidden",
										match: ["ariaHidden"]
									},
									{
										type: "Twig.expression.type.operator.binary",
										value: "and",
										precidence: 13,
										associativity: "leftToRight",
										operator: "and"
									}
								],
								position: {
									start: 928,
									end: 973
								},
								output: [{
									type: "raw",
									value: " aria-hidden=\"true\"",
									position: {
										start: 973,
										end: 992
									}
								}]
							},
							position: {
								open: {
									start: 928,
									end: 973
								},
								close: {
									start: 992,
									end: 1003
								}
							}
						},
						{
							type: "raw",
							value: ">\n",
							position: {
								start: 1003,
								end: 1005
							}
						}
					]
				},
				position: {
					open: {
						start: 804,
						end: 814
					},
					close: {
						start: 1005,
						end: 1016
					}
				}
			},
			{
				type: "raw",
				value: "  ",
				position: {
					start: 1017,
					end: 1019
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "icon",
							match: ["icon"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.variable",
							value: "icon",
							match: ["icon"]
						},
						{
							type: "Twig.expression.type.subexpression.end",
							value: ")",
							match: [")"],
							expression: !0,
							params: [{
								type: "Twig.expression.type.string",
								value: "<svg"
							}]
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "starts with",
							precidence: 8,
							associativity: "leftToRight",
							operator: "starts with"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 1019,
						end: 1072
					},
					output: [
						{
							type: "raw",
							value: "    ",
							position: {
								start: 1073,
								end: 1077
							}
						},
						{
							type: "output",
							position: {
								start: 1077,
								end: 1091
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "icon",
								match: ["icon"],
								position: {
									start: 1077,
									end: 1091
								}
							}, {
								type: "Twig.expression.type.filter",
								value: "raw",
								match: ["|raw", "raw"],
								position: {
									start: 1077,
									end: 1091
								}
							}]
						},
						{
							type: "raw",
							value: "\n  ",
							position: {
								start: 1091,
								end: 1094
							}
						}
					]
				},
				position: {
					open: {
						start: 1019,
						end: 1072
					},
					close: {
						start: 1094,
						end: 1122
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.elseif",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "icon",
						match: ["icon"]
					}, {
						type: "Twig.expression.type.test",
						filter: "defined"
					}],
					position: {
						start: 1094,
						end: 1122
					},
					output: [
						{
							type: "raw",
							value: "    ",
							position: {
								start: 1123,
								end: 1127
							}
						},
						{
							type: "output",
							position: {
								start: 1127,
								end: 1152
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "icon",
								match: ["icon"],
								position: {
									start: 1127,
									end: 1152
								}
							}, {
								type: "Twig.expression.type.filter",
								value: "escape",
								match: ["|escape", "escape"],
								position: {
									start: 1127,
									end: 1152
								},
								params: [
									{
										type: "Twig.expression.type.parameter.start",
										value: "(",
										match: ["("],
										position: {
											start: 1127,
											end: 1152
										}
									},
									{
										type: "Twig.expression.type.string",
										value: "html",
										position: {
											start: 1127,
											end: 1152
										}
									},
									{
										type: "Twig.expression.type.parameter.end",
										value: ")",
										match: [")"],
										position: {
											start: 1127,
											end: 1152
										},
										expression: !1
									}
								]
							}]
						},
						{
							type: "raw",
							value: "\n  ",
							position: {
								start: 1152,
								end: 1155
							}
						}
					]
				},
				position: {
					open: {
						start: 1094,
						end: 1122
					},
					close: {
						start: 1155,
						end: 1166
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "asLink",
						match: ["asLink"]
					}],
					position: {
						start: 1167,
						end: 1182
					},
					output: [{
						type: "raw",
						value: "</a>",
						position: {
							start: 1182,
							end: 1186
						}
					}]
				},
				position: {
					open: {
						start: 1167,
						end: 1182
					},
					close: {
						start: 1186,
						end: 1196
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.else",
					match: ["else"],
					position: {
						start: 1186,
						end: 1196
					},
					output: [{
						type: "raw",
						value: "</span>",
						position: {
							start: 1196,
							end: 1203
						}
					}]
				},
				position: {
					open: {
						start: 1186,
						end: 1196
					},
					close: {
						start: 1203,
						end: 1214
					}
				}
			}
		],
		precompiled: !0
	});
	t.options.allowInlineIncludes = !0;
	try {
		let n = e.defaultAttributes ? e.defaultAttributes : [];
		return Array.isArray(n) || (n = Object.entries(n)), Q(t.render({
			attributes: new F(n),
			...e
		}));
	} catch (e) {
		return Q("An error occurred whilst rendering /Users/silviacremascoli/Development/Repositories/core-ui-library/src/twig/Icon/Icon.twig: " + e.toString());
	}
};
//#endregion
//#region src/twig/Icon/index.ts
function kt(e) {
	return Ot({
		...e,
		icon: t(e.icon) ?? e.icon,
		ariaHidden: e.ariaHidden,
		aria: e.aria
	});
}
function At(e) {
	return kt(e);
}
//#endregion
//#region src/twig/Button/index.ts
var jt = {
	small: "xs",
	medium: "sm",
	large: "md"
};
function Mt(e, t = "md") {
	return e ? kt({
		icon: e,
		size: t,
		ariaHidden: !0,
		className: "cui-btn--icon"
	}) : "";
}
function Nt(e) {
	return e.iconSize || e.size, Dt({
		...e,
		iconLeftHtml: e.iconLeft ? Mt(e.iconLeft, e.iconSize || jt[e.size || "medium"] || "md") : "",
		iconRightHtml: e.iconRight ? Mt(e.iconRight, e.iconSize || jt[e.size || "medium"] || "md") : ""
	});
}
function Pt(e) {
	return Nt(e);
}
X(P.default), P.default.cache(!1);
var $ = (e) => e, Ft = (e = {}) => {
	let t = (0, P.twig)({
		id: "/Users/silviacremascoli/Development/Repositories/core-ui-library/src/twig/Input/Input.twig",
		data: [
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "hasWrapper",
					expression: [
						{
							type: "Twig.expression.type.variable",
							value: "iconLeft",
							match: ["iconLeft"]
						},
						{
							type: "Twig.expression.type.variable",
							value: "iconRight",
							match: ["iconRight"]
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "or",
							precidence: 14,
							associativity: "leftToRight",
							operator: "or"
						},
						{
							type: "Twig.expression.type.variable",
							value: "clearable",
							match: ["clearable"]
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "or",
							precidence: 14,
							associativity: "leftToRight",
							operator: "or"
						},
						{
							type: "Twig.expression.type.variable",
							value: "fullWidth",
							match: ["fullWidth"]
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "or",
							precidence: 14,
							associativity: "leftToRight",
							operator: "or"
						}
					],
					position: {
						start: 0,
						end: 70
					}
				},
				position: {
					start: 0,
					end: 70
				}
			},
			{
				type: "raw",
				value: "\n",
				position: {
					start: 156,
					end: 157
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "inputId",
					expression: [{
						type: "Twig.expression.type.variable",
						value: "id",
						match: ["id"]
					}, {
						type: "Twig.expression.type.filter",
						value: "default",
						match: ["|default", "default"],
						params: [
							{
								type: "Twig.expression.type.parameter.start",
								value: "(",
								match: ["("]
							},
							{
								type: "Twig.expression.type.string",
								value: "cui-input-"
							},
							{
								type: "Twig.expression.type._function",
								fn: "random",
								params: [
									{
										type: "Twig.expression.type.parameter.start",
										value: "(",
										match: ["("]
									},
									{
										type: "Twig.expression.type.number",
										value: 999999999,
										match: ["999999999", null]
									},
									{
										type: "Twig.expression.type.parameter.end",
										value: ")",
										match: [")"],
										expression: !1
									}
								]
							},
							{
								type: "Twig.expression.type.operator.binary",
								value: "~",
								precidence: 6,
								associativity: "leftToRight",
								operator: "~"
							},
							{
								type: "Twig.expression.type.parameter.end",
								value: ")",
								match: [")"],
								expression: !1
							}
						]
					}],
					position: {
						start: 157,
						end: 221
					}
				},
				position: {
					start: 157,
					end: 221
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "errorId",
					expression: [
						{
							type: "Twig.expression.type.variable",
							value: "inputId",
							match: ["inputId"]
						},
						{
							type: "Twig.expression.type.string",
							value: "-error"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "~",
							precidence: 6,
							associativity: "leftToRight",
							operator: "~"
						}
					],
					position: {
						start: 222,
						end: 260
					}
				},
				position: {
					start: 222,
					end: 260
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "hasError",
					expression: [
						{
							type: "Twig.expression.type.variable",
							value: "variant",
							match: ["variant"]
						},
						{
							type: "Twig.expression.type.string",
							value: "error"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "==",
							precidence: 9,
							associativity: "leftToRight",
							operator: "=="
						},
						{
							type: "Twig.expression.type.variable",
							value: "errorMessage",
							match: ["errorMessage"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						},
						{
							type: "Twig.expression.type.variable",
							value: "errorMessage",
							match: ["errorMessage"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "empty",
							modifier: "not"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 261,
						end: 358
					}
				},
				position: {
					start: 261,
					end: 358
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "describedBy",
					expression: [{
						type: "Twig.expression.type.subexpression.end",
						value: ")",
						match: [")"],
						expression: !0,
						params: [
							{
								type: "Twig.expression.type.variable",
								value: "ariaDescribedBy",
								match: ["ariaDescribedBy"]
							},
							{
								type: "Twig.expression.type.filter",
								value: "default",
								match: ["|default", "default"],
								params: [
									{
										type: "Twig.expression.type.parameter.start",
										value: "(",
										match: ["("]
									},
									{
										type: "Twig.expression.type.string",
										value: ""
									},
									{
										type: "Twig.expression.type.parameter.end",
										value: ")",
										match: [")"],
										expression: !1
									}
								]
							},
							{
								type: "Twig.expression.type.subexpression.end",
								value: ")",
								match: [")"],
								expression: !0,
								params: [
									{
										type: "Twig.expression.type.variable",
										value: "hasError",
										match: ["hasError"]
									},
									{
										type: "Twig.expression.type.string",
										value: " "
									},
									{
										type: "Twig.expression.type.variable",
										value: "errorId",
										match: ["errorId"]
									},
									{
										type: "Twig.expression.type.operator.binary",
										value: "~",
										precidence: 6,
										associativity: "leftToRight",
										operator: "~"
									},
									{
										type: "Twig.expression.type.string",
										value: ""
									},
									{
										type: "Twig.expression.type.operator.binary",
										value: "?",
										precidence: 16,
										associativity: "rightToLeft",
										operator: "?"
									}
								]
							},
							{
								type: "Twig.expression.type.operator.binary",
								value: "~",
								precidence: 6,
								associativity: "leftToRight",
								operator: "~"
							}
						]
					}, {
						type: "Twig.expression.type.filter",
						value: "trim",
						match: ["|trim", "trim"]
					}],
					position: {
						start: 359,
						end: 451
					}
				},
				position: {
					start: 359,
					end: 451
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "inputClasses",
					expression: [{
						type: "Twig.expression.type.string",
						value: "cui-input"
					}],
					position: {
						start: 452,
						end: 488
					}
				},
				position: {
					start: 452,
					end: 488
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "variant",
							match: ["variant"]
						},
						{
							type: "Twig.expression.type.variable",
							value: "variant",
							match: ["variant"]
						},
						{
							type: "Twig.expression.type.string",
							value: "default"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "!=",
							precidence: 9,
							associativity: "leftToRight",
							operator: "!="
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 489,
						end: 530
					},
					output: [{
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "inputClasses",
							expression: [
								{
									type: "Twig.expression.type.variable",
									value: "inputClasses",
									match: ["inputClasses"]
								},
								{
									type: "Twig.expression.type.string",
									value: " cui-input--"
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								},
								{
									type: "Twig.expression.type.variable",
									value: "variant",
									match: ["variant"]
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								}
							],
							position: {
								start: 530,
								end: 594
							}
						},
						position: {
							start: 530,
							end: 594
						}
					}]
				},
				position: {
					open: {
						start: 489,
						end: 530
					},
					close: {
						start: 594,
						end: 605
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "size",
							match: ["size"]
						},
						{
							type: "Twig.expression.type.variable",
							value: "size",
							match: ["size"]
						},
						{
							type: "Twig.expression.type.string",
							value: "medium"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "!=",
							precidence: 9,
							associativity: "leftToRight",
							operator: "!="
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 606,
						end: 640
					},
					output: [{
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "inputClasses",
							expression: [
								{
									type: "Twig.expression.type.variable",
									value: "inputClasses",
									match: ["inputClasses"]
								},
								{
									type: "Twig.expression.type.string",
									value: " cui-input--"
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								},
								{
									type: "Twig.expression.type.variable",
									value: "size",
									match: ["size"]
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								}
							],
							position: {
								start: 640,
								end: 701
							}
						},
						position: {
							start: 640,
							end: 701
						}
					}]
				},
				position: {
					open: {
						start: 606,
						end: 640
					},
					close: {
						start: 701,
						end: 712
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "shape",
							match: ["shape"]
						},
						{
							type: "Twig.expression.type.string",
							value: "rounded"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "==",
							precidence: 9,
							associativity: "leftToRight",
							operator: "=="
						}
					],
					position: {
						start: 713,
						end: 740
					},
					output: [{
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "inputClasses",
							expression: [
								{
									type: "Twig.expression.type.variable",
									value: "inputClasses",
									match: ["inputClasses"]
								},
								{
									type: "Twig.expression.type.string",
									value: " cui-input--rounded"
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								}
							],
							position: {
								start: 740,
								end: 801
							}
						},
						position: {
							start: 740,
							end: 801
						}
					}]
				},
				position: {
					open: {
						start: 713,
						end: 740
					},
					close: {
						start: 801,
						end: 829
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.elseif",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "shape",
							match: ["shape"]
						},
						{
							type: "Twig.expression.type.string",
							value: "pill"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "==",
							precidence: 9,
							associativity: "leftToRight",
							operator: "=="
						}
					],
					position: {
						start: 801,
						end: 829
					},
					output: [{
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "inputClasses",
							expression: [
								{
									type: "Twig.expression.type.variable",
									value: "inputClasses",
									match: ["inputClasses"]
								},
								{
									type: "Twig.expression.type.string",
									value: " cui-input--pill"
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								}
							],
							position: {
								start: 829,
								end: 887
							}
						},
						position: {
							start: 829,
							end: 887
						}
					}]
				},
				position: {
					open: {
						start: 801,
						end: 829
					},
					close: {
						start: 887,
						end: 898
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "fullWidth",
							match: ["fullWidth"]
						},
						{
							type: "Twig.expression.type.variable",
							value: "hasWrapper",
							match: ["hasWrapper"]
						},
						{
							type: "Twig.expression.type.operator.unary",
							value: "not",
							precidence: 3,
							associativity: "rightToLeft",
							operator: "not"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 899,
						end: 936
					},
					output: [{
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "inputClasses",
							expression: [
								{
									type: "Twig.expression.type.variable",
									value: "inputClasses",
									match: ["inputClasses"]
								},
								{
									type: "Twig.expression.type.string",
									value: " cui-input--full-width"
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								}
							],
							position: {
								start: 936,
								end: 1e3
							}
						},
						position: {
							start: 936,
							end: 1e3
						}
					}]
				},
				position: {
					open: {
						start: 899,
						end: 936
					},
					close: {
						start: 1e3,
						end: 1011
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "iconLeft",
						match: ["iconLeft"]
					}],
					position: {
						start: 1012,
						end: 1029
					},
					output: [{
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "inputClasses",
							expression: [
								{
									type: "Twig.expression.type.variable",
									value: "inputClasses",
									match: ["inputClasses"]
								},
								{
									type: "Twig.expression.type.string",
									value: " cui-input--has-icon-left"
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								}
							],
							position: {
								start: 1029,
								end: 1096
							}
						},
						position: {
							start: 1029,
							end: 1096
						}
					}]
				},
				position: {
					open: {
						start: 1012,
						end: 1029
					},
					close: {
						start: 1096,
						end: 1107
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "iconRight",
							match: ["iconRight"]
						},
						{
							type: "Twig.expression.type.variable",
							value: "clearable",
							match: ["clearable"]
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "or",
							precidence: 14,
							associativity: "leftToRight",
							operator: "or"
						}
					],
					position: {
						start: 1108,
						end: 1139
					},
					output: [{
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "inputClasses",
							expression: [
								{
									type: "Twig.expression.type.variable",
									value: "inputClasses",
									match: ["inputClasses"]
								},
								{
									type: "Twig.expression.type.string",
									value: " cui-input--has-icon-right"
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								}
							],
							position: {
								start: 1139,
								end: 1207
							}
						},
						position: {
							start: 1139,
							end: 1207
						}
					}]
				},
				position: {
					open: {
						start: 1108,
						end: 1139
					},
					close: {
						start: 1207,
						end: 1218
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "hasWrapper",
							match: ["hasWrapper"]
						},
						{
							type: "Twig.expression.type.operator.unary",
							value: "not",
							precidence: 3,
							associativity: "rightToLeft",
							operator: "not"
						},
						{
							type: "Twig.expression.type.variable",
							value: "className",
							match: ["className"]
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 1219,
						end: 1256
					},
					output: [{
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "inputClasses",
							expression: [
								{
									type: "Twig.expression.type.variable",
									value: "inputClasses",
									match: ["inputClasses"]
								},
								{
									type: "Twig.expression.type.string",
									value: " "
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								},
								{
									type: "Twig.expression.type.variable",
									value: "className",
									match: ["className"]
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								}
							],
							position: {
								start: 1256,
								end: 1311
							}
						},
						position: {
							start: 1256,
							end: 1311
						}
					}]
				},
				position: {
					open: {
						start: 1219,
						end: 1256
					},
					close: {
						start: 1311,
						end: 1322
					}
				}
			},
			{
				type: "raw",
				value: "\n",
				position: {
					start: 1323,
					end: 1324
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "hasWrapper",
						match: ["hasWrapper"]
					}],
					position: {
						start: 1324,
						end: 1343
					},
					output: [
						{
							type: "raw",
							value: "<div class=\"cui-input-wrapper",
							position: {
								start: 1344,
								end: 1373
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [{
									type: "Twig.expression.type.variable",
									value: "fullWidth",
									match: ["fullWidth"]
								}],
								position: {
									start: 1373,
									end: 1391
								},
								output: [{
									type: "raw",
									value: " cui-input-wrapper--full-width",
									position: {
										start: 1391,
										end: 1421
									}
								}]
							},
							position: {
								open: {
									start: 1373,
									end: 1391
								},
								close: {
									start: 1421,
									end: 1432
								}
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [{
									type: "Twig.expression.type.variable",
									value: "className",
									match: ["className"]
								}],
								position: {
									start: 1432,
									end: 1450
								},
								output: [{
									type: "raw",
									value: " ",
									position: {
										start: 1450,
										end: 1451
									}
								}, {
									type: "output",
									position: {
										start: 1451,
										end: 1466
									},
									stack: [{
										type: "Twig.expression.type.variable",
										value: "className",
										match: ["className"],
										position: {
											start: 1451,
											end: 1466
										}
									}]
								}]
							},
							position: {
								open: {
									start: 1432,
									end: 1450
								},
								close: {
									start: 1466,
									end: 1477
								}
							}
						},
						{
							type: "raw",
							value: "\">\n  ",
							position: {
								start: 1477,
								end: 1482
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [{
									type: "Twig.expression.type.variable",
									value: "iconLeft",
									match: ["iconLeft"]
								}],
								position: {
									start: 1482,
									end: 1499
								},
								output: [
									{
										type: "raw",
										value: "<span class=\"cui-input--icon-left\">",
										position: {
											start: 1499,
											end: 1534
										}
									},
									{
										type: "output",
										position: {
											start: 1534,
											end: 1552
										},
										stack: [{
											type: "Twig.expression.type.variable",
											value: "iconLeft",
											match: ["iconLeft"],
											position: {
												start: 1534,
												end: 1552
											}
										}, {
											type: "Twig.expression.type.filter",
											value: "raw",
											match: ["|raw", "raw"],
											position: {
												start: 1534,
												end: 1552
											}
										}]
									},
									{
										type: "raw",
										value: "</span>",
										position: {
											start: 1552,
											end: 1559
										}
									}
								]
							},
							position: {
								open: {
									start: 1482,
									end: 1499
								},
								close: {
									start: 1559,
									end: 1570
								}
							}
						},
						{
							type: "raw",
							value: "  <input\n    type=\"",
							position: {
								start: 1571,
								end: 1590
							}
						},
						{
							type: "output",
							position: {
								start: 1590,
								end: 1616
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "type",
								match: ["type"],
								position: {
									start: 1590,
									end: 1616
								}
							}, {
								type: "Twig.expression.type.filter",
								value: "default",
								match: ["|default", "default"],
								position: {
									start: 1590,
									end: 1616
								},
								params: [
									{
										type: "Twig.expression.type.parameter.start",
										value: "(",
										match: ["("],
										position: {
											start: 1590,
											end: 1616
										}
									},
									{
										type: "Twig.expression.type.string",
										value: "text",
										position: {
											start: 1590,
											end: 1616
										}
									},
									{
										type: "Twig.expression.type.parameter.end",
										value: ")",
										match: [")"],
										position: {
											start: 1590,
											end: 1616
										},
										expression: !1
									}
								]
							}]
						},
						{
							type: "raw",
							value: "\"\n    class=\"",
							position: {
								start: 1616,
								end: 1629
							}
						},
						{
							type: "output",
							position: {
								start: 1629,
								end: 1647
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "inputClasses",
								match: ["inputClasses"],
								position: {
									start: 1629,
									end: 1647
								}
							}]
						},
						{
							type: "raw",
							value: "\"\n    id=\"",
							position: {
								start: 1647,
								end: 1657
							}
						},
						{
							type: "output",
							position: {
								start: 1657,
								end: 1670
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "inputId",
								match: ["inputId"],
								position: {
									start: 1657,
									end: 1670
								}
							}]
						},
						{
							type: "raw",
							value: "\"\n    ",
							position: {
								start: 1670,
								end: 1676
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [{
									type: "Twig.expression.type.variable",
									value: "name",
									match: ["name"]
								}],
								position: {
									start: 1676,
									end: 1689
								},
								output: [
									{
										type: "raw",
										value: "name=\"",
										position: {
											start: 1689,
											end: 1695
										}
									},
									{
										type: "output",
										position: {
											start: 1695,
											end: 1705
										},
										stack: [{
											type: "Twig.expression.type.variable",
											value: "name",
											match: ["name"],
											position: {
												start: 1695,
												end: 1705
											}
										}]
									},
									{
										type: "raw",
										value: "\"",
										position: {
											start: 1705,
											end: 1706
										}
									}
								]
							},
							position: {
								open: {
									start: 1676,
									end: 1689
								},
								close: {
									start: 1706,
									end: 1717
								}
							}
						},
						{
							type: "raw",
							value: "    ",
							position: {
								start: 1718,
								end: 1722
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [{
									type: "Twig.expression.type.variable",
									value: "label",
									match: ["label"]
								}],
								position: {
									start: 1722,
									end: 1736
								},
								output: [
									{
										type: "raw",
										value: "aria-label=\"",
										position: {
											start: 1736,
											end: 1748
										}
									},
									{
										type: "output",
										position: {
											start: 1748,
											end: 1759
										},
										stack: [{
											type: "Twig.expression.type.variable",
											value: "label",
											match: ["label"],
											position: {
												start: 1748,
												end: 1759
											}
										}]
									},
									{
										type: "raw",
										value: "\"",
										position: {
											start: 1759,
											end: 1760
										}
									}
								]
							},
							position: {
								open: {
									start: 1722,
									end: 1736
								},
								close: {
									start: 1760,
									end: 1771
								}
							}
						},
						{
							type: "raw",
							value: "    ",
							position: {
								start: 1772,
								end: 1776
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [
									{
										type: "Twig.expression.type.variable",
										value: "variant",
										match: ["variant"]
									},
									{
										type: "Twig.expression.type.string",
										value: "error"
									},
									{
										type: "Twig.expression.type.operator.binary",
										value: "==",
										precidence: 9,
										associativity: "leftToRight",
										operator: "=="
									}
								],
								position: {
									start: 1776,
									end: 1803
								},
								output: [{
									type: "raw",
									value: "aria-invalid=\"true\"",
									position: {
										start: 1803,
										end: 1822
									}
								}]
							},
							position: {
								open: {
									start: 1776,
									end: 1803
								},
								close: {
									start: 1822,
									end: 1833
								}
							}
						},
						{
							type: "raw",
							value: "    ",
							position: {
								start: 1834,
								end: 1838
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [{
									type: "Twig.expression.type.variable",
									value: "describedBy",
									match: ["describedBy"]
								}, {
									type: "Twig.expression.type.test",
									filter: "empty",
									modifier: "not"
								}],
								position: {
									start: 1838,
									end: 1871
								},
								output: [
									{
										type: "raw",
										value: "aria-describedby=\"",
										position: {
											start: 1871,
											end: 1889
										}
									},
									{
										type: "output",
										position: {
											start: 1889,
											end: 1906
										},
										stack: [{
											type: "Twig.expression.type.variable",
											value: "describedBy",
											match: ["describedBy"],
											position: {
												start: 1889,
												end: 1906
											}
										}]
									},
									{
										type: "raw",
										value: "\"",
										position: {
											start: 1906,
											end: 1907
										}
									}
								]
							},
							position: {
								open: {
									start: 1838,
									end: 1871
								},
								close: {
									start: 1907,
									end: 1918
								}
							}
						},
						{
							type: "raw",
							value: "    ",
							position: {
								start: 1919,
								end: 1923
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [{
									type: "Twig.expression.type.variable",
									value: "placeholder",
									match: ["placeholder"]
								}],
								position: {
									start: 1923,
									end: 1943
								},
								output: [
									{
										type: "raw",
										value: "placeholder=\"",
										position: {
											start: 1943,
											end: 1956
										}
									},
									{
										type: "output",
										position: {
											start: 1956,
											end: 1973
										},
										stack: [{
											type: "Twig.expression.type.variable",
											value: "placeholder",
											match: ["placeholder"],
											position: {
												start: 1956,
												end: 1973
											}
										}]
									},
									{
										type: "raw",
										value: "\"",
										position: {
											start: 1973,
											end: 1974
										}
									}
								]
							},
							position: {
								open: {
									start: 1923,
									end: 1943
								},
								close: {
									start: 1974,
									end: 1985
								}
							}
						},
						{
							type: "raw",
							value: "    ",
							position: {
								start: 1986,
								end: 1990
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [{
									type: "Twig.expression.type.variable",
									value: "disabled",
									match: ["disabled"]
								}],
								position: {
									start: 1990,
									end: 2007
								},
								output: [{
									type: "raw",
									value: "disabled",
									position: {
										start: 2007,
										end: 2015
									}
								}]
							},
							position: {
								open: {
									start: 1990,
									end: 2007
								},
								close: {
									start: 2015,
									end: 2026
								}
							}
						},
						{
							type: "raw",
							value: "    ",
							position: {
								start: 2027,
								end: 2031
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [{
									type: "Twig.expression.type.variable",
									value: "readOnly",
									match: ["readOnly"]
								}],
								position: {
									start: 2031,
									end: 2048
								},
								output: [{
									type: "raw",
									value: "readonly",
									position: {
										start: 2048,
										end: 2056
									}
								}]
							},
							position: {
								open: {
									start: 2031,
									end: 2048
								},
								close: {
									start: 2056,
									end: 2067
								}
							}
						},
						{
							type: "raw",
							value: "    ",
							position: {
								start: 2068,
								end: 2072
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [{
									type: "Twig.expression.type.variable",
									value: "required",
									match: ["required"]
								}],
								position: {
									start: 2072,
									end: 2089
								},
								output: [{
									type: "raw",
									value: "required",
									position: {
										start: 2089,
										end: 2097
									}
								}]
							},
							position: {
								open: {
									start: 2072,
									end: 2089
								},
								close: {
									start: 2097,
									end: 2108
								}
							}
						},
						{
							type: "raw",
							value: "    ",
							position: {
								start: 2109,
								end: 2113
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [{
									type: "Twig.expression.type.variable",
									value: "value",
									match: ["value"]
								}],
								position: {
									start: 2113,
									end: 2127
								},
								output: [
									{
										type: "raw",
										value: "value=\"",
										position: {
											start: 2127,
											end: 2134
										}
									},
									{
										type: "output",
										position: {
											start: 2134,
											end: 2145
										},
										stack: [{
											type: "Twig.expression.type.variable",
											value: "value",
											match: ["value"],
											position: {
												start: 2134,
												end: 2145
											}
										}]
									},
									{
										type: "raw",
										value: "\"",
										position: {
											start: 2145,
											end: 2146
										}
									}
								]
							},
							position: {
								open: {
									start: 2113,
									end: 2127
								},
								close: {
									start: 2146,
									end: 2157
								}
							}
						},
						{
							type: "raw",
							value: "  />\n  ",
							position: {
								start: 2158,
								end: 2165
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [{
									type: "Twig.expression.type.variable",
									value: "clearable",
									match: ["clearable"]
								}],
								position: {
									start: 2165,
									end: 2183
								},
								output: [{
									type: "raw",
									value: "    <button type=\"button\" class=\"cui-input__clear-btn\" aria-label=\"Clear search input\">&#x2715;</button>\n  ",
									position: {
										start: 2184,
										end: 2291
									}
								}]
							},
							position: {
								open: {
									start: 2165,
									end: 2183
								},
								close: {
									start: 2291,
									end: 2313
								}
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.elseif",
								stack: [{
									type: "Twig.expression.type.variable",
									value: "iconRight",
									match: ["iconRight"]
								}],
								position: {
									start: 2291,
									end: 2313
								},
								output: [
									{
										type: "raw",
										value: "    <span class=\"cui-input--icon-right\">",
										position: {
											start: 2314,
											end: 2354
										}
									},
									{
										type: "output",
										position: {
											start: 2354,
											end: 2373
										},
										stack: [{
											type: "Twig.expression.type.variable",
											value: "iconRight",
											match: ["iconRight"],
											position: {
												start: 2354,
												end: 2373
											}
										}, {
											type: "Twig.expression.type.filter",
											value: "raw",
											match: ["|raw", "raw"],
											position: {
												start: 2354,
												end: 2373
											}
										}]
									},
									{
										type: "raw",
										value: "</span>\n  ",
										position: {
											start: 2373,
											end: 2383
										}
									}
								]
							},
							position: {
								open: {
									start: 2291,
									end: 2313
								},
								close: {
									start: 2383,
									end: 2394
								}
							}
						},
						{
							type: "raw",
							value: "</div>\n",
							position: {
								start: 2395,
								end: 2402
							}
						}
					]
				},
				position: {
					open: {
						start: 1324,
						end: 1343
					},
					close: {
						start: 2402,
						end: 2412
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.else",
					match: ["else"],
					position: {
						start: 2402,
						end: 2412
					},
					output: [
						{
							type: "raw",
							value: "<input\n  type=\"",
							position: {
								start: 2413,
								end: 2428
							}
						},
						{
							type: "output",
							position: {
								start: 2428,
								end: 2454
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "type",
								match: ["type"],
								position: {
									start: 2428,
									end: 2454
								}
							}, {
								type: "Twig.expression.type.filter",
								value: "default",
								match: ["|default", "default"],
								position: {
									start: 2428,
									end: 2454
								},
								params: [
									{
										type: "Twig.expression.type.parameter.start",
										value: "(",
										match: ["("],
										position: {
											start: 2428,
											end: 2454
										}
									},
									{
										type: "Twig.expression.type.string",
										value: "text",
										position: {
											start: 2428,
											end: 2454
										}
									},
									{
										type: "Twig.expression.type.parameter.end",
										value: ")",
										match: [")"],
										position: {
											start: 2428,
											end: 2454
										},
										expression: !1
									}
								]
							}]
						},
						{
							type: "raw",
							value: "\"\n  class=\"",
							position: {
								start: 2454,
								end: 2465
							}
						},
						{
							type: "output",
							position: {
								start: 2465,
								end: 2483
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "inputClasses",
								match: ["inputClasses"],
								position: {
									start: 2465,
									end: 2483
								}
							}]
						},
						{
							type: "raw",
							value: "\"\n  id=\"",
							position: {
								start: 2483,
								end: 2491
							}
						},
						{
							type: "output",
							position: {
								start: 2491,
								end: 2504
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "inputId",
								match: ["inputId"],
								position: {
									start: 2491,
									end: 2504
								}
							}]
						},
						{
							type: "raw",
							value: "\"\n  ",
							position: {
								start: 2504,
								end: 2508
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [{
									type: "Twig.expression.type.variable",
									value: "name",
									match: ["name"]
								}],
								position: {
									start: 2508,
									end: 2521
								},
								output: [
									{
										type: "raw",
										value: "name=\"",
										position: {
											start: 2521,
											end: 2527
										}
									},
									{
										type: "output",
										position: {
											start: 2527,
											end: 2537
										},
										stack: [{
											type: "Twig.expression.type.variable",
											value: "name",
											match: ["name"],
											position: {
												start: 2527,
												end: 2537
											}
										}]
									},
									{
										type: "raw",
										value: "\"",
										position: {
											start: 2537,
											end: 2538
										}
									}
								]
							},
							position: {
								open: {
									start: 2508,
									end: 2521
								},
								close: {
									start: 2538,
									end: 2549
								}
							}
						},
						{
							type: "raw",
							value: "  ",
							position: {
								start: 2550,
								end: 2552
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [{
									type: "Twig.expression.type.variable",
									value: "label",
									match: ["label"]
								}],
								position: {
									start: 2552,
									end: 2566
								},
								output: [
									{
										type: "raw",
										value: "aria-label=\"",
										position: {
											start: 2566,
											end: 2578
										}
									},
									{
										type: "output",
										position: {
											start: 2578,
											end: 2589
										},
										stack: [{
											type: "Twig.expression.type.variable",
											value: "label",
											match: ["label"],
											position: {
												start: 2578,
												end: 2589
											}
										}]
									},
									{
										type: "raw",
										value: "\"",
										position: {
											start: 2589,
											end: 2590
										}
									}
								]
							},
							position: {
								open: {
									start: 2552,
									end: 2566
								},
								close: {
									start: 2590,
									end: 2601
								}
							}
						},
						{
							type: "raw",
							value: "  ",
							position: {
								start: 2602,
								end: 2604
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [
									{
										type: "Twig.expression.type.variable",
										value: "variant",
										match: ["variant"]
									},
									{
										type: "Twig.expression.type.string",
										value: "error"
									},
									{
										type: "Twig.expression.type.operator.binary",
										value: "==",
										precidence: 9,
										associativity: "leftToRight",
										operator: "=="
									}
								],
								position: {
									start: 2604,
									end: 2631
								},
								output: [{
									type: "raw",
									value: "aria-invalid=\"true\"",
									position: {
										start: 2631,
										end: 2650
									}
								}]
							},
							position: {
								open: {
									start: 2604,
									end: 2631
								},
								close: {
									start: 2650,
									end: 2661
								}
							}
						},
						{
							type: "raw",
							value: "  ",
							position: {
								start: 2662,
								end: 2664
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [{
									type: "Twig.expression.type.variable",
									value: "describedBy",
									match: ["describedBy"]
								}, {
									type: "Twig.expression.type.test",
									filter: "empty",
									modifier: "not"
								}],
								position: {
									start: 2664,
									end: 2697
								},
								output: [
									{
										type: "raw",
										value: "aria-describedby=\"",
										position: {
											start: 2697,
											end: 2715
										}
									},
									{
										type: "output",
										position: {
											start: 2715,
											end: 2732
										},
										stack: [{
											type: "Twig.expression.type.variable",
											value: "describedBy",
											match: ["describedBy"],
											position: {
												start: 2715,
												end: 2732
											}
										}]
									},
									{
										type: "raw",
										value: "\"",
										position: {
											start: 2732,
											end: 2733
										}
									}
								]
							},
							position: {
								open: {
									start: 2664,
									end: 2697
								},
								close: {
									start: 2733,
									end: 2744
								}
							}
						},
						{
							type: "raw",
							value: "  ",
							position: {
								start: 2745,
								end: 2747
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [{
									type: "Twig.expression.type.variable",
									value: "placeholder",
									match: ["placeholder"]
								}],
								position: {
									start: 2747,
									end: 2767
								},
								output: [
									{
										type: "raw",
										value: "placeholder=\"",
										position: {
											start: 2767,
											end: 2780
										}
									},
									{
										type: "output",
										position: {
											start: 2780,
											end: 2797
										},
										stack: [{
											type: "Twig.expression.type.variable",
											value: "placeholder",
											match: ["placeholder"],
											position: {
												start: 2780,
												end: 2797
											}
										}]
									},
									{
										type: "raw",
										value: "\"",
										position: {
											start: 2797,
											end: 2798
										}
									}
								]
							},
							position: {
								open: {
									start: 2747,
									end: 2767
								},
								close: {
									start: 2798,
									end: 2809
								}
							}
						},
						{
							type: "raw",
							value: "  ",
							position: {
								start: 2810,
								end: 2812
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [{
									type: "Twig.expression.type.variable",
									value: "disabled",
									match: ["disabled"]
								}],
								position: {
									start: 2812,
									end: 2829
								},
								output: [{
									type: "raw",
									value: "disabled",
									position: {
										start: 2829,
										end: 2837
									}
								}]
							},
							position: {
								open: {
									start: 2812,
									end: 2829
								},
								close: {
									start: 2837,
									end: 2848
								}
							}
						},
						{
							type: "raw",
							value: "  ",
							position: {
								start: 2849,
								end: 2851
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [{
									type: "Twig.expression.type.variable",
									value: "readOnly",
									match: ["readOnly"]
								}],
								position: {
									start: 2851,
									end: 2868
								},
								output: [{
									type: "raw",
									value: "readonly",
									position: {
										start: 2868,
										end: 2876
									}
								}]
							},
							position: {
								open: {
									start: 2851,
									end: 2868
								},
								close: {
									start: 2876,
									end: 2887
								}
							}
						},
						{
							type: "raw",
							value: "  ",
							position: {
								start: 2888,
								end: 2890
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [{
									type: "Twig.expression.type.variable",
									value: "required",
									match: ["required"]
								}],
								position: {
									start: 2890,
									end: 2907
								},
								output: [{
									type: "raw",
									value: "required",
									position: {
										start: 2907,
										end: 2915
									}
								}]
							},
							position: {
								open: {
									start: 2890,
									end: 2907
								},
								close: {
									start: 2915,
									end: 2926
								}
							}
						},
						{
							type: "raw",
							value: "  ",
							position: {
								start: 2927,
								end: 2929
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [{
									type: "Twig.expression.type.variable",
									value: "value",
									match: ["value"]
								}],
								position: {
									start: 2929,
									end: 2943
								},
								output: [
									{
										type: "raw",
										value: "value=\"",
										position: {
											start: 2943,
											end: 2950
										}
									},
									{
										type: "output",
										position: {
											start: 2950,
											end: 2961
										},
										stack: [{
											type: "Twig.expression.type.variable",
											value: "value",
											match: ["value"],
											position: {
												start: 2950,
												end: 2961
											}
										}]
									},
									{
										type: "raw",
										value: "\"",
										position: {
											start: 2961,
											end: 2962
										}
									}
								]
							},
							position: {
								open: {
									start: 2929,
									end: 2943
								},
								close: {
									start: 2962,
									end: 2973
								}
							}
						},
						{
							type: "raw",
							value: "/>\n",
							position: {
								start: 2974,
								end: 2977
							}
						}
					]
				},
				position: {
					open: {
						start: 2402,
						end: 2412
					},
					close: {
						start: 2977,
						end: 2988
					}
				}
			},
			{
				type: "raw",
				value: "\n",
				position: {
					start: 2989,
					end: 2990
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "hasError",
						match: ["hasError"]
					}],
					position: {
						start: 2990,
						end: 3007
					},
					output: [
						{
							type: "raw",
							value: "<span id=\"",
							position: {
								start: 3008,
								end: 3018
							}
						},
						{
							type: "output",
							position: {
								start: 3018,
								end: 3031
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "errorId",
								match: ["errorId"],
								position: {
									start: 3018,
									end: 3031
								}
							}]
						},
						{
							type: "raw",
							value: "\" class=\"cui-input-error-message\" role=\"alert\">",
							position: {
								start: 3031,
								end: 3078
							}
						},
						{
							type: "output",
							position: {
								start: 3078,
								end: 3096
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "errorMessage",
								match: ["errorMessage"],
								position: {
									start: 3078,
									end: 3096
								}
							}]
						},
						{
							type: "raw",
							value: "</span>\n",
							position: {
								start: 3096,
								end: 3104
							}
						}
					]
				},
				position: {
					open: {
						start: 2990,
						end: 3007
					},
					close: {
						start: 3104,
						end: 3115
					}
				}
			}
		],
		precompiled: !0
	});
	t.options.allowInlineIncludes = !0;
	try {
		let n = e.defaultAttributes ? e.defaultAttributes : [];
		return Array.isArray(n) || (n = Object.entries(n)), $(t.render({
			attributes: new F(n),
			...e
		}));
	} catch (e) {
		return $("An error occurred whilst rendering /Users/silviacremascoli/Development/Repositories/core-ui-library/src/twig/Input/Input.twig: " + e.toString());
	}
};
//#endregion
//#region src/twig/Input/index.ts
function It(e) {
	if (e) return e.startsWith("<") ? e : kt({
		icon: e,
		ariaHidden: !0
	});
}
function Lt(e) {
	return Ft({
		...e,
		iconLeft: It(e?.iconLeft),
		iconRight: It(e?.iconRight)
	});
}
function Rt(e) {
	return Lt(e);
}
X(P.default), P.default.cache(!1);
var zt = (e) => e, Bt = (e = {}) => {
	let t = (0, P.twig)({
		id: "/Users/silviacremascoli/Development/Repositories/core-ui-library/src/twig/Label/Label.twig",
		data: [
			{
				type: "raw",
				value: "\n<label for=\"",
				position: {
					start: 37,
					end: 50
				}
			},
			{
				type: "output",
				position: {
					start: 50,
					end: 75
				},
				stack: [{
					type: "Twig.expression.type.variable",
					value: "htmlFor",
					match: ["htmlFor"],
					position: {
						start: 50,
						end: 75
					}
				}, {
					type: "Twig.expression.type.filter",
					value: "default",
					match: ["|default", "default"],
					position: {
						start: 50,
						end: 75
					},
					params: [
						{
							type: "Twig.expression.type.parameter.start",
							value: "(",
							match: ["("],
							position: {
								start: 50,
								end: 75
							}
						},
						{
							type: "Twig.expression.type.string",
							value: "",
							position: {
								start: 50,
								end: 75
							}
						},
						{
							type: "Twig.expression.type.parameter.end",
							value: ")",
							match: [")"],
							position: {
								start: 50,
								end: 75
							},
							expression: !1
						}
					]
				}]
			},
			{
				type: "raw",
				value: "\" class=\"cui-label cui-label--",
				position: {
					start: 75,
					end: 105
				}
			},
			{
				type: "output",
				position: {
					start: 105,
					end: 133
				},
				stack: [{
					type: "Twig.expression.type.variable",
					value: "size",
					match: ["size"],
					position: {
						start: 105,
						end: 133
					}
				}, {
					type: "Twig.expression.type.filter",
					value: "default",
					match: ["|default", "default"],
					position: {
						start: 105,
						end: 133
					},
					params: [
						{
							type: "Twig.expression.type.parameter.start",
							value: "(",
							match: ["("],
							position: {
								start: 105,
								end: 133
							}
						},
						{
							type: "Twig.expression.type.string",
							value: "medium",
							position: {
								start: 105,
								end: 133
							}
						},
						{
							type: "Twig.expression.type.parameter.end",
							value: ")",
							match: [")"],
							position: {
								start: 105,
								end: 133
							},
							expression: !1
						}
					]
				}]
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "weight",
						match: ["weight"]
					}, {
						type: "Twig.expression.type.test",
						filter: "defined"
					}],
					position: {
						start: 133,
						end: 159
					},
					output: [{
						type: "raw",
						value: " cui-label--weight-",
						position: {
							start: 159,
							end: 178
						}
					}, {
						type: "output",
						position: {
							start: 178,
							end: 190
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "weight",
							match: ["weight"],
							position: {
								start: 178,
								end: 190
							}
						}]
					}]
				},
				position: {
					open: {
						start: 133,
						end: 159
					},
					close: {
						start: 190,
						end: 201
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "color",
						match: ["color"]
					}, {
						type: "Twig.expression.type.test",
						filter: "defined"
					}],
					position: {
						start: 201,
						end: 226
					},
					output: [{
						type: "raw",
						value: " cui-label--color-",
						position: {
							start: 226,
							end: 244
						}
					}, {
						type: "output",
						position: {
							start: 244,
							end: 255
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "color",
							match: ["color"],
							position: {
								start: 244,
								end: 255
							}
						}]
					}]
				},
				position: {
					open: {
						start: 201,
						end: 226
					},
					close: {
						start: 255,
						end: 266
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "required",
						match: ["required"]
					}],
					position: {
						start: 266,
						end: 283
					},
					output: [{
						type: "raw",
						value: " cui-label--required",
						position: {
							start: 283,
							end: 303
						}
					}]
				},
				position: {
					open: {
						start: 266,
						end: 283
					},
					close: {
						start: 303,
						end: 314
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "disabled",
						match: ["disabled"]
					}],
					position: {
						start: 314,
						end: 331
					},
					output: [{
						type: "raw",
						value: " cui-label--disabled",
						position: {
							start: 331,
							end: 351
						}
					}]
				},
				position: {
					open: {
						start: 314,
						end: 331
					},
					close: {
						start: 351,
						end: 362
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "visuallyHidden",
						match: ["visuallyHidden"]
					}],
					position: {
						start: 362,
						end: 385
					},
					output: [{
						type: "raw",
						value: " cui-label--visually-hidden",
						position: {
							start: 385,
							end: 412
						}
					}]
				},
				position: {
					open: {
						start: 362,
						end: 385
					},
					close: {
						start: 412,
						end: 423
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "className",
						match: ["className"]
					}, {
						type: "Twig.expression.type.test",
						filter: "defined"
					}],
					position: {
						start: 423,
						end: 452
					},
					output: [{
						type: "raw",
						value: " ",
						position: {
							start: 452,
							end: 453
						}
					}, {
						type: "output",
						position: {
							start: 453,
							end: 472
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "className",
							match: ["className"],
							position: {
								start: 453,
								end: 472
							}
						}, {
							type: "Twig.expression.type.filter",
							value: "raw",
							match: ["|raw", "raw"],
							position: {
								start: 453,
								end: 472
							}
						}]
					}]
				},
				position: {
					open: {
						start: 423,
						end: 452
					},
					close: {
						start: 472,
						end: 483
					}
				}
			},
			{
				type: "raw",
				value: "\">\n  ",
				position: {
					start: 483,
					end: 488
				}
			},
			{
				type: "output",
				position: {
					start: 488,
					end: 505
				},
				stack: [{
					type: "Twig.expression.type.variable",
					value: "content",
					match: ["content"],
					position: {
						start: 488,
						end: 505
					}
				}, {
					type: "Twig.expression.type.filter",
					value: "raw",
					match: ["|raw", "raw"],
					position: {
						start: 488,
						end: 505
					}
				}]
			},
			{
				type: "raw",
				value: "\n",
				position: {
					start: 505,
					end: 506
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "required",
							match: ["required"]
						},
						{
							type: "Twig.expression.type.variable",
							value: "content",
							match: ["content"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "empty",
							modifier: "not"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						},
						{
							type: "Twig.expression.type.subexpression.end",
							value: ")",
							match: [")"],
							expression: !0,
							params: [
								{
									type: "Twig.expression.type.string",
									value: "*"
								},
								{
									type: "Twig.expression.type.variable",
									value: "content",
									match: ["content"]
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "in",
									precidence: 8,
									associativity: "leftToRight",
									operator: "in"
								}
							]
						},
						{
							type: "Twig.expression.type.operator.unary",
							value: "not",
							precidence: 3,
							associativity: "rightToLeft",
							operator: "not"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 506,
						end: 573
					},
					output: [{
						type: "raw",
						value: "<span aria-hidden=\"true\">*</span>",
						position: {
							start: 573,
							end: 606
						}
					}]
				},
				position: {
					open: {
						start: 506,
						end: 573
					},
					close: {
						start: 606,
						end: 617
					}
				}
			},
			{
				type: "raw",
				value: "</label>",
				position: {
					start: 618,
					end: 618
				}
			}
		],
		precompiled: !0
	});
	t.options.allowInlineIncludes = !0;
	try {
		let n = e.defaultAttributes ? e.defaultAttributes : [];
		return Array.isArray(n) || (n = Object.entries(n)), zt(t.render({
			attributes: new F(n),
			...e
		}));
	} catch (e) {
		return zt("An error occurred whilst rendering /Users/silviacremascoli/Development/Repositories/core-ui-library/src/twig/Label/Label.twig: " + e.toString());
	}
};
//#endregion
//#region src/twig/Label/index.ts
function Vt(e) {
	return Bt(e);
}
function Ht(e) {
	return Vt(e);
}
X(P.default), P.default.cache(!1);
var Ut = (e) => e, Wt = (e = {}) => {
	let t = (0, P.twig)({
		id: "/Users/silviacremascoli/Development/Repositories/core-ui-library/src/twig/Typography/Typography.twig",
		data: [
			{
				type: "raw",
				value: "\n",
				position: {
					start: 42,
					end: 43
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "resolvedVariant",
					expression: [{
						type: "Twig.expression.type.variable",
						value: "variant",
						match: ["variant"]
					}, {
						type: "Twig.expression.type.filter",
						value: "default",
						match: ["|default", "default"],
						params: [
							{
								type: "Twig.expression.type.parameter.start",
								value: "(",
								match: ["("]
							},
							{
								type: "Twig.expression.type.variable",
								value: "tag",
								match: ["tag"]
							},
							{
								type: "Twig.expression.type.array.start",
								value: "[",
								match: ["["]
							},
							{
								type: "Twig.expression.type.string",
								value: "h1"
							},
							{ type: "Twig.expression.type.comma" },
							{
								type: "Twig.expression.type.string",
								value: "h2"
							},
							{ type: "Twig.expression.type.comma" },
							{
								type: "Twig.expression.type.string",
								value: "h3"
							},
							{ type: "Twig.expression.type.comma" },
							{
								type: "Twig.expression.type.string",
								value: "h4"
							},
							{ type: "Twig.expression.type.comma" },
							{
								type: "Twig.expression.type.string",
								value: "h5"
							},
							{ type: "Twig.expression.type.comma" },
							{
								type: "Twig.expression.type.string",
								value: "h6"
							},
							{
								type: "Twig.expression.type.array.end",
								value: "]",
								match: ["]"]
							},
							{
								type: "Twig.expression.type.operator.binary",
								value: "in",
								precidence: 8,
								associativity: "leftToRight",
								operator: "in"
							},
							{
								type: "Twig.expression.type.variable",
								value: "tag",
								match: ["tag"]
							},
							{
								type: "Twig.expression.type.string",
								value: "body1"
							},
							{
								type: "Twig.expression.type.operator.binary",
								value: "?",
								precidence: 16,
								associativity: "rightToLeft",
								operator: "?"
							},
							{
								type: "Twig.expression.type.parameter.end",
								value: ")",
								match: [")"],
								expression: !1
							}
						]
					}],
					position: {
						start: 43,
						end: 147
					}
				},
				position: {
					start: 43,
					end: 147
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "tag",
							match: ["tag"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.variable",
							value: "tag",
							match: ["tag"]
						},
						{
							type: "Twig.expression.type.array.start",
							value: "[",
							match: ["["]
						},
						{
							type: "Twig.expression.type.string",
							value: "h1"
						},
						{ type: "Twig.expression.type.comma" },
						{
							type: "Twig.expression.type.string",
							value: "h2"
						},
						{ type: "Twig.expression.type.comma" },
						{
							type: "Twig.expression.type.string",
							value: "h3"
						},
						{ type: "Twig.expression.type.comma" },
						{
							type: "Twig.expression.type.string",
							value: "h4"
						},
						{ type: "Twig.expression.type.comma" },
						{
							type: "Twig.expression.type.string",
							value: "h5"
						},
						{ type: "Twig.expression.type.comma" },
						{
							type: "Twig.expression.type.string",
							value: "h6"
						},
						{ type: "Twig.expression.type.comma" },
						{
							type: "Twig.expression.type.string",
							value: "p"
						},
						{ type: "Twig.expression.type.comma" },
						{
							type: "Twig.expression.type.string",
							value: "span"
						},
						{ type: "Twig.expression.type.comma" },
						{
							type: "Twig.expression.type.string",
							value: "div"
						},
						{ type: "Twig.expression.type.comma" },
						{
							type: "Twig.expression.type.string",
							value: "blockquote"
						},
						{ type: "Twig.expression.type.comma" },
						{
							type: "Twig.expression.type.string",
							value: "small"
						},
						{ type: "Twig.expression.type.comma" },
						{
							type: "Twig.expression.type.string",
							value: "strong"
						},
						{ type: "Twig.expression.type.comma" },
						{
							type: "Twig.expression.type.string",
							value: "em"
						},
						{
							type: "Twig.expression.type.array.end",
							value: "]",
							match: ["]"]
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "in",
							precidence: 8,
							associativity: "leftToRight",
							operator: "in"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 148,
						end: 278
					},
					output: [{
						type: "raw",
						value: "  ",
						position: {
							start: 279,
							end: 281
						}
					}, {
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "elementTag",
							expression: [{
								type: "Twig.expression.type.variable",
								value: "tag",
								match: ["tag"]
							}],
							position: {
								start: 281,
								end: 307
							}
						},
						position: {
							start: 281,
							end: 307
						}
					}]
				},
				position: {
					open: {
						start: 148,
						end: 278
					},
					close: {
						start: 308,
						end: 376
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.elseif",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "resolvedVariant",
							match: ["resolvedVariant"]
						},
						{
							type: "Twig.expression.type.array.start",
							value: "[",
							match: ["["]
						},
						{
							type: "Twig.expression.type.string",
							value: "h1"
						},
						{ type: "Twig.expression.type.comma" },
						{
							type: "Twig.expression.type.string",
							value: "h2"
						},
						{ type: "Twig.expression.type.comma" },
						{
							type: "Twig.expression.type.string",
							value: "h3"
						},
						{ type: "Twig.expression.type.comma" },
						{
							type: "Twig.expression.type.string",
							value: "h4"
						},
						{ type: "Twig.expression.type.comma" },
						{
							type: "Twig.expression.type.string",
							value: "h5"
						},
						{ type: "Twig.expression.type.comma" },
						{
							type: "Twig.expression.type.string",
							value: "h6"
						},
						{
							type: "Twig.expression.type.array.end",
							value: "]",
							match: ["]"]
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "in",
							precidence: 8,
							associativity: "leftToRight",
							operator: "in"
						}
					],
					position: {
						start: 308,
						end: 376
					},
					output: [{
						type: "raw",
						value: "  ",
						position: {
							start: 377,
							end: 379
						}
					}, {
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "elementTag",
							expression: [{
								type: "Twig.expression.type.variable",
								value: "resolvedVariant",
								match: ["resolvedVariant"]
							}],
							position: {
								start: 379,
								end: 417
							}
						},
						position: {
							start: 379,
							end: 417
						}
					}]
				},
				position: {
					open: {
						start: 308,
						end: 376
					},
					close: {
						start: 418,
						end: 474
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.elseif",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "resolvedVariant",
							match: ["resolvedVariant"]
						},
						{
							type: "Twig.expression.type.array.start",
							value: "[",
							match: ["["]
						},
						{
							type: "Twig.expression.type.string",
							value: "display1"
						},
						{ type: "Twig.expression.type.comma" },
						{
							type: "Twig.expression.type.string",
							value: "display2"
						},
						{
							type: "Twig.expression.type.array.end",
							value: "]",
							match: ["]"]
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "in",
							precidence: 8,
							associativity: "leftToRight",
							operator: "in"
						}
					],
					position: {
						start: 418,
						end: 474
					},
					output: [{
						type: "raw",
						value: "  ",
						position: {
							start: 475,
							end: 477
						}
					}, {
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "elementTag",
							expression: [{
								type: "Twig.expression.type.string",
								value: "h1"
							}],
							position: {
								start: 477,
								end: 504
							}
						},
						position: {
							start: 477,
							end: 504
						}
					}]
				},
				position: {
					open: {
						start: 418,
						end: 474
					},
					close: {
						start: 505,
						end: 581
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.elseif",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "resolvedVariant",
							match: ["resolvedVariant"]
						},
						{
							type: "Twig.expression.type.array.start",
							value: "[",
							match: ["["]
						},
						{
							type: "Twig.expression.type.string",
							value: "body1"
						},
						{ type: "Twig.expression.type.comma" },
						{
							type: "Twig.expression.type.string",
							value: "body2"
						},
						{ type: "Twig.expression.type.comma" },
						{
							type: "Twig.expression.type.string",
							value: "subtitle1"
						},
						{ type: "Twig.expression.type.comma" },
						{
							type: "Twig.expression.type.string",
							value: "subtitle2"
						},
						{
							type: "Twig.expression.type.array.end",
							value: "]",
							match: ["]"]
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "in",
							precidence: 8,
							associativity: "leftToRight",
							operator: "in"
						}
					],
					position: {
						start: 505,
						end: 581
					},
					output: [{
						type: "raw",
						value: "  ",
						position: {
							start: 582,
							end: 584
						}
					}, {
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "elementTag",
							expression: [{
								type: "Twig.expression.type.string",
								value: "p"
							}],
							position: {
								start: 584,
								end: 610
							}
						},
						position: {
							start: 584,
							end: 610
						}
					}]
				},
				position: {
					open: {
						start: 505,
						end: 581
					},
					close: {
						start: 611,
						end: 621
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.else",
					match: ["else"],
					position: {
						start: 611,
						end: 621
					},
					output: [{
						type: "raw",
						value: "  ",
						position: {
							start: 622,
							end: 624
						}
					}, {
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "elementTag",
							expression: [{
								type: "Twig.expression.type.string",
								value: "span"
							}],
							position: {
								start: 624,
								end: 653
							}
						},
						position: {
							start: 624,
							end: 653
						}
					}]
				},
				position: {
					open: {
						start: 611,
						end: 621
					},
					close: {
						start: 654,
						end: 665
					}
				}
			},
			{
				type: "raw",
				value: "<",
				position: {
					start: 666,
					end: 667
				}
			},
			{
				type: "output",
				position: {
					start: 667,
					end: 683
				},
				stack: [{
					type: "Twig.expression.type.variable",
					value: "elementTag",
					match: ["elementTag"],
					position: {
						start: 667,
						end: 683
					}
				}]
			},
			{
				type: "raw",
				value: "\n  ",
				position: {
					start: 683,
					end: 686
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "id",
						match: ["id"]
					}],
					position: {
						start: 686,
						end: 697
					},
					output: [
						{
							type: "raw",
							value: " id=\"",
							position: {
								start: 697,
								end: 702
							}
						},
						{
							type: "output",
							position: {
								start: 702,
								end: 725
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "id",
								match: ["id"],
								position: {
									start: 702,
									end: 725
								}
							}, {
								type: "Twig.expression.type.filter",
								value: "escape",
								match: ["|escape", "escape"],
								position: {
									start: 702,
									end: 725
								},
								params: [
									{
										type: "Twig.expression.type.parameter.start",
										value: "(",
										match: ["("],
										position: {
											start: 702,
											end: 725
										}
									},
									{
										type: "Twig.expression.type.string",
										value: "html",
										position: {
											start: 702,
											end: 725
										}
									},
									{
										type: "Twig.expression.type.parameter.end",
										value: ")",
										match: [")"],
										position: {
											start: 702,
											end: 725
										},
										expression: !1
									}
								]
							}]
						},
						{
							type: "raw",
							value: "\"",
							position: {
								start: 725,
								end: 726
							}
						}
					]
				},
				position: {
					open: {
						start: 686,
						end: 697
					},
					close: {
						start: 726,
						end: 737
					}
				}
			},
			{
				type: "raw",
				value: "  ",
				position: {
					start: 738,
					end: 740
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "lang",
						match: ["lang"]
					}],
					position: {
						start: 740,
						end: 753
					},
					output: [
						{
							type: "raw",
							value: " lang=\"",
							position: {
								start: 753,
								end: 760
							}
						},
						{
							type: "output",
							position: {
								start: 760,
								end: 785
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "lang",
								match: ["lang"],
								position: {
									start: 760,
									end: 785
								}
							}, {
								type: "Twig.expression.type.filter",
								value: "escape",
								match: ["|escape", "escape"],
								position: {
									start: 760,
									end: 785
								},
								params: [
									{
										type: "Twig.expression.type.parameter.start",
										value: "(",
										match: ["("],
										position: {
											start: 760,
											end: 785
										}
									},
									{
										type: "Twig.expression.type.string",
										value: "html",
										position: {
											start: 760,
											end: 785
										}
									},
									{
										type: "Twig.expression.type.parameter.end",
										value: ")",
										match: [")"],
										position: {
											start: 760,
											end: 785
										},
										expression: !1
									}
								]
							}]
						},
						{
							type: "raw",
							value: "\"",
							position: {
								start: 785,
								end: 786
							}
						}
					]
				},
				position: {
					open: {
						start: 740,
						end: 753
					},
					close: {
						start: 786,
						end: 797
					}
				}
			},
			{
				type: "raw",
				value: "  ",
				position: {
					start: 798,
					end: 800
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "dir",
							match: ["dir"]
						},
						{
							type: "Twig.expression.type.array.start",
							value: "[",
							match: ["["]
						},
						{
							type: "Twig.expression.type.string",
							value: "ltr"
						},
						{ type: "Twig.expression.type.comma" },
						{
							type: "Twig.expression.type.string",
							value: "rtl"
						},
						{ type: "Twig.expression.type.comma" },
						{
							type: "Twig.expression.type.string",
							value: "auto"
						},
						{
							type: "Twig.expression.type.array.end",
							value: "]",
							match: ["]"]
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "in",
							precidence: 8,
							associativity: "leftToRight",
							operator: "in"
						}
					],
					position: {
						start: 800,
						end: 838
					},
					output: [
						{
							type: "raw",
							value: " dir=\"",
							position: {
								start: 838,
								end: 844
							}
						},
						{
							type: "output",
							position: {
								start: 844,
								end: 853
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "dir",
								match: ["dir"],
								position: {
									start: 844,
									end: 853
								}
							}]
						},
						{
							type: "raw",
							value: "\"",
							position: {
								start: 853,
								end: 854
							}
						}
					]
				},
				position: {
					open: {
						start: 800,
						end: 838
					},
					close: {
						start: 854,
						end: 865
					}
				}
			},
			{
				type: "raw",
				value: "  ",
				position: {
					start: 866,
					end: 868
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "ariaLabel",
						match: ["ariaLabel"]
					}],
					position: {
						start: 868,
						end: 886
					},
					output: [
						{
							type: "raw",
							value: " aria-label=\"",
							position: {
								start: 886,
								end: 899
							}
						},
						{
							type: "output",
							position: {
								start: 899,
								end: 929
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "ariaLabel",
								match: ["ariaLabel"],
								position: {
									start: 899,
									end: 929
								}
							}, {
								type: "Twig.expression.type.filter",
								value: "escape",
								match: ["|escape", "escape"],
								position: {
									start: 899,
									end: 929
								},
								params: [
									{
										type: "Twig.expression.type.parameter.start",
										value: "(",
										match: ["("],
										position: {
											start: 899,
											end: 929
										}
									},
									{
										type: "Twig.expression.type.string",
										value: "html",
										position: {
											start: 899,
											end: 929
										}
									},
									{
										type: "Twig.expression.type.parameter.end",
										value: ")",
										match: [")"],
										position: {
											start: 899,
											end: 929
										},
										expression: !1
									}
								]
							}]
						},
						{
							type: "raw",
							value: "\"",
							position: {
								start: 929,
								end: 930
							}
						}
					]
				},
				position: {
					open: {
						start: 868,
						end: 886
					},
					close: {
						start: 930,
						end: 941
					}
				}
			},
			{
				type: "raw",
				value: "  ",
				position: {
					start: 942,
					end: 944
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "ariaDescribedby",
						match: ["ariaDescribedby"]
					}],
					position: {
						start: 944,
						end: 968
					},
					output: [
						{
							type: "raw",
							value: " aria-describedby=\"",
							position: {
								start: 968,
								end: 987
							}
						},
						{
							type: "output",
							position: {
								start: 987,
								end: 1023
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "ariaDescribedby",
								match: ["ariaDescribedby"],
								position: {
									start: 987,
									end: 1023
								}
							}, {
								type: "Twig.expression.type.filter",
								value: "escape",
								match: ["|escape", "escape"],
								position: {
									start: 987,
									end: 1023
								},
								params: [
									{
										type: "Twig.expression.type.parameter.start",
										value: "(",
										match: ["("],
										position: {
											start: 987,
											end: 1023
										}
									},
									{
										type: "Twig.expression.type.string",
										value: "html",
										position: {
											start: 987,
											end: 1023
										}
									},
									{
										type: "Twig.expression.type.parameter.end",
										value: ")",
										match: [")"],
										position: {
											start: 987,
											end: 1023
										},
										expression: !1
									}
								]
							}]
						},
						{
							type: "raw",
							value: "\"",
							position: {
								start: 1023,
								end: 1024
							}
						}
					]
				},
				position: {
					open: {
						start: 944,
						end: 968
					},
					close: {
						start: 1024,
						end: 1035
					}
				}
			},
			{
				type: "raw",
				value: "  class=\"\n    cui-typography\n    cui-typography--",
				position: {
					start: 1036,
					end: 1085
				}
			},
			{
				type: "output",
				position: {
					start: 1085,
					end: 1121
				},
				stack: [{
					type: "Twig.expression.type.variable",
					value: "resolvedVariant",
					match: ["resolvedVariant"],
					position: {
						start: 1085,
						end: 1121
					}
				}, {
					type: "Twig.expression.type.filter",
					value: "escape",
					match: ["|escape", "escape"],
					position: {
						start: 1085,
						end: 1121
					},
					params: [
						{
							type: "Twig.expression.type.parameter.start",
							value: "(",
							match: ["("],
							position: {
								start: 1085,
								end: 1121
							}
						},
						{
							type: "Twig.expression.type.string",
							value: "html",
							position: {
								start: 1085,
								end: 1121
							}
						},
						{
							type: "Twig.expression.type.parameter.end",
							value: ")",
							match: [")"],
							position: {
								start: 1085,
								end: 1121
							},
							expression: !1
						}
					]
				}]
			},
			{
				type: "raw",
				value: "\n    ",
				position: {
					start: 1121,
					end: 1126
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "align",
						match: ["align"]
					}],
					position: {
						start: 1126,
						end: 1140
					},
					output: [{
						type: "raw",
						value: " cui-typography--align-",
						position: {
							start: 1140,
							end: 1163
						}
					}, {
						type: "output",
						position: {
							start: 1163,
							end: 1189
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "align",
							match: ["align"],
							position: {
								start: 1163,
								end: 1189
							}
						}, {
							type: "Twig.expression.type.filter",
							value: "escape",
							match: ["|escape", "escape"],
							position: {
								start: 1163,
								end: 1189
							},
							params: [
								{
									type: "Twig.expression.type.parameter.start",
									value: "(",
									match: ["("],
									position: {
										start: 1163,
										end: 1189
									}
								},
								{
									type: "Twig.expression.type.string",
									value: "html",
									position: {
										start: 1163,
										end: 1189
									}
								},
								{
									type: "Twig.expression.type.parameter.end",
									value: ")",
									match: [")"],
									position: {
										start: 1163,
										end: 1189
									},
									expression: !1
								}
							]
						}]
					}]
				},
				position: {
					open: {
						start: 1126,
						end: 1140
					},
					close: {
						start: 1189,
						end: 1200
					}
				}
			},
			{
				type: "raw",
				value: "    ",
				position: {
					start: 1201,
					end: 1205
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "weight",
						match: ["weight"]
					}],
					position: {
						start: 1205,
						end: 1220
					},
					output: [{
						type: "raw",
						value: " cui-typography--weight-",
						position: {
							start: 1220,
							end: 1244
						}
					}, {
						type: "output",
						position: {
							start: 1244,
							end: 1271
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "weight",
							match: ["weight"],
							position: {
								start: 1244,
								end: 1271
							}
						}, {
							type: "Twig.expression.type.filter",
							value: "escape",
							match: ["|escape", "escape"],
							position: {
								start: 1244,
								end: 1271
							},
							params: [
								{
									type: "Twig.expression.type.parameter.start",
									value: "(",
									match: ["("],
									position: {
										start: 1244,
										end: 1271
									}
								},
								{
									type: "Twig.expression.type.string",
									value: "html",
									position: {
										start: 1244,
										end: 1271
									}
								},
								{
									type: "Twig.expression.type.parameter.end",
									value: ")",
									match: [")"],
									position: {
										start: 1244,
										end: 1271
									},
									expression: !1
								}
							]
						}]
					}]
				},
				position: {
					open: {
						start: 1205,
						end: 1220
					},
					close: {
						start: 1271,
						end: 1282
					}
				}
			},
			{
				type: "raw",
				value: "    ",
				position: {
					start: 1283,
					end: 1287
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "lineHeight",
							match: ["lineHeight"]
						},
						{
							type: "Twig.expression.type.array.start",
							value: "[",
							match: ["["]
						},
						{
							type: "Twig.expression.type.string",
							value: "compact"
						},
						{ type: "Twig.expression.type.comma" },
						{
							type: "Twig.expression.type.string",
							value: "tight"
						},
						{ type: "Twig.expression.type.comma" },
						{
							type: "Twig.expression.type.string",
							value: "normal"
						},
						{ type: "Twig.expression.type.comma" },
						{
							type: "Twig.expression.type.string",
							value: "relaxed"
						},
						{
							type: "Twig.expression.type.array.end",
							value: "]",
							match: ["]"]
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "in",
							precidence: 8,
							associativity: "leftToRight",
							operator: "in"
						}
					],
					position: {
						start: 1287,
						end: 1351
					},
					output: [{
						type: "raw",
						value: " cui-typography--line-height-",
						position: {
							start: 1351,
							end: 1380
						}
					}, {
						type: "output",
						position: {
							start: 1380,
							end: 1396
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "lineHeight",
							match: ["lineHeight"],
							position: {
								start: 1380,
								end: 1396
							}
						}]
					}]
				},
				position: {
					open: {
						start: 1287,
						end: 1351
					},
					close: {
						start: 1396,
						end: 1407
					}
				}
			},
			{
				type: "raw",
				value: "    ",
				position: {
					start: 1408,
					end: 1412
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "textWrap",
							match: ["textWrap"]
						},
						{
							type: "Twig.expression.type.array.start",
							value: "[",
							match: ["["]
						},
						{
							type: "Twig.expression.type.string",
							value: "wrap"
						},
						{ type: "Twig.expression.type.comma" },
						{
							type: "Twig.expression.type.string",
							value: "balance"
						},
						{ type: "Twig.expression.type.comma" },
						{
							type: "Twig.expression.type.string",
							value: "pretty"
						},
						{
							type: "Twig.expression.type.array.end",
							value: "]",
							match: ["]"]
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "in",
							precidence: 8,
							associativity: "leftToRight",
							operator: "in"
						}
					],
					position: {
						start: 1412,
						end: 1462
					},
					output: [{
						type: "raw",
						value: " cui-typography--text-wrap-",
						position: {
							start: 1462,
							end: 1489
						}
					}, {
						type: "output",
						position: {
							start: 1489,
							end: 1503
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "textWrap",
							match: ["textWrap"],
							position: {
								start: 1489,
								end: 1503
							}
						}]
					}]
				},
				position: {
					open: {
						start: 1412,
						end: 1462
					},
					close: {
						start: 1503,
						end: 1514
					}
				}
			},
			{
				type: "raw",
				value: "    ",
				position: {
					start: 1515,
					end: 1519
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "color",
						match: ["color"]
					}],
					position: {
						start: 1519,
						end: 1533
					},
					output: [{
						type: "raw",
						value: " cui-typography--color-",
						position: {
							start: 1533,
							end: 1556
						}
					}, {
						type: "output",
						position: {
							start: 1556,
							end: 1582
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "color",
							match: ["color"],
							position: {
								start: 1556,
								end: 1582
							}
						}, {
							type: "Twig.expression.type.filter",
							value: "escape",
							match: ["|escape", "escape"],
							position: {
								start: 1556,
								end: 1582
							},
							params: [
								{
									type: "Twig.expression.type.parameter.start",
									value: "(",
									match: ["("],
									position: {
										start: 1556,
										end: 1582
									}
								},
								{
									type: "Twig.expression.type.string",
									value: "html",
									position: {
										start: 1556,
										end: 1582
									}
								},
								{
									type: "Twig.expression.type.parameter.end",
									value: ")",
									match: [")"],
									position: {
										start: 1556,
										end: 1582
									},
									expression: !1
								}
							]
						}]
					}]
				},
				position: {
					open: {
						start: 1519,
						end: 1533
					},
					close: {
						start: 1582,
						end: 1593
					}
				}
			},
			{
				type: "raw",
				value: "    ",
				position: {
					start: 1594,
					end: 1598
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "truncate",
						match: ["truncate"]
					}],
					position: {
						start: 1598,
						end: 1615
					},
					output: [{
						type: "raw",
						value: " cui-typography--truncate",
						position: {
							start: 1615,
							end: 1640
						}
					}]
				},
				position: {
					open: {
						start: 1598,
						end: 1615
					},
					close: {
						start: 1640,
						end: 1651
					}
				}
			},
			{
				type: "raw",
				value: "    ",
				position: {
					start: 1652,
					end: 1656
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "noWrap",
						match: ["noWrap"]
					}],
					position: {
						start: 1656,
						end: 1671
					},
					output: [{
						type: "raw",
						value: " cui-typography--no-wrap",
						position: {
							start: 1671,
							end: 1695
						}
					}]
				},
				position: {
					open: {
						start: 1656,
						end: 1671
					},
					close: {
						start: 1695,
						end: 1706
					}
				}
			},
			{
				type: "raw",
				value: "    ",
				position: {
					start: 1707,
					end: 1711
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "className",
						match: ["className"]
					}],
					position: {
						start: 1711,
						end: 1729
					},
					output: [{
						type: "raw",
						value: " ",
						position: {
							start: 1729,
							end: 1730
						}
					}, {
						type: "output",
						position: {
							start: 1730,
							end: 1760
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "className",
							match: ["className"],
							position: {
								start: 1730,
								end: 1760
							}
						}, {
							type: "Twig.expression.type.filter",
							value: "escape",
							match: ["|escape", "escape"],
							position: {
								start: 1730,
								end: 1760
							},
							params: [
								{
									type: "Twig.expression.type.parameter.start",
									value: "(",
									match: ["("],
									position: {
										start: 1730,
										end: 1760
									}
								},
								{
									type: "Twig.expression.type.string",
									value: "html",
									position: {
										start: 1730,
										end: 1760
									}
								},
								{
									type: "Twig.expression.type.parameter.end",
									value: ")",
									match: [")"],
									position: {
										start: 1730,
										end: 1760
									},
									expression: !1
								}
							]
						}]
					}]
				},
				position: {
					open: {
						start: 1711,
						end: 1729
					},
					close: {
						start: 1760,
						end: 1771
					}
				}
			},
			{
				type: "raw",
				value: "  \"\n  ",
				position: {
					start: 1772,
					end: 1778
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "fontFamily",
						match: ["fontFamily"]
					}],
					position: {
						start: 1778,
						end: 1797
					},
					output: [
						{
							type: "raw",
							value: "    style=\"font-family:",
							position: {
								start: 1798,
								end: 1821
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [
									{
										type: "Twig.expression.type.variable",
										value: "fontFamily",
										match: ["fontFamily"]
									},
									{
										type: "Twig.expression.type.string",
										value: "text"
									},
									{
										type: "Twig.expression.type.operator.binary",
										value: "==",
										precidence: 9,
										associativity: "leftToRight",
										operator: "=="
									}
								],
								position: {
									start: 1821,
									end: 1850
								},
								output: [{
									type: "raw",
									value: "var(--cui-font-family)",
									position: {
										start: 1850,
										end: 1872
									}
								}]
							},
							position: {
								open: {
									start: 1821,
									end: 1850
								},
								close: {
									start: 1872,
									end: 1908
								}
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.elseif",
								stack: [
									{
										type: "Twig.expression.type.variable",
										value: "fontFamily",
										match: ["fontFamily"]
									},
									{
										type: "Twig.expression.type.string",
										value: "heading"
									},
									{
										type: "Twig.expression.type.operator.binary",
										value: "==",
										precidence: 9,
										associativity: "leftToRight",
										operator: "=="
									}
								],
								position: {
									start: 1872,
									end: 1908
								},
								output: [{
									type: "raw",
									value: "var(--cui-font-family-heading, var(--cui-font-family))",
									position: {
										start: 1908,
										end: 1962
									}
								}]
							},
							position: {
								open: {
									start: 1872,
									end: 1908
								},
								close: {
									start: 1962,
									end: 1972
								}
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.else",
								match: ["else"],
								position: {
									start: 1962,
									end: 1972
								},
								output: [{
									type: "output",
									position: {
										start: 1972,
										end: 2008
									},
									stack: [{
										type: "Twig.expression.type.variable",
										value: "fontFamily",
										match: ["fontFamily"],
										position: {
											start: 1972,
											end: 2008
										}
									}, {
										type: "Twig.expression.type.filter",
										value: "escape",
										match: ["|escape", "escape"],
										position: {
											start: 1972,
											end: 2008
										},
										params: [
											{
												type: "Twig.expression.type.parameter.start",
												value: "(",
												match: ["("],
												position: {
													start: 1972,
													end: 2008
												}
											},
											{
												type: "Twig.expression.type.string",
												value: "html_attr",
												position: {
													start: 1972,
													end: 2008
												}
											},
											{
												type: "Twig.expression.type.parameter.end",
												value: ")",
												match: [")"],
												position: {
													start: 1972,
													end: 2008
												},
												expression: !1
											}
										]
									}]
								}]
							},
							position: {
								open: {
									start: 1962,
									end: 1972
								},
								close: {
									start: 2008,
									end: 2019
								}
							}
						},
						{
							type: "raw",
							value: ";\"\n  ",
							position: {
								start: 2019,
								end: 2024
							}
						}
					]
				},
				position: {
					open: {
						start: 1778,
						end: 1797
					},
					close: {
						start: 2024,
						end: 2035
					}
				}
			},
			{
				type: "raw",
				value: ">\n  ",
				position: {
					start: 2036,
					end: 2040
				}
			},
			{
				type: "output",
				position: {
					start: 2040,
					end: 2080
				},
				stack: [
					{
						type: "Twig.expression.type.variable",
						value: "content",
						match: ["content"],
						position: {
							start: 2040,
							end: 2080
						}
					},
					{
						type: "Twig.expression.type.filter",
						value: "default",
						match: ["|default", "default"],
						position: {
							start: 2040,
							end: 2080
						},
						params: [
							{
								type: "Twig.expression.type.parameter.start",
								value: "(",
								match: ["("],
								position: {
									start: 2040,
									end: 2080
								}
							},
							{
								type: "Twig.expression.type.string",
								value: "",
								position: {
									start: 2040,
									end: 2080
								}
							},
							{
								type: "Twig.expression.type.parameter.end",
								value: ")",
								match: [")"],
								position: {
									start: 2040,
									end: 2080
								},
								expression: !1
							}
						]
					},
					{
						type: "Twig.expression.type.filter",
						value: "escape",
						match: ["|escape", "escape"],
						position: {
							start: 2040,
							end: 2080
						},
						params: [
							{
								type: "Twig.expression.type.parameter.start",
								value: "(",
								match: ["("],
								position: {
									start: 2040,
									end: 2080
								}
							},
							{
								type: "Twig.expression.type.string",
								value: "html",
								position: {
									start: 2040,
									end: 2080
								}
							},
							{
								type: "Twig.expression.type.parameter.end",
								value: ")",
								match: [")"],
								position: {
									start: 2040,
									end: 2080
								},
								expression: !1
							}
						]
					}
				]
			},
			{
				type: "raw",
				value: "\n</",
				position: {
					start: 2080,
					end: 2083
				}
			},
			{
				type: "output",
				position: {
					start: 2083,
					end: 2099
				},
				stack: [{
					type: "Twig.expression.type.variable",
					value: "elementTag",
					match: ["elementTag"],
					position: {
						start: 2083,
						end: 2099
					}
				}]
			},
			{
				type: "raw",
				value: ">",
				position: {
					start: 2099,
					end: 2099
				}
			}
		],
		precompiled: !0
	});
	t.options.allowInlineIncludes = !0;
	try {
		let n = e.defaultAttributes ? e.defaultAttributes : [];
		return Array.isArray(n) || (n = Object.entries(n)), Ut(t.render({
			attributes: new F(n),
			...e
		}));
	} catch (e) {
		return Ut("An error occurred whilst rendering /Users/silviacremascoli/Development/Repositories/core-ui-library/src/twig/Typography/Typography.twig: " + e.toString());
	}
};
//#endregion
//#region src/twig/Typography/index.ts
function Gt(e) {
	return Wt(e);
}
function Kt(e) {
	return Gt(e);
}
X(P.default), P.default.cache(!1);
var qt = (e) => e, Jt = (e = {}) => {
	let t = (0, P.twig)({
		id: "/Users/silviacremascoli/Development/Repositories/core-ui-library/src/twig/Container/Container.twig",
		data: [
			{
				type: "raw",
				value: "\n",
				position: {
					start: 41,
					end: 42
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "tag",
					expression: [{
						type: "Twig.expression.type.variable",
						value: "as",
						match: ["as"]
					}, {
						type: "Twig.expression.type.filter",
						value: "default",
						match: ["|default", "default"],
						params: [
							{
								type: "Twig.expression.type.parameter.start",
								value: "(",
								match: ["("]
							},
							{
								type: "Twig.expression.type.string",
								value: "div"
							},
							{
								type: "Twig.expression.type.parameter.end",
								value: ")",
								match: [")"],
								expression: !1
							}
						]
					}],
					position: {
						start: 42,
						end: 75
					}
				},
				position: {
					start: 42,
					end: 75
				}
			},
			{
				type: "raw",
				value: "<",
				position: {
					start: 76,
					end: 77
				}
			},
			{
				type: "output",
				position: {
					start: 77,
					end: 86
				},
				stack: [{
					type: "Twig.expression.type.variable",
					value: "tag",
					match: ["tag"],
					position: {
						start: 77,
						end: 86
					}
				}]
			},
			{
				type: "raw",
				value: " class=\"\n  cui-container\n  cui-container--",
				position: {
					start: 86,
					end: 128
				}
			},
			{
				type: "output",
				position: {
					start: 128,
					end: 155
				},
				stack: [{
					type: "Twig.expression.type.variable",
					value: "size",
					match: ["size"],
					position: {
						start: 128,
						end: 155
					}
				}, {
					type: "Twig.expression.type.filter",
					value: "default",
					match: ["|default", "default"],
					position: {
						start: 128,
						end: 155
					},
					params: [
						{
							type: "Twig.expression.type.parameter.start",
							value: "(",
							match: ["("],
							position: {
								start: 128,
								end: 155
							}
						},
						{
							type: "Twig.expression.type.string",
							value: "large",
							position: {
								start: 128,
								end: 155
							}
						},
						{
							type: "Twig.expression.type.parameter.end",
							value: ")",
							match: [")"],
							position: {
								start: 128,
								end: 155
							},
							expression: !1
						}
					]
				}]
			},
			{
				type: "raw",
				value: "\n  ",
				position: {
					start: 155,
					end: 158
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "align",
							match: ["align"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.variable",
							value: "align",
							match: ["align"]
						},
						{
							type: "Twig.expression.type.string",
							value: ""
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "!=",
							precidence: 9,
							associativity: "leftToRight",
							operator: "!="
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						},
						{
							type: "Twig.expression.type.variable",
							value: "align",
							match: ["align"]
						},
						{
							type: "Twig.expression.type.string",
							value: "center"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "!=",
							precidence: 9,
							associativity: "leftToRight",
							operator: "!="
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 158,
						end: 221
					},
					output: [{
						type: "raw",
						value: "cui-container--align-",
						position: {
							start: 221,
							end: 242
						}
					}, {
						type: "output",
						position: {
							start: 242,
							end: 253
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "align",
							match: ["align"],
							position: {
								start: 242,
								end: 253
							}
						}]
					}]
				},
				position: {
					open: {
						start: 158,
						end: 221
					},
					close: {
						start: 253,
						end: 264
					}
				}
			},
			{
				type: "raw",
				value: "  ",
				position: {
					start: 265,
					end: 267
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "noPadding",
						match: ["noPadding"]
					}],
					position: {
						start: 267,
						end: 285
					},
					output: [{
						type: "raw",
						value: "cui-container--no-padding",
						position: {
							start: 285,
							end: 310
						}
					}]
				},
				position: {
					open: {
						start: 267,
						end: 285
					},
					close: {
						start: 310,
						end: 321
					}
				}
			},
			{
				type: "raw",
				value: "  ",
				position: {
					start: 322,
					end: 324
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "fluid",
						match: ["fluid"]
					}],
					position: {
						start: 324,
						end: 338
					},
					output: [{
						type: "raw",
						value: "cui-container--fluid",
						position: {
							start: 338,
							end: 358
						}
					}]
				},
				position: {
					open: {
						start: 324,
						end: 338
					},
					close: {
						start: 358,
						end: 369
					}
				}
			},
			{
				type: "raw",
				value: "  ",
				position: {
					start: 370,
					end: 372
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "queryable",
						match: ["queryable"]
					}],
					position: {
						start: 372,
						end: 390
					},
					output: [{
						type: "raw",
						value: "cui-container--queryable",
						position: {
							start: 390,
							end: 414
						}
					}]
				},
				position: {
					open: {
						start: 372,
						end: 390
					},
					close: {
						start: 414,
						end: 425
					}
				}
			},
			{
				type: "raw",
				value: "  ",
				position: {
					start: 426,
					end: 428
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "className",
						match: ["className"]
					}, {
						type: "Twig.expression.type.test",
						filter: "defined"
					}],
					position: {
						start: 428,
						end: 457
					},
					output: [{
						type: "raw",
						value: " ",
						position: {
							start: 457,
							end: 458
						}
					}, {
						type: "output",
						position: {
							start: 458,
							end: 477
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "className",
							match: ["className"],
							position: {
								start: 458,
								end: 477
							}
						}, {
							type: "Twig.expression.type.filter",
							value: "raw",
							match: ["|raw", "raw"],
							position: {
								start: 458,
								end: 477
							}
						}]
					}]
				},
				position: {
					open: {
						start: 428,
						end: 457
					},
					close: {
						start: 477,
						end: 488
					}
				}
			},
			{
				type: "raw",
				value: "\">\n  ",
				position: {
					start: 488,
					end: 493
				}
			},
			{
				type: "output",
				position: {
					start: 493,
					end: 510
				},
				stack: [{
					type: "Twig.expression.type.variable",
					value: "content",
					match: ["content"],
					position: {
						start: 493,
						end: 510
					}
				}, {
					type: "Twig.expression.type.filter",
					value: "raw",
					match: ["|raw", "raw"],
					position: {
						start: 493,
						end: 510
					}
				}]
			},
			{
				type: "raw",
				value: "\n</",
				position: {
					start: 510,
					end: 513
				}
			},
			{
				type: "output",
				position: {
					start: 513,
					end: 522
				},
				stack: [{
					type: "Twig.expression.type.variable",
					value: "tag",
					match: ["tag"],
					position: {
						start: 513,
						end: 522
					}
				}]
			},
			{
				type: "raw",
				value: ">\n",
				position: {
					start: 522,
					end: 522
				}
			}
		],
		precompiled: !0
	});
	t.options.allowInlineIncludes = !0;
	try {
		let n = e.defaultAttributes ? e.defaultAttributes : [];
		return Array.isArray(n) || (n = Object.entries(n)), qt(t.render({
			attributes: new F(n),
			...e
		}));
	} catch (e) {
		return qt("An error occurred whilst rendering /Users/silviacremascoli/Development/Repositories/core-ui-library/src/twig/Container/Container.twig: " + e.toString());
	}
};
//#endregion
//#region src/twig/Container/index.ts
function Yt(e) {
	return Jt(e);
}
X(P.default), P.default.cache(!1);
var Xt = (e) => e, Zt = (e = {}) => {
	let t = (0, P.twig)({
		id: "/Users/silviacremascoli/Development/Repositories/core-ui-library/src/twig/Grid/Row.twig",
		data: [
			{
				type: "raw",
				value: "\n",
				position: {
					start: 40,
					end: 41
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "tag",
					expression: [{
						type: "Twig.expression.type.variable",
						value: "as",
						match: ["as"]
					}, {
						type: "Twig.expression.type.filter",
						value: "default",
						match: ["|default", "default"],
						params: [
							{
								type: "Twig.expression.type.parameter.start",
								value: "(",
								match: ["("]
							},
							{
								type: "Twig.expression.type.string",
								value: "div"
							},
							{
								type: "Twig.expression.type.parameter.end",
								value: ")",
								match: [")"],
								expression: !1
							}
						]
					}],
					position: {
						start: 41,
						end: 74
					}
				},
				position: {
					start: 41,
					end: 74
				}
			},
			{
				type: "raw",
				value: "<",
				position: {
					start: 75,
					end: 76
				}
			},
			{
				type: "output",
				position: {
					start: 76,
					end: 85
				},
				stack: [{
					type: "Twig.expression.type.variable",
					value: "tag",
					match: ["tag"],
					position: {
						start: 76,
						end: 85
					}
				}]
			},
			{
				type: "raw",
				value: " class=\"cui-row",
				position: {
					start: 85,
					end: 100
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "cols",
						match: ["cols"]
					}],
					position: {
						start: 100,
						end: 113
					},
					output: [{
						type: "raw",
						value: " cui-row--cols-",
						position: {
							start: 113,
							end: 128
						}
					}, {
						type: "output",
						position: {
							start: 128,
							end: 138
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "cols",
							match: ["cols"],
							position: {
								start: 128,
								end: 138
							}
						}]
					}]
				},
				position: {
					open: {
						start: 100,
						end: 113
					},
					close: {
						start: 138,
						end: 149
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "colsSm",
						match: ["colsSm"]
					}],
					position: {
						start: 149,
						end: 164
					},
					output: [{
						type: "raw",
						value: " cui-row--cols-sm-",
						position: {
							start: 164,
							end: 182
						}
					}, {
						type: "output",
						position: {
							start: 182,
							end: 194
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "colsSm",
							match: ["colsSm"],
							position: {
								start: 182,
								end: 194
							}
						}]
					}]
				},
				position: {
					open: {
						start: 149,
						end: 164
					},
					close: {
						start: 194,
						end: 205
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "colsMd",
						match: ["colsMd"]
					}],
					position: {
						start: 205,
						end: 220
					},
					output: [{
						type: "raw",
						value: " cui-row--cols-md-",
						position: {
							start: 220,
							end: 238
						}
					}, {
						type: "output",
						position: {
							start: 238,
							end: 250
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "colsMd",
							match: ["colsMd"],
							position: {
								start: 238,
								end: 250
							}
						}]
					}]
				},
				position: {
					open: {
						start: 205,
						end: 220
					},
					close: {
						start: 250,
						end: 261
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "colsLg",
						match: ["colsLg"]
					}],
					position: {
						start: 261,
						end: 276
					},
					output: [{
						type: "raw",
						value: " cui-row--cols-lg-",
						position: {
							start: 276,
							end: 294
						}
					}, {
						type: "output",
						position: {
							start: 294,
							end: 306
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "colsLg",
							match: ["colsLg"],
							position: {
								start: 294,
								end: 306
							}
						}]
					}]
				},
				position: {
					open: {
						start: 261,
						end: 276
					},
					close: {
						start: 306,
						end: 317
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "colsXl",
						match: ["colsXl"]
					}],
					position: {
						start: 317,
						end: 332
					},
					output: [{
						type: "raw",
						value: " cui-row--cols-xl-",
						position: {
							start: 332,
							end: 350
						}
					}, {
						type: "output",
						position: {
							start: 350,
							end: 362
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "colsXl",
							match: ["colsXl"],
							position: {
								start: 350,
								end: 362
							}
						}]
					}]
				},
				position: {
					open: {
						start: 317,
						end: 332
					},
					close: {
						start: 362,
						end: 373
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "colsXxl",
						match: ["colsXxl"]
					}],
					position: {
						start: 373,
						end: 389
					},
					output: [{
						type: "raw",
						value: " cui-row--cols-xxl-",
						position: {
							start: 389,
							end: 408
						}
					}, {
						type: "output",
						position: {
							start: 408,
							end: 421
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "colsXxl",
							match: ["colsXxl"],
							position: {
								start: 408,
								end: 421
							}
						}]
					}]
				},
				position: {
					open: {
						start: 373,
						end: 389
					},
					close: {
						start: 421,
						end: 432
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "g",
						match: ["g"]
					}],
					position: {
						start: 432,
						end: 442
					},
					output: [{
						type: "raw",
						value: " cui-row--g-",
						position: {
							start: 442,
							end: 454
						}
					}, {
						type: "output",
						position: {
							start: 454,
							end: 461
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "g",
							match: ["g"],
							position: {
								start: 454,
								end: 461
							}
						}]
					}]
				},
				position: {
					open: {
						start: 432,
						end: 442
					},
					close: {
						start: 461,
						end: 472
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "gSm",
						match: ["gSm"]
					}],
					position: {
						start: 472,
						end: 484
					},
					output: [{
						type: "raw",
						value: " cui-row--g-sm-",
						position: {
							start: 484,
							end: 499
						}
					}, {
						type: "output",
						position: {
							start: 499,
							end: 508
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "gSm",
							match: ["gSm"],
							position: {
								start: 499,
								end: 508
							}
						}]
					}]
				},
				position: {
					open: {
						start: 472,
						end: 484
					},
					close: {
						start: 508,
						end: 519
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "gMd",
						match: ["gMd"]
					}],
					position: {
						start: 519,
						end: 531
					},
					output: [{
						type: "raw",
						value: " cui-row--g-md-",
						position: {
							start: 531,
							end: 546
						}
					}, {
						type: "output",
						position: {
							start: 546,
							end: 555
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "gMd",
							match: ["gMd"],
							position: {
								start: 546,
								end: 555
							}
						}]
					}]
				},
				position: {
					open: {
						start: 519,
						end: 531
					},
					close: {
						start: 555,
						end: 566
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "gLg",
						match: ["gLg"]
					}],
					position: {
						start: 566,
						end: 578
					},
					output: [{
						type: "raw",
						value: " cui-row--g-lg-",
						position: {
							start: 578,
							end: 593
						}
					}, {
						type: "output",
						position: {
							start: 593,
							end: 602
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "gLg",
							match: ["gLg"],
							position: {
								start: 593,
								end: 602
							}
						}]
					}]
				},
				position: {
					open: {
						start: 566,
						end: 578
					},
					close: {
						start: 602,
						end: 613
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "gXl",
						match: ["gXl"]
					}],
					position: {
						start: 613,
						end: 625
					},
					output: [{
						type: "raw",
						value: " cui-row--g-xl-",
						position: {
							start: 625,
							end: 640
						}
					}, {
						type: "output",
						position: {
							start: 640,
							end: 649
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "gXl",
							match: ["gXl"],
							position: {
								start: 640,
								end: 649
							}
						}]
					}]
				},
				position: {
					open: {
						start: 613,
						end: 625
					},
					close: {
						start: 649,
						end: 660
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "gXxl",
						match: ["gXxl"]
					}],
					position: {
						start: 660,
						end: 673
					},
					output: [{
						type: "raw",
						value: " cui-row--g-xxl-",
						position: {
							start: 673,
							end: 689
						}
					}, {
						type: "output",
						position: {
							start: 689,
							end: 699
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "gXxl",
							match: ["gXxl"],
							position: {
								start: 689,
								end: 699
							}
						}]
					}]
				},
				position: {
					open: {
						start: 660,
						end: 673
					},
					close: {
						start: 699,
						end: 710
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "gx",
						match: ["gx"]
					}],
					position: {
						start: 710,
						end: 721
					},
					output: [{
						type: "raw",
						value: " cui-row--gx-",
						position: {
							start: 721,
							end: 734
						}
					}, {
						type: "output",
						position: {
							start: 734,
							end: 742
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "gx",
							match: ["gx"],
							position: {
								start: 734,
								end: 742
							}
						}]
					}]
				},
				position: {
					open: {
						start: 710,
						end: 721
					},
					close: {
						start: 742,
						end: 753
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "gxSm",
						match: ["gxSm"]
					}],
					position: {
						start: 753,
						end: 766
					},
					output: [{
						type: "raw",
						value: " cui-row--gx-sm-",
						position: {
							start: 766,
							end: 782
						}
					}, {
						type: "output",
						position: {
							start: 782,
							end: 792
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "gxSm",
							match: ["gxSm"],
							position: {
								start: 782,
								end: 792
							}
						}]
					}]
				},
				position: {
					open: {
						start: 753,
						end: 766
					},
					close: {
						start: 792,
						end: 803
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "gxMd",
						match: ["gxMd"]
					}],
					position: {
						start: 803,
						end: 816
					},
					output: [{
						type: "raw",
						value: " cui-row--gx-md-",
						position: {
							start: 816,
							end: 832
						}
					}, {
						type: "output",
						position: {
							start: 832,
							end: 842
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "gxMd",
							match: ["gxMd"],
							position: {
								start: 832,
								end: 842
							}
						}]
					}]
				},
				position: {
					open: {
						start: 803,
						end: 816
					},
					close: {
						start: 842,
						end: 853
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "gxLg",
						match: ["gxLg"]
					}],
					position: {
						start: 853,
						end: 866
					},
					output: [{
						type: "raw",
						value: " cui-row--gx-lg-",
						position: {
							start: 866,
							end: 882
						}
					}, {
						type: "output",
						position: {
							start: 882,
							end: 892
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "gxLg",
							match: ["gxLg"],
							position: {
								start: 882,
								end: 892
							}
						}]
					}]
				},
				position: {
					open: {
						start: 853,
						end: 866
					},
					close: {
						start: 892,
						end: 903
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "gxXl",
						match: ["gxXl"]
					}],
					position: {
						start: 903,
						end: 916
					},
					output: [{
						type: "raw",
						value: " cui-row--gx-xl-",
						position: {
							start: 916,
							end: 932
						}
					}, {
						type: "output",
						position: {
							start: 932,
							end: 942
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "gxXl",
							match: ["gxXl"],
							position: {
								start: 932,
								end: 942
							}
						}]
					}]
				},
				position: {
					open: {
						start: 903,
						end: 916
					},
					close: {
						start: 942,
						end: 953
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "gxXxl",
						match: ["gxXxl"]
					}],
					position: {
						start: 953,
						end: 967
					},
					output: [{
						type: "raw",
						value: " cui-row--gx-xxl-",
						position: {
							start: 967,
							end: 984
						}
					}, {
						type: "output",
						position: {
							start: 984,
							end: 995
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "gxXxl",
							match: ["gxXxl"],
							position: {
								start: 984,
								end: 995
							}
						}]
					}]
				},
				position: {
					open: {
						start: 953,
						end: 967
					},
					close: {
						start: 995,
						end: 1006
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "gy",
						match: ["gy"]
					}],
					position: {
						start: 1006,
						end: 1017
					},
					output: [{
						type: "raw",
						value: " cui-row--gy-",
						position: {
							start: 1017,
							end: 1030
						}
					}, {
						type: "output",
						position: {
							start: 1030,
							end: 1038
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "gy",
							match: ["gy"],
							position: {
								start: 1030,
								end: 1038
							}
						}]
					}]
				},
				position: {
					open: {
						start: 1006,
						end: 1017
					},
					close: {
						start: 1038,
						end: 1049
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "gySm",
						match: ["gySm"]
					}],
					position: {
						start: 1049,
						end: 1062
					},
					output: [{
						type: "raw",
						value: " cui-row--gy-sm-",
						position: {
							start: 1062,
							end: 1078
						}
					}, {
						type: "output",
						position: {
							start: 1078,
							end: 1088
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "gySm",
							match: ["gySm"],
							position: {
								start: 1078,
								end: 1088
							}
						}]
					}]
				},
				position: {
					open: {
						start: 1049,
						end: 1062
					},
					close: {
						start: 1088,
						end: 1099
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "gyMd",
						match: ["gyMd"]
					}],
					position: {
						start: 1099,
						end: 1112
					},
					output: [{
						type: "raw",
						value: " cui-row--gy-md-",
						position: {
							start: 1112,
							end: 1128
						}
					}, {
						type: "output",
						position: {
							start: 1128,
							end: 1138
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "gyMd",
							match: ["gyMd"],
							position: {
								start: 1128,
								end: 1138
							}
						}]
					}]
				},
				position: {
					open: {
						start: 1099,
						end: 1112
					},
					close: {
						start: 1138,
						end: 1149
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "gyLg",
						match: ["gyLg"]
					}],
					position: {
						start: 1149,
						end: 1162
					},
					output: [{
						type: "raw",
						value: " cui-row--gy-lg-",
						position: {
							start: 1162,
							end: 1178
						}
					}, {
						type: "output",
						position: {
							start: 1178,
							end: 1188
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "gyLg",
							match: ["gyLg"],
							position: {
								start: 1178,
								end: 1188
							}
						}]
					}]
				},
				position: {
					open: {
						start: 1149,
						end: 1162
					},
					close: {
						start: 1188,
						end: 1199
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "gyXl",
						match: ["gyXl"]
					}],
					position: {
						start: 1199,
						end: 1212
					},
					output: [{
						type: "raw",
						value: " cui-row--gy-xl-",
						position: {
							start: 1212,
							end: 1228
						}
					}, {
						type: "output",
						position: {
							start: 1228,
							end: 1238
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "gyXl",
							match: ["gyXl"],
							position: {
								start: 1228,
								end: 1238
							}
						}]
					}]
				},
				position: {
					open: {
						start: 1199,
						end: 1212
					},
					close: {
						start: 1238,
						end: 1249
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "gyXxl",
						match: ["gyXxl"]
					}],
					position: {
						start: 1249,
						end: 1263
					},
					output: [{
						type: "raw",
						value: " cui-row--gy-xxl-",
						position: {
							start: 1263,
							end: 1280
						}
					}, {
						type: "output",
						position: {
							start: 1280,
							end: 1291
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "gyXxl",
							match: ["gyXxl"],
							position: {
								start: 1280,
								end: 1291
							}
						}]
					}]
				},
				position: {
					open: {
						start: 1249,
						end: 1263
					},
					close: {
						start: 1291,
						end: 1302
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "alignItems",
							match: ["alignItems"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.variable",
							value: "alignItems",
							match: ["alignItems"]
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 1302,
						end: 1347
					},
					output: [{
						type: "raw",
						value: " cui-row--align-items-",
						position: {
							start: 1347,
							end: 1369
						}
					}, {
						type: "output",
						position: {
							start: 1369,
							end: 1385
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "alignItems",
							match: ["alignItems"],
							position: {
								start: 1369,
								end: 1385
							}
						}]
					}]
				},
				position: {
					open: {
						start: 1302,
						end: 1347
					},
					close: {
						start: 1385,
						end: 1396
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "justifyContent",
							match: ["justifyContent"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.variable",
							value: "justifyContent",
							match: ["justifyContent"]
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 1396,
						end: 1449
					},
					output: [{
						type: "raw",
						value: " cui-row--justify-content-",
						position: {
							start: 1449,
							end: 1475
						}
					}, {
						type: "output",
						position: {
							start: 1475,
							end: 1495
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "justifyContent",
							match: ["justifyContent"],
							position: {
								start: 1475,
								end: 1495
							}
						}]
					}]
				},
				position: {
					open: {
						start: 1396,
						end: 1449
					},
					close: {
						start: 1495,
						end: 1506
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "auto",
						match: ["auto"]
					}],
					position: {
						start: 1506,
						end: 1519
					},
					output: [{
						type: "raw",
						value: " cui-row--auto",
						position: {
							start: 1519,
							end: 1533
						}
					}]
				},
				position: {
					open: {
						start: 1506,
						end: 1519
					},
					close: {
						start: 1533,
						end: 1544
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "className",
							match: ["className"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.variable",
							value: "className",
							match: ["className"]
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 1544,
						end: 1587
					},
					output: [{
						type: "raw",
						value: " ",
						position: {
							start: 1587,
							end: 1588
						}
					}, {
						type: "output",
						position: {
							start: 1588,
							end: 1607
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "className",
							match: ["className"],
							position: {
								start: 1588,
								end: 1607
							}
						}, {
							type: "Twig.expression.type.filter",
							value: "raw",
							match: ["|raw", "raw"],
							position: {
								start: 1588,
								end: 1607
							}
						}]
					}]
				},
				position: {
					open: {
						start: 1544,
						end: 1587
					},
					close: {
						start: 1607,
						end: 1618
					}
				}
			},
			{
				type: "raw",
				value: "\">",
				position: {
					start: 1618,
					end: 1620
				}
			},
			{
				type: "output",
				position: {
					start: 1620,
					end: 1637
				},
				stack: [{
					type: "Twig.expression.type.variable",
					value: "content",
					match: ["content"],
					position: {
						start: 1620,
						end: 1637
					}
				}, {
					type: "Twig.expression.type.filter",
					value: "raw",
					match: ["|raw", "raw"],
					position: {
						start: 1620,
						end: 1637
					}
				}]
			},
			{
				type: "raw",
				value: "</",
				position: {
					start: 1637,
					end: 1639
				}
			},
			{
				type: "output",
				position: {
					start: 1639,
					end: 1648
				},
				stack: [{
					type: "Twig.expression.type.variable",
					value: "tag",
					match: ["tag"],
					position: {
						start: 1639,
						end: 1648
					}
				}]
			},
			{
				type: "raw",
				value: ">\n",
				position: {
					start: 1648,
					end: 1648
				}
			}
		],
		precompiled: !0
	});
	t.options.allowInlineIncludes = !0;
	try {
		let n = e.defaultAttributes ? e.defaultAttributes : [];
		return Array.isArray(n) || (n = Object.entries(n)), Xt(t.render({
			attributes: new F(n),
			...e
		}));
	} catch (e) {
		return Xt("An error occurred whilst rendering /Users/silviacremascoli/Development/Repositories/core-ui-library/src/twig/Grid/Row.twig: " + e.toString());
	}
};
X(P.default), P.default.cache(!1);
var Qt = (e) => e, $t = (e = {}) => {
	let t = (0, P.twig)({
		id: "/Users/silviacremascoli/Development/Repositories/core-ui-library/src/twig/Grid/Col.twig",
		data: [
			{
				type: "raw",
				value: "\n",
				position: {
					start: 43,
					end: 44
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "cls",
					expression: [{
						type: "Twig.expression.type.string",
						value: "cui-col"
					}],
					position: {
						start: 44,
						end: 69
					}
				},
				position: {
					start: 44,
					end: 69
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "span",
							match: ["span"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.variable",
							value: "span",
							match: ["span"]
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 70,
						end: 103
					},
					output: [{
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "cls",
							expression: [
								{
									type: "Twig.expression.type.variable",
									value: "cls",
									match: ["cls"]
								},
								{
									type: "Twig.expression.type.string",
									value: " "
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								},
								{
									type: "Twig.expression.type.subexpression.end",
									value: ")",
									match: [")"],
									expression: !0,
									params: [
										{
											type: "Twig.expression.type.variable",
											value: "span",
											match: ["span"]
										},
										{
											type: "Twig.expression.type.string",
											value: "auto"
										},
										{
											type: "Twig.expression.type.operator.binary",
											value: "==",
											precidence: 9,
											associativity: "leftToRight",
											operator: "=="
										},
										{
											type: "Twig.expression.type.string",
											value: "cui-col-auto"
										},
										{
											type: "Twig.expression.type.string",
											value: "cui-col-"
										},
										{
											type: "Twig.expression.type.variable",
											value: "span",
											match: ["span"]
										},
										{
											type: "Twig.expression.type.operator.binary",
											value: "~",
											precidence: 6,
											associativity: "leftToRight",
											operator: "~"
										},
										{
											type: "Twig.expression.type.operator.binary",
											value: "?",
											precidence: 16,
											associativity: "rightToLeft",
											operator: "?"
										}
									]
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								}
							],
							position: {
								start: 103,
								end: 184
							}
						},
						position: {
							start: 103,
							end: 184
						}
					}]
				},
				position: {
					open: {
						start: 70,
						end: 103
					},
					close: {
						start: 184,
						end: 195
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "sm",
							match: ["sm"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.variable",
							value: "sm",
							match: ["sm"]
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 196,
						end: 225
					},
					output: [{
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "cls",
							expression: [
								{
									type: "Twig.expression.type.variable",
									value: "cls",
									match: ["cls"]
								},
								{
									type: "Twig.expression.type.string",
									value: " "
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								},
								{
									type: "Twig.expression.type.subexpression.end",
									value: ")",
									match: [")"],
									expression: !0,
									params: [
										{
											type: "Twig.expression.type.variable",
											value: "sm",
											match: ["sm"]
										},
										{
											type: "Twig.expression.type.string",
											value: "auto"
										},
										{
											type: "Twig.expression.type.operator.binary",
											value: "==",
											precidence: 9,
											associativity: "leftToRight",
											operator: "=="
										},
										{
											type: "Twig.expression.type.string",
											value: "cui-col-sm-auto"
										},
										{
											type: "Twig.expression.type.string",
											value: "cui-col-sm-"
										},
										{
											type: "Twig.expression.type.variable",
											value: "sm",
											match: ["sm"]
										},
										{
											type: "Twig.expression.type.operator.binary",
											value: "~",
											precidence: 6,
											associativity: "leftToRight",
											operator: "~"
										},
										{
											type: "Twig.expression.type.operator.binary",
											value: "?",
											precidence: 16,
											associativity: "rightToLeft",
											operator: "?"
										}
									]
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								}
							],
							position: {
								start: 225,
								end: 308
							}
						},
						position: {
							start: 225,
							end: 308
						}
					}]
				},
				position: {
					open: {
						start: 196,
						end: 225
					},
					close: {
						start: 308,
						end: 319
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "md",
							match: ["md"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.variable",
							value: "md",
							match: ["md"]
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 320,
						end: 349
					},
					output: [{
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "cls",
							expression: [
								{
									type: "Twig.expression.type.variable",
									value: "cls",
									match: ["cls"]
								},
								{
									type: "Twig.expression.type.string",
									value: " "
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								},
								{
									type: "Twig.expression.type.subexpression.end",
									value: ")",
									match: [")"],
									expression: !0,
									params: [
										{
											type: "Twig.expression.type.variable",
											value: "md",
											match: ["md"]
										},
										{
											type: "Twig.expression.type.string",
											value: "auto"
										},
										{
											type: "Twig.expression.type.operator.binary",
											value: "==",
											precidence: 9,
											associativity: "leftToRight",
											operator: "=="
										},
										{
											type: "Twig.expression.type.string",
											value: "cui-col-md-auto"
										},
										{
											type: "Twig.expression.type.string",
											value: "cui-col-md-"
										},
										{
											type: "Twig.expression.type.variable",
											value: "md",
											match: ["md"]
										},
										{
											type: "Twig.expression.type.operator.binary",
											value: "~",
											precidence: 6,
											associativity: "leftToRight",
											operator: "~"
										},
										{
											type: "Twig.expression.type.operator.binary",
											value: "?",
											precidence: 16,
											associativity: "rightToLeft",
											operator: "?"
										}
									]
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								}
							],
							position: {
								start: 349,
								end: 432
							}
						},
						position: {
							start: 349,
							end: 432
						}
					}]
				},
				position: {
					open: {
						start: 320,
						end: 349
					},
					close: {
						start: 432,
						end: 443
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "lg",
							match: ["lg"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.variable",
							value: "lg",
							match: ["lg"]
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 444,
						end: 473
					},
					output: [{
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "cls",
							expression: [
								{
									type: "Twig.expression.type.variable",
									value: "cls",
									match: ["cls"]
								},
								{
									type: "Twig.expression.type.string",
									value: " "
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								},
								{
									type: "Twig.expression.type.subexpression.end",
									value: ")",
									match: [")"],
									expression: !0,
									params: [
										{
											type: "Twig.expression.type.variable",
											value: "lg",
											match: ["lg"]
										},
										{
											type: "Twig.expression.type.string",
											value: "auto"
										},
										{
											type: "Twig.expression.type.operator.binary",
											value: "==",
											precidence: 9,
											associativity: "leftToRight",
											operator: "=="
										},
										{
											type: "Twig.expression.type.string",
											value: "cui-col-lg-auto"
										},
										{
											type: "Twig.expression.type.string",
											value: "cui-col-lg-"
										},
										{
											type: "Twig.expression.type.variable",
											value: "lg",
											match: ["lg"]
										},
										{
											type: "Twig.expression.type.operator.binary",
											value: "~",
											precidence: 6,
											associativity: "leftToRight",
											operator: "~"
										},
										{
											type: "Twig.expression.type.operator.binary",
											value: "?",
											precidence: 16,
											associativity: "rightToLeft",
											operator: "?"
										}
									]
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								}
							],
							position: {
								start: 473,
								end: 556
							}
						},
						position: {
							start: 473,
							end: 556
						}
					}]
				},
				position: {
					open: {
						start: 444,
						end: 473
					},
					close: {
						start: 556,
						end: 567
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "xl",
							match: ["xl"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.variable",
							value: "xl",
							match: ["xl"]
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 568,
						end: 597
					},
					output: [{
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "cls",
							expression: [
								{
									type: "Twig.expression.type.variable",
									value: "cls",
									match: ["cls"]
								},
								{
									type: "Twig.expression.type.string",
									value: " "
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								},
								{
									type: "Twig.expression.type.subexpression.end",
									value: ")",
									match: [")"],
									expression: !0,
									params: [
										{
											type: "Twig.expression.type.variable",
											value: "xl",
											match: ["xl"]
										},
										{
											type: "Twig.expression.type.string",
											value: "auto"
										},
										{
											type: "Twig.expression.type.operator.binary",
											value: "==",
											precidence: 9,
											associativity: "leftToRight",
											operator: "=="
										},
										{
											type: "Twig.expression.type.string",
											value: "cui-col-xl-auto"
										},
										{
											type: "Twig.expression.type.string",
											value: "cui-col-xl-"
										},
										{
											type: "Twig.expression.type.variable",
											value: "xl",
											match: ["xl"]
										},
										{
											type: "Twig.expression.type.operator.binary",
											value: "~",
											precidence: 6,
											associativity: "leftToRight",
											operator: "~"
										},
										{
											type: "Twig.expression.type.operator.binary",
											value: "?",
											precidence: 16,
											associativity: "rightToLeft",
											operator: "?"
										}
									]
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								}
							],
							position: {
								start: 597,
								end: 680
							}
						},
						position: {
							start: 597,
							end: 680
						}
					}]
				},
				position: {
					open: {
						start: 568,
						end: 597
					},
					close: {
						start: 680,
						end: 691
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "xxl",
							match: ["xxl"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.variable",
							value: "xxl",
							match: ["xxl"]
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 692,
						end: 723
					},
					output: [{
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "cls",
							expression: [
								{
									type: "Twig.expression.type.variable",
									value: "cls",
									match: ["cls"]
								},
								{
									type: "Twig.expression.type.string",
									value: " "
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								},
								{
									type: "Twig.expression.type.subexpression.end",
									value: ")",
									match: [")"],
									expression: !0,
									params: [
										{
											type: "Twig.expression.type.variable",
											value: "xxl",
											match: ["xxl"]
										},
										{
											type: "Twig.expression.type.string",
											value: "auto"
										},
										{
											type: "Twig.expression.type.operator.binary",
											value: "==",
											precidence: 9,
											associativity: "leftToRight",
											operator: "=="
										},
										{
											type: "Twig.expression.type.string",
											value: "cui-col-xxl-auto"
										},
										{
											type: "Twig.expression.type.string",
											value: "cui-col-xxl-"
										},
										{
											type: "Twig.expression.type.variable",
											value: "xxl",
											match: ["xxl"]
										},
										{
											type: "Twig.expression.type.operator.binary",
											value: "~",
											precidence: 6,
											associativity: "leftToRight",
											operator: "~"
										},
										{
											type: "Twig.expression.type.operator.binary",
											value: "?",
											precidence: 16,
											associativity: "rightToLeft",
											operator: "?"
										}
									]
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								}
							],
							position: {
								start: 723,
								end: 810
							}
						},
						position: {
							start: 723,
							end: 810
						}
					}]
				},
				position: {
					open: {
						start: 692,
						end: 723
					},
					close: {
						start: 810,
						end: 821
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "offset",
							match: ["offset"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.variable",
							value: "offset",
							match: ["offset"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "null",
							modifier: "not"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 822,
						end: 871
					},
					output: [{
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "cls",
							expression: [
								{
									type: "Twig.expression.type.variable",
									value: "cls",
									match: ["cls"]
								},
								{
									type: "Twig.expression.type.string",
									value: " cui-col--offset-"
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								},
								{
									type: "Twig.expression.type.variable",
									value: "offset",
									match: ["offset"]
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								}
							],
							position: {
								start: 871,
								end: 921
							}
						},
						position: {
							start: 871,
							end: 921
						}
					}]
				},
				position: {
					open: {
						start: 822,
						end: 871
					},
					close: {
						start: 921,
						end: 932
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "offsetSm",
							match: ["offsetSm"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.variable",
							value: "offsetSm",
							match: ["offsetSm"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "null",
							modifier: "not"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 933,
						end: 986
					},
					output: [{
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "cls",
							expression: [
								{
									type: "Twig.expression.type.variable",
									value: "cls",
									match: ["cls"]
								},
								{
									type: "Twig.expression.type.string",
									value: " cui-col--offset-sm-"
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								},
								{
									type: "Twig.expression.type.variable",
									value: "offsetSm",
									match: ["offsetSm"]
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								}
							],
							position: {
								start: 986,
								end: 1041
							}
						},
						position: {
							start: 986,
							end: 1041
						}
					}]
				},
				position: {
					open: {
						start: 933,
						end: 986
					},
					close: {
						start: 1041,
						end: 1052
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "offsetMd",
							match: ["offsetMd"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.variable",
							value: "offsetMd",
							match: ["offsetMd"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "null",
							modifier: "not"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 1053,
						end: 1106
					},
					output: [{
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "cls",
							expression: [
								{
									type: "Twig.expression.type.variable",
									value: "cls",
									match: ["cls"]
								},
								{
									type: "Twig.expression.type.string",
									value: " cui-col--offset-md-"
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								},
								{
									type: "Twig.expression.type.variable",
									value: "offsetMd",
									match: ["offsetMd"]
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								}
							],
							position: {
								start: 1106,
								end: 1161
							}
						},
						position: {
							start: 1106,
							end: 1161
						}
					}]
				},
				position: {
					open: {
						start: 1053,
						end: 1106
					},
					close: {
						start: 1161,
						end: 1172
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "offsetLg",
							match: ["offsetLg"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.variable",
							value: "offsetLg",
							match: ["offsetLg"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "null",
							modifier: "not"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 1173,
						end: 1226
					},
					output: [{
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "cls",
							expression: [
								{
									type: "Twig.expression.type.variable",
									value: "cls",
									match: ["cls"]
								},
								{
									type: "Twig.expression.type.string",
									value: " cui-col--offset-lg-"
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								},
								{
									type: "Twig.expression.type.variable",
									value: "offsetLg",
									match: ["offsetLg"]
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								}
							],
							position: {
								start: 1226,
								end: 1281
							}
						},
						position: {
							start: 1226,
							end: 1281
						}
					}]
				},
				position: {
					open: {
						start: 1173,
						end: 1226
					},
					close: {
						start: 1281,
						end: 1292
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "offsetXl",
							match: ["offsetXl"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.variable",
							value: "offsetXl",
							match: ["offsetXl"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "null",
							modifier: "not"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 1293,
						end: 1346
					},
					output: [{
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "cls",
							expression: [
								{
									type: "Twig.expression.type.variable",
									value: "cls",
									match: ["cls"]
								},
								{
									type: "Twig.expression.type.string",
									value: " cui-col--offset-xl-"
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								},
								{
									type: "Twig.expression.type.variable",
									value: "offsetXl",
									match: ["offsetXl"]
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								}
							],
							position: {
								start: 1346,
								end: 1401
							}
						},
						position: {
							start: 1346,
							end: 1401
						}
					}]
				},
				position: {
					open: {
						start: 1293,
						end: 1346
					},
					close: {
						start: 1401,
						end: 1412
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "offsetXxl",
							match: ["offsetXxl"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.variable",
							value: "offsetXxl",
							match: ["offsetXxl"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "null",
							modifier: "not"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 1413,
						end: 1468
					},
					output: [{
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "cls",
							expression: [
								{
									type: "Twig.expression.type.variable",
									value: "cls",
									match: ["cls"]
								},
								{
									type: "Twig.expression.type.string",
									value: " cui-col--offset-xxl-"
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								},
								{
									type: "Twig.expression.type.variable",
									value: "offsetXxl",
									match: ["offsetXxl"]
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								}
							],
							position: {
								start: 1468,
								end: 1525
							}
						},
						position: {
							start: 1468,
							end: 1525
						}
					}]
				},
				position: {
					open: {
						start: 1413,
						end: 1468
					},
					close: {
						start: 1525,
						end: 1536
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "order",
							match: ["order"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.variable",
							value: "order",
							match: ["order"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "null",
							modifier: "not"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 1537,
						end: 1584
					},
					output: [{
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "cls",
							expression: [
								{
									type: "Twig.expression.type.variable",
									value: "cls",
									match: ["cls"]
								},
								{
									type: "Twig.expression.type.string",
									value: " cui-col--order-"
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								},
								{
									type: "Twig.expression.type.variable",
									value: "order",
									match: ["order"]
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								}
							],
							position: {
								start: 1584,
								end: 1632
							}
						},
						position: {
							start: 1584,
							end: 1632
						}
					}]
				},
				position: {
					open: {
						start: 1537,
						end: 1584
					},
					close: {
						start: 1632,
						end: 1643
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "orderSm",
							match: ["orderSm"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.variable",
							value: "orderSm",
							match: ["orderSm"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "null",
							modifier: "not"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 1644,
						end: 1695
					},
					output: [{
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "cls",
							expression: [
								{
									type: "Twig.expression.type.variable",
									value: "cls",
									match: ["cls"]
								},
								{
									type: "Twig.expression.type.string",
									value: " cui-col--order-sm-"
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								},
								{
									type: "Twig.expression.type.variable",
									value: "orderSm",
									match: ["orderSm"]
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								}
							],
							position: {
								start: 1695,
								end: 1748
							}
						},
						position: {
							start: 1695,
							end: 1748
						}
					}]
				},
				position: {
					open: {
						start: 1644,
						end: 1695
					},
					close: {
						start: 1748,
						end: 1759
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "orderMd",
							match: ["orderMd"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.variable",
							value: "orderMd",
							match: ["orderMd"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "null",
							modifier: "not"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 1760,
						end: 1811
					},
					output: [{
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "cls",
							expression: [
								{
									type: "Twig.expression.type.variable",
									value: "cls",
									match: ["cls"]
								},
								{
									type: "Twig.expression.type.string",
									value: " cui-col--order-md-"
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								},
								{
									type: "Twig.expression.type.variable",
									value: "orderMd",
									match: ["orderMd"]
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								}
							],
							position: {
								start: 1811,
								end: 1864
							}
						},
						position: {
							start: 1811,
							end: 1864
						}
					}]
				},
				position: {
					open: {
						start: 1760,
						end: 1811
					},
					close: {
						start: 1864,
						end: 1875
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "orderLg",
							match: ["orderLg"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.variable",
							value: "orderLg",
							match: ["orderLg"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "null",
							modifier: "not"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 1876,
						end: 1927
					},
					output: [{
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "cls",
							expression: [
								{
									type: "Twig.expression.type.variable",
									value: "cls",
									match: ["cls"]
								},
								{
									type: "Twig.expression.type.string",
									value: " cui-col--order-lg-"
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								},
								{
									type: "Twig.expression.type.variable",
									value: "orderLg",
									match: ["orderLg"]
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								}
							],
							position: {
								start: 1927,
								end: 1980
							}
						},
						position: {
							start: 1927,
							end: 1980
						}
					}]
				},
				position: {
					open: {
						start: 1876,
						end: 1927
					},
					close: {
						start: 1980,
						end: 1991
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "orderXl",
							match: ["orderXl"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.variable",
							value: "orderXl",
							match: ["orderXl"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "null",
							modifier: "not"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 1992,
						end: 2043
					},
					output: [{
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "cls",
							expression: [
								{
									type: "Twig.expression.type.variable",
									value: "cls",
									match: ["cls"]
								},
								{
									type: "Twig.expression.type.string",
									value: " cui-col--order-xl-"
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								},
								{
									type: "Twig.expression.type.variable",
									value: "orderXl",
									match: ["orderXl"]
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								}
							],
							position: {
								start: 2043,
								end: 2096
							}
						},
						position: {
							start: 2043,
							end: 2096
						}
					}]
				},
				position: {
					open: {
						start: 1992,
						end: 2043
					},
					close: {
						start: 2096,
						end: 2107
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "orderXxl",
							match: ["orderXxl"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.variable",
							value: "orderXxl",
							match: ["orderXxl"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "null",
							modifier: "not"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 2108,
						end: 2161
					},
					output: [{
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "cls",
							expression: [
								{
									type: "Twig.expression.type.variable",
									value: "cls",
									match: ["cls"]
								},
								{
									type: "Twig.expression.type.string",
									value: " cui-col--order-xxl-"
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								},
								{
									type: "Twig.expression.type.variable",
									value: "orderXxl",
									match: ["orderXxl"]
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								}
							],
							position: {
								start: 2161,
								end: 2216
							}
						},
						position: {
							start: 2161,
							end: 2216
						}
					}]
				},
				position: {
					open: {
						start: 2108,
						end: 2161
					},
					close: {
						start: 2216,
						end: 2227
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "hide",
						match: ["hide"]
					}],
					position: {
						start: 2228,
						end: 2241
					},
					output: [{
						type: "raw",
						value: " cui-col--hide",
						position: {
							start: 2241,
							end: 2255
						}
					}]
				},
				position: {
					open: {
						start: 2228,
						end: 2241
					},
					close: {
						start: 2255,
						end: 2266
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "hideBelow",
							match: ["hideBelow"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.variable",
							value: "hideBelow",
							match: ["hideBelow"]
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 2267,
						end: 2310
					},
					output: [{
						type: "raw",
						value: " cui-col--hide-below-",
						position: {
							start: 2310,
							end: 2331
						}
					}, {
						type: "output",
						position: {
							start: 2331,
							end: 2346
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "hideBelow",
							match: ["hideBelow"],
							position: {
								start: 2331,
								end: 2346
							}
						}]
					}]
				},
				position: {
					open: {
						start: 2267,
						end: 2310
					},
					close: {
						start: 2346,
						end: 2357
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "showBelow",
							match: ["showBelow"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.variable",
							value: "showBelow",
							match: ["showBelow"]
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 2358,
						end: 2401
					},
					output: [{
						type: "raw",
						value: " cui-col--show-below-",
						position: {
							start: 2401,
							end: 2422
						}
					}, {
						type: "output",
						position: {
							start: 2422,
							end: 2437
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "showBelow",
							match: ["showBelow"],
							position: {
								start: 2422,
								end: 2437
							}
						}]
					}]
				},
				position: {
					open: {
						start: 2358,
						end: 2401
					},
					close: {
						start: 2437,
						end: 2448
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "className",
							match: ["className"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.variable",
							value: "className",
							match: ["className"]
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 2449,
						end: 2492
					},
					output: [{
						type: "raw",
						value: " ",
						position: {
							start: 2492,
							end: 2493
						}
					}, {
						type: "output",
						position: {
							start: 2493,
							end: 2512
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "className",
							match: ["className"],
							position: {
								start: 2493,
								end: 2512
							}
						}, {
							type: "Twig.expression.type.filter",
							value: "raw",
							match: ["|raw", "raw"],
							position: {
								start: 2493,
								end: 2512
							}
						}]
					}]
				},
				position: {
					open: {
						start: 2449,
						end: 2492
					},
					close: {
						start: 2512,
						end: 2523
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "tag",
					expression: [{
						type: "Twig.expression.type.variable",
						value: "as",
						match: ["as"]
					}, {
						type: "Twig.expression.type.filter",
						value: "default",
						match: ["|default", "default"],
						params: [
							{
								type: "Twig.expression.type.parameter.start",
								value: "(",
								match: ["("]
							},
							{
								type: "Twig.expression.type.string",
								value: "div"
							},
							{
								type: "Twig.expression.type.parameter.end",
								value: ")",
								match: [")"],
								expression: !1
							}
						]
					}],
					position: {
						start: 2524,
						end: 2557
					}
				},
				position: {
					start: 2524,
					end: 2557
				}
			},
			{
				type: "raw",
				value: "<",
				position: {
					start: 2558,
					end: 2559
				}
			},
			{
				type: "output",
				position: {
					start: 2559,
					end: 2568
				},
				stack: [{
					type: "Twig.expression.type.variable",
					value: "tag",
					match: ["tag"],
					position: {
						start: 2559,
						end: 2568
					}
				}]
			},
			{
				type: "raw",
				value: " class=\"",
				position: {
					start: 2568,
					end: 2576
				}
			},
			{
				type: "output",
				position: {
					start: 2576,
					end: 2585
				},
				stack: [{
					type: "Twig.expression.type.variable",
					value: "cls",
					match: ["cls"],
					position: {
						start: 2576,
						end: 2585
					}
				}]
			},
			{
				type: "raw",
				value: "\">",
				position: {
					start: 2585,
					end: 2587
				}
			},
			{
				type: "output",
				position: {
					start: 2587,
					end: 2604
				},
				stack: [{
					type: "Twig.expression.type.variable",
					value: "content",
					match: ["content"],
					position: {
						start: 2587,
						end: 2604
					}
				}, {
					type: "Twig.expression.type.filter",
					value: "raw",
					match: ["|raw", "raw"],
					position: {
						start: 2587,
						end: 2604
					}
				}]
			},
			{
				type: "raw",
				value: "</",
				position: {
					start: 2604,
					end: 2606
				}
			},
			{
				type: "output",
				position: {
					start: 2606,
					end: 2615
				},
				stack: [{
					type: "Twig.expression.type.variable",
					value: "tag",
					match: ["tag"],
					position: {
						start: 2606,
						end: 2615
					}
				}]
			},
			{
				type: "raw",
				value: ">\n",
				position: {
					start: 2615,
					end: 2615
				}
			}
		],
		precompiled: !0
	});
	t.options.allowInlineIncludes = !0;
	try {
		let n = e.defaultAttributes ? e.defaultAttributes : [];
		return Array.isArray(n) || (n = Object.entries(n)), Qt(t.render({
			attributes: new F(n),
			...e
		}));
	} catch (e) {
		return Qt("An error occurred whilst rendering /Users/silviacremascoli/Development/Repositories/core-ui-library/src/twig/Grid/Col.twig: " + e.toString());
	}
};
//#endregion
//#region src/twig/Grid/index.ts
function en(e) {
	return Zt(e);
}
function tn(e) {
	return $t(e);
}
X(P.default), P.default.cache(!1);
var nn = (e) => e, rn = (e = {}) => {
	let t = (0, P.twig)({
		id: "/Users/silviacremascoli/Development/Repositories/core-ui-library/src/twig/Select/Select.twig",
		data: [
			{
				type: "raw",
				value: "\n",
				position: {
					start: 38,
					end: 39
				}
			},
			{
				type: "raw",
				value: "\n",
				position: {
					start: 141,
					end: 142
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "selectId",
					expression: [{
						type: "Twig.expression.type.variable",
						value: "id",
						match: ["id"]
					}, {
						type: "Twig.expression.type.filter",
						value: "default",
						match: ["|default", "default"],
						params: [
							{
								type: "Twig.expression.type.parameter.start",
								value: "(",
								match: ["("]
							},
							{
								type: "Twig.expression.type.string",
								value: "cui-select-"
							},
							{
								type: "Twig.expression.type._function",
								fn: "random",
								params: [
									{
										type: "Twig.expression.type.parameter.start",
										value: "(",
										match: ["("]
									},
									{
										type: "Twig.expression.type.number",
										value: 999999999,
										match: ["999999999", null]
									},
									{
										type: "Twig.expression.type.parameter.end",
										value: ")",
										match: [")"],
										expression: !1
									}
								]
							},
							{
								type: "Twig.expression.type.operator.binary",
								value: "~",
								precidence: 6,
								associativity: "leftToRight",
								operator: "~"
							},
							{
								type: "Twig.expression.type.parameter.end",
								value: ")",
								match: [")"],
								expression: !1
							}
						]
					}],
					position: {
						start: 142,
						end: 208
					}
				},
				position: {
					start: 142,
					end: 208
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "errorId",
					expression: [
						{
							type: "Twig.expression.type.variable",
							value: "selectId",
							match: ["selectId"]
						},
						{
							type: "Twig.expression.type.string",
							value: "-error"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "~",
							precidence: 6,
							associativity: "leftToRight",
							operator: "~"
						}
					],
					position: {
						start: 209,
						end: 248
					}
				},
				position: {
					start: 209,
					end: 248
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "hasLabel",
					expression: [
						{
							type: "Twig.expression.type.variable",
							value: "label",
							match: ["label"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.variable",
							value: "label",
							match: ["label"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "empty",
							modifier: "not"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 249,
						end: 309
					}
				},
				position: {
					start: 249,
					end: 309
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "hasError",
					expression: [
						{
							type: "Twig.expression.type.variable",
							value: "error",
							match: ["error"]
						},
						{
							type: "Twig.expression.type.variable",
							value: "errorMessage",
							match: ["errorMessage"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						},
						{
							type: "Twig.expression.type.variable",
							value: "errorMessage",
							match: ["errorMessage"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "empty",
							modifier: "not"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 310,
						end: 394
					}
				},
				position: {
					start: 310,
					end: 394
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "describedBy",
					expression: [{
						type: "Twig.expression.type.subexpression.end",
						value: ")",
						match: [")"],
						expression: !0,
						params: [
							{
								type: "Twig.expression.type.variable",
								value: "ariaDescribedBy",
								match: ["ariaDescribedBy"]
							},
							{
								type: "Twig.expression.type.filter",
								value: "default",
								match: ["|default", "default"],
								params: [
									{
										type: "Twig.expression.type.parameter.start",
										value: "(",
										match: ["("]
									},
									{
										type: "Twig.expression.type.string",
										value: ""
									},
									{
										type: "Twig.expression.type.parameter.end",
										value: ")",
										match: [")"],
										expression: !1
									}
								]
							},
							{
								type: "Twig.expression.type.subexpression.end",
								value: ")",
								match: [")"],
								expression: !0,
								params: [
									{
										type: "Twig.expression.type.variable",
										value: "hasError",
										match: ["hasError"]
									},
									{
										type: "Twig.expression.type.string",
										value: " "
									},
									{
										type: "Twig.expression.type.variable",
										value: "errorId",
										match: ["errorId"]
									},
									{
										type: "Twig.expression.type.operator.binary",
										value: "~",
										precidence: 6,
										associativity: "leftToRight",
										operator: "~"
									},
									{
										type: "Twig.expression.type.string",
										value: ""
									},
									{
										type: "Twig.expression.type.operator.binary",
										value: "?",
										precidence: 16,
										associativity: "rightToLeft",
										operator: "?"
									}
								]
							},
							{
								type: "Twig.expression.type.operator.binary",
								value: "~",
								precidence: 6,
								associativity: "leftToRight",
								operator: "~"
							}
						]
					}, {
						type: "Twig.expression.type.filter",
						value: "trim",
						match: ["|trim", "trim"]
					}],
					position: {
						start: 395,
						end: 487
					}
				},
				position: {
					start: 395,
					end: 487
				}
			},
			{
				type: "raw",
				value: "\n<div class=\"cui-select-wrapper",
				position: {
					start: 488,
					end: 519
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "fullWidth",
						match: ["fullWidth"]
					}],
					position: {
						start: 519,
						end: 537
					},
					output: [{
						type: "raw",
						value: " cui-select-wrapper--full-width",
						position: {
							start: 537,
							end: 568
						}
					}]
				},
				position: {
					open: {
						start: 519,
						end: 537
					},
					close: {
						start: 568,
						end: 579
					}
				}
			},
			{
				type: "raw",
				value: "\">\n  ",
				position: {
					start: 579,
					end: 584
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "hasLabel",
						match: ["hasLabel"]
					}],
					position: {
						start: 584,
						end: 601
					},
					output: [
						{
							type: "raw",
							value: "  <label for=\"",
							position: {
								start: 602,
								end: 616
							}
						},
						{
							type: "output",
							position: {
								start: 616,
								end: 630
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "selectId",
								match: ["selectId"],
								position: {
									start: 616,
									end: 630
								}
							}]
						},
						{
							type: "raw",
							value: "\" class=\"cui-select-label\">\n    ",
							position: {
								start: 630,
								end: 662
							}
						},
						{
							type: "output",
							position: {
								start: 662,
								end: 673
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "label",
								match: ["label"],
								position: {
									start: 662,
									end: 673
								}
							}]
						},
						{
							type: "raw",
							value: "\n    ",
							position: {
								start: 673,
								end: 678
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [{
									type: "Twig.expression.type.variable",
									value: "required",
									match: ["required"]
								}],
								position: {
									start: 678,
									end: 695
								},
								output: [{
									type: "raw",
									value: "<span aria-hidden=\"true\">*</span>",
									position: {
										start: 695,
										end: 728
									}
								}]
							},
							position: {
								open: {
									start: 678,
									end: 695
								},
								close: {
									start: 728,
									end: 739
								}
							}
						},
						{
							type: "raw",
							value: "  </label>\n  ",
							position: {
								start: 740,
								end: 753
							}
						}
					]
				},
				position: {
					open: {
						start: 584,
						end: 601
					},
					close: {
						start: 753,
						end: 764
					}
				}
			},
			{
				type: "raw",
				value: "\n  <div class=\"cui-select-control\">\n    <select\n      id=\"",
				position: {
					start: 765,
					end: 823
				}
			},
			{
				type: "output",
				position: {
					start: 823,
					end: 837
				},
				stack: [{
					type: "Twig.expression.type.variable",
					value: "selectId",
					match: ["selectId"],
					position: {
						start: 823,
						end: 837
					}
				}]
			},
			{
				type: "raw",
				value: "\"\n      ",
				position: {
					start: 837,
					end: 845
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "name",
						match: ["name"]
					}, {
						type: "Twig.expression.type.test",
						filter: "defined"
					}],
					position: {
						start: 845,
						end: 869
					},
					output: [
						{
							type: "raw",
							value: "name=\"",
							position: {
								start: 869,
								end: 875
							}
						},
						{
							type: "output",
							position: {
								start: 875,
								end: 885
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "name",
								match: ["name"],
								position: {
									start: 875,
									end: 885
								}
							}]
						},
						{
							type: "raw",
							value: "\"",
							position: {
								start: 885,
								end: 886
							}
						}
					]
				},
				position: {
					open: {
						start: 845,
						end: 869
					},
					close: {
						start: 886,
						end: 897
					}
				}
			},
			{
				type: "raw",
				value: "      class=\"cui-select cui-select--",
				position: {
					start: 898,
					end: 934
				}
			},
			{
				type: "output",
				position: {
					start: 934,
					end: 962
				},
				stack: [{
					type: "Twig.expression.type.variable",
					value: "size",
					match: ["size"],
					position: {
						start: 934,
						end: 962
					}
				}, {
					type: "Twig.expression.type.filter",
					value: "default",
					match: ["|default", "default"],
					position: {
						start: 934,
						end: 962
					},
					params: [
						{
							type: "Twig.expression.type.parameter.start",
							value: "(",
							match: ["("],
							position: {
								start: 934,
								end: 962
							}
						},
						{
							type: "Twig.expression.type.string",
							value: "medium",
							position: {
								start: 934,
								end: 962
							}
						},
						{
							type: "Twig.expression.type.parameter.end",
							value: ")",
							match: [")"],
							position: {
								start: 934,
								end: 962
							},
							expression: !1
						}
					]
				}]
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "error",
						match: ["error"]
					}],
					position: {
						start: 962,
						end: 976
					},
					output: [{
						type: "raw",
						value: " cui-select--error",
						position: {
							start: 976,
							end: 994
						}
					}]
				},
				position: {
					open: {
						start: 962,
						end: 976
					},
					close: {
						start: 994,
						end: 1005
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "className",
						match: ["className"]
					}, {
						type: "Twig.expression.type.test",
						filter: "defined"
					}],
					position: {
						start: 1005,
						end: 1034
					},
					output: [{
						type: "raw",
						value: " ",
						position: {
							start: 1034,
							end: 1035
						}
					}, {
						type: "output",
						position: {
							start: 1035,
							end: 1054
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "className",
							match: ["className"],
							position: {
								start: 1035,
								end: 1054
							}
						}, {
							type: "Twig.expression.type.filter",
							value: "raw",
							match: ["|raw", "raw"],
							position: {
								start: 1035,
								end: 1054
							}
						}]
					}]
				},
				position: {
					open: {
						start: 1005,
						end: 1034
					},
					close: {
						start: 1054,
						end: 1065
					}
				}
			},
			{
				type: "raw",
				value: "\"\n      ",
				position: {
					start: 1065,
					end: 1073
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "disabled",
						match: ["disabled"]
					}],
					position: {
						start: 1073,
						end: 1090
					},
					output: [{
						type: "raw",
						value: "disabled",
						position: {
							start: 1090,
							end: 1098
						}
					}]
				},
				position: {
					open: {
						start: 1073,
						end: 1090
					},
					close: {
						start: 1098,
						end: 1109
					}
				}
			},
			{
				type: "raw",
				value: "      ",
				position: {
					start: 1110,
					end: 1116
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "required",
						match: ["required"]
					}],
					position: {
						start: 1116,
						end: 1133
					},
					output: [{
						type: "raw",
						value: "required",
						position: {
							start: 1133,
							end: 1141
						}
					}]
				},
				position: {
					open: {
						start: 1116,
						end: 1133
					},
					close: {
						start: 1141,
						end: 1152
					}
				}
			},
			{
				type: "raw",
				value: "      ",
				position: {
					start: 1153,
					end: 1159
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "hasLabel",
							match: ["hasLabel"]
						},
						{
							type: "Twig.expression.type.operator.unary",
							value: "not",
							precidence: 3,
							associativity: "rightToLeft",
							operator: "not"
						},
						{
							type: "Twig.expression.type.variable",
							value: "ariaLabel",
							match: ["ariaLabel"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 1159,
						end: 1205
					},
					output: [
						{
							type: "raw",
							value: "aria-label=\"",
							position: {
								start: 1205,
								end: 1217
							}
						},
						{
							type: "output",
							position: {
								start: 1217,
								end: 1232
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "ariaLabel",
								match: ["ariaLabel"],
								position: {
									start: 1217,
									end: 1232
								}
							}]
						},
						{
							type: "raw",
							value: "\"",
							position: {
								start: 1232,
								end: 1233
							}
						}
					]
				},
				position: {
					open: {
						start: 1159,
						end: 1205
					},
					close: {
						start: 1233,
						end: 1244
					}
				}
			},
			{
				type: "raw",
				value: "      ",
				position: {
					start: 1245,
					end: 1251
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "error",
						match: ["error"]
					}],
					position: {
						start: 1251,
						end: 1265
					},
					output: [{
						type: "raw",
						value: "aria-invalid=\"true\"",
						position: {
							start: 1265,
							end: 1284
						}
					}]
				},
				position: {
					open: {
						start: 1251,
						end: 1265
					},
					close: {
						start: 1284,
						end: 1295
					}
				}
			},
			{
				type: "raw",
				value: "      ",
				position: {
					start: 1296,
					end: 1302
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "describedBy",
						match: ["describedBy"]
					}, {
						type: "Twig.expression.type.test",
						filter: "empty",
						modifier: "not"
					}],
					position: {
						start: 1302,
						end: 1335
					},
					output: [
						{
							type: "raw",
							value: "aria-describedby=\"",
							position: {
								start: 1335,
								end: 1353
							}
						},
						{
							type: "output",
							position: {
								start: 1353,
								end: 1370
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "describedBy",
								match: ["describedBy"],
								position: {
									start: 1353,
									end: 1370
								}
							}]
						},
						{
							type: "raw",
							value: "\"",
							position: {
								start: 1370,
								end: 1371
							}
						}
					]
				},
				position: {
					open: {
						start: 1302,
						end: 1335
					},
					close: {
						start: 1371,
						end: 1382
					}
				}
			},
			{
				type: "raw",
				value: "    >\n      <option value=\"\" disabled hidden ",
				position: {
					start: 1383,
					end: 1428
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "value",
							match: ["value"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined",
							modifier: "not"
						},
						{
							type: "Twig.expression.type.variable",
							value: "value",
							match: ["value"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "empty"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "or",
							precidence: 14,
							associativity: "leftToRight",
							operator: "or"
						}
					],
					position: {
						start: 1428,
						end: 1475
					},
					output: [{
						type: "raw",
						value: "selected",
						position: {
							start: 1475,
							end: 1483
						}
					}]
				},
				position: {
					open: {
						start: 1428,
						end: 1475
					},
					close: {
						start: 1483,
						end: 1494
					}
				}
			},
			{
				type: "raw",
				value: ">",
				position: {
					start: 1494,
					end: 1495
				}
			},
			{
				type: "output",
				position: {
					start: 1495,
					end: 1540
				},
				stack: [{
					type: "Twig.expression.type.variable",
					value: "placeholder",
					match: ["placeholder"],
					position: {
						start: 1495,
						end: 1540
					}
				}, {
					type: "Twig.expression.type.filter",
					value: "default",
					match: ["|default", "default"],
					position: {
						start: 1495,
						end: 1540
					},
					params: [
						{
							type: "Twig.expression.type.parameter.start",
							value: "(",
							match: ["("],
							position: {
								start: 1495,
								end: 1540
							}
						},
						{
							type: "Twig.expression.type.string",
							value: "Select an option",
							position: {
								start: 1495,
								end: 1540
							}
						},
						{
							type: "Twig.expression.type.parameter.end",
							value: ")",
							match: [")"],
							position: {
								start: 1495,
								end: 1540
							},
							expression: !1
						}
					]
				}]
			},
			{
				type: "raw",
				value: "</option>\n      ",
				position: {
					start: 1540,
					end: 1556
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.for",
					keyVar: null,
					valueVar: "option",
					expression: [{
						type: "Twig.expression.type.variable",
						value: "options",
						match: ["options"]
					}, {
						type: "Twig.expression.type.filter",
						value: "default",
						match: ["|default", "default"],
						params: [
							{
								type: "Twig.expression.type.parameter.start",
								value: "(",
								match: ["("]
							},
							{
								type: "Twig.expression.type.array.start",
								value: "[",
								match: ["["]
							},
							{
								type: "Twig.expression.type.array.end",
								value: "]",
								match: ["]"]
							},
							{
								type: "Twig.expression.type.parameter.end",
								value: ")",
								match: [")"],
								expression: !1
							}
						]
					}],
					position: {
						start: 1556,
						end: 1595
					},
					output: [
						{
							type: "raw",
							value: "      <option value=\"",
							position: {
								start: 1596,
								end: 1617
							}
						},
						{
							type: "output",
							position: {
								start: 1617,
								end: 1635
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "option",
								match: ["option"],
								position: {
									start: 1617,
									end: 1635
								}
							}, {
								type: "Twig.expression.type.key.period",
								position: {
									start: 1617,
									end: 1635
								},
								key: "value"
							}]
						},
						{
							type: "raw",
							value: "\"",
							position: {
								start: 1635,
								end: 1636
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [{
									type: "Twig.expression.type.variable",
									value: "option",
									match: ["option"]
								}, {
									type: "Twig.expression.type.key.period",
									key: "disabled"
								}],
								position: {
									start: 1636,
									end: 1660
								},
								output: [{
									type: "raw",
									value: " disabled",
									position: {
										start: 1660,
										end: 1669
									}
								}]
							},
							position: {
								open: {
									start: 1636,
									end: 1660
								},
								close: {
									start: 1669,
									end: 1680
								}
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [
									{
										type: "Twig.expression.type.variable",
										value: "option",
										match: ["option"]
									},
									{
										type: "Twig.expression.type.key.period",
										key: "value"
									},
									{
										type: "Twig.expression.type.variable",
										value: "value",
										match: ["value"]
									},
									{
										type: "Twig.expression.type.filter",
										value: "default",
										match: ["|default", "default"],
										params: [
											{
												type: "Twig.expression.type.parameter.start",
												value: "(",
												match: ["("]
											},
											{
												type: "Twig.expression.type.string",
												value: ""
											},
											{
												type: "Twig.expression.type.parameter.end",
												value: ")",
												match: [")"],
												expression: !1
											}
										]
									},
									{
										type: "Twig.expression.type.operator.binary",
										value: "==",
										precidence: 9,
										associativity: "leftToRight",
										operator: "=="
									}
								],
								position: {
									start: 1680,
									end: 1722
								},
								output: [{
									type: "raw",
									value: " selected",
									position: {
										start: 1722,
										end: 1731
									}
								}]
							},
							position: {
								open: {
									start: 1680,
									end: 1722
								},
								close: {
									start: 1731,
									end: 1742
								}
							}
						},
						{
							type: "raw",
							value: ">",
							position: {
								start: 1742,
								end: 1743
							}
						},
						{
							type: "output",
							position: {
								start: 1743,
								end: 1761
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "option",
								match: ["option"],
								position: {
									start: 1743,
									end: 1761
								}
							}, {
								type: "Twig.expression.type.key.period",
								position: {
									start: 1743,
									end: 1761
								},
								key: "label"
							}]
						},
						{
							type: "raw",
							value: "</option>\n      ",
							position: {
								start: 1761,
								end: 1777
							}
						}
					]
				},
				position: {
					open: {
						start: 1556,
						end: 1595
					},
					close: {
						start: 1777,
						end: 1789
					}
				}
			},
			{
				type: "raw",
				value: "    </select>\n\n    <div class=\"cui-select-arrow\" aria-hidden=\"true\">",
				position: {
					start: 1790,
					end: 1858
				}
			},
			{
				type: "output",
				position: {
					start: 1858,
					end: 1879
				},
				stack: [{
					type: "Twig.expression.type.variable",
					value: "arrowMarkup",
					match: ["arrowMarkup"],
					position: {
						start: 1858,
						end: 1879
					}
				}, {
					type: "Twig.expression.type.filter",
					value: "raw",
					match: ["|raw", "raw"],
					position: {
						start: 1858,
						end: 1879
					}
				}]
			},
			{
				type: "raw",
				value: "</div>\n  </div>\n\n  ",
				position: {
					start: 1879,
					end: 1898
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "hasError",
						match: ["hasError"]
					}],
					position: {
						start: 1898,
						end: 1915
					},
					output: [
						{
							type: "raw",
							value: "  <span id=\"",
							position: {
								start: 1916,
								end: 1928
							}
						},
						{
							type: "output",
							position: {
								start: 1928,
								end: 1941
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "errorId",
								match: ["errorId"],
								position: {
									start: 1928,
									end: 1941
								}
							}]
						},
						{
							type: "raw",
							value: "\" class=\"cui-select-error-message\" role=\"alert\">",
							position: {
								start: 1941,
								end: 1989
							}
						},
						{
							type: "output",
							position: {
								start: 1989,
								end: 2007
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "errorMessage",
								match: ["errorMessage"],
								position: {
									start: 1989,
									end: 2007
								}
							}]
						},
						{
							type: "raw",
							value: "</span>\n  ",
							position: {
								start: 2007,
								end: 2017
							}
						}
					]
				},
				position: {
					open: {
						start: 1898,
						end: 1915
					},
					close: {
						start: 2017,
						end: 2028
					}
				}
			},
			{
				type: "raw",
				value: "</div>\n",
				position: {
					start: 2029,
					end: 2029
				}
			}
		],
		precompiled: !0
	});
	t.options.allowInlineIncludes = !0;
	try {
		let n = e.defaultAttributes ? e.defaultAttributes : [];
		return Array.isArray(n) || (n = Object.entries(n)), nn(t.render({
			attributes: new F(n),
			...e
		}));
	} catch (e) {
		return nn("An error occurred whilst rendering /Users/silviacremascoli/Development/Repositories/core-ui-library/src/twig/Select/Select.twig: " + e.toString());
	}
};
//#endregion
//#region src/twig/Select/index.ts
function an(e) {
	return rn({
		...e,
		arrowMarkup: t("chevron-down") ?? ""
	});
}
function on(e = document) {
	e.addEventListener("keydown", (e) => {
		let t = e.target;
		t?.tagName === "SELECT" && t.classList.contains("cui-select") && r(e);
	});
}
X(P.default), P.default.cache(!1);
var sn = (e) => e, cn = (e = {}) => {
	let t = (0, P.twig)({
		id: "/Users/silviacremascoli/Development/Repositories/core-ui-library/src/twig/Textarea/Textarea.twig",
		data: [
			{
				type: "raw",
				value: "\n",
				position: {
					start: 40,
					end: 41
				}
			},
			{
				type: "raw",
				value: "\n",
				position: {
					start: 143,
					end: 144
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "textareaId",
					expression: [{
						type: "Twig.expression.type.variable",
						value: "id",
						match: ["id"]
					}, {
						type: "Twig.expression.type.filter",
						value: "default",
						match: ["|default", "default"],
						params: [
							{
								type: "Twig.expression.type.parameter.start",
								value: "(",
								match: ["("]
							},
							{
								type: "Twig.expression.type.string",
								value: "cui-textarea-"
							},
							{
								type: "Twig.expression.type._function",
								fn: "random",
								params: [
									{
										type: "Twig.expression.type.parameter.start",
										value: "(",
										match: ["("]
									},
									{
										type: "Twig.expression.type.number",
										value: 999999999,
										match: ["999999999", null]
									},
									{
										type: "Twig.expression.type.parameter.end",
										value: ")",
										match: [")"],
										expression: !1
									}
								]
							},
							{
								type: "Twig.expression.type.operator.binary",
								value: "~",
								precidence: 6,
								associativity: "leftToRight",
								operator: "~"
							},
							{
								type: "Twig.expression.type.parameter.end",
								value: ")",
								match: [")"],
								expression: !1
							}
						]
					}],
					position: {
						start: 144,
						end: 214
					}
				},
				position: {
					start: 144,
					end: 214
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "errorId",
					expression: [
						{
							type: "Twig.expression.type.variable",
							value: "textareaId",
							match: ["textareaId"]
						},
						{
							type: "Twig.expression.type.string",
							value: "-error"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "~",
							precidence: 6,
							associativity: "leftToRight",
							operator: "~"
						}
					],
					position: {
						start: 215,
						end: 256
					}
				},
				position: {
					start: 215,
					end: 256
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "hasLabel",
					expression: [
						{
							type: "Twig.expression.type.variable",
							value: "label",
							match: ["label"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.variable",
							value: "label",
							match: ["label"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "empty",
							modifier: "not"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 257,
						end: 317
					}
				},
				position: {
					start: 257,
					end: 317
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "hasError",
					expression: [
						{
							type: "Twig.expression.type.variable",
							value: "error",
							match: ["error"]
						},
						{
							type: "Twig.expression.type.variable",
							value: "errorMessage",
							match: ["errorMessage"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						},
						{
							type: "Twig.expression.type.variable",
							value: "errorMessage",
							match: ["errorMessage"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "empty",
							modifier: "not"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 318,
						end: 402
					}
				},
				position: {
					start: 318,
					end: 402
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "hasMaxLength",
					expression: [{
						type: "Twig.expression.type.variable",
						value: "maxLength",
						match: ["maxLength"]
					}, {
						type: "Twig.expression.type.test",
						filter: "defined"
					}],
					position: {
						start: 403,
						end: 448
					}
				},
				position: {
					start: 403,
					end: 448
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "describedBy",
					expression: [{
						type: "Twig.expression.type.subexpression.end",
						value: ")",
						match: [")"],
						expression: !0,
						params: [
							{
								type: "Twig.expression.type.variable",
								value: "ariaDescribedBy",
								match: ["ariaDescribedBy"]
							},
							{
								type: "Twig.expression.type.filter",
								value: "default",
								match: ["|default", "default"],
								params: [
									{
										type: "Twig.expression.type.parameter.start",
										value: "(",
										match: ["("]
									},
									{
										type: "Twig.expression.type.string",
										value: ""
									},
									{
										type: "Twig.expression.type.parameter.end",
										value: ")",
										match: [")"],
										expression: !1
									}
								]
							},
							{
								type: "Twig.expression.type.subexpression.end",
								value: ")",
								match: [")"],
								expression: !0,
								params: [
									{
										type: "Twig.expression.type.variable",
										value: "hasError",
										match: ["hasError"]
									},
									{
										type: "Twig.expression.type.string",
										value: " "
									},
									{
										type: "Twig.expression.type.variable",
										value: "errorId",
										match: ["errorId"]
									},
									{
										type: "Twig.expression.type.operator.binary",
										value: "~",
										precidence: 6,
										associativity: "leftToRight",
										operator: "~"
									},
									{
										type: "Twig.expression.type.string",
										value: ""
									},
									{
										type: "Twig.expression.type.operator.binary",
										value: "?",
										precidence: 16,
										associativity: "rightToLeft",
										operator: "?"
									}
								]
							},
							{
								type: "Twig.expression.type.operator.binary",
								value: "~",
								precidence: 6,
								associativity: "leftToRight",
								operator: "~"
							}
						]
					}, {
						type: "Twig.expression.type.filter",
						value: "trim",
						match: ["|trim", "trim"]
					}],
					position: {
						start: 449,
						end: 541
					}
				},
				position: {
					start: 449,
					end: 541
				}
			},
			{
				type: "raw",
				value: "\n<div class=\"cui-textarea-wrapper\">\n  ",
				position: {
					start: 542,
					end: 580
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "hasLabel",
						match: ["hasLabel"]
					}],
					position: {
						start: 580,
						end: 597
					},
					output: [
						{
							type: "raw",
							value: "  <label for=\"",
							position: {
								start: 598,
								end: 612
							}
						},
						{
							type: "output",
							position: {
								start: 612,
								end: 628
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "textareaId",
								match: ["textareaId"],
								position: {
									start: 612,
									end: 628
								}
							}]
						},
						{
							type: "raw",
							value: "\" class=\"cui-textarea-label\">\n    ",
							position: {
								start: 628,
								end: 662
							}
						},
						{
							type: "output",
							position: {
								start: 662,
								end: 673
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "label",
								match: ["label"],
								position: {
									start: 662,
									end: 673
								}
							}]
						},
						{
							type: "raw",
							value: "\n    ",
							position: {
								start: 673,
								end: 678
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [{
									type: "Twig.expression.type.variable",
									value: "required",
									match: ["required"]
								}],
								position: {
									start: 678,
									end: 695
								},
								output: [{
									type: "raw",
									value: "<span aria-hidden=\"true\">*</span>",
									position: {
										start: 695,
										end: 728
									}
								}]
							},
							position: {
								open: {
									start: 678,
									end: 695
								},
								close: {
									start: 728,
									end: 739
								}
							}
						},
						{
							type: "raw",
							value: "  </label>\n  ",
							position: {
								start: 740,
								end: 753
							}
						}
					]
				},
				position: {
					open: {
						start: 580,
						end: 597
					},
					close: {
						start: 753,
						end: 764
					}
				}
			},
			{
				type: "raw",
				value: "\n  <textarea\n    id=\"",
				position: {
					start: 765,
					end: 786
				}
			},
			{
				type: "output",
				position: {
					start: 786,
					end: 802
				},
				stack: [{
					type: "Twig.expression.type.variable",
					value: "textareaId",
					match: ["textareaId"],
					position: {
						start: 786,
						end: 802
					}
				}]
			},
			{
				type: "raw",
				value: "\"\n    ",
				position: {
					start: 802,
					end: 808
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "name",
						match: ["name"]
					}, {
						type: "Twig.expression.type.test",
						filter: "defined"
					}],
					position: {
						start: 808,
						end: 832
					},
					output: [
						{
							type: "raw",
							value: "name=\"",
							position: {
								start: 832,
								end: 838
							}
						},
						{
							type: "output",
							position: {
								start: 838,
								end: 848
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "name",
								match: ["name"],
								position: {
									start: 838,
									end: 848
								}
							}]
						},
						{
							type: "raw",
							value: "\"",
							position: {
								start: 848,
								end: 849
							}
						}
					]
				},
				position: {
					open: {
						start: 808,
						end: 832
					},
					close: {
						start: 849,
						end: 860
					}
				}
			},
			{
				type: "raw",
				value: "    class=\"cui-textarea cui-textarea--",
				position: {
					start: 861,
					end: 899
				}
			},
			{
				type: "output",
				position: {
					start: 899,
					end: 927
				},
				stack: [{
					type: "Twig.expression.type.variable",
					value: "size",
					match: ["size"],
					position: {
						start: 899,
						end: 927
					}
				}, {
					type: "Twig.expression.type.filter",
					value: "default",
					match: ["|default", "default"],
					position: {
						start: 899,
						end: 927
					},
					params: [
						{
							type: "Twig.expression.type.parameter.start",
							value: "(",
							match: ["("],
							position: {
								start: 899,
								end: 927
							}
						},
						{
							type: "Twig.expression.type.string",
							value: "medium",
							position: {
								start: 899,
								end: 927
							}
						},
						{
							type: "Twig.expression.type.parameter.end",
							value: ")",
							match: [")"],
							position: {
								start: 899,
								end: 927
							},
							expression: !1
						}
					]
				}]
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "error",
						match: ["error"]
					}],
					position: {
						start: 927,
						end: 941
					},
					output: [{
						type: "raw",
						value: " cui-textarea--error",
						position: {
							start: 941,
							end: 961
						}
					}]
				},
				position: {
					open: {
						start: 927,
						end: 941
					},
					close: {
						start: 961,
						end: 972
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "readOnly",
						match: ["readOnly"]
					}],
					position: {
						start: 972,
						end: 989
					},
					output: [{
						type: "raw",
						value: " cui-textarea--read-only",
						position: {
							start: 989,
							end: 1013
						}
					}]
				},
				position: {
					open: {
						start: 972,
						end: 989
					},
					close: {
						start: 1013,
						end: 1024
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "className",
						match: ["className"]
					}, {
						type: "Twig.expression.type.test",
						filter: "defined"
					}],
					position: {
						start: 1024,
						end: 1053
					},
					output: [{
						type: "raw",
						value: " ",
						position: {
							start: 1053,
							end: 1054
						}
					}, {
						type: "output",
						position: {
							start: 1054,
							end: 1073
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "className",
							match: ["className"],
							position: {
								start: 1054,
								end: 1073
							}
						}, {
							type: "Twig.expression.type.filter",
							value: "raw",
							match: ["|raw", "raw"],
							position: {
								start: 1054,
								end: 1073
							}
						}]
					}]
				},
				position: {
					open: {
						start: 1024,
						end: 1053
					},
					close: {
						start: 1073,
						end: 1084
					}
				}
			},
			{
				type: "raw",
				value: "\"\n    placeholder=\"",
				position: {
					start: 1084,
					end: 1103
				}
			},
			{
				type: "output",
				position: {
					start: 1103,
					end: 1132
				},
				stack: [{
					type: "Twig.expression.type.variable",
					value: "placeholder",
					match: ["placeholder"],
					position: {
						start: 1103,
						end: 1132
					}
				}, {
					type: "Twig.expression.type.filter",
					value: "default",
					match: ["|default", "default"],
					position: {
						start: 1103,
						end: 1132
					},
					params: [
						{
							type: "Twig.expression.type.parameter.start",
							value: "(",
							match: ["("],
							position: {
								start: 1103,
								end: 1132
							}
						},
						{
							type: "Twig.expression.type.string",
							value: "",
							position: {
								start: 1103,
								end: 1132
							}
						},
						{
							type: "Twig.expression.type.parameter.end",
							value: ")",
							match: [")"],
							position: {
								start: 1103,
								end: 1132
							},
							expression: !1
						}
					]
				}]
			},
			{
				type: "raw",
				value: "\"\n    rows=\"",
				position: {
					start: 1132,
					end: 1144
				}
			},
			{
				type: "output",
				position: {
					start: 1144,
					end: 1165
				},
				stack: [{
					type: "Twig.expression.type.variable",
					value: "rows",
					match: ["rows"],
					position: {
						start: 1144,
						end: 1165
					}
				}, {
					type: "Twig.expression.type.filter",
					value: "default",
					match: ["|default", "default"],
					position: {
						start: 1144,
						end: 1165
					},
					params: [
						{
							type: "Twig.expression.type.parameter.start",
							value: "(",
							match: ["("],
							position: {
								start: 1144,
								end: 1165
							}
						},
						{
							type: "Twig.expression.type.number",
							value: 4,
							match: ["4", null],
							position: {
								start: 1144,
								end: 1165
							}
						},
						{
							type: "Twig.expression.type.parameter.end",
							value: ")",
							match: [")"],
							position: {
								start: 1144,
								end: 1165
							},
							expression: !1
						}
					]
				}]
			},
			{
				type: "raw",
				value: "\"\n    ",
				position: {
					start: 1165,
					end: 1171
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "cols",
						match: ["cols"]
					}, {
						type: "Twig.expression.type.test",
						filter: "defined"
					}],
					position: {
						start: 1171,
						end: 1195
					},
					output: [
						{
							type: "raw",
							value: "cols=\"",
							position: {
								start: 1195,
								end: 1201
							}
						},
						{
							type: "output",
							position: {
								start: 1201,
								end: 1211
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "cols",
								match: ["cols"],
								position: {
									start: 1201,
									end: 1211
								}
							}]
						},
						{
							type: "raw",
							value: "\"",
							position: {
								start: 1211,
								end: 1212
							}
						}
					]
				},
				position: {
					open: {
						start: 1171,
						end: 1195
					},
					close: {
						start: 1212,
						end: 1223
					}
				}
			},
			{
				type: "raw",
				value: "    ",
				position: {
					start: 1224,
					end: 1228
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "disabled",
						match: ["disabled"]
					}],
					position: {
						start: 1228,
						end: 1245
					},
					output: [{
						type: "raw",
						value: "disabled",
						position: {
							start: 1245,
							end: 1253
						}
					}]
				},
				position: {
					open: {
						start: 1228,
						end: 1245
					},
					close: {
						start: 1253,
						end: 1264
					}
				}
			},
			{
				type: "raw",
				value: "    ",
				position: {
					start: 1265,
					end: 1269
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "readOnly",
						match: ["readOnly"]
					}],
					position: {
						start: 1269,
						end: 1286
					},
					output: [{
						type: "raw",
						value: "readonly",
						position: {
							start: 1286,
							end: 1294
						}
					}]
				},
				position: {
					open: {
						start: 1269,
						end: 1286
					},
					close: {
						start: 1294,
						end: 1305
					}
				}
			},
			{
				type: "raw",
				value: "    ",
				position: {
					start: 1306,
					end: 1310
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "required",
						match: ["required"]
					}],
					position: {
						start: 1310,
						end: 1327
					},
					output: [{
						type: "raw",
						value: "required",
						position: {
							start: 1327,
							end: 1335
						}
					}]
				},
				position: {
					open: {
						start: 1310,
						end: 1327
					},
					close: {
						start: 1335,
						end: 1346
					}
				}
			},
			{
				type: "raw",
				value: "    ",
				position: {
					start: 1347,
					end: 1351
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "maxLength",
						match: ["maxLength"]
					}, {
						type: "Twig.expression.type.test",
						filter: "defined"
					}],
					position: {
						start: 1351,
						end: 1380
					},
					output: [
						{
							type: "raw",
							value: "maxlength=\"",
							position: {
								start: 1380,
								end: 1391
							}
						},
						{
							type: "output",
							position: {
								start: 1391,
								end: 1406
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "maxLength",
								match: ["maxLength"],
								position: {
									start: 1391,
									end: 1406
								}
							}]
						},
						{
							type: "raw",
							value: "\"",
							position: {
								start: 1406,
								end: 1407
							}
						}
					]
				},
				position: {
					open: {
						start: 1351,
						end: 1380
					},
					close: {
						start: 1407,
						end: 1418
					}
				}
			},
			{
				type: "raw",
				value: "    ",
				position: {
					start: 1419,
					end: 1423
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "minLength",
						match: ["minLength"]
					}, {
						type: "Twig.expression.type.test",
						filter: "defined"
					}],
					position: {
						start: 1423,
						end: 1452
					},
					output: [
						{
							type: "raw",
							value: "minlength=\"",
							position: {
								start: 1452,
								end: 1463
							}
						},
						{
							type: "output",
							position: {
								start: 1463,
								end: 1478
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "minLength",
								match: ["minLength"],
								position: {
									start: 1463,
									end: 1478
								}
							}]
						},
						{
							type: "raw",
							value: "\"",
							position: {
								start: 1478,
								end: 1479
							}
						}
					]
				},
				position: {
					open: {
						start: 1423,
						end: 1452
					},
					close: {
						start: 1479,
						end: 1490
					}
				}
			},
			{
				type: "raw",
				value: "    ",
				position: {
					start: 1491,
					end: 1495
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "hasLabel",
							match: ["hasLabel"]
						},
						{
							type: "Twig.expression.type.operator.unary",
							value: "not",
							precidence: 3,
							associativity: "rightToLeft",
							operator: "not"
						},
						{
							type: "Twig.expression.type.variable",
							value: "ariaLabel",
							match: ["ariaLabel"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 1495,
						end: 1541
					},
					output: [
						{
							type: "raw",
							value: "aria-label=\"",
							position: {
								start: 1541,
								end: 1553
							}
						},
						{
							type: "output",
							position: {
								start: 1553,
								end: 1568
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "ariaLabel",
								match: ["ariaLabel"],
								position: {
									start: 1553,
									end: 1568
								}
							}]
						},
						{
							type: "raw",
							value: "\"",
							position: {
								start: 1568,
								end: 1569
							}
						}
					]
				},
				position: {
					open: {
						start: 1495,
						end: 1541
					},
					close: {
						start: 1569,
						end: 1580
					}
				}
			},
			{
				type: "raw",
				value: "    ",
				position: {
					start: 1581,
					end: 1585
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "error",
						match: ["error"]
					}],
					position: {
						start: 1585,
						end: 1599
					},
					output: [{
						type: "raw",
						value: "aria-invalid=\"true\"",
						position: {
							start: 1599,
							end: 1618
						}
					}]
				},
				position: {
					open: {
						start: 1585,
						end: 1599
					},
					close: {
						start: 1618,
						end: 1629
					}
				}
			},
			{
				type: "raw",
				value: "    ",
				position: {
					start: 1630,
					end: 1634
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "describedBy",
						match: ["describedBy"]
					}, {
						type: "Twig.expression.type.test",
						filter: "empty",
						modifier: "not"
					}],
					position: {
						start: 1634,
						end: 1667
					},
					output: [
						{
							type: "raw",
							value: "aria-describedby=\"",
							position: {
								start: 1667,
								end: 1685
							}
						},
						{
							type: "output",
							position: {
								start: 1685,
								end: 1702
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "describedBy",
								match: ["describedBy"],
								position: {
									start: 1685,
									end: 1702
								}
							}]
						},
						{
							type: "raw",
							value: "\"",
							position: {
								start: 1702,
								end: 1703
							}
						}
					]
				},
				position: {
					open: {
						start: 1634,
						end: 1667
					},
					close: {
						start: 1703,
						end: 1714
					}
				}
			},
			{
				type: "raw",
				value: "  >",
				position: {
					start: 1715,
					end: 1718
				}
			},
			{
				type: "output",
				position: {
					start: 1718,
					end: 1745
				},
				stack: [
					{
						type: "Twig.expression.type.variable",
						value: "value",
						match: ["value"],
						position: {
							start: 1718,
							end: 1745
						}
					},
					{
						type: "Twig.expression.type.filter",
						value: "default",
						match: ["|default", "default"],
						position: {
							start: 1718,
							end: 1745
						},
						params: [
							{
								type: "Twig.expression.type.parameter.start",
								value: "(",
								match: ["("],
								position: {
									start: 1718,
									end: 1745
								}
							},
							{
								type: "Twig.expression.type.string",
								value: "",
								position: {
									start: 1718,
									end: 1745
								}
							},
							{
								type: "Twig.expression.type.parameter.end",
								value: ")",
								match: [")"],
								position: {
									start: 1718,
									end: 1745
								},
								expression: !1
							}
						]
					},
					{
						type: "Twig.expression.type.filter",
						value: "raw",
						match: ["|raw", "raw"],
						position: {
							start: 1718,
							end: 1745
						}
					}
				]
			},
			{
				type: "raw",
				value: "</textarea>\n\n  ",
				position: {
					start: 1745,
					end: 1760
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "hasError",
						match: ["hasError"]
					}],
					position: {
						start: 1760,
						end: 1777
					},
					output: [
						{
							type: "raw",
							value: "  <span id=\"",
							position: {
								start: 1778,
								end: 1790
							}
						},
						{
							type: "output",
							position: {
								start: 1790,
								end: 1803
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "errorId",
								match: ["errorId"],
								position: {
									start: 1790,
									end: 1803
								}
							}]
						},
						{
							type: "raw",
							value: "\" class=\"cui-textarea-error-message\" role=\"alert\">",
							position: {
								start: 1803,
								end: 1853
							}
						},
						{
							type: "output",
							position: {
								start: 1853,
								end: 1871
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "errorMessage",
								match: ["errorMessage"],
								position: {
									start: 1853,
									end: 1871
								}
							}]
						},
						{
							type: "raw",
							value: "</span>\n  ",
							position: {
								start: 1871,
								end: 1881
							}
						}
					]
				},
				position: {
					open: {
						start: 1760,
						end: 1777
					},
					close: {
						start: 1881,
						end: 1892
					}
				}
			},
			{
				type: "raw",
				value: "\n  ",
				position: {
					start: 1893,
					end: 1896
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "hasMaxLength",
						match: ["hasMaxLength"]
					}],
					position: {
						start: 1896,
						end: 1917
					},
					output: [
						{
							type: "raw",
							value: "    ",
							position: {
								start: 1918,
								end: 1922
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.set",
								key: "currentLength",
								expression: [
									{
										type: "Twig.expression.type.variable",
										value: "value",
										match: ["value"]
									},
									{
										type: "Twig.expression.type.filter",
										value: "default",
										match: ["|default", "default"],
										params: [
											{
												type: "Twig.expression.type.parameter.start",
												value: "(",
												match: ["("]
											},
											{
												type: "Twig.expression.type.string",
												value: ""
											},
											{
												type: "Twig.expression.type.parameter.end",
												value: ")",
												match: [")"],
												expression: !1
											}
										]
									},
									{
										type: "Twig.expression.type.filter",
										value: "length",
										match: ["|length", "length"]
									}
								],
								position: {
									start: 1922,
									end: 1972
								}
							},
							position: {
								start: 1922,
								end: 1972
							}
						},
						{
							type: "raw",
							value: "  <div class=\"cui-textarea-counter",
							position: {
								start: 1973,
								end: 2007
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [
									{
										type: "Twig.expression.type.variable",
										value: "currentLength",
										match: ["currentLength"]
									},
									{
										type: "Twig.expression.type.variable",
										value: "maxLength",
										match: ["maxLength"]
									},
									{
										type: "Twig.expression.type.operator.binary",
										value: ">",
										precidence: 8,
										associativity: "leftToRight",
										operator: ">"
									}
								],
								position: {
									start: 2007,
									end: 2041
								},
								output: [{
									type: "raw",
									value: " cui-textarea-counter--error",
									position: {
										start: 2041,
										end: 2069
									}
								}]
							},
							position: {
								open: {
									start: 2007,
									end: 2041
								},
								close: {
									start: 2069,
									end: 2080
								}
							}
						},
						{
							type: "raw",
							value: "\" role=\"status\" aria-live=\"polite\">\n    ",
							position: {
								start: 2080,
								end: 2120
							}
						},
						{
							type: "output",
							position: {
								start: 2120,
								end: 2139
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "currentLength",
								match: ["currentLength"],
								position: {
									start: 2120,
									end: 2139
								}
							}]
						},
						{
							type: "raw",
							value: "/",
							position: {
								start: 2139,
								end: 2140
							}
						},
						{
							type: "output",
							position: {
								start: 2140,
								end: 2155
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "maxLength",
								match: ["maxLength"],
								position: {
									start: 2140,
									end: 2155
								}
							}]
						},
						{
							type: "raw",
							value: "\n  </div>\n  ",
							position: {
								start: 2155,
								end: 2167
							}
						}
					]
				},
				position: {
					open: {
						start: 1896,
						end: 1917
					},
					close: {
						start: 2167,
						end: 2178
					}
				}
			},
			{
				type: "raw",
				value: "</div>\n",
				position: {
					start: 2179,
					end: 2179
				}
			}
		],
		precompiled: !0
	});
	t.options.allowInlineIncludes = !0;
	try {
		let n = e.defaultAttributes ? e.defaultAttributes : [];
		return Array.isArray(n) || (n = Object.entries(n)), sn(t.render({
			attributes: new F(n),
			...e
		}));
	} catch (e) {
		return sn("An error occurred whilst rendering /Users/silviacremascoli/Development/Repositories/core-ui-library/src/twig/Textarea/Textarea.twig: " + e.toString());
	}
};
//#endregion
//#region src/twig/Textarea/index.ts
function ln(e) {
	return cn(e);
}
X(P.default), P.default.cache(!1);
var un = (e) => e, dn = (e = {}) => {
	let t = (0, P.twig)({
		id: "/Users/silviacremascoli/Development/Repositories/core-ui-library/src/twig/Card/Card.twig",
		data: [
			{
				type: "raw",
				value: "\n",
				position: {
					start: 36,
					end: 37
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [
						{
							type: "Twig.expression.type.variable",
							value: "interactive",
							match: ["interactive"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.variable",
							value: "interactive",
							match: ["interactive"]
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 37,
						end: 84
					},
					output: [
						{
							type: "raw",
							value: "  ",
							position: {
								start: 85,
								end: 87
							}
						},
						{
							type: "raw",
							value: "\n  <div\n    class=\"cui-card cui-card--",
							position: {
								start: 229,
								end: 267
							}
						},
						{
							type: "output",
							position: {
								start: 267,
								end: 299
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "variant",
								match: ["variant"],
								position: {
									start: 267,
									end: 299
								}
							}, {
								type: "Twig.expression.type.filter",
								value: "default",
								match: ["|default", "default"],
								position: {
									start: 267,
									end: 299
								},
								params: [
									{
										type: "Twig.expression.type.parameter.start",
										value: "(",
										match: ["("],
										position: {
											start: 267,
											end: 299
										}
									},
									{
										type: "Twig.expression.type.string",
										value: "default",
										position: {
											start: 267,
											end: 299
										}
									},
									{
										type: "Twig.expression.type.parameter.end",
										value: ")",
										match: [")"],
										position: {
											start: 267,
											end: 299
										},
										expression: !1
									}
								]
							}]
						},
						{
							type: "raw",
							value: " ",
							position: {
								start: 299,
								end: 300
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [{
									type: "Twig.expression.type.variable",
									value: "padding",
									match: ["padding"]
								}, {
									type: "Twig.expression.type.test",
									filter: "defined"
								}],
								position: {
									start: 300,
									end: 327
								},
								output: [{
									type: "raw",
									value: "cui-card--padding-",
									position: {
										start: 327,
										end: 345
									}
								}, {
									type: "output",
									position: {
										start: 345,
										end: 358
									},
									stack: [{
										type: "Twig.expression.type.variable",
										value: "padding",
										match: ["padding"],
										position: {
											start: 345,
											end: 358
										}
									}]
								}]
							},
							position: {
								open: {
									start: 300,
									end: 327
								},
								close: {
									start: 358,
									end: 368
								}
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.else",
								match: ["else"],
								position: {
									start: 358,
									end: 368
								},
								output: [{
									type: "raw",
									value: "cui-card--",
									position: {
										start: 368,
										end: 378
									}
								}, {
									type: "output",
									position: {
										start: 378,
										end: 406
									},
									stack: [{
										type: "Twig.expression.type.variable",
										value: "size",
										match: ["size"],
										position: {
											start: 378,
											end: 406
										}
									}, {
										type: "Twig.expression.type.filter",
										value: "default",
										match: ["|default", "default"],
										position: {
											start: 378,
											end: 406
										},
										params: [
											{
												type: "Twig.expression.type.parameter.start",
												value: "(",
												match: ["("],
												position: {
													start: 378,
													end: 406
												}
											},
											{
												type: "Twig.expression.type.string",
												value: "medium",
												position: {
													start: 378,
													end: 406
												}
											},
											{
												type: "Twig.expression.type.parameter.end",
												value: ")",
												match: [")"],
												position: {
													start: 378,
													end: 406
												},
												expression: !1
											}
										]
									}]
								}]
							},
							position: {
								open: {
									start: 358,
									end: 368
								},
								close: {
									start: 406,
									end: 417
								}
							}
						},
						{
							type: "raw",
							value: " cui-card--interactive",
							position: {
								start: 417,
								end: 439
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [{
									type: "Twig.expression.type.variable",
									value: "className",
									match: ["className"]
								}, {
									type: "Twig.expression.type.test",
									filter: "defined"
								}],
								position: {
									start: 439,
									end: 468
								},
								output: [{
									type: "raw",
									value: " ",
									position: {
										start: 468,
										end: 469
									}
								}, {
									type: "output",
									position: {
										start: 469,
										end: 488
									},
									stack: [{
										type: "Twig.expression.type.variable",
										value: "className",
										match: ["className"],
										position: {
											start: 469,
											end: 488
										}
									}, {
										type: "Twig.expression.type.filter",
										value: "raw",
										match: ["|raw", "raw"],
										position: {
											start: 469,
											end: 488
										}
									}]
								}]
							},
							position: {
								open: {
									start: 439,
									end: 468
								},
								close: {
									start: 488,
									end: 499
								}
							}
						},
						{
							type: "raw",
							value: "\"\n    role=\"button\"\n    tabindex=\"0\"\n  >\n    ",
							position: {
								start: 499,
								end: 544
							}
						},
						{
							type: "output",
							position: {
								start: 544,
								end: 561
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "content",
								match: ["content"],
								position: {
									start: 544,
									end: 561
								}
							}, {
								type: "Twig.expression.type.filter",
								value: "raw",
								match: ["|raw", "raw"],
								position: {
									start: 544,
									end: 561
								}
							}]
						},
						{
							type: "raw",
							value: "\n  </div>\n",
							position: {
								start: 561,
								end: 571
							}
						}
					]
				},
				position: {
					open: {
						start: 37,
						end: 84
					},
					close: {
						start: 571,
						end: 581
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.else",
					match: ["else"],
					position: {
						start: 571,
						end: 581
					},
					output: [
						{
							type: "raw",
							value: "  <div class=\"cui-card cui-card--",
							position: {
								start: 582,
								end: 615
							}
						},
						{
							type: "output",
							position: {
								start: 615,
								end: 647
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "variant",
								match: ["variant"],
								position: {
									start: 615,
									end: 647
								}
							}, {
								type: "Twig.expression.type.filter",
								value: "default",
								match: ["|default", "default"],
								position: {
									start: 615,
									end: 647
								},
								params: [
									{
										type: "Twig.expression.type.parameter.start",
										value: "(",
										match: ["("],
										position: {
											start: 615,
											end: 647
										}
									},
									{
										type: "Twig.expression.type.string",
										value: "default",
										position: {
											start: 615,
											end: 647
										}
									},
									{
										type: "Twig.expression.type.parameter.end",
										value: ")",
										match: [")"],
										position: {
											start: 615,
											end: 647
										},
										expression: !1
									}
								]
							}]
						},
						{
							type: "raw",
							value: " ",
							position: {
								start: 647,
								end: 648
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [{
									type: "Twig.expression.type.variable",
									value: "padding",
									match: ["padding"]
								}, {
									type: "Twig.expression.type.test",
									filter: "defined"
								}],
								position: {
									start: 648,
									end: 675
								},
								output: [{
									type: "raw",
									value: "cui-card--padding-",
									position: {
										start: 675,
										end: 693
									}
								}, {
									type: "output",
									position: {
										start: 693,
										end: 706
									},
									stack: [{
										type: "Twig.expression.type.variable",
										value: "padding",
										match: ["padding"],
										position: {
											start: 693,
											end: 706
										}
									}]
								}]
							},
							position: {
								open: {
									start: 648,
									end: 675
								},
								close: {
									start: 706,
									end: 716
								}
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.else",
								match: ["else"],
								position: {
									start: 706,
									end: 716
								},
								output: [{
									type: "raw",
									value: "cui-card--",
									position: {
										start: 716,
										end: 726
									}
								}, {
									type: "output",
									position: {
										start: 726,
										end: 754
									},
									stack: [{
										type: "Twig.expression.type.variable",
										value: "size",
										match: ["size"],
										position: {
											start: 726,
											end: 754
										}
									}, {
										type: "Twig.expression.type.filter",
										value: "default",
										match: ["|default", "default"],
										position: {
											start: 726,
											end: 754
										},
										params: [
											{
												type: "Twig.expression.type.parameter.start",
												value: "(",
												match: ["("],
												position: {
													start: 726,
													end: 754
												}
											},
											{
												type: "Twig.expression.type.string",
												value: "medium",
												position: {
													start: 726,
													end: 754
												}
											},
											{
												type: "Twig.expression.type.parameter.end",
												value: ")",
												match: [")"],
												position: {
													start: 726,
													end: 754
												},
												expression: !1
											}
										]
									}]
								}]
							},
							position: {
								open: {
									start: 706,
									end: 716
								},
								close: {
									start: 754,
									end: 765
								}
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.if",
								stack: [{
									type: "Twig.expression.type.variable",
									value: "className",
									match: ["className"]
								}, {
									type: "Twig.expression.type.test",
									filter: "defined"
								}],
								position: {
									start: 765,
									end: 794
								},
								output: [{
									type: "raw",
									value: " ",
									position: {
										start: 794,
										end: 795
									}
								}, {
									type: "output",
									position: {
										start: 795,
										end: 814
									},
									stack: [{
										type: "Twig.expression.type.variable",
										value: "className",
										match: ["className"],
										position: {
											start: 795,
											end: 814
										}
									}, {
										type: "Twig.expression.type.filter",
										value: "raw",
										match: ["|raw", "raw"],
										position: {
											start: 795,
											end: 814
										}
									}]
								}]
							},
							position: {
								open: {
									start: 765,
									end: 794
								},
								close: {
									start: 814,
									end: 825
								}
							}
						},
						{
							type: "raw",
							value: "\">\n    ",
							position: {
								start: 825,
								end: 832
							}
						},
						{
							type: "output",
							position: {
								start: 832,
								end: 849
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "content",
								match: ["content"],
								position: {
									start: 832,
									end: 849
								}
							}, {
								type: "Twig.expression.type.filter",
								value: "raw",
								match: ["|raw", "raw"],
								position: {
									start: 832,
									end: 849
								}
							}]
						},
						{
							type: "raw",
							value: "\n  </div>\n",
							position: {
								start: 849,
								end: 859
							}
						}
					]
				},
				position: {
					open: {
						start: 571,
						end: 581
					},
					close: {
						start: 859,
						end: 870
					}
				}
			}
		],
		precompiled: !0
	});
	t.options.allowInlineIncludes = !0;
	try {
		let n = e.defaultAttributes ? e.defaultAttributes : [];
		return Array.isArray(n) || (n = Object.entries(n)), un(t.render({
			attributes: new F(n),
			...e
		}));
	} catch (e) {
		return un("An error occurred whilst rendering /Users/silviacremascoli/Development/Repositories/core-ui-library/src/twig/Card/Card.twig: " + e.toString());
	}
};
//#endregion
//#region src/components/Card/Card.behavior.ts
function fn(e) {
	if (e.key !== "Enter" && e.key !== " ") return;
	let t = e.target;
	t && t.classList.contains("cui-card--interactive") && t.getAttribute("role") === "button" && (e.preventDefault(), t.click());
}
function pn(e = document) {
	e.addEventListener("keydown", (e) => {
		fn(e);
	});
}
//#endregion
//#region src/twig/Card/index.ts
function mn(e) {
	return dn(e);
}
X(P.default), P.default.cache(!1);
var hn = (e) => e, gn = (e = {}) => {
	let t = (0, P.twig)({
		id: "/Users/silviacremascoli/Development/Repositories/core-ui-library/src/twig/Checkbox/Checkbox.twig",
		data: [
			{
				type: "raw",
				value: "\n",
				position: {
					start: 40,
					end: 41
				}
			},
			{
				type: "raw",
				value: "\n",
				position: {
					start: 497,
					end: 498
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "inputId",
					expression: [{
						type: "Twig.expression.type.variable",
						value: "id",
						match: ["id"]
					}, {
						type: "Twig.expression.type.filter",
						value: "default",
						match: ["|default", "default"],
						params: [
							{
								type: "Twig.expression.type.parameter.start",
								value: "(",
								match: ["("]
							},
							{
								type: "Twig.expression.type.string",
								value: "cui-checkbox-"
							},
							{
								type: "Twig.expression.type._function",
								fn: "random",
								params: [
									{
										type: "Twig.expression.type.parameter.start",
										value: "(",
										match: ["("]
									},
									{
										type: "Twig.expression.type.number",
										value: 1e5,
										match: ["100000", null]
									},
									{
										type: "Twig.expression.type.parameter.end",
										value: ")",
										match: [")"],
										expression: !1
									}
								]
							},
							{
								type: "Twig.expression.type.operator.binary",
								value: "~",
								precidence: 6,
								associativity: "leftToRight",
								operator: "~"
							},
							{
								type: "Twig.expression.type.parameter.end",
								value: ")",
								match: [")"],
								expression: !1
							}
						]
					}],
					position: {
						start: 498,
						end: 562
					}
				},
				position: {
					start: 498,
					end: 562
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "isChecked",
					expression: [{
						type: "Twig.expression.type.variable",
						value: "checked",
						match: ["checked"]
					}, {
						type: "Twig.expression.type.filter",
						value: "default",
						match: ["|default", "default"],
						params: [
							{
								type: "Twig.expression.type.parameter.start",
								value: "(",
								match: ["("]
							},
							{
								type: "Twig.expression.type.bool",
								value: !1
							},
							{
								type: "Twig.expression.type.parameter.end",
								value: ")",
								match: [")"],
								expression: !1
							}
						]
					}],
					position: {
						start: 563,
						end: 607
					}
				},
				position: {
					start: 563,
					end: 607
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "isIndeterminate",
					expression: [{
						type: "Twig.expression.type.variable",
						value: "indeterminate",
						match: ["indeterminate"]
					}, {
						type: "Twig.expression.type.filter",
						value: "default",
						match: ["|default", "default"],
						params: [
							{
								type: "Twig.expression.type.parameter.start",
								value: "(",
								match: ["("]
							},
							{
								type: "Twig.expression.type.bool",
								value: !1
							},
							{
								type: "Twig.expression.type.parameter.end",
								value: ")",
								match: [")"],
								expression: !1
							}
						]
					}],
					position: {
						start: 608,
						end: 664
					}
				},
				position: {
					start: 608,
					end: 664
				}
			},
			{
				type: "raw",
				value: "\n",
				position: {
					start: 818,
					end: 819
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "errorId",
					expression: [
						{
							type: "Twig.expression.type.variable",
							value: "inputId",
							match: ["inputId"]
						},
						{
							type: "Twig.expression.type.string",
							value: "-error"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "~",
							precidence: 6,
							associativity: "leftToRight",
							operator: "~"
						}
					],
					position: {
						start: 819,
						end: 857
					}
				},
				position: {
					start: 819,
					end: 857
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "hasError",
					expression: [
						{
							type: "Twig.expression.type.variable",
							value: "error",
							match: ["error"]
						},
						{
							type: "Twig.expression.type.variable",
							value: "errorMessage",
							match: ["errorMessage"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						},
						{
							type: "Twig.expression.type.variable",
							value: "errorMessage",
							match: ["errorMessage"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "empty",
							modifier: "not"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 858,
						end: 942
					}
				},
				position: {
					start: 858,
					end: 942
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "describedBy",
					expression: [{
						type: "Twig.expression.type.subexpression.end",
						value: ")",
						match: [")"],
						expression: !0,
						params: [
							{
								type: "Twig.expression.type.variable",
								value: "ariaDescribedBy",
								match: ["ariaDescribedBy"]
							},
							{
								type: "Twig.expression.type.filter",
								value: "default",
								match: ["|default", "default"],
								params: [
									{
										type: "Twig.expression.type.parameter.start",
										value: "(",
										match: ["("]
									},
									{
										type: "Twig.expression.type.string",
										value: ""
									},
									{
										type: "Twig.expression.type.parameter.end",
										value: ")",
										match: [")"],
										expression: !1
									}
								]
							},
							{
								type: "Twig.expression.type.subexpression.end",
								value: ")",
								match: [")"],
								expression: !0,
								params: [
									{
										type: "Twig.expression.type.variable",
										value: "hasError",
										match: ["hasError"]
									},
									{
										type: "Twig.expression.type.string",
										value: " "
									},
									{
										type: "Twig.expression.type.variable",
										value: "errorId",
										match: ["errorId"]
									},
									{
										type: "Twig.expression.type.operator.binary",
										value: "~",
										precidence: 6,
										associativity: "leftToRight",
										operator: "~"
									},
									{
										type: "Twig.expression.type.string",
										value: ""
									},
									{
										type: "Twig.expression.type.operator.binary",
										value: "?",
										precidence: 16,
										associativity: "rightToLeft",
										operator: "?"
									}
								]
							},
							{
								type: "Twig.expression.type.operator.binary",
								value: "~",
								precidence: 6,
								associativity: "leftToRight",
								operator: "~"
							}
						]
					}, {
						type: "Twig.expression.type.filter",
						value: "trim",
						match: ["|trim", "trim"]
					}],
					position: {
						start: 943,
						end: 1035
					}
				},
				position: {
					start: 943,
					end: 1035
				}
			},
			{
				type: "raw",
				value: "\n<label class=\"cui-checkbox-wrapper",
				position: {
					start: 1036,
					end: 1071
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "hasError",
						match: ["hasError"]
					}],
					position: {
						start: 1071,
						end: 1088
					},
					output: [{
						type: "raw",
						value: " cui-checkbox-wrapper--has-error",
						position: {
							start: 1088,
							end: 1120
						}
					}]
				},
				position: {
					open: {
						start: 1071,
						end: 1088
					},
					close: {
						start: 1120,
						end: 1131
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "error",
						match: ["error"]
					}],
					position: {
						start: 1131,
						end: 1145
					},
					output: [{
						type: "raw",
						value: " cui-checkbox--error",
						position: {
							start: 1145,
							end: 1165
						}
					}]
				},
				position: {
					open: {
						start: 1131,
						end: 1145
					},
					close: {
						start: 1165,
						end: 1176
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "disabled",
						match: ["disabled"]
					}],
					position: {
						start: 1176,
						end: 1193
					},
					output: [{
						type: "raw",
						value: " cui-checkbox--disabled",
						position: {
							start: 1193,
							end: 1216
						}
					}]
				},
				position: {
					open: {
						start: 1176,
						end: 1193
					},
					close: {
						start: 1216,
						end: 1227
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "className",
						match: ["className"]
					}, {
						type: "Twig.expression.type.test",
						filter: "defined"
					}],
					position: {
						start: 1227,
						end: 1256
					},
					output: [{
						type: "raw",
						value: " ",
						position: {
							start: 1256,
							end: 1257
						}
					}, {
						type: "output",
						position: {
							start: 1257,
							end: 1276
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "className",
							match: ["className"],
							position: {
								start: 1257,
								end: 1276
							}
						}, {
							type: "Twig.expression.type.filter",
							value: "raw",
							match: ["|raw", "raw"],
							position: {
								start: 1257,
								end: 1276
							}
						}]
					}]
				},
				position: {
					open: {
						start: 1227,
						end: 1256
					},
					close: {
						start: 1276,
						end: 1287
					}
				}
			},
			{
				type: "raw",
				value: "\">\n  <input\n    id=\"",
				position: {
					start: 1287,
					end: 1307
				}
			},
			{
				type: "output",
				position: {
					start: 1307,
					end: 1320
				},
				stack: [{
					type: "Twig.expression.type.variable",
					value: "inputId",
					match: ["inputId"],
					position: {
						start: 1307,
						end: 1320
					}
				}]
			},
			{
				type: "raw",
				value: "\"\n    type=\"checkbox\"\n    name=\"",
				position: {
					start: 1320,
					end: 1352
				}
			},
			{
				type: "output",
				position: {
					start: 1352,
					end: 1374
				},
				stack: [{
					type: "Twig.expression.type.variable",
					value: "name",
					match: ["name"],
					position: {
						start: 1352,
						end: 1374
					}
				}, {
					type: "Twig.expression.type.filter",
					value: "default",
					match: ["|default", "default"],
					position: {
						start: 1352,
						end: 1374
					},
					params: [
						{
							type: "Twig.expression.type.parameter.start",
							value: "(",
							match: ["("],
							position: {
								start: 1352,
								end: 1374
							}
						},
						{
							type: "Twig.expression.type.string",
							value: "",
							position: {
								start: 1352,
								end: 1374
							}
						},
						{
							type: "Twig.expression.type.parameter.end",
							value: ")",
							match: [")"],
							position: {
								start: 1352,
								end: 1374
							},
							expression: !1
						}
					]
				}]
			},
			{
				type: "raw",
				value: "\"\n    value=\"",
				position: {
					start: 1374,
					end: 1387
				}
			},
			{
				type: "output",
				position: {
					start: 1387,
					end: 1412
				},
				stack: [{
					type: "Twig.expression.type.variable",
					value: "value",
					match: ["value"],
					position: {
						start: 1387,
						end: 1412
					}
				}, {
					type: "Twig.expression.type.filter",
					value: "default",
					match: ["|default", "default"],
					position: {
						start: 1387,
						end: 1412
					},
					params: [
						{
							type: "Twig.expression.type.parameter.start",
							value: "(",
							match: ["("],
							position: {
								start: 1387,
								end: 1412
							}
						},
						{
							type: "Twig.expression.type.string",
							value: "on",
							position: {
								start: 1387,
								end: 1412
							}
						},
						{
							type: "Twig.expression.type.parameter.end",
							value: ")",
							match: [")"],
							position: {
								start: 1387,
								end: 1412
							},
							expression: !1
						}
					]
				}]
			},
			{
				type: "raw",
				value: "\"\n    ",
				position: {
					start: 1412,
					end: 1418
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "isChecked",
						match: ["isChecked"]
					}],
					position: {
						start: 1418,
						end: 1436
					},
					output: [{
						type: "raw",
						value: "checked",
						position: {
							start: 1436,
							end: 1443
						}
					}]
				},
				position: {
					open: {
						start: 1418,
						end: 1436
					},
					close: {
						start: 1443,
						end: 1454
					}
				}
			},
			{
				type: "raw",
				value: "    ",
				position: {
					start: 1455,
					end: 1459
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "disabled",
						match: ["disabled"]
					}],
					position: {
						start: 1459,
						end: 1476
					},
					output: [{
						type: "raw",
						value: "disabled",
						position: {
							start: 1476,
							end: 1484
						}
					}]
				},
				position: {
					open: {
						start: 1459,
						end: 1476
					},
					close: {
						start: 1484,
						end: 1495
					}
				}
			},
			{
				type: "raw",
				value: "    ",
				position: {
					start: 1496,
					end: 1500
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "required",
						match: ["required"]
					}],
					position: {
						start: 1500,
						end: 1517
					},
					output: [{
						type: "raw",
						value: "required",
						position: {
							start: 1517,
							end: 1525
						}
					}]
				},
				position: {
					open: {
						start: 1500,
						end: 1517
					},
					close: {
						start: 1525,
						end: 1536
					}
				}
			},
			{
				type: "raw",
				value: "    class=\"cui-checkbox-input\"\n    aria-invalid=\"",
				position: {
					start: 1537,
					end: 1586
				}
			},
			{
				type: "output",
				position: {
					start: 1586,
					end: 1616
				},
				stack: [
					{
						type: "Twig.expression.type.variable",
						value: "error",
						match: ["error"],
						position: {
							start: 1586,
							end: 1616
						}
					},
					{
						type: "Twig.expression.type.string",
						value: "true",
						position: {
							start: 1586,
							end: 1616
						}
					},
					{
						type: "Twig.expression.type.string",
						value: "false",
						position: {
							start: 1586,
							end: 1616
						}
					},
					{
						type: "Twig.expression.type.operator.binary",
						value: "?",
						position: {
							start: 1586,
							end: 1616
						},
						precidence: 16,
						associativity: "rightToLeft",
						operator: "?"
					}
				]
			},
			{
				type: "raw",
				value: "\"\n    ",
				position: {
					start: 1616,
					end: 1622
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "describedBy",
						match: ["describedBy"]
					}, {
						type: "Twig.expression.type.test",
						filter: "empty",
						modifier: "not"
					}],
					position: {
						start: 1622,
						end: 1655
					},
					output: [
						{
							type: "raw",
							value: "aria-describedby=\"",
							position: {
								start: 1655,
								end: 1673
							}
						},
						{
							type: "output",
							position: {
								start: 1673,
								end: 1690
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "describedBy",
								match: ["describedBy"],
								position: {
									start: 1673,
									end: 1690
								}
							}]
						},
						{
							type: "raw",
							value: "\"",
							position: {
								start: 1690,
								end: 1691
							}
						}
					]
				},
				position: {
					open: {
						start: 1622,
						end: 1655
					},
					close: {
						start: 1691,
						end: 1702
					}
				}
			},
			{
				type: "raw",
				value: "    aria-checked=\"",
				position: {
					start: 1703,
					end: 1721
				}
			},
			{
				type: "output",
				position: {
					start: 1721,
					end: 1785
				},
				stack: [
					{
						type: "Twig.expression.type.variable",
						value: "isIndeterminate",
						match: ["isIndeterminate"],
						position: {
							start: 1721,
							end: 1785
						}
					},
					{
						type: "Twig.expression.type.string",
						value: "mixed",
						position: {
							start: 1721,
							end: 1785
						}
					},
					{
						type: "Twig.expression.type.subexpression.end",
						value: ")",
						match: [")"],
						position: {
							start: 1721,
							end: 1785
						},
						expression: !0,
						params: [
							{
								type: "Twig.expression.type.variable",
								value: "isChecked",
								match: ["isChecked"],
								position: {
									start: 1721,
									end: 1785
								}
							},
							{
								type: "Twig.expression.type.string",
								value: "true",
								position: {
									start: 1721,
									end: 1785
								}
							},
							{
								type: "Twig.expression.type.string",
								value: "false",
								position: {
									start: 1721,
									end: 1785
								}
							},
							{
								type: "Twig.expression.type.operator.binary",
								value: "?",
								position: {
									start: 1721,
									end: 1785
								},
								precidence: 16,
								associativity: "rightToLeft",
								operator: "?"
							}
						]
					},
					{
						type: "Twig.expression.type.operator.binary",
						value: "?",
						position: {
							start: 1721,
							end: 1785
						},
						precidence: 16,
						associativity: "rightToLeft",
						operator: "?"
					}
				]
			},
			{
				type: "raw",
				value: "\"\n  />\n  <span class=\"cui-checkbox cui-checkbox--",
				position: {
					start: 1785,
					end: 1834
				}
			},
			{
				type: "output",
				position: {
					start: 1834,
					end: 1862
				},
				stack: [{
					type: "Twig.expression.type.variable",
					value: "size",
					match: ["size"],
					position: {
						start: 1834,
						end: 1862
					}
				}, {
					type: "Twig.expression.type.filter",
					value: "default",
					match: ["|default", "default"],
					position: {
						start: 1834,
						end: 1862
					},
					params: [
						{
							type: "Twig.expression.type.parameter.start",
							value: "(",
							match: ["("],
							position: {
								start: 1834,
								end: 1862
							}
						},
						{
							type: "Twig.expression.type.string",
							value: "medium",
							position: {
								start: 1834,
								end: 1862
							}
						},
						{
							type: "Twig.expression.type.parameter.end",
							value: ")",
							match: [")"],
							position: {
								start: 1834,
								end: 1862
							},
							expression: !1
						}
					]
				}]
			},
			{
				type: "raw",
				value: " cui-checkbox--",
				position: {
					start: 1862,
					end: 1877
				}
			},
			{
				type: "output",
				position: {
					start: 1877,
					end: 1909
				},
				stack: [{
					type: "Twig.expression.type.variable",
					value: "variant",
					match: ["variant"],
					position: {
						start: 1877,
						end: 1909
					}
				}, {
					type: "Twig.expression.type.filter",
					value: "default",
					match: ["|default", "default"],
					position: {
						start: 1877,
						end: 1909
					},
					params: [
						{
							type: "Twig.expression.type.parameter.start",
							value: "(",
							match: ["("],
							position: {
								start: 1877,
								end: 1909
							}
						},
						{
							type: "Twig.expression.type.string",
							value: "default",
							position: {
								start: 1877,
								end: 1909
							}
						},
						{
							type: "Twig.expression.type.parameter.end",
							value: ")",
							match: [")"],
							position: {
								start: 1877,
								end: 1909
							},
							expression: !1
						}
					]
				}]
			},
			{
				type: "raw",
				value: "\" aria-hidden=\"true\"></span>\n  ",
				position: {
					start: 1909,
					end: 1940
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "label",
						match: ["label"]
					}, {
						type: "Twig.expression.type.test",
						filter: "defined"
					}],
					position: {
						start: 1940,
						end: 1965
					},
					output: [
						{
							type: "raw",
							value: "<span class=\"cui-checkbox-label\">",
							position: {
								start: 1965,
								end: 1998
							}
						},
						{
							type: "output",
							position: {
								start: 1998,
								end: 2009
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "label",
								match: ["label"],
								position: {
									start: 1998,
									end: 2009
								}
							}]
						},
						{
							type: "raw",
							value: "</span>",
							position: {
								start: 2009,
								end: 2016
							}
						}
					]
				},
				position: {
					open: {
						start: 1940,
						end: 1965
					},
					close: {
						start: 2016,
						end: 2027
					}
				}
			},
			{
				type: "raw",
				value: "  ",
				position: {
					start: 2028,
					end: 2030
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "hasError",
						match: ["hasError"]
					}],
					position: {
						start: 2030,
						end: 2047
					},
					output: [
						{
							type: "raw",
							value: "<span id=\"",
							position: {
								start: 2047,
								end: 2057
							}
						},
						{
							type: "output",
							position: {
								start: 2057,
								end: 2070
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "errorId",
								match: ["errorId"],
								position: {
									start: 2057,
									end: 2070
								}
							}]
						},
						{
							type: "raw",
							value: "\" class=\"cui-checkbox-error-message\" role=\"alert\">",
							position: {
								start: 2070,
								end: 2120
							}
						},
						{
							type: "output",
							position: {
								start: 2120,
								end: 2138
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "errorMessage",
								match: ["errorMessage"],
								position: {
									start: 2120,
									end: 2138
								}
							}]
						},
						{
							type: "raw",
							value: "</span>",
							position: {
								start: 2138,
								end: 2145
							}
						}
					]
				},
				position: {
					open: {
						start: 2030,
						end: 2047
					},
					close: {
						start: 2145,
						end: 2156
					}
				}
			},
			{
				type: "raw",
				value: "</label>",
				position: {
					start: 2157,
					end: 2157
				}
			}
		],
		precompiled: !0
	});
	t.options.allowInlineIncludes = !0;
	try {
		let n = e.defaultAttributes ? e.defaultAttributes : [];
		return Array.isArray(n) || (n = Object.entries(n)), hn(t.render({
			attributes: new F(n),
			...e
		}));
	} catch (e) {
		return hn("An error occurred whilst rendering /Users/silviacremascoli/Development/Repositories/core-ui-library/src/twig/Checkbox/Checkbox.twig: " + e.toString());
	}
};
//#endregion
//#region src/twig/Checkbox/index.ts
function _n(e) {
	return gn(e);
}
X(P.default), P.default.cache(!1);
var vn = (e) => e, yn = (e = {}) => {
	let t = (0, P.twig)({
		id: "/Users/silviacremascoli/Development/Repositories/core-ui-library/src/twig/Radio/Radio.twig",
		data: [
			{
				type: "raw",
				value: "\n",
				position: {
					start: 37,
					end: 38
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "inputId",
					expression: [{
						type: "Twig.expression.type.variable",
						value: "id",
						match: ["id"]
					}, {
						type: "Twig.expression.type.filter",
						value: "default",
						match: ["|default", "default"],
						params: [
							{
								type: "Twig.expression.type.parameter.start",
								value: "(",
								match: ["("]
							},
							{
								type: "Twig.expression.type.string",
								value: "cui-radio-"
							},
							{
								type: "Twig.expression.type._function",
								fn: "random",
								params: [
									{
										type: "Twig.expression.type.parameter.start",
										value: "(",
										match: ["("]
									},
									{
										type: "Twig.expression.type.number",
										value: 1e5,
										match: ["100000", null]
									},
									{
										type: "Twig.expression.type.parameter.end",
										value: ")",
										match: [")"],
										expression: !1
									}
								]
							},
							{
								type: "Twig.expression.type.operator.binary",
								value: "~",
								precidence: 6,
								associativity: "leftToRight",
								operator: "~"
							},
							{
								type: "Twig.expression.type.parameter.end",
								value: ")",
								match: [")"],
								expression: !1
							}
						]
					}],
					position: {
						start: 38,
						end: 99
					}
				},
				position: {
					start: 38,
					end: 99
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "hasError",
					expression: [
						{
							type: "Twig.expression.type.variable",
							value: "error",
							match: ["error"]
						},
						{
							type: "Twig.expression.type.variable",
							value: "errorMessage",
							match: ["errorMessage"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						},
						{
							type: "Twig.expression.type.variable",
							value: "errorMessage",
							match: ["errorMessage"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "empty",
							modifier: "not"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 100,
						end: 184
					}
				},
				position: {
					start: 100,
					end: 184
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "errorId",
					expression: [
						{
							type: "Twig.expression.type.variable",
							value: "inputId",
							match: ["inputId"]
						},
						{
							type: "Twig.expression.type.string",
							value: "-error"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "~",
							precidence: 6,
							associativity: "leftToRight",
							operator: "~"
						}
					],
					position: {
						start: 185,
						end: 223
					}
				},
				position: {
					start: 185,
					end: 223
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "describedBy",
					expression: [{
						type: "Twig.expression.type.subexpression.end",
						value: ")",
						match: [")"],
						expression: !0,
						params: [
							{
								type: "Twig.expression.type.variable",
								value: "ariaDescribedBy",
								match: ["ariaDescribedBy"]
							},
							{
								type: "Twig.expression.type.filter",
								value: "default",
								match: ["|default", "default"],
								params: [
									{
										type: "Twig.expression.type.parameter.start",
										value: "(",
										match: ["("]
									},
									{
										type: "Twig.expression.type.string",
										value: ""
									},
									{
										type: "Twig.expression.type.parameter.end",
										value: ")",
										match: [")"],
										expression: !1
									}
								]
							},
							{
								type: "Twig.expression.type.subexpression.end",
								value: ")",
								match: [")"],
								expression: !0,
								params: [
									{
										type: "Twig.expression.type.variable",
										value: "hasError",
										match: ["hasError"]
									},
									{
										type: "Twig.expression.type.string",
										value: " "
									},
									{
										type: "Twig.expression.type.variable",
										value: "errorId",
										match: ["errorId"]
									},
									{
										type: "Twig.expression.type.operator.binary",
										value: "~",
										precidence: 6,
										associativity: "leftToRight",
										operator: "~"
									},
									{
										type: "Twig.expression.type.string",
										value: ""
									},
									{
										type: "Twig.expression.type.operator.binary",
										value: "?",
										precidence: 16,
										associativity: "rightToLeft",
										operator: "?"
									}
								]
							},
							{
								type: "Twig.expression.type.operator.binary",
								value: "~",
								precidence: 6,
								associativity: "leftToRight",
								operator: "~"
							}
						]
					}, {
						type: "Twig.expression.type.filter",
						value: "trim",
						match: ["|trim", "trim"]
					}],
					position: {
						start: 224,
						end: 316
					}
				},
				position: {
					start: 224,
					end: 316
				}
			},
			{
				type: "raw",
				value: "\n<label class=\"cui-radio-wrapper",
				position: {
					start: 317,
					end: 349
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "hasError",
						match: ["hasError"]
					}],
					position: {
						start: 349,
						end: 366
					},
					output: [{
						type: "raw",
						value: " cui-radio-wrapper--has-error",
						position: {
							start: 366,
							end: 395
						}
					}]
				},
				position: {
					open: {
						start: 349,
						end: 366
					},
					close: {
						start: 395,
						end: 406
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "error",
						match: ["error"]
					}],
					position: {
						start: 406,
						end: 420
					},
					output: [{
						type: "raw",
						value: " cui-radio--error",
						position: {
							start: 420,
							end: 437
						}
					}]
				},
				position: {
					open: {
						start: 406,
						end: 420
					},
					close: {
						start: 437,
						end: 448
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "disabled",
						match: ["disabled"]
					}],
					position: {
						start: 448,
						end: 465
					},
					output: [{
						type: "raw",
						value: " cui-radio--disabled",
						position: {
							start: 465,
							end: 485
						}
					}]
				},
				position: {
					open: {
						start: 448,
						end: 465
					},
					close: {
						start: 485,
						end: 496
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "className",
						match: ["className"]
					}, {
						type: "Twig.expression.type.test",
						filter: "defined"
					}],
					position: {
						start: 496,
						end: 525
					},
					output: [{
						type: "raw",
						value: " ",
						position: {
							start: 525,
							end: 526
						}
					}, {
						type: "output",
						position: {
							start: 526,
							end: 545
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "className",
							match: ["className"],
							position: {
								start: 526,
								end: 545
							}
						}, {
							type: "Twig.expression.type.filter",
							value: "raw",
							match: ["|raw", "raw"],
							position: {
								start: 526,
								end: 545
							}
						}]
					}]
				},
				position: {
					open: {
						start: 496,
						end: 525
					},
					close: {
						start: 545,
						end: 556
					}
				}
			},
			{
				type: "raw",
				value: "\">\n  <input\n    id=\"",
				position: {
					start: 556,
					end: 576
				}
			},
			{
				type: "output",
				position: {
					start: 576,
					end: 589
				},
				stack: [{
					type: "Twig.expression.type.variable",
					value: "inputId",
					match: ["inputId"],
					position: {
						start: 576,
						end: 589
					}
				}]
			},
			{
				type: "raw",
				value: "\"\n    type=\"radio\"\n    name=\"",
				position: {
					start: 589,
					end: 618
				}
			},
			{
				type: "output",
				position: {
					start: 618,
					end: 640
				},
				stack: [{
					type: "Twig.expression.type.variable",
					value: "name",
					match: ["name"],
					position: {
						start: 618,
						end: 640
					}
				}, {
					type: "Twig.expression.type.filter",
					value: "default",
					match: ["|default", "default"],
					position: {
						start: 618,
						end: 640
					},
					params: [
						{
							type: "Twig.expression.type.parameter.start",
							value: "(",
							match: ["("],
							position: {
								start: 618,
								end: 640
							}
						},
						{
							type: "Twig.expression.type.string",
							value: "",
							position: {
								start: 618,
								end: 640
							}
						},
						{
							type: "Twig.expression.type.parameter.end",
							value: ")",
							match: [")"],
							position: {
								start: 618,
								end: 640
							},
							expression: !1
						}
					]
				}]
			},
			{
				type: "raw",
				value: "\"\n    value=\"",
				position: {
					start: 640,
					end: 653
				}
			},
			{
				type: "output",
				position: {
					start: 653,
					end: 678
				},
				stack: [{
					type: "Twig.expression.type.variable",
					value: "value",
					match: ["value"],
					position: {
						start: 653,
						end: 678
					}
				}, {
					type: "Twig.expression.type.filter",
					value: "default",
					match: ["|default", "default"],
					position: {
						start: 653,
						end: 678
					},
					params: [
						{
							type: "Twig.expression.type.parameter.start",
							value: "(",
							match: ["("],
							position: {
								start: 653,
								end: 678
							}
						},
						{
							type: "Twig.expression.type.string",
							value: "on",
							position: {
								start: 653,
								end: 678
							}
						},
						{
							type: "Twig.expression.type.parameter.end",
							value: ")",
							match: [")"],
							position: {
								start: 653,
								end: 678
							},
							expression: !1
						}
					]
				}]
			},
			{
				type: "raw",
				value: "\"\n    ",
				position: {
					start: 678,
					end: 684
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "checked",
						match: ["checked"]
					}],
					position: {
						start: 684,
						end: 700
					},
					output: [{
						type: "raw",
						value: "checked",
						position: {
							start: 700,
							end: 707
						}
					}]
				},
				position: {
					open: {
						start: 684,
						end: 700
					},
					close: {
						start: 707,
						end: 718
					}
				}
			},
			{
				type: "raw",
				value: "    ",
				position: {
					start: 719,
					end: 723
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "disabled",
						match: ["disabled"]
					}],
					position: {
						start: 723,
						end: 740
					},
					output: [{
						type: "raw",
						value: "disabled",
						position: {
							start: 740,
							end: 748
						}
					}]
				},
				position: {
					open: {
						start: 723,
						end: 740
					},
					close: {
						start: 748,
						end: 759
					}
				}
			},
			{
				type: "raw",
				value: "    ",
				position: {
					start: 760,
					end: 764
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "required",
						match: ["required"]
					}],
					position: {
						start: 764,
						end: 781
					},
					output: [{
						type: "raw",
						value: "required",
						position: {
							start: 781,
							end: 789
						}
					}]
				},
				position: {
					open: {
						start: 764,
						end: 781
					},
					close: {
						start: 789,
						end: 800
					}
				}
			},
			{
				type: "raw",
				value: "    class=\"cui-radio-input\"\n    aria-invalid=\"",
				position: {
					start: 801,
					end: 847
				}
			},
			{
				type: "output",
				position: {
					start: 847,
					end: 877
				},
				stack: [
					{
						type: "Twig.expression.type.variable",
						value: "error",
						match: ["error"],
						position: {
							start: 847,
							end: 877
						}
					},
					{
						type: "Twig.expression.type.string",
						value: "true",
						position: {
							start: 847,
							end: 877
						}
					},
					{
						type: "Twig.expression.type.string",
						value: "false",
						position: {
							start: 847,
							end: 877
						}
					},
					{
						type: "Twig.expression.type.operator.binary",
						value: "?",
						position: {
							start: 847,
							end: 877
						},
						precidence: 16,
						associativity: "rightToLeft",
						operator: "?"
					}
				]
			},
			{
				type: "raw",
				value: "\"\n    ",
				position: {
					start: 877,
					end: 883
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "describedBy",
						match: ["describedBy"]
					}, {
						type: "Twig.expression.type.test",
						filter: "empty",
						modifier: "not"
					}],
					position: {
						start: 883,
						end: 916
					},
					output: [
						{
							type: "raw",
							value: "aria-describedby=\"",
							position: {
								start: 916,
								end: 934
							}
						},
						{
							type: "output",
							position: {
								start: 934,
								end: 951
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "describedBy",
								match: ["describedBy"],
								position: {
									start: 934,
									end: 951
								}
							}]
						},
						{
							type: "raw",
							value: "\"",
							position: {
								start: 951,
								end: 952
							}
						}
					]
				},
				position: {
					open: {
						start: 883,
						end: 916
					},
					close: {
						start: 952,
						end: 963
					}
				}
			},
			{
				type: "raw",
				value: "  />\n  <span class=\"cui-radio cui-radio--",
				position: {
					start: 964,
					end: 1005
				}
			},
			{
				type: "output",
				position: {
					start: 1005,
					end: 1033
				},
				stack: [{
					type: "Twig.expression.type.variable",
					value: "size",
					match: ["size"],
					position: {
						start: 1005,
						end: 1033
					}
				}, {
					type: "Twig.expression.type.filter",
					value: "default",
					match: ["|default", "default"],
					position: {
						start: 1005,
						end: 1033
					},
					params: [
						{
							type: "Twig.expression.type.parameter.start",
							value: "(",
							match: ["("],
							position: {
								start: 1005,
								end: 1033
							}
						},
						{
							type: "Twig.expression.type.string",
							value: "medium",
							position: {
								start: 1005,
								end: 1033
							}
						},
						{
							type: "Twig.expression.type.parameter.end",
							value: ")",
							match: [")"],
							position: {
								start: 1005,
								end: 1033
							},
							expression: !1
						}
					]
				}]
			},
			{
				type: "raw",
				value: " cui-radio--",
				position: {
					start: 1033,
					end: 1045
				}
			},
			{
				type: "output",
				position: {
					start: 1045,
					end: 1077
				},
				stack: [{
					type: "Twig.expression.type.variable",
					value: "variant",
					match: ["variant"],
					position: {
						start: 1045,
						end: 1077
					}
				}, {
					type: "Twig.expression.type.filter",
					value: "default",
					match: ["|default", "default"],
					position: {
						start: 1045,
						end: 1077
					},
					params: [
						{
							type: "Twig.expression.type.parameter.start",
							value: "(",
							match: ["("],
							position: {
								start: 1045,
								end: 1077
							}
						},
						{
							type: "Twig.expression.type.string",
							value: "default",
							position: {
								start: 1045,
								end: 1077
							}
						},
						{
							type: "Twig.expression.type.parameter.end",
							value: ")",
							match: [")"],
							position: {
								start: 1045,
								end: 1077
							},
							expression: !1
						}
					]
				}]
			},
			{
				type: "raw",
				value: "\" aria-hidden=\"true\"></span>\n  ",
				position: {
					start: 1077,
					end: 1108
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "label",
						match: ["label"]
					}, {
						type: "Twig.expression.type.test",
						filter: "defined"
					}],
					position: {
						start: 1108,
						end: 1133
					},
					output: [
						{
							type: "raw",
							value: "<span class=\"cui-radio-label\">",
							position: {
								start: 1133,
								end: 1163
							}
						},
						{
							type: "output",
							position: {
								start: 1163,
								end: 1174
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "label",
								match: ["label"],
								position: {
									start: 1163,
									end: 1174
								}
							}]
						},
						{
							type: "raw",
							value: "</span>",
							position: {
								start: 1174,
								end: 1181
							}
						}
					]
				},
				position: {
					open: {
						start: 1108,
						end: 1133
					},
					close: {
						start: 1181,
						end: 1192
					}
				}
			},
			{
				type: "raw",
				value: "  ",
				position: {
					start: 1193,
					end: 1195
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "hasError",
						match: ["hasError"]
					}],
					position: {
						start: 1195,
						end: 1212
					},
					output: [
						{
							type: "raw",
							value: "<span id=\"",
							position: {
								start: 1212,
								end: 1222
							}
						},
						{
							type: "output",
							position: {
								start: 1222,
								end: 1235
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "errorId",
								match: ["errorId"],
								position: {
									start: 1222,
									end: 1235
								}
							}]
						},
						{
							type: "raw",
							value: "\" class=\"cui-radio-error-message\" role=\"alert\">",
							position: {
								start: 1235,
								end: 1282
							}
						},
						{
							type: "output",
							position: {
								start: 1282,
								end: 1300
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "errorMessage",
								match: ["errorMessage"],
								position: {
									start: 1282,
									end: 1300
								}
							}]
						},
						{
							type: "raw",
							value: "</span>",
							position: {
								start: 1300,
								end: 1307
							}
						}
					]
				},
				position: {
					open: {
						start: 1195,
						end: 1212
					},
					close: {
						start: 1307,
						end: 1318
					}
				}
			},
			{
				type: "raw",
				value: "</label>\n",
				position: {
					start: 1319,
					end: 1319
				}
			}
		],
		precompiled: !0
	});
	t.options.allowInlineIncludes = !0;
	try {
		let n = e.defaultAttributes ? e.defaultAttributes : [];
		return Array.isArray(n) || (n = Object.entries(n)), vn(t.render({
			attributes: new F(n),
			...e
		}));
	} catch (e) {
		return vn("An error occurred whilst rendering /Users/silviacremascoli/Development/Repositories/core-ui-library/src/twig/Radio/Radio.twig: " + e.toString());
	}
};
X(P.default), P.default.cache(!1), (0, P.twig)({
	id: "Radio.twig",
	data: [
		{
			type: "raw",
			value: "\n",
			position: {
				start: 37,
				end: 38
			}
		},
		{
			type: "logic",
			token: {
				type: "Twig.logic.type.set",
				key: "inputId",
				expression: [{
					type: "Twig.expression.type.variable",
					value: "id",
					match: ["id"]
				}, {
					type: "Twig.expression.type.filter",
					value: "default",
					match: ["|default", "default"],
					params: [
						{
							type: "Twig.expression.type.parameter.start",
							value: "(",
							match: ["("]
						},
						{
							type: "Twig.expression.type.string",
							value: "cui-radio-"
						},
						{
							type: "Twig.expression.type._function",
							fn: "random",
							params: [
								{
									type: "Twig.expression.type.parameter.start",
									value: "(",
									match: ["("]
								},
								{
									type: "Twig.expression.type.number",
									value: 1e5,
									match: ["100000", null]
								},
								{
									type: "Twig.expression.type.parameter.end",
									value: ")",
									match: [")"],
									expression: !1
								}
							]
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "~",
							precidence: 6,
							associativity: "leftToRight",
							operator: "~"
						},
						{
							type: "Twig.expression.type.parameter.end",
							value: ")",
							match: [")"],
							expression: !1
						}
					]
				}],
				position: {
					start: 38,
					end: 99
				}
			},
			position: {
				start: 38,
				end: 99
			}
		},
		{
			type: "logic",
			token: {
				type: "Twig.logic.type.set",
				key: "hasError",
				expression: [
					{
						type: "Twig.expression.type.variable",
						value: "error",
						match: ["error"]
					},
					{
						type: "Twig.expression.type.variable",
						value: "errorMessage",
						match: ["errorMessage"]
					},
					{
						type: "Twig.expression.type.test",
						filter: "defined"
					},
					{
						type: "Twig.expression.type.operator.binary",
						value: "and",
						precidence: 13,
						associativity: "leftToRight",
						operator: "and"
					},
					{
						type: "Twig.expression.type.variable",
						value: "errorMessage",
						match: ["errorMessage"]
					},
					{
						type: "Twig.expression.type.test",
						filter: "empty",
						modifier: "not"
					},
					{
						type: "Twig.expression.type.operator.binary",
						value: "and",
						precidence: 13,
						associativity: "leftToRight",
						operator: "and"
					}
				],
				position: {
					start: 100,
					end: 184
				}
			},
			position: {
				start: 100,
				end: 184
			}
		},
		{
			type: "logic",
			token: {
				type: "Twig.logic.type.set",
				key: "errorId",
				expression: [
					{
						type: "Twig.expression.type.variable",
						value: "inputId",
						match: ["inputId"]
					},
					{
						type: "Twig.expression.type.string",
						value: "-error"
					},
					{
						type: "Twig.expression.type.operator.binary",
						value: "~",
						precidence: 6,
						associativity: "leftToRight",
						operator: "~"
					}
				],
				position: {
					start: 185,
					end: 223
				}
			},
			position: {
				start: 185,
				end: 223
			}
		},
		{
			type: "logic",
			token: {
				type: "Twig.logic.type.set",
				key: "describedBy",
				expression: [{
					type: "Twig.expression.type.subexpression.end",
					value: ")",
					match: [")"],
					expression: !0,
					params: [
						{
							type: "Twig.expression.type.variable",
							value: "ariaDescribedBy",
							match: ["ariaDescribedBy"]
						},
						{
							type: "Twig.expression.type.filter",
							value: "default",
							match: ["|default", "default"],
							params: [
								{
									type: "Twig.expression.type.parameter.start",
									value: "(",
									match: ["("]
								},
								{
									type: "Twig.expression.type.string",
									value: ""
								},
								{
									type: "Twig.expression.type.parameter.end",
									value: ")",
									match: [")"],
									expression: !1
								}
							]
						},
						{
							type: "Twig.expression.type.subexpression.end",
							value: ")",
							match: [")"],
							expression: !0,
							params: [
								{
									type: "Twig.expression.type.variable",
									value: "hasError",
									match: ["hasError"]
								},
								{
									type: "Twig.expression.type.string",
									value: " "
								},
								{
									type: "Twig.expression.type.variable",
									value: "errorId",
									match: ["errorId"]
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "~",
									precidence: 6,
									associativity: "leftToRight",
									operator: "~"
								},
								{
									type: "Twig.expression.type.string",
									value: ""
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "?",
									precidence: 16,
									associativity: "rightToLeft",
									operator: "?"
								}
							]
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "~",
							precidence: 6,
							associativity: "leftToRight",
							operator: "~"
						}
					]
				}, {
					type: "Twig.expression.type.filter",
					value: "trim",
					match: ["|trim", "trim"]
				}],
				position: {
					start: 224,
					end: 316
				}
			},
			position: {
				start: 224,
				end: 316
			}
		},
		{
			type: "raw",
			value: "\n<label class=\"cui-radio-wrapper",
			position: {
				start: 317,
				end: 349
			}
		},
		{
			type: "logic",
			token: {
				type: "Twig.logic.type.if",
				stack: [{
					type: "Twig.expression.type.variable",
					value: "hasError",
					match: ["hasError"]
				}],
				position: {
					start: 349,
					end: 366
				},
				output: [{
					type: "raw",
					value: " cui-radio-wrapper--has-error",
					position: {
						start: 366,
						end: 395
					}
				}]
			},
			position: {
				open: {
					start: 349,
					end: 366
				},
				close: {
					start: 395,
					end: 406
				}
			}
		},
		{
			type: "logic",
			token: {
				type: "Twig.logic.type.if",
				stack: [{
					type: "Twig.expression.type.variable",
					value: "error",
					match: ["error"]
				}],
				position: {
					start: 406,
					end: 420
				},
				output: [{
					type: "raw",
					value: " cui-radio--error",
					position: {
						start: 420,
						end: 437
					}
				}]
			},
			position: {
				open: {
					start: 406,
					end: 420
				},
				close: {
					start: 437,
					end: 448
				}
			}
		},
		{
			type: "logic",
			token: {
				type: "Twig.logic.type.if",
				stack: [{
					type: "Twig.expression.type.variable",
					value: "disabled",
					match: ["disabled"]
				}],
				position: {
					start: 448,
					end: 465
				},
				output: [{
					type: "raw",
					value: " cui-radio--disabled",
					position: {
						start: 465,
						end: 485
					}
				}]
			},
			position: {
				open: {
					start: 448,
					end: 465
				},
				close: {
					start: 485,
					end: 496
				}
			}
		},
		{
			type: "logic",
			token: {
				type: "Twig.logic.type.if",
				stack: [{
					type: "Twig.expression.type.variable",
					value: "className",
					match: ["className"]
				}, {
					type: "Twig.expression.type.test",
					filter: "defined"
				}],
				position: {
					start: 496,
					end: 525
				},
				output: [{
					type: "raw",
					value: " ",
					position: {
						start: 525,
						end: 526
					}
				}, {
					type: "output",
					position: {
						start: 526,
						end: 545
					},
					stack: [{
						type: "Twig.expression.type.variable",
						value: "className",
						match: ["className"],
						position: {
							start: 526,
							end: 545
						}
					}, {
						type: "Twig.expression.type.filter",
						value: "raw",
						match: ["|raw", "raw"],
						position: {
							start: 526,
							end: 545
						}
					}]
				}]
			},
			position: {
				open: {
					start: 496,
					end: 525
				},
				close: {
					start: 545,
					end: 556
				}
			}
		},
		{
			type: "raw",
			value: "\">\n  <input\n    id=\"",
			position: {
				start: 556,
				end: 576
			}
		},
		{
			type: "output",
			position: {
				start: 576,
				end: 589
			},
			stack: [{
				type: "Twig.expression.type.variable",
				value: "inputId",
				match: ["inputId"],
				position: {
					start: 576,
					end: 589
				}
			}]
		},
		{
			type: "raw",
			value: "\"\n    type=\"radio\"\n    name=\"",
			position: {
				start: 589,
				end: 618
			}
		},
		{
			type: "output",
			position: {
				start: 618,
				end: 640
			},
			stack: [{
				type: "Twig.expression.type.variable",
				value: "name",
				match: ["name"],
				position: {
					start: 618,
					end: 640
				}
			}, {
				type: "Twig.expression.type.filter",
				value: "default",
				match: ["|default", "default"],
				position: {
					start: 618,
					end: 640
				},
				params: [
					{
						type: "Twig.expression.type.parameter.start",
						value: "(",
						match: ["("],
						position: {
							start: 618,
							end: 640
						}
					},
					{
						type: "Twig.expression.type.string",
						value: "",
						position: {
							start: 618,
							end: 640
						}
					},
					{
						type: "Twig.expression.type.parameter.end",
						value: ")",
						match: [")"],
						position: {
							start: 618,
							end: 640
						},
						expression: !1
					}
				]
			}]
		},
		{
			type: "raw",
			value: "\"\n    value=\"",
			position: {
				start: 640,
				end: 653
			}
		},
		{
			type: "output",
			position: {
				start: 653,
				end: 678
			},
			stack: [{
				type: "Twig.expression.type.variable",
				value: "value",
				match: ["value"],
				position: {
					start: 653,
					end: 678
				}
			}, {
				type: "Twig.expression.type.filter",
				value: "default",
				match: ["|default", "default"],
				position: {
					start: 653,
					end: 678
				},
				params: [
					{
						type: "Twig.expression.type.parameter.start",
						value: "(",
						match: ["("],
						position: {
							start: 653,
							end: 678
						}
					},
					{
						type: "Twig.expression.type.string",
						value: "on",
						position: {
							start: 653,
							end: 678
						}
					},
					{
						type: "Twig.expression.type.parameter.end",
						value: ")",
						match: [")"],
						position: {
							start: 653,
							end: 678
						},
						expression: !1
					}
				]
			}]
		},
		{
			type: "raw",
			value: "\"\n    ",
			position: {
				start: 678,
				end: 684
			}
		},
		{
			type: "logic",
			token: {
				type: "Twig.logic.type.if",
				stack: [{
					type: "Twig.expression.type.variable",
					value: "checked",
					match: ["checked"]
				}],
				position: {
					start: 684,
					end: 700
				},
				output: [{
					type: "raw",
					value: "checked",
					position: {
						start: 700,
						end: 707
					}
				}]
			},
			position: {
				open: {
					start: 684,
					end: 700
				},
				close: {
					start: 707,
					end: 718
				}
			}
		},
		{
			type: "raw",
			value: "    ",
			position: {
				start: 719,
				end: 723
			}
		},
		{
			type: "logic",
			token: {
				type: "Twig.logic.type.if",
				stack: [{
					type: "Twig.expression.type.variable",
					value: "disabled",
					match: ["disabled"]
				}],
				position: {
					start: 723,
					end: 740
				},
				output: [{
					type: "raw",
					value: "disabled",
					position: {
						start: 740,
						end: 748
					}
				}]
			},
			position: {
				open: {
					start: 723,
					end: 740
				},
				close: {
					start: 748,
					end: 759
				}
			}
		},
		{
			type: "raw",
			value: "    ",
			position: {
				start: 760,
				end: 764
			}
		},
		{
			type: "logic",
			token: {
				type: "Twig.logic.type.if",
				stack: [{
					type: "Twig.expression.type.variable",
					value: "required",
					match: ["required"]
				}],
				position: {
					start: 764,
					end: 781
				},
				output: [{
					type: "raw",
					value: "required",
					position: {
						start: 781,
						end: 789
					}
				}]
			},
			position: {
				open: {
					start: 764,
					end: 781
				},
				close: {
					start: 789,
					end: 800
				}
			}
		},
		{
			type: "raw",
			value: "    class=\"cui-radio-input\"\n    aria-invalid=\"",
			position: {
				start: 801,
				end: 847
			}
		},
		{
			type: "output",
			position: {
				start: 847,
				end: 877
			},
			stack: [
				{
					type: "Twig.expression.type.variable",
					value: "error",
					match: ["error"],
					position: {
						start: 847,
						end: 877
					}
				},
				{
					type: "Twig.expression.type.string",
					value: "true",
					position: {
						start: 847,
						end: 877
					}
				},
				{
					type: "Twig.expression.type.string",
					value: "false",
					position: {
						start: 847,
						end: 877
					}
				},
				{
					type: "Twig.expression.type.operator.binary",
					value: "?",
					position: {
						start: 847,
						end: 877
					},
					precidence: 16,
					associativity: "rightToLeft",
					operator: "?"
				}
			]
		},
		{
			type: "raw",
			value: "\"\n    ",
			position: {
				start: 877,
				end: 883
			}
		},
		{
			type: "logic",
			token: {
				type: "Twig.logic.type.if",
				stack: [{
					type: "Twig.expression.type.variable",
					value: "describedBy",
					match: ["describedBy"]
				}, {
					type: "Twig.expression.type.test",
					filter: "empty",
					modifier: "not"
				}],
				position: {
					start: 883,
					end: 916
				},
				output: [
					{
						type: "raw",
						value: "aria-describedby=\"",
						position: {
							start: 916,
							end: 934
						}
					},
					{
						type: "output",
						position: {
							start: 934,
							end: 951
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "describedBy",
							match: ["describedBy"],
							position: {
								start: 934,
								end: 951
							}
						}]
					},
					{
						type: "raw",
						value: "\"",
						position: {
							start: 951,
							end: 952
						}
					}
				]
			},
			position: {
				open: {
					start: 883,
					end: 916
				},
				close: {
					start: 952,
					end: 963
				}
			}
		},
		{
			type: "raw",
			value: "  />\n  <span class=\"cui-radio cui-radio--",
			position: {
				start: 964,
				end: 1005
			}
		},
		{
			type: "output",
			position: {
				start: 1005,
				end: 1033
			},
			stack: [{
				type: "Twig.expression.type.variable",
				value: "size",
				match: ["size"],
				position: {
					start: 1005,
					end: 1033
				}
			}, {
				type: "Twig.expression.type.filter",
				value: "default",
				match: ["|default", "default"],
				position: {
					start: 1005,
					end: 1033
				},
				params: [
					{
						type: "Twig.expression.type.parameter.start",
						value: "(",
						match: ["("],
						position: {
							start: 1005,
							end: 1033
						}
					},
					{
						type: "Twig.expression.type.string",
						value: "medium",
						position: {
							start: 1005,
							end: 1033
						}
					},
					{
						type: "Twig.expression.type.parameter.end",
						value: ")",
						match: [")"],
						position: {
							start: 1005,
							end: 1033
						},
						expression: !1
					}
				]
			}]
		},
		{
			type: "raw",
			value: " cui-radio--",
			position: {
				start: 1033,
				end: 1045
			}
		},
		{
			type: "output",
			position: {
				start: 1045,
				end: 1077
			},
			stack: [{
				type: "Twig.expression.type.variable",
				value: "variant",
				match: ["variant"],
				position: {
					start: 1045,
					end: 1077
				}
			}, {
				type: "Twig.expression.type.filter",
				value: "default",
				match: ["|default", "default"],
				position: {
					start: 1045,
					end: 1077
				},
				params: [
					{
						type: "Twig.expression.type.parameter.start",
						value: "(",
						match: ["("],
						position: {
							start: 1045,
							end: 1077
						}
					},
					{
						type: "Twig.expression.type.string",
						value: "default",
						position: {
							start: 1045,
							end: 1077
						}
					},
					{
						type: "Twig.expression.type.parameter.end",
						value: ")",
						match: [")"],
						position: {
							start: 1045,
							end: 1077
						},
						expression: !1
					}
				]
			}]
		},
		{
			type: "raw",
			value: "\" aria-hidden=\"true\"></span>\n  ",
			position: {
				start: 1077,
				end: 1108
			}
		},
		{
			type: "logic",
			token: {
				type: "Twig.logic.type.if",
				stack: [{
					type: "Twig.expression.type.variable",
					value: "label",
					match: ["label"]
				}, {
					type: "Twig.expression.type.test",
					filter: "defined"
				}],
				position: {
					start: 1108,
					end: 1133
				},
				output: [
					{
						type: "raw",
						value: "<span class=\"cui-radio-label\">",
						position: {
							start: 1133,
							end: 1163
						}
					},
					{
						type: "output",
						position: {
							start: 1163,
							end: 1174
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "label",
							match: ["label"],
							position: {
								start: 1163,
								end: 1174
							}
						}]
					},
					{
						type: "raw",
						value: "</span>",
						position: {
							start: 1174,
							end: 1181
						}
					}
				]
			},
			position: {
				open: {
					start: 1108,
					end: 1133
				},
				close: {
					start: 1181,
					end: 1192
				}
			}
		},
		{
			type: "raw",
			value: "  ",
			position: {
				start: 1193,
				end: 1195
			}
		},
		{
			type: "logic",
			token: {
				type: "Twig.logic.type.if",
				stack: [{
					type: "Twig.expression.type.variable",
					value: "hasError",
					match: ["hasError"]
				}],
				position: {
					start: 1195,
					end: 1212
				},
				output: [
					{
						type: "raw",
						value: "<span id=\"",
						position: {
							start: 1212,
							end: 1222
						}
					},
					{
						type: "output",
						position: {
							start: 1222,
							end: 1235
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "errorId",
							match: ["errorId"],
							position: {
								start: 1222,
								end: 1235
							}
						}]
					},
					{
						type: "raw",
						value: "\" class=\"cui-radio-error-message\" role=\"alert\">",
						position: {
							start: 1235,
							end: 1282
						}
					},
					{
						type: "output",
						position: {
							start: 1282,
							end: 1300
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "errorMessage",
							match: ["errorMessage"],
							position: {
								start: 1282,
								end: 1300
							}
						}]
					},
					{
						type: "raw",
						value: "</span>",
						position: {
							start: 1300,
							end: 1307
						}
					}
				]
			},
			position: {
				open: {
					start: 1195,
					end: 1212
				},
				close: {
					start: 1307,
					end: 1318
				}
			}
		},
		{
			type: "raw",
			value: "</label>\n",
			position: {
				start: 1319,
				end: 1319
			}
		}
	],
	precompiled: !0
});
var bn = (e) => e, xn = (e = {}) => {
	let t = (0, P.twig)({
		id: "/Users/silviacremascoli/Development/Repositories/core-ui-library/src/twig/Radio/RadioGroup.twig",
		data: [
			{
				type: "raw",
				value: "\n",
				position: {
					start: 43,
					end: 44
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "orientation",
					expression: [{
						type: "Twig.expression.type.variable",
						value: "orientation",
						match: ["orientation"]
					}, {
						type: "Twig.expression.type.filter",
						value: "default",
						match: ["|default", "default"],
						params: [
							{
								type: "Twig.expression.type.parameter.start",
								value: "(",
								match: ["("]
							},
							{
								type: "Twig.expression.type.string",
								value: "vertical"
							},
							{
								type: "Twig.expression.type.parameter.end",
								value: ")",
								match: [")"],
								expression: !1
							}
						]
					}],
					position: {
						start: 44,
						end: 99
					}
				},
				position: {
					start: 44,
					end: 99
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "hasGroupError",
					expression: [
						{
							type: "Twig.expression.type.variable",
							value: "error",
							match: ["error"]
						},
						{
							type: "Twig.expression.type.variable",
							value: "errorMessage",
							match: ["errorMessage"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "defined"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						},
						{
							type: "Twig.expression.type.variable",
							value: "errorMessage",
							match: ["errorMessage"]
						},
						{
							type: "Twig.expression.type.test",
							filter: "empty",
							modifier: "not"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "and",
							precidence: 13,
							associativity: "leftToRight",
							operator: "and"
						}
					],
					position: {
						start: 100,
						end: 189
					}
				},
				position: {
					start: 100,
					end: 189
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "groupLabelId",
					expression: [
						{
							type: "Twig.expression.type.variable",
							value: "name",
							match: ["name"]
						},
						{
							type: "Twig.expression.type.filter",
							value: "default",
							match: ["|default", "default"],
							params: [
								{
									type: "Twig.expression.type.parameter.start",
									value: "(",
									match: ["("]
								},
								{
									type: "Twig.expression.type.string",
									value: "group"
								},
								{
									type: "Twig.expression.type.parameter.end",
									value: ")",
									match: [")"],
									expression: !1
								}
							]
						},
						{
							type: "Twig.expression.type.string",
							value: "-label"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "~",
							precidence: 6,
							associativity: "leftToRight",
							operator: "~"
						}
					],
					position: {
						start: 190,
						end: 247
					}
				},
				position: {
					start: 190,
					end: 247
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.set",
					key: "groupErrorId",
					expression: [
						{
							type: "Twig.expression.type.variable",
							value: "name",
							match: ["name"]
						},
						{
							type: "Twig.expression.type.filter",
							value: "default",
							match: ["|default", "default"],
							params: [
								{
									type: "Twig.expression.type.parameter.start",
									value: "(",
									match: ["("]
								},
								{
									type: "Twig.expression.type.string",
									value: "group"
								},
								{
									type: "Twig.expression.type.parameter.end",
									value: ")",
									match: [")"],
									expression: !1
								}
							]
						},
						{
							type: "Twig.expression.type.string",
							value: "-error"
						},
						{
							type: "Twig.expression.type.operator.binary",
							value: "~",
							precidence: 6,
							associativity: "leftToRight",
							operator: "~"
						}
					],
					position: {
						start: 248,
						end: 305
					}
				},
				position: {
					start: 248,
					end: 305
				}
			},
			{
				type: "raw",
				value: "\n<div class=\"cui-radio-group cui-radio-group--",
				position: {
					start: 306,
					end: 352
				}
			},
			{
				type: "output",
				position: {
					start: 352,
					end: 369
				},
				stack: [{
					type: "Twig.expression.type.variable",
					value: "orientation",
					match: ["orientation"],
					position: {
						start: 352,
						end: 369
					}
				}]
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "hasGroupError",
						match: ["hasGroupError"]
					}],
					position: {
						start: 369,
						end: 391
					},
					output: [{
						type: "raw",
						value: " cui-radio-group--has-error",
						position: {
							start: 391,
							end: 418
						}
					}]
				},
				position: {
					open: {
						start: 369,
						end: 391
					},
					close: {
						start: 418,
						end: 429
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "error",
						match: ["error"]
					}],
					position: {
						start: 429,
						end: 443
					},
					output: [{
						type: "raw",
						value: " cui-radio-group--error",
						position: {
							start: 443,
							end: 466
						}
					}]
				},
				position: {
					open: {
						start: 429,
						end: 443
					},
					close: {
						start: 466,
						end: 477
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "disabled",
						match: ["disabled"]
					}],
					position: {
						start: 477,
						end: 494
					},
					output: [{
						type: "raw",
						value: " cui-radio-group--disabled",
						position: {
							start: 494,
							end: 520
						}
					}]
				},
				position: {
					open: {
						start: 477,
						end: 494
					},
					close: {
						start: 520,
						end: 531
					}
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "className",
						match: ["className"]
					}, {
						type: "Twig.expression.type.test",
						filter: "defined"
					}],
					position: {
						start: 531,
						end: 560
					},
					output: [{
						type: "raw",
						value: " ",
						position: {
							start: 560,
							end: 561
						}
					}, {
						type: "output",
						position: {
							start: 561,
							end: 580
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "className",
							match: ["className"],
							position: {
								start: 561,
								end: 580
							}
						}, {
							type: "Twig.expression.type.filter",
							value: "raw",
							match: ["|raw", "raw"],
							position: {
								start: 561,
								end: 580
							}
						}]
					}]
				},
				position: {
					open: {
						start: 531,
						end: 560
					},
					close: {
						start: 580,
						end: 591
					}
				}
			},
			{
				type: "raw",
				value: "\" role=\"radiogroup\"",
				position: {
					start: 591,
					end: 610
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "label",
						match: ["label"]
					}, {
						type: "Twig.expression.type.test",
						filter: "defined"
					}],
					position: {
						start: 610,
						end: 635
					},
					output: [
						{
							type: "raw",
							value: " aria-labelledby=\"",
							position: {
								start: 635,
								end: 653
							}
						},
						{
							type: "output",
							position: {
								start: 653,
								end: 671
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "groupLabelId",
								match: ["groupLabelId"],
								position: {
									start: 653,
									end: 671
								}
							}]
						},
						{
							type: "raw",
							value: "\"",
							position: {
								start: 671,
								end: 672
							}
						}
					]
				},
				position: {
					open: {
						start: 610,
						end: 635
					},
					close: {
						start: 672,
						end: 683
					}
				}
			},
			{
				type: "raw",
				value: ">\n  ",
				position: {
					start: 683,
					end: 687
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "label",
						match: ["label"]
					}, {
						type: "Twig.expression.type.test",
						filter: "defined"
					}],
					position: {
						start: 687,
						end: 712
					},
					output: [
						{
							type: "raw",
							value: "<span id=\"",
							position: {
								start: 712,
								end: 722
							}
						},
						{
							type: "output",
							position: {
								start: 722,
								end: 740
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "groupLabelId",
								match: ["groupLabelId"],
								position: {
									start: 722,
									end: 740
								}
							}]
						},
						{
							type: "raw",
							value: "\" class=\"cui-radio-group__label\">",
							position: {
								start: 740,
								end: 773
							}
						},
						{
							type: "output",
							position: {
								start: 773,
								end: 784
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "label",
								match: ["label"],
								position: {
									start: 773,
									end: 784
								}
							}]
						},
						{
							type: "raw",
							value: "</span>",
							position: {
								start: 784,
								end: 791
							}
						}
					]
				},
				position: {
					open: {
						start: 687,
						end: 712
					},
					close: {
						start: 791,
						end: 802
					}
				}
			},
			{
				type: "raw",
				value: "  ",
				position: {
					start: 803,
					end: 805
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.for",
					keyVar: null,
					valueVar: "option",
					expression: [{
						type: "Twig.expression.type.variable",
						value: "options",
						match: ["options"]
					}, {
						type: "Twig.expression.type.filter",
						value: "default",
						match: ["|default", "default"],
						params: [
							{
								type: "Twig.expression.type.parameter.start",
								value: "(",
								match: ["("]
							},
							{
								type: "Twig.expression.type.array.start",
								value: "[",
								match: ["["]
							},
							{
								type: "Twig.expression.type.array.end",
								value: "]",
								match: ["]"]
							},
							{
								type: "Twig.expression.type.parameter.end",
								value: ")",
								match: [")"],
								expression: !1
							}
						]
					}],
					position: {
						start: 805,
						end: 844
					},
					output: [
						{
							type: "raw",
							value: "    ",
							position: {
								start: 845,
								end: 849
							}
						},
						{
							type: "logic",
							token: {
								type: "Twig.logic.type.include",
								only: 4,
								ignoreMissing: !1,
								stack: [{
									type: "Twig.expression.type.string",
									value: "Radio.twig"
								}],
								withStack: [
									{
										type: "Twig.expression.type.object.start",
										value: "{",
										match: ["{"]
									},
									{
										type: "Twig.expression.type.operator.binary",
										value: ":",
										precidence: 16,
										associativity: "rightToLeft",
										operator: ":",
										key: "label"
									},
									{
										type: "Twig.expression.type.variable",
										value: "option",
										match: ["option"]
									},
									{
										type: "Twig.expression.type.key.period",
										key: "label"
									},
									{ type: "Twig.expression.type.comma" },
									{
										type: "Twig.expression.type.operator.binary",
										value: ":",
										precidence: 16,
										associativity: "rightToLeft",
										operator: ":",
										key: "checked"
									},
									{
										type: "Twig.expression.type.variable",
										value: "value",
										match: ["value"]
									},
									{
										type: "Twig.expression.type.filter",
										value: "default",
										match: ["|default", "default"],
										params: [
											{
												type: "Twig.expression.type.parameter.start",
												value: "(",
												match: ["("]
											},
											{
												type: "Twig.expression.type.string",
												value: ""
											},
											{
												type: "Twig.expression.type.parameter.end",
												value: ")",
												match: [")"],
												expression: !1
											}
										]
									},
									{
										type: "Twig.expression.type.variable",
										value: "option",
										match: ["option"]
									},
									{
										type: "Twig.expression.type.key.period",
										key: "value"
									},
									{
										type: "Twig.expression.type.operator.binary",
										value: "==",
										precidence: 9,
										associativity: "leftToRight",
										operator: "=="
									},
									{ type: "Twig.expression.type.comma" },
									{
										type: "Twig.expression.type.operator.binary",
										value: ":",
										precidence: 16,
										associativity: "rightToLeft",
										operator: ":",
										key: "disabled"
									},
									{
										type: "Twig.expression.type.variable",
										value: "disabled",
										match: ["disabled"]
									},
									{
										type: "Twig.expression.type.variable",
										value: "option",
										match: ["option"]
									},
									{
										type: "Twig.expression.type.key.period",
										key: "disabled"
									},
									{
										type: "Twig.expression.type.filter",
										value: "default",
										match: ["|default", "default"],
										params: [
											{
												type: "Twig.expression.type.parameter.start",
												value: "(",
												match: ["("]
											},
											{
												type: "Twig.expression.type.bool",
												value: !1
											},
											{
												type: "Twig.expression.type.parameter.end",
												value: ")",
												match: [")"],
												expression: !1
											}
										]
									},
									{
										type: "Twig.expression.type.operator.binary",
										value: "or",
										precidence: 14,
										associativity: "leftToRight",
										operator: "or"
									},
									{ type: "Twig.expression.type.comma" },
									{
										type: "Twig.expression.type.operator.binary",
										value: ":",
										precidence: 16,
										associativity: "rightToLeft",
										operator: ":",
										key: "error"
									},
									{
										type: "Twig.expression.type.variable",
										value: "error",
										match: ["error"]
									},
									{ type: "Twig.expression.type.comma" },
									{
										type: "Twig.expression.type.operator.binary",
										value: ":",
										precidence: 16,
										associativity: "rightToLeft",
										operator: ":",
										key: "size"
									},
									{
										type: "Twig.expression.type.variable",
										value: "size",
										match: ["size"]
									},
									{
										type: "Twig.expression.type.filter",
										value: "default",
										match: ["|default", "default"],
										params: [
											{
												type: "Twig.expression.type.parameter.start",
												value: "(",
												match: ["("]
											},
											{
												type: "Twig.expression.type.string",
												value: "medium"
											},
											{
												type: "Twig.expression.type.parameter.end",
												value: ")",
												match: [")"],
												expression: !1
											}
										]
									},
									{ type: "Twig.expression.type.comma" },
									{
										type: "Twig.expression.type.operator.binary",
										value: ":",
										precidence: 16,
										associativity: "rightToLeft",
										operator: ":",
										key: "variant"
									},
									{
										type: "Twig.expression.type.variable",
										value: "variant",
										match: ["variant"]
									},
									{
										type: "Twig.expression.type.filter",
										value: "default",
										match: ["|default", "default"],
										params: [
											{
												type: "Twig.expression.type.parameter.start",
												value: "(",
												match: ["("]
											},
											{
												type: "Twig.expression.type.string",
												value: "default"
											},
											{
												type: "Twig.expression.type.parameter.end",
												value: ")",
												match: [")"],
												expression: !1
											}
										]
									},
									{ type: "Twig.expression.type.comma" },
									{
										type: "Twig.expression.type.operator.binary",
										value: ":",
										precidence: 16,
										associativity: "rightToLeft",
										operator: ":",
										key: "name"
									},
									{
										type: "Twig.expression.type.variable",
										value: "name",
										match: ["name"]
									},
									{
										type: "Twig.expression.type.filter",
										value: "default",
										match: ["|default", "default"],
										params: [
											{
												type: "Twig.expression.type.parameter.start",
												value: "(",
												match: ["("]
											},
											{
												type: "Twig.expression.type.string",
												value: ""
											},
											{
												type: "Twig.expression.type.parameter.end",
												value: ")",
												match: [")"],
												expression: !1
											}
										]
									},
									{ type: "Twig.expression.type.comma" },
									{
										type: "Twig.expression.type.operator.binary",
										value: ":",
										precidence: 16,
										associativity: "rightToLeft",
										operator: ":",
										key: "value"
									},
									{
										type: "Twig.expression.type.variable",
										value: "option",
										match: ["option"]
									},
									{
										type: "Twig.expression.type.key.period",
										key: "value"
									},
									{ type: "Twig.expression.type.comma" },
									{
										type: "Twig.expression.type.operator.binary",
										value: ":",
										precidence: 16,
										associativity: "rightToLeft",
										operator: ":",
										key: "required"
									},
									{
										type: "Twig.expression.type.variable",
										value: "required",
										match: ["required"]
									},
									{
										type: "Twig.expression.type.filter",
										value: "default",
										match: ["|default", "default"],
										params: [
											{
												type: "Twig.expression.type.parameter.start",
												value: "(",
												match: ["("]
											},
											{
												type: "Twig.expression.type.bool",
												value: !1
											},
											{
												type: "Twig.expression.type.parameter.end",
												value: ")",
												match: [")"],
												expression: !1
											}
										]
									},
									{ type: "Twig.expression.type.comma" },
									{
										type: "Twig.expression.type.operator.binary",
										value: ":",
										precidence: 16,
										associativity: "rightToLeft",
										operator: ":",
										key: "ariaDescribedBy"
									},
									{
										type: "Twig.expression.type.variable",
										value: "hasGroupError",
										match: ["hasGroupError"]
									},
									{
										type: "Twig.expression.type.variable",
										value: "groupErrorId",
										match: ["groupErrorId"]
									},
									{
										type: "Twig.expression.type.string",
										value: ""
									},
									{
										type: "Twig.expression.type.operator.binary",
										value: "?",
										precidence: 16,
										associativity: "rightToLeft",
										operator: "?"
									},
									{ type: "Twig.expression.type.comma" },
									{
										type: "Twig.expression.type.operator.binary",
										value: ":",
										precidence: 16,
										associativity: "rightToLeft",
										operator: ":",
										key: "className"
									},
									{
										type: "Twig.expression.type.string",
										value: ""
									},
									{
										type: "Twig.expression.type.object.end",
										value: "}",
										match: ["}"]
									}
								],
								position: {
									start: 849,
									end: 1305
								}
							},
							position: {
								start: 849,
								end: 1305
							}
						},
						{
							type: "raw",
							value: "  ",
							position: {
								start: 1306,
								end: 1308
							}
						}
					]
				},
				position: {
					open: {
						start: 805,
						end: 844
					},
					close: {
						start: 1308,
						end: 1320
					}
				}
			},
			{
				type: "raw",
				value: "  ",
				position: {
					start: 1321,
					end: 1323
				}
			},
			{
				type: "logic",
				token: {
					type: "Twig.logic.type.if",
					stack: [{
						type: "Twig.expression.type.variable",
						value: "hasGroupError",
						match: ["hasGroupError"]
					}],
					position: {
						start: 1323,
						end: 1345
					},
					output: [
						{
							type: "raw",
							value: "<span id=\"",
							position: {
								start: 1345,
								end: 1355
							}
						},
						{
							type: "output",
							position: {
								start: 1355,
								end: 1373
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "groupErrorId",
								match: ["groupErrorId"],
								position: {
									start: 1355,
									end: 1373
								}
							}]
						},
						{
							type: "raw",
							value: "\" class=\"cui-radio-group__error-message\" role=\"alert\">",
							position: {
								start: 1373,
								end: 1427
							}
						},
						{
							type: "output",
							position: {
								start: 1427,
								end: 1445
							},
							stack: [{
								type: "Twig.expression.type.variable",
								value: "errorMessage",
								match: ["errorMessage"],
								position: {
									start: 1427,
									end: 1445
								}
							}]
						},
						{
							type: "raw",
							value: "</span>",
							position: {
								start: 1445,
								end: 1452
							}
						}
					]
				},
				position: {
					open: {
						start: 1323,
						end: 1345
					},
					close: {
						start: 1452,
						end: 1463
					}
				}
			},
			{
				type: "raw",
				value: "</div>\n",
				position: {
					start: 1464,
					end: 1464
				}
			}
		],
		precompiled: !0
	});
	t.options.allowInlineIncludes = !0;
	try {
		let n = e.defaultAttributes ? e.defaultAttributes : [];
		return Array.isArray(n) || (n = Object.entries(n)), bn(t.render({
			attributes: new F(n),
			...e
		}));
	} catch (e) {
		return bn("An error occurred whilst rendering /Users/silviacremascoli/Development/Repositories/core-ui-library/src/twig/Radio/RadioGroup.twig: " + e.toString());
	}
};
//#endregion
//#region src/twig/Radio/index.ts
function Sn(e) {
	return yn(e);
}
function Cn(e) {
	return xn(e);
}
X(P.default), P.default.cache(!1);
var wn = (e) => e, Tn = (e = {}) => {
	let t = (0, P.twig)({
		id: "/Users/silviacremascoli/Development/Repositories/core-ui-library/src/twig/Modal/Modal.twig",
		data: [{
			type: "raw",
			value: "\n",
			position: {
				start: 44,
				end: 45
			}
		}, {
			type: "logic",
			token: {
				type: "Twig.logic.type.if",
				stack: [
					{
						type: "Twig.expression.type.variable",
						value: "isOpen",
						match: ["isOpen"]
					},
					{
						type: "Twig.expression.type.test",
						filter: "defined"
					},
					{
						type: "Twig.expression.type.variable",
						value: "isOpen",
						match: ["isOpen"]
					},
					{
						type: "Twig.expression.type.operator.binary",
						value: "and",
						precidence: 13,
						associativity: "leftToRight",
						operator: "and"
					}
				],
				position: {
					start: 45,
					end: 82
				},
				output: [
					{
						type: "logic",
						token: {
							type: "Twig.logic.type.set",
							key: "modalTitleId",
							expression: [{
								type: "Twig.expression.type.variable",
								value: "titleId",
								match: ["titleId"]
							}, {
								type: "Twig.expression.type.filter",
								value: "default",
								match: ["|default", "default"],
								params: [
									{
										type: "Twig.expression.type.parameter.start",
										value: "(",
										match: ["("]
									},
									{
										type: "Twig.expression.type.string",
										value: "cui-modal-title-"
									},
									{
										type: "Twig.expression.type._function",
										fn: "random",
										params: [
											{
												type: "Twig.expression.type.parameter.start",
												value: "(",
												match: ["("]
											},
											{
												type: "Twig.expression.type.number",
												value: 1e6,
												match: ["1000000", null]
											},
											{
												type: "Twig.expression.type.parameter.end",
												value: ")",
												match: [")"],
												expression: !1
											}
										]
									},
									{
										type: "Twig.expression.type.operator.binary",
										value: "~",
										precidence: 6,
										associativity: "leftToRight",
										operator: "~"
									},
									{
										type: "Twig.expression.type.parameter.end",
										value: ")",
										match: [")"],
										expression: !1
									}
								]
							}],
							position: {
								start: 83,
								end: 161
							}
						},
						position: {
							start: 83,
							end: 161
						}
					},
					{
						type: "raw",
						value: "<div class=\"cui-modal-overlay cui-modal-overlay--visible cui-modal-overlay--position-",
						position: {
							start: 162,
							end: 247
						}
					},
					{
						type: "output",
						position: {
							start: 247,
							end: 279
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "position",
							match: ["position"],
							position: {
								start: 247,
								end: 279
							}
						}, {
							type: "Twig.expression.type.filter",
							value: "default",
							match: ["|default", "default"],
							position: {
								start: 247,
								end: 279
							},
							params: [
								{
									type: "Twig.expression.type.parameter.start",
									value: "(",
									match: ["("],
									position: {
										start: 247,
										end: 279
									}
								},
								{
									type: "Twig.expression.type.string",
									value: "center",
									position: {
										start: 247,
										end: 279
									}
								},
								{
									type: "Twig.expression.type.parameter.end",
									value: ")",
									match: [")"],
									position: {
										start: 247,
										end: 279
									},
									expression: !1
								}
							]
						}]
					},
					{
						type: "logic",
						token: {
							type: "Twig.logic.type.if",
							stack: [{
								type: "Twig.expression.type.variable",
								value: "overlayClassName",
								match: ["overlayClassName"]
							}, {
								type: "Twig.expression.type.test",
								filter: "defined"
							}],
							position: {
								start: 279,
								end: 315
							},
							output: [{
								type: "raw",
								value: " ",
								position: {
									start: 315,
									end: 316
								}
							}, {
								type: "output",
								position: {
									start: 316,
									end: 342
								},
								stack: [{
									type: "Twig.expression.type.variable",
									value: "overlayClassName",
									match: ["overlayClassName"],
									position: {
										start: 316,
										end: 342
									}
								}, {
									type: "Twig.expression.type.filter",
									value: "raw",
									match: ["|raw", "raw"],
									position: {
										start: 316,
										end: 342
									}
								}]
							}]
						},
						position: {
							open: {
								start: 279,
								end: 315
							},
							close: {
								start: 342,
								end: 353
							}
						}
					},
					{
						type: "raw",
						value: "\">\n  <div\n    class=\"cui-modal cui-modal--",
						position: {
							start: 353,
							end: 395
						}
					},
					{
						type: "output",
						position: {
							start: 395,
							end: 423
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "size",
							match: ["size"],
							position: {
								start: 395,
								end: 423
							}
						}, {
							type: "Twig.expression.type.filter",
							value: "default",
							match: ["|default", "default"],
							position: {
								start: 395,
								end: 423
							},
							params: [
								{
									type: "Twig.expression.type.parameter.start",
									value: "(",
									match: ["("],
									position: {
										start: 395,
										end: 423
									}
								},
								{
									type: "Twig.expression.type.string",
									value: "medium",
									position: {
										start: 395,
										end: 423
									}
								},
								{
									type: "Twig.expression.type.parameter.end",
									value: ")",
									match: [")"],
									position: {
										start: 395,
										end: 423
									},
									expression: !1
								}
							]
						}]
					},
					{
						type: "logic",
						token: {
							type: "Twig.logic.type.if",
							stack: [{
								type: "Twig.expression.type.variable",
								value: "className",
								match: ["className"]
							}, {
								type: "Twig.expression.type.test",
								filter: "defined"
							}],
							position: {
								start: 423,
								end: 452
							},
							output: [{
								type: "raw",
								value: " ",
								position: {
									start: 452,
									end: 453
								}
							}, {
								type: "output",
								position: {
									start: 453,
									end: 472
								},
								stack: [{
									type: "Twig.expression.type.variable",
									value: "className",
									match: ["className"],
									position: {
										start: 453,
										end: 472
									}
								}, {
									type: "Twig.expression.type.filter",
									value: "raw",
									match: ["|raw", "raw"],
									position: {
										start: 453,
										end: 472
									}
								}]
							}]
						},
						position: {
							open: {
								start: 423,
								end: 452
							},
							close: {
								start: 472,
								end: 483
							}
						}
					},
					{
						type: "raw",
						value: "\"\n    role=\"dialog\"\n    aria-modal=\"true\"\n    tabindex=\"-1\"\n    ",
						position: {
							start: 483,
							end: 547
						}
					},
					{
						type: "logic",
						token: {
							type: "Twig.logic.type.if",
							stack: [
								{
									type: "Twig.expression.type.variable",
									value: "title",
									match: ["title"]
								},
								{
									type: "Twig.expression.type.test",
									filter: "defined"
								},
								{
									type: "Twig.expression.type.variable",
									value: "title",
									match: ["title"]
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "and",
									precidence: 13,
									associativity: "leftToRight",
									operator: "and"
								}
							],
							position: {
								start: 547,
								end: 582
							},
							output: [
								{
									type: "raw",
									value: "aria-labelledby=\"",
									position: {
										start: 582,
										end: 599
									}
								},
								{
									type: "output",
									position: {
										start: 599,
										end: 617
									},
									stack: [{
										type: "Twig.expression.type.variable",
										value: "modalTitleId",
										match: ["modalTitleId"],
										position: {
											start: 599,
											end: 617
										}
									}]
								},
								{
									type: "raw",
									value: "\"",
									position: {
										start: 617,
										end: 618
									}
								}
							]
						},
						position: {
							open: {
								start: 547,
								end: 582
							},
							close: {
								start: 618,
								end: 628
							}
						}
					},
					{
						type: "logic",
						token: {
							type: "Twig.logic.type.else",
							match: ["else"],
							position: {
								start: 618,
								end: 628
							},
							output: [
								{
									type: "raw",
									value: "aria-label=\"",
									position: {
										start: 628,
										end: 640
									}
								},
								{
									type: "output",
									position: {
										start: 640,
										end: 673
									},
									stack: [{
										type: "Twig.expression.type.variable",
										value: "ariaLabel",
										match: ["ariaLabel"],
										position: {
											start: 640,
											end: 673
										}
									}, {
										type: "Twig.expression.type.filter",
										value: "default",
										match: ["|default", "default"],
										position: {
											start: 640,
											end: 673
										},
										params: [
											{
												type: "Twig.expression.type.parameter.start",
												value: "(",
												match: ["("],
												position: {
													start: 640,
													end: 673
												}
											},
											{
												type: "Twig.expression.type.string",
												value: "Dialog",
												position: {
													start: 640,
													end: 673
												}
											},
											{
												type: "Twig.expression.type.parameter.end",
												value: ")",
												match: [")"],
												position: {
													start: 640,
													end: 673
												},
												expression: !1
											}
										]
									}]
								},
								{
									type: "raw",
									value: "\"",
									position: {
										start: 673,
										end: 674
									}
								}
							]
						},
						position: {
							open: {
								start: 618,
								end: 628
							},
							close: {
								start: 674,
								end: 685
							}
						}
					},
					{
						type: "raw",
						value: "  >\n    ",
						position: {
							start: 686,
							end: 694
						}
					},
					{
						type: "logic",
						token: {
							type: "Twig.logic.type.if",
							stack: [
								{
									type: "Twig.expression.type.subexpression.end",
									value: ")",
									match: [")"],
									expression: !0,
									params: [
										{
											type: "Twig.expression.type.variable",
											value: "title",
											match: ["title"]
										},
										{
											type: "Twig.expression.type.test",
											filter: "defined"
										},
										{
											type: "Twig.expression.type.variable",
											value: "title",
											match: ["title"]
										},
										{
											type: "Twig.expression.type.operator.binary",
											value: "and",
											precidence: 13,
											associativity: "leftToRight",
											operator: "and"
										}
									]
								},
								{
									type: "Twig.expression.type.subexpression.end",
									value: ")",
									match: [")"],
									expression: !0,
									params: [
										{
											type: "Twig.expression.type.variable",
											value: "showCloseButton",
											match: ["showCloseButton"]
										},
										{
											type: "Twig.expression.type.test",
											filter: "defined"
										},
										{
											type: "Twig.expression.type.variable",
											value: "showCloseButton",
											match: ["showCloseButton"]
										},
										{
											type: "Twig.expression.type.operator.binary",
											value: "and",
											precidence: 13,
											associativity: "leftToRight",
											operator: "and"
										}
									]
								},
								{
									type: "Twig.expression.type.operator.binary",
									value: "or",
									precidence: 14,
									associativity: "leftToRight",
									operator: "or"
								}
							],
							position: {
								start: 694,
								end: 783
							},
							output: [
								{
									type: "raw",
									value: "    <div class=\"cui-modal-header\">\n      ",
									position: {
										start: 784,
										end: 825
									}
								},
								{
									type: "logic",
									token: {
										type: "Twig.logic.type.if",
										stack: [
											{
												type: "Twig.expression.type.variable",
												value: "title",
												match: ["title"]
											},
											{
												type: "Twig.expression.type.test",
												filter: "defined"
											},
											{
												type: "Twig.expression.type.variable",
												value: "title",
												match: ["title"]
											},
											{
												type: "Twig.expression.type.operator.binary",
												value: "and",
												precidence: 13,
												associativity: "leftToRight",
												operator: "and"
											}
										],
										position: {
											start: 825,
											end: 860
										},
										output: [
											{
												type: "raw",
												value: "      <h2 id=\"",
												position: {
													start: 861,
													end: 875
												}
											},
											{
												type: "output",
												position: {
													start: 875,
													end: 893
												},
												stack: [{
													type: "Twig.expression.type.variable",
													value: "modalTitleId",
													match: ["modalTitleId"],
													position: {
														start: 875,
														end: 893
													}
												}]
											},
											{
												type: "raw",
												value: "\" class=\"cui-modal-title\">",
												position: {
													start: 893,
													end: 919
												}
											},
											{
												type: "output",
												position: {
													start: 919,
													end: 930
												},
												stack: [{
													type: "Twig.expression.type.variable",
													value: "title",
													match: ["title"],
													position: {
														start: 919,
														end: 930
													}
												}]
											},
											{
												type: "raw",
												value: "</h2>\n      ",
												position: {
													start: 930,
													end: 942
												}
											}
										]
									},
									position: {
										open: {
											start: 825,
											end: 860
										},
										close: {
											start: 942,
											end: 953
										}
									}
								},
								{
									type: "raw",
									value: "      ",
									position: {
										start: 954,
										end: 960
									}
								},
								{
									type: "logic",
									token: {
										type: "Twig.logic.type.if",
										stack: [
											{
												type: "Twig.expression.type.variable",
												value: "showCloseButton",
												match: ["showCloseButton"]
											},
											{
												type: "Twig.expression.type.test",
												filter: "defined"
											},
											{
												type: "Twig.expression.type.variable",
												value: "showCloseButton",
												match: ["showCloseButton"]
											},
											{
												type: "Twig.expression.type.operator.binary",
												value: "and",
												precidence: 13,
												associativity: "leftToRight",
												operator: "and"
											}
										],
										position: {
											start: 960,
											end: 1015
										},
										output: [{
											type: "raw",
											value: "      <button type=\"button\" class=\"cui-modal-close-button\" aria-label=\"Close modal\">\n        &times;\n      </button>\n      ",
											position: {
												start: 1016,
												end: 1139
											}
										}]
									},
									position: {
										open: {
											start: 960,
											end: 1015
										},
										close: {
											start: 1139,
											end: 1150
										}
									}
								},
								{
									type: "raw",
									value: "    </div>\n    ",
									position: {
										start: 1151,
										end: 1166
									}
								}
							]
						},
						position: {
							open: {
								start: 694,
								end: 783
							},
							close: {
								start: 1166,
								end: 1177
							}
						}
					},
					{
						type: "raw",
						value: "    <div class=\"cui-modal-body\">\n      ",
						position: {
							start: 1178,
							end: 1217
						}
					},
					{
						type: "output",
						position: {
							start: 1217,
							end: 1234
						},
						stack: [{
							type: "Twig.expression.type.variable",
							value: "content",
							match: ["content"],
							position: {
								start: 1217,
								end: 1234
							}
						}, {
							type: "Twig.expression.type.filter",
							value: "raw",
							match: ["|raw", "raw"],
							position: {
								start: 1217,
								end: 1234
							}
						}]
					},
					{
						type: "raw",
						value: "\n    </div>\n  </div>\n</div>\n",
						position: {
							start: 1234,
							end: 1262
						}
					}
				]
			},
			position: {
				open: {
					start: 45,
					end: 82
				},
				close: {
					start: 1262,
					end: 1273
				}
			}
		}],
		precompiled: !0
	});
	t.options.allowInlineIncludes = !0;
	try {
		let n = e.defaultAttributes ? e.defaultAttributes : [];
		return Array.isArray(n) || (n = Object.entries(n)), wn(t.render({
			attributes: new F(n),
			...e
		}));
	} catch (e) {
		return wn("An error occurred whilst rendering /Users/silviacremascoli/Development/Repositories/core-ui-library/src/twig/Modal/Modal.twig: " + e.toString());
	}
}, En = "button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex=\"-1\"])";
function Dn(e = document, t = {}) {
	let { onClose: n, closeOnEscape: r = !0, closeOnOutsideClick: i = !0 } = t, a = Array.from(e.querySelectorAll(".cui-modal-overlay"));
	if (a.length === 0) return;
	let o = null, s = (e) => e.querySelector(".cui-modal"), c = (e) => {
		e.hidden = !0, e.style.display = "none", document.body.style.overflow = "", o?.focus(), o = null, n?.();
	};
	a.forEach((e) => {
		let t = s(e);
		t && (o = document.activeElement, document.body.style.overflow = "hidden", requestAnimationFrame(() => {
			t.focus();
		}), e.querySelectorAll(".cui-modal-close-button, [data-cui-modal-close]").forEach((t) => {
			t.addEventListener("click", () => c(e));
		}), e.addEventListener("mousedown", (n) => {
			i && !t.contains(n.target) && c(e);
		}), t.addEventListener("keydown", (n) => {
			let i = n;
			if (r && i.key === "Escape") {
				n.preventDefault(), c(e);
				return;
			}
			if (i.key !== "Tab") return;
			let a = Array.from(t.querySelectorAll(En));
			if (a.length === 0) {
				n.preventDefault(), t.focus();
				return;
			}
			let o = a[0], s = a[a.length - 1];
			i.shiftKey && document.activeElement === o ? (n.preventDefault(), s.focus()) : !i.shiftKey && document.activeElement === s && (n.preventDefault(), o.focus());
		}));
	});
}
//#endregion
//#region src/twig/Modal/index.ts
function On(e) {
	return Tn(e);
}
//#endregion
export { At as A, Gt as C, Lt as D, Rt as E, Pt as O, Kt as S, Vt as T, rn as _, Cn as a, Yt as b, _n as c, pn as d, dn as f, on as g, an as h, Sn as i, kt as j, Nt as k, gn as l, cn as m, Dn as n, xn as o, ln as p, Tn as r, yn as s, On as t, mn as u, tn as v, Ht as w, Jt as x, en as y };
