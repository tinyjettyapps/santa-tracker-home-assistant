/*!
* Santa Tracker card for Home Assistant. Copyright 2026 Shaun Lim. Apache-2.0.
* Sleigh, chimney, North Pole and marker art: Copyright Google LLC, CC BY 4.0
* (https://github.com/google/santa-tracker-web), served unmodified from ./assets/.
* Panel styling, sleigh animation, heading mapping and route math reimplemented from
* santa-tracker-web, Copyright Google LLC, Apache-2.0.
* Map data: Natural Earth (public domain). Bundles Lit, Copyright Google LLC, BSD-3-Clause.
* Not affiliated with or endorsed by Google. See NOTICE in the repository.
*/
// node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/css-tag.js
var e = globalThis, t = e.ShadowRoot && (e.ShadyCSS === void 0 || e.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, n = Symbol(), r = /* @__PURE__ */ new WeakMap(), i = class {
	constructor(e, t, r) {
		if (this._$cssResult$ = !0, r !== n) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
		this.cssText = e, this.t = t;
	}
	get styleSheet() {
		let e = this.o, n = this.t;
		if (t && e === void 0) {
			let t = n !== void 0 && n.length === 1;
			t && (e = r.get(n)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), t && r.set(n, e));
		}
		return e;
	}
	toString() {
		return this.cssText;
	}
}, a = (e) => new i(typeof e == "string" ? e : e + "", void 0, n), o = (e, ...t) => new i(e.length === 1 ? e[0] : t.reduce((t, n, r) => t + ((e) => {
	if (!0 === e._$cssResult$) return e.cssText;
	if (typeof e == "number") return e;
	throw Error("Value passed to 'css' function must be a 'css' function result: " + e + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
})(n) + e[r + 1], e[0]), e, n), s = (n, r) => {
	if (t) n.adoptedStyleSheets = r.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
	else for (let t of r) {
		let r = document.createElement("style"), i = e.litNonce;
		i !== void 0 && r.setAttribute("nonce", i), r.textContent = t.cssText, n.appendChild(r);
	}
}, c = t ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
	let t = "";
	for (let n of e.cssRules) t += n.cssText;
	return a(t);
})(e) : e, { is: l, defineProperty: u, getOwnPropertyDescriptor: d, getOwnPropertyNames: f, getOwnPropertySymbols: ee, getPrototypeOf: te } = Object, p = globalThis, ne = p.trustedTypes, re = ne ? ne.emptyScript : "", ie = p.reactiveElementPolyfillSupport, m = (e, t) => e, h = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? re : null;
				break;
			case Object:
			case Array: e = e == null ? e : JSON.stringify(e);
		}
		return e;
	},
	fromAttribute(e, t) {
		let n = e;
		switch (t) {
			case Boolean:
				n = e !== null;
				break;
			case Number:
				n = e === null ? null : Number(e);
				break;
			case Object:
			case Array: try {
				n = JSON.parse(e);
			} catch {
				n = null;
			}
		}
		return n;
	}
}, ae = (e, t) => !l(e, t), oe = {
	attribute: !0,
	type: String,
	converter: h,
	reflect: !1,
	useDefault: !1,
	hasChanged: ae
};
Symbol.metadata ??= Symbol("metadata"), p.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var g = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = oe) {
		if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
			let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
			r !== void 0 && u(this.prototype, e, r);
		}
	}
	static getPropertyDescriptor(e, t, n) {
		let { get: r, set: i } = d(this.prototype, e) ?? {
			get() {
				return this[t];
			},
			set(e) {
				this[t] = e;
			}
		};
		return {
			get: r,
			set(t) {
				let a = r?.call(this);
				i?.call(this, t), this.requestUpdate(e, a, n);
			},
			configurable: !0,
			enumerable: !0
		};
	}
	static getPropertyOptions(e) {
		return this.elementProperties.get(e) ?? oe;
	}
	static _$Ei() {
		if (this.hasOwnProperty(m("elementProperties"))) return;
		let e = te(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(m("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(m("properties"))) {
			let e = this.properties, t = [...f(e), ...ee(e)];
			for (let n of t) this.createProperty(n, e[n]);
		}
		let e = this[Symbol.metadata];
		if (e !== null) {
			let t = litPropertyMetadata.get(e);
			if (t !== void 0) for (let [e, n] of t) this.elementProperties.set(e, n);
		}
		this._$Eh = /* @__PURE__ */ new Map();
		for (let [e, t] of this.elementProperties) {
			let n = this._$Eu(e, t);
			n !== void 0 && this._$Eh.set(n, e);
		}
		this.elementStyles = this.finalizeStyles(this.styles);
	}
	static finalizeStyles(e) {
		let t = [];
		if (Array.isArray(e)) {
			let n = new Set(e.flat(1 / 0).reverse());
			for (let e of n) t.unshift(c(e));
		} else e !== void 0 && t.push(c(e));
		return t;
	}
	static _$Eu(e, t) {
		let n = t.attribute;
		return !1 === n ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
	}
	constructor() {
		super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
	}
	_$Ev() {
		this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
	}
	addController(e) {
		(this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
	}
	removeController(e) {
		this._$EO?.delete(e);
	}
	_$E_() {
		let e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
		for (let n of t.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
		e.size > 0 && (this._$Ep = e);
	}
	createRenderRoot() {
		let e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
		return s(e, this.constructor.elementStyles), e;
	}
	connectedCallback() {
		this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
	}
	enableUpdating(e) {}
	disconnectedCallback() {
		this._$EO?.forEach((e) => e.hostDisconnected?.());
	}
	attributeChangedCallback(e, t, n) {
		this._$AK(e, n);
	}
	_$ET(e, t) {
		let n = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, n);
		if (r !== void 0 && !0 === n.reflect) {
			let i = (n.converter?.toAttribute === void 0 ? h : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? h : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? ae)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
			this.C(e, t, n);
		}
		!1 === this.isUpdatePending && (this._$ES = this._$EP());
	}
	C(e, t, { useDefault: n, reflect: r, wrapped: i }, a) {
		n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), !0 !== i || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), !0 === r && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
	}
	async _$EP() {
		this.isUpdatePending = !0;
		try {
			await this._$ES;
		} catch (e) {
			Promise.reject(e);
		}
		let e = this.scheduleUpdate();
		return e != null && await e, !this.isUpdatePending;
	}
	scheduleUpdate() {
		return this.performUpdate();
	}
	performUpdate() {
		if (!this.isUpdatePending) return;
		if (!this.hasUpdated) {
			if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
				for (let [e, t] of this._$Ep) this[e] = t;
				this._$Ep = void 0;
			}
			let e = this.constructor.elementProperties;
			if (e.size > 0) for (let [t, n] of e) {
				let { wrapped: e } = n, r = this[t];
				!0 !== e || this._$AL.has(t) || r === void 0 || this.C(t, void 0, n, r);
			}
		}
		let e = !1, t = this._$AL;
		try {
			e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((e) => e.hostUpdate?.()), this.update(t)) : this._$EM();
		} catch (t) {
			throw e = !1, this._$EM(), t;
		}
		e && this._$AE(t);
	}
	willUpdate(e) {}
	_$AE(e) {
		this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
	}
	_$EM() {
		this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
	}
	get updateComplete() {
		return this.getUpdateComplete();
	}
	getUpdateComplete() {
		return this._$ES;
	}
	shouldUpdate(e) {
		return !0;
	}
	update(e) {
		this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
	}
	updated(e) {}
	firstUpdated(e) {}
};
g.elementStyles = [], g.shadowRootOptions = { mode: "open" }, g[m("elementProperties")] = /* @__PURE__ */ new Map(), g[m("finalized")] = /* @__PURE__ */ new Map(), ie?.({ ReactiveElement: g }), (p.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/.pnpm/lit-html@3.3.3/node_modules/lit-html/lit-html.js
var _ = globalThis, se = (e) => e, v = _.trustedTypes, ce = v ? v.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, le = "$lit$", y = `lit$${Math.random().toFixed(9).slice(2)}$`, ue = "?" + y, de = `<${ue}>`, b = document, x = () => b.createComment(""), S = (e) => e === null || typeof e != "object" && typeof e != "function", C = Array.isArray, fe = (e) => C(e) || typeof e?.[Symbol.iterator] == "function", w = "[ 	\n\f\r]", T = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, pe = /-->/g, me = />/g, E = RegExp(`>|${w}(?:([^\\s"'>=/]+)(${w}*=${w}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), he = /'/g, ge = /"/g, _e = /^(?:script|style|textarea|title)$/i, ve = (e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}), D = ve(1), ye = ve(2), O = Symbol.for("lit-noChange"), k = Symbol.for("lit-nothing"), be = /* @__PURE__ */ new WeakMap(), A = b.createTreeWalker(b, 129);
function xe(e, t) {
	if (!C(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return ce === void 0 ? t : ce.createHTML(t);
}
var Se = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = T;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === T ? c[1] === "!--" ? o = pe : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = E) : (_e.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = E) : o = me : o === E ? c[0] === ">" ? (o = i ?? T, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? E : c[3] === "\"" ? ge : he) : o === ge || o === he ? o = E : o === pe || o === me ? o = T : (o = E, i = void 0);
		let d = o === E && e[t + 1].startsWith("/>") ? " " : "";
		a += o === T ? n + de : l >= 0 ? (r.push(s), n.slice(0, l) + le + n.slice(l) + y + d) : n + y + (l === -2 ? t : d);
	}
	return [xe(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, j = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = Se(t, n);
		if (this.el = e.createElement(l, r), A.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = A.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(le)) {
					let t = u[o++], n = i.getAttribute(e).split(y), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? we : r[1] === "?" ? Te : r[1] === "@" ? Ee : P
					}), i.removeAttribute(e);
				} else e.startsWith(y) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (_e.test(i.tagName)) {
					let e = i.textContent.split(y), t = e.length - 1;
					if (t > 0) {
						i.textContent = v ? v.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], x()), A.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], x());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === ue) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(y, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += y.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = b.createElement("template");
		return n.innerHTML = e, n;
	}
};
function M(e, t, n = e, r) {
	if (t === O) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = S(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = M(e, i._$AS(e, t.values), i, r)), t;
}
var Ce = class {
	constructor(e, t) {
		this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
	}
	get parentNode() {
		return this._$AM.parentNode;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	u(e) {
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? b).importNode(t, !0);
		A.currentNode = r;
		let i = A.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new N(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new De(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = A.nextNode(), a++);
		}
		return A.currentNode = b, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, N = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = k, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
	}
	get parentNode() {
		let e = this._$AA.parentNode, t = this._$AM;
		return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
	}
	get startNode() {
		return this._$AA;
	}
	get endNode() {
		return this._$AB;
	}
	_$AI(e, t = this) {
		e = M(this, e, t), S(e) ? e === k || e == null || e === "" ? (this._$AH !== k && this._$AR(), this._$AH = k) : e !== this._$AH && e !== O && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? fe(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== k && S(this._$AH) ? this._$AA.nextSibling.data = e : this.T(b.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = j.createElement(xe(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new Ce(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = be.get(e.strings);
		return t === void 0 && be.set(e.strings, t = new j(e)), t;
	}
	k(t) {
		C(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(x()), this.O(x()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = se(e).nextSibling;
			se(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, P = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = k, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = k;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = M(this, e, t, 0), a = !S(e) || e !== this._$AH && e !== O, a && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) s = M(this, r[n + o], t, o), s === O && (s = this._$AH[o]), a ||= !S(s) || s !== this._$AH[o], s === k ? e = k : e !== k && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === k ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, we = class extends P {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === k ? void 0 : e;
	}
}, Te = class extends P {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== k);
	}
}, Ee = class extends P {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = M(this, e, t, 0) ?? k) === O) return;
		let n = this._$AH, r = e === k && n !== k || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== k && (n === k || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, De = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		M(this, e);
	}
};
(0, _.litHtmlPolyfillSupport)?.(j, N), (_.litHtmlVersions ??= []).push("3.3.3");
var Oe = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new N(t.insertBefore(x(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, F = globalThis, I = class extends g {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Oe(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return O;
	}
};
I._$litElement$ = !0, I.finalized = !0, F.litElementHydrateSupport?.({ LitElement: I }), (0, F.litElementPolyfillSupport)?.({ LitElement: I }), (F.litElementVersions ??= []).push("4.2.2");
// node_modules/.pnpm/lit-html@3.3.3/node_modules/lit-html/directive.js
var ke = {
	ATTRIBUTE: 1,
	CHILD: 2,
	PROPERTY: 3,
	BOOLEAN_ATTRIBUTE: 4,
	EVENT: 5,
	ELEMENT: 6
}, Ae = (e) => (...t) => ({
	_$litDirective$: e,
	values: t
}), je = class {
	constructor(e) {}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AT(e, t, n) {
		this._$Ct = e, this._$AM = t, this._$Ci = n;
	}
	_$AS(e, t) {
		return this.update(e, t);
	}
	update(e, t) {
		return this.render(...t);
	}
}, Me = "important", Ne = " !" + Me, L = Ae(class extends je {
	constructor(e) {
		if (super(e), e.type !== ke.ATTRIBUTE || e.name !== "style" || e.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
	}
	render(e) {
		return Object.keys(e).reduce((t, n) => {
			let r = e[n];
			return r == null ? t : t + `${n = n.includes("-") ? n : n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g, "-$&").toLowerCase()}:${r};`;
		}, "");
	}
	update(e, [t]) {
		let { style: n } = e.element;
		if (this.ft === void 0) return this.ft = new Set(Object.keys(t)), this.render(t);
		for (let e of this.ft) t[e] ?? (this.ft.delete(e), e.includes("-") ? n.removeProperty(e) : n[e] = null);
		for (let e in t) {
			let r = t[e];
			if (r != null) {
				this.ft.add(e);
				let t = typeof r == "string" && r.endsWith(Ne);
				e.includes("-") || t ? n.setProperty(e, t ? r.slice(0, -11) : r, t ? Me : "") : n[e] = r;
			}
		}
		return O;
	}
}), Pe = new URL(import.meta.url), Fe = new URL("assets/", Pe);
function R(e) {
	return `${new URL(e, Fe).pathname}${Pe.search}`;
}
function Ie(e) {
	let t;
	return () => (t ??= e().catch((e) => {
		throw t = void 0, e;
	}), t);
}
async function Le(e) {
	let t = await fetch(R(e));
	if (!t.ok) throw Error(`${e}: HTTP ${t.status}`);
	return t;
}
var Re = Ie(async () => new DOMParser().parseFromString(await (await Le("world.svg")).text(), "image/svg+xml").querySelector("path")?.getAttribute("d") ?? ""), ze = Ie(async () => await (await Le("labels.json")).json()), z = 1024, Be = 85, Ve = 65, He = 80;
function B(e, t) {
	let n = Math.max(-85, Math.min(Be, e)) * Math.PI / 180;
	return {
		x: (t + 180) / 360 * z,
		y: z / 2 - z / (2 * Math.PI) * Math.log(Math.tan(Math.PI / 4 + n / 2))
	};
}
function Ue(e, t, n) {
	let r = e / z;
	return {
		cx: B(0, n).x,
		cy: B(He, 0).y + t / 2 / r,
		scale: r
	};
}
function We(e, t, n, r) {
	let { x: i, y: a } = B(n, r);
	return {
		cx: i,
		cy: a,
		scale: e / (Ve / 360 * z)
	};
}
function Ge(e, t) {
	return e + Math.round((t - e) / z) * z;
}
function V(e, t, n, r) {
	return {
		x: (Ge(e.x, t.cx) - t.cx) * t.scale + n / 2,
		y: (e.y - t.cy) * t.scale + r / 2
	};
}
function Ke(e, t, n) {
	return {
		cx: e.cx + (Ge(t.cx, e.cx) - e.cx) * n,
		cy: e.cy + (t.cy - e.cy) * n,
		scale: e.scale * (t.scale / e.scale) ** n
	};
}
// src/core/labels.ts
var qe = 256, Je = {
	country: 6.2,
	ocean: 8
}, Ye = 14, Xe = 4;
function Ze(e) {
	return Math.log2(z * e.scale / qe);
}
var Qe = (e, t) => e.left < t.right && t.left < e.right && e.top < t.bottom && t.top < e.bottom;
function $e(e, t, n, r) {
	let i = Ze(t), a = [], o = [];
	for (let s of e) {
		if (s.min > i) continue;
		let { x: e, y: c } = V(B(s.lat, s.lng), t, n, r), l = s.name.length * Je[s.kind] / 2 + Xe, u = {
			left: e - l,
			right: e + l,
			top: c - Ye / 2,
			bottom: c + Ye / 2
		};
		u.right < 0 || u.left > n || u.bottom < 0 || u.top > r || o.some((e) => Qe(e, u)) || (o.push(u), a.push({
			...s,
			x: e,
			y: c
		}));
	}
	return a;
}
// src/core/geo.ts
var et = 6378.137, H = (e) => e * Math.PI / 180, U = (e) => e * 180 / Math.PI;
function tt(e, t, n) {
	let r = n - t;
	return ((e - t) % r + r) % r + t;
}
function W([e, t], [n, r]) {
	let [i, a] = [H(e), H(n)], o = i - a, s = H(t) - H(r);
	return 2 * Math.asin(Math.sqrt(Math.sin(o / 2) ** 2 + Math.cos(i) * Math.cos(a) * Math.sin(s / 2) ** 2));
}
function nt([e, t], [n, r]) {
	let [i, a] = [H(e), H(n)], o = H(r) - H(t);
	return tt(U(Math.atan2(Math.sin(o) * Math.cos(a), Math.cos(i) * Math.sin(a) - Math.sin(i) * Math.cos(a) * Math.cos(o))), -180, 180);
}
function rt(e, t, n) {
	let r = W(e, t), i = Math.sin(r);
	if (i < 1e-6) return e;
	let [a, o, s, c] = [
		H(e[0]),
		H(e[1]),
		H(t[0]),
		H(t[1])
	], l = Math.sin((1 - n) * r) / i, u = Math.sin(n * r) / i, d = l * Math.cos(a) * Math.cos(o) + u * Math.cos(s) * Math.cos(c), f = l * Math.cos(a) * Math.sin(o) + u * Math.cos(s) * Math.sin(c), ee = l * Math.sin(a) + u * Math.sin(s);
	return [U(Math.atan2(ee, Math.sqrt(d * d + f * f))), U(Math.atan2(f, d))];
}
function it(e, t) {
	return W(e, t) * et;
}
var at = 12;
function ot(e) {
	let t = [];
	for (let n of e) {
		let e = t.at(-1);
		t.push(e ? {
			x: n.x + Math.round((e.x - n.x) / z) * z,
			y: n.y
		} : n);
	}
	return t;
}
function st(e, t, n, r, i) {
	let a = ot(Array.from({ length: 13 }, (n, r) => {
		let [i, a] = rt(e, t, r / at);
		return B(i, a);
	})), o = V(a[0], n, r, i).x - ((a[0].x - n.cx) * n.scale + r / 2);
	return a.map((e, t) => {
		let a = (e.x - n.cx) * n.scale + r / 2 + o, s = (e.y - n.cy) * n.scale + i / 2;
		return `${t ? "L" : "M"}${a.toFixed(1)},${s.toFixed(1)}`;
	}).join("");
}
function ct(e, t, n, r) {
	return e.slice(0, 21).flatMap((i, a) => {
		let o = e[a + 1];
		return !o || a >= 20 ? [] : [{
			d: st(i, o, t, n, r),
			opacity: 1 - a / 20
		}];
	});
}
// src/core/types.ts
var G = [84.6, 168], lt = .3, ut = .7, dt = o`
  :host {
    position: absolute;
    inset: 0;
    overflow: hidden;
    background: #8ddfdc;
    font-family: var(--ha-font-family-body, Roboto, sans-serif);
  }
  svg {
    position: absolute;
    inset: 0;
  }
  .trail {
    fill: none;
    stroke: #22a528;
    stroke-width: 2;
    stroke-linecap: round;
  }
  .label,
  .pin,
  .marker,
  .cloud,
  .next {
    position: absolute;
    left: 0;
    top: 0;
    pointer-events: none;
    white-space: nowrap;
  }
  .label {
    translate: -50% -50%;
    font-size: 11px;
    line-height: 14px;
    color: #666666;
  }
  .label.ocean {
    font-size: 12px;
    color: #6da09d;
    letter-spacing: 2px;
  }
  .marker {
    width: 15px;
    height: 18px;
    translate: -50% -100%;
  }
  .cloud {
    width: 110px;
    translate: -50% -50%;
  }
  .pin {
    translate: -50% -100%;
  }
  .next {
    translate: -50% calc(-100% - 10px);
    background: white;
    color: #333333;
    font-size: 11px;
    font-weight: 500;
    padding: 2px 6px;
    border-radius: 4px;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
  }
`, ft = "M7.1 3.60004C7.1 1.80004 5.6 0.300049 3.8 0.300049C2 0.300049 0.5 1.80004 0.5 3.60004C0.5 4.50004 0.8 5.20005 1.4 5.80005L3.9 8.90005L6.4 5.80005C6.7 5.30005 7.1 4.50004 7.1 3.60004ZM3.7 4.80005C3.1 4.80005 2.5 4.30004 2.5 3.60004C2.5 3.00004 3 2.40005 3.7 2.40005C4.3 2.40005 4.9 2.90004 4.9 3.60004C4.9 4.30004 4.3 4.80005 3.7 4.80005Z", pt = 64, mt = [
	-z,
	0,
	z
], K = (e) => L({ transform: `translate(${e.x}px, ${e.y}px)` });
function ht(e, t, n) {
	let r = V(B(...G), e, t, n);
	return {
		x: r.x,
		y: Math.max(r.y, pt)
	};
}
var gt = class extends I {
	constructor(...e) {
		super(...e), this.camera = {
			cx: z / 2,
			cy: z / 2,
			scale: 1
		}, this.width = 0, this.height = 0, this.home = null, this.trail = [], this.recentStops = [], this.nextStop = null, this.showTrail = !1, this.land = "", this.labels = [];
	}
	static {
		this.styles = dt;
	}
	static {
		this.properties = {
			camera: { attribute: !1 },
			width: { type: Number },
			height: { type: Number },
			home: { attribute: !1 },
			trail: { attribute: !1 },
			recentStops: { attribute: !1 },
			nextStop: { attribute: !1 },
			showTrail: { type: Boolean },
			land: { state: !0 },
			labels: { state: !0 }
		};
	}
	connectedCallback() {
		super.connectedCallback(), Re().then((e) => this.land = e, console.error), ze().then((e) => this.labels = e, console.error);
	}
	screen(e, t) {
		return V(B(e, t), this.camera, this.width, this.height);
	}
	render() {
		let { camera: e, width: t, height: n } = this, r = `translate(${t / 2} ${n / 2}) scale(${e.scale}) translate(${-e.cx} ${-e.cy})`;
		return D`
      <svg width=${t} height=${n} viewBox="0 0 ${t} ${n}">
        <defs>
          <path
            id="land"
            d=${this.land}
            fill="#ede7dc"
            stroke="#cecdc9"
            stroke-width="0.8"
            stroke-linejoin="round"
            vector-effect="non-scaling-stroke"
          ></path>
        </defs>
        <g transform=${r}>${mt.map((e) => ye`<use href="#land" x=${e}></use>`)}</g>
        ${this.showTrail ? this.renderTrail() : k}
      </svg>
      ${$e(this.labels, e, t, n).map((e) => D`<span class="label ${e.kind}" style=${K(e)}>${e.name}</span>`)}
      ${this.showTrail ? this.renderMarkers() : k}
      <img class="cloud" src=${R("northpole.png")} style=${K(ht(e, t, n))} alt="" />
      ${this.renderHome()}
    `;
	}
	renderTrail() {
		return ct(this.trail, this.camera, this.width, this.height).map((e) => ye`<path class="trail" d=${e.d} opacity=${e.opacity}></path>`);
	}
	renderMarkers() {
		let e = this.nextStop;
		return D`${this.recentStops.map((e) => D`<img class="marker" src=${R("marker.png")} style=${K(this.screen(e.lat, e.lng))} alt="" />`)}
    ${e ? D`<span class="next" style=${K(this.screen(e.lat, e.lng))}>${e.city}</span>` : k}`;
	}
	renderHome() {
		return this.home ? D`<svg class="pin" width="20" height="26" viewBox="0 0 8 9" style=${K(this.screen(...this.home))}>
      <path d=${ft} fill="#db4437"></path>
    </svg>` : k;
	}
};
customElements.get("santa-map") || customElements.define("santa-map", gt);
// src/styles/panel-styles.ts
var _t = o`
  :host {
    display: block;
    width: 232px;
    max-width: calc(100cqw - 24px);
    font-family: var(--ha-font-family-body, Roboto, sans-serif);
  }
  .outer {
    display: flex;
    flex-flow: column;
    justify-content: center;
    background: #00cc81;
    font-size: 13px;
    line-height: 15px;
    padding: 2px 12px 6px;
    border-radius: 8px;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    box-shadow: 2px 4px 0 rgba(0, 0, 0, 0.125);
  }
  .grow {
    flex-grow: 1;
  }
  h1 {
    font: inherit;
    color: white;
    text-transform: uppercase;
    text-shadow: 0 0 0 rgba(0, 0, 0, 0.125);
    font-weight: bold;
    margin: 6px 0 2px;
    font-size: 11px;
    white-space: nowrap;
  }
  h2 {
    font: inherit;
    color: #eefda5;
    margin: 0;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
  }
  .icon {
    display: flex;
    align-items: center;
  }
  .icon svg {
    flex: none;
    margin-right: 2px;
  }
  hr {
    height: 1px;
    background: rgba(0, 0, 0, 0.1);
    margin: 4px -4px 4px;
    border: 0;
  }
  .sides {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    text-align: center;
    font-size: 11px;
    line-height: 13px;
  }
  .sides h1 {
    font-weight: 500;
    margin: 3px 0 1px;
    font-size: 9px;
  }
  .sides h2 {
    font-weight: 400;
  }
  .sides > div:first-child {
    text-align: left;
  }
  .sides > div:last-child {
    text-align: right;
  }
  .message {
    margin: 6px 0 2px;
  }
  @container (max-width: 399px) {
    .wide {
      display: none;
    }
  }
`, vt = D`<svg width="10" height="13" viewBox="0 0 8 9" fill="none">
  <path d=${ft} fill="#FFFEAB" />
</svg>`, yt = D`<svg width="13" height="10" viewBox="0 0 13 10" fill="none">
  <path
    d="M0.599609 8.59996H3.19961C4.19961 8.59996 4.99961 7.39995 4.99961 5.99995V5.29996C4.99961 3.89996 5.79961 2.69995 6.79961 2.69995H9.09961"
    stroke="#FFFEAB"
    stroke-width="2.2353"
    stroke-miterlimit="10"
  />
  <path d="M8.39941 5.29996L12.8994 2.69995L8.39941 0.199951V5.29996Z" fill="#FFFEAB" />
</svg>`, q = (e, t, n = "") => D`<h1 class=${n}>${e}</h1>
    <h2 class=${n}>${t}</h2>`, bt = class extends I {
	constructor(...e) {
		super(...e), this.model = { kind: "unavailable" };
	}
	static {
		this.styles = _t;
	}
	static {
		this.properties = { model: { attribute: !1 } };
	}
	render() {
		return D`<div class="outer">${this.body()}</div>`;
	}
	body() {
		let e = this.model;
		switch (e.kind) {
			case "unavailable": return D`<h2 class="message">Santa's signal is lost</h2>`;
			case "pre_flight": return D`<div class="grow">
          ${e.takeoffIn === null ? k : q("Takeoff in", e.takeoffIn)}
          ${e.distance === null ? k : q("Distance from home", e.distance)}
        </div>`;
			case "landed": return D`<div class="grow">${q("Gifts delivered", e.gifts)}</div>
          <hr />
          <h2>See you next year</h2>`;
			case "live": return D`<div class="grow">
            ${e.arrival === null ? k : q("Arrival", e.arrival, "wide")}
            ${q("Gifts delivered", e.gifts)}
            ${q("Current location", e.distance ? `${e.location} · ${e.distance}` : e.location, "wide")}
          </div>
          <hr />
          <div class="sides grow">
            <div>
              <h1>${e.atStop ? "Current stop" : "Next stop"}</h1>
              <div class="icon">${e.atStop ? vt : yt}<h2>${e.stop}</h2></div>
            </div>
            <div>
              <h1>${e.atStop ? "Departing in" : "Arriving in"}</h1>
              <h2>${e.countdown}</h2>
            </div>
          </div>`;
		}
	}
};
customElements.get("santa-panel") || customElements.define("santa-panel", bt);
// src/core/direction.ts
var xt = [
	"n",
	"ne",
	"e",
	"se",
	"s",
	"sw",
	"w",
	"nw"
], St = 22.5;
function Ct(e) {
	if (Number.isNaN(e)) return "s";
	let t = ((e + St) % 360 + 360) % 360;
	return xt[Math.floor(t / 360 * xt.length)];
}
// src/styles/sleigh-styles.ts
var wt = o`
  :host {
    display: block;
    pointer-events: none;
  }
  #outer {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 68px;
    height: 84px;
  }
  .presents {
    width: 95px;
    min-width: 95px;
    height: 83px;
    background: transparent center / contain no-repeat;
    filter: drop-shadow(0 1px 1px rgba(0, 0, 0, 0.25));
  }
  .sleigh {
    filter: drop-shadow(2px 4px 1px rgba(0, 0, 0, 0.25));
    width: 100%;
    height: 100%;
    position: absolute;
  }
  .sleigh div {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    background: transparent center no-repeat;
    background-size: 85%;
    will-change: transform;
    animation: tracker-sleigh-bounce 6s infinite ease-in-out;
  }
  .sleigh div.front,
  .sleigh div.back {
    animation-name: tracker-santa-bounce;
  }
  .sleigh.flying div.santa::after {
    content: "";
    background: var(--effects) 50% 0 no-repeat;
    position: absolute;
    left: 0;
    width: 100%;
    top: 66%;
    height: 52%;
    z-index: 1;
  }
  @container (min-width: 768px) {
    #outer {
      width: 102px;
      height: 126px;
    }
    .sleigh {
      filter: drop-shadow(3px 6px 1px rgba(0, 0, 0, 0.25));
    }
  }
  @keyframes tracker-sleigh-bounce {
    0% { transform: translateY(0); }
    10% { transform: translateY(-3px); }
    20% { transform: translateY(3px); }
    30% { transform: translateY(-2px); }
    40% { transform: translateY(2px); }
    55% { transform: translateY(-6px); }
    65% { transform: translateY(7px); }
    80% { transform: translateY(-3px); }
    90% { transform: translateY(3px); }
    100% { transform: translateY(0); }
  }
  @keyframes tracker-santa-bounce {
    0% { transform: translateY(0); }
    10% { transform: translateY(-4px); }
    20% { transform: translateY(4px); }
    30% { transform: translateY(-3px); }
    40% { transform: translateY(3px); }
    55% { transform: translateY(-7px); }
    65% { transform: translateY(8px); }
    80% { transform: translateY(-4px); }
    90% { transform: translateY(4px); }
    100% { transform: translateY(0); }
  }
`, J = (e) => `url("${R(e)}")`, Tt = class extends I {
	constructor(...e) {
		super(...e), this.heading = 0, this.status = "pre_flight";
	}
	static {
		this.styles = wt;
	}
	static {
		this.properties = {
			heading: { type: Number },
			status: { type: String }
		};
	}
	render() {
		if (this.status === "at_stop") return D`<div id="outer">
        <div class="presents" style=${L({ backgroundImage: J(`sleigh/chimney${Math.floor(Math.abs(this.heading) % 2)}.gif`) })}></div>
      </div>`;
		let e = this.status === "flying", t = e ? Ct(this.heading) : "s", n = (e) => D`<div class=${e} style=${L({ backgroundImage: J(`sleigh/sleigh-${t}-${e}.svg`) })}></div>`;
		return D`<div id="outer">
      <div class="sleigh ${e ? "flying" : ""}" style=${L({ "--effects": J("sleigh/effects.svg") })}>
        ${n("back")} ${n("santa")} ${n("front")}
      </div>
    </div>`;
	}
};
customElements.get("santa-sleigh") || customElements.define("santa-sleigh", Tt);
// src/entities.ts
var Et = "santa_tracker";
function Dt(e) {
	let t = {};
	for (let n of Object.values(e.entities)) n?.platform === Et && n.translation_key && (t[n.translation_key] = n.entity_id);
	let { status: n, location: r } = t;
	return n && r ? {
		...t,
		status: n,
		location: r
	} : null;
}
// src/styles/card-styles.ts
var Ot = o`
  :host {
    display: block;
    height: 100%;
  }
  ha-card {
    display: block;
    height: 100%;
    overflow: hidden;
    cursor: pointer;
    border-radius: var(--ha-card-border-radius, 12px);
  }
  .root {
    position: relative;
    width: 100%;
    height: 100%;
    aspect-ratio: 16 / 9;
    container-type: inline-size;
    overflow: hidden;
    background: #8ddfdc;
  }
  santa-sleigh {
    position: absolute;
    left: 0;
    top: 0;
    translate: -50% -50%;
  }
  santa-panel {
    position: absolute;
    left: 12px;
    bottom: 12px;
  }
  .hint {
    padding: 16px;
    font-family: var(--ha-font-family-body, Roboto, sans-serif);
    color: var(--primary-text-color);
  }
`;
// src/core/clock.ts
function kt(e, t) {
	return Math.round(e.virtual_anchor_ms + (t + e.offset_ms - e.real_anchor_ms) * e.speed);
}
// src/core/leg.ts
var At = (e) => Math.min(1, Math.max(0, e)), jt = (e, t, n) => t === e ? 1 : (n - e) / (t - e), Mt = (e, t, n) => e + (t - e) * n, Y = (e) => [e.lat, e.lng];
function Nt(e, t, n) {
	if (t === null) {
		let t = e ?? {
			lat: G[0],
			lng: G[1],
			presents_delivered: 0
		};
		return {
			status: "landed",
			lat: t.lat,
			lng: t.lng,
			heading: 0,
			presents: t.presents_delivered
		};
	}
	if (e === null) return {
		status: "pre_flight",
		lat: G[0],
		lng: G[1],
		heading: 0,
		presents: 0
	};
	let r = nt(Y(e), Y(t)), i = (n) => Math.round(Mt(e.presents_delivered, t.presents_delivered, n));
	if (n >= t.arrival) {
		let e = lt + At(jt(t.arrival, t.departure, n)) * ut;
		return {
			status: "at_stop",
			lat: t.lat,
			lng: t.lng,
			heading: r,
			presents: i(e)
		};
	}
	let a = At(jt(e.departure, t.arrival, n)), [o, s] = rt(Y(e), Y(t), a);
	return {
		status: "flying",
		lat: o,
		lng: s,
		heading: r,
		presents: i(a * lt)
	};
}
// src/core/format.ts
var X = 6e4, Z = 60 * X, Pt = 24 * Z, Ft = (e, t) => `${e} ${t}${e === 1 ? "" : "s"}`;
function It(e) {
	if (e >= Z) {
		let t = Math.round(e / (Z / 2)), n = Math.floor(t / 2);
		return `about ${t % 2 ? `${n}½ hours` : Ft(n, "hour")}`;
	}
	return e < X ? "less than a minute" : `about ${Ft(Math.round(e / X), "minute")}`;
}
var Q = (e) => String(e).padStart(2, "0");
function Lt(e) {
	let t = Math.max(0, Math.floor(e / 1e3)), [n, r, i, a] = [
		Math.floor(t / 86400),
		Math.floor(t / 3600) % 24,
		Math.floor(t / 60) % 60,
		t % 60
	];
	return e >= Pt ? `${n}d ${r}h ${i}m` : e >= Z ? `${Math.floor(t / 3600)}:${Q(i)}:${Q(a)}` : `${i}:${Q(a)}`;
}
function $(e, t) {
	return new Intl.NumberFormat(t, { maximumFractionDigits: 0 }).format(e);
}
function Rt(e, t) {
	return `${$(e, t)} km`;
}
// src/view-model.ts
var zt = [
	"pre_flight",
	"flying",
	"at_stop",
	"landed"
], Bt = 6e5, Vt = {
	offset_ms: 0,
	real_anchor_ms: 0,
	virtual_anchor_ms: 0,
	speed: 1
}, Ht = (e) => typeof e == "object" && !!e, Ut = (e) => Ht(e) ? e : null;
function Wt(e, t) {
	let n = t ? Date.parse(e.states[t]?.state ?? "") : NaN;
	return Number.isNaN(n) ? null : n;
}
function Gt(e) {
	let t = e.states["zone.home"]?.attributes, [n, r] = [t?.latitude, t?.longitude];
	return typeof n == "number" && typeof r == "number" ? [n, r] : null;
}
function Kt(e, t) {
	let n = t ? e.states[t.status]?.state : void 0, r = t ? e.states[t.location]?.attributes : void 0, i = zt.includes(n) && Ht(r?.clock);
	return {
		status: i ? n : "unavailable",
		from: Ut(r?.from_stop),
		to: Ut(r?.to_stop),
		recent: Array.isArray(r?.recent_stops) ? r.recent_stops : [],
		clock: i ? r?.clock : Vt,
		home: Gt(e),
		homeArrivalMs: Wt(e, t?.arrival_at_home),
		takeoffMs: Wt(e, t?.takeoff),
		locale: e.locale?.language
	};
}
function qt(e, t, n, r) {
	let { to: i, home: a, locale: o } = e, s = a ? Rt(it(a, [t.lat, t.lng]), o) : null, c = (t) => (t - n) / e.clock.speed;
	switch (e.status) {
		case "unavailable": return { kind: "unavailable" };
		case "pre_flight": return {
			kind: "pre_flight",
			takeoffIn: e.takeoffMs === null ? null : Lt(e.takeoffMs - r),
			distance: s
		};
		case "landed": return {
			kind: "landed",
			gifts: $(t.presents, o)
		};
	}
	let l = t.status === "at_stop", u = e.homeArrivalMs === null ? 0 : e.homeArrivalMs - r;
	return {
		kind: "live",
		atStop: l,
		arrival: u > Bt ? `Santa will arrive in ${It(u)}` : null,
		gifts: $(t.presents, o),
		stop: i ? `${i.city}, ${i.region}` : "",
		countdown: i ? Lt(c(l ? i.departure : i.arrival)) : "",
		location: l && i ? `${i.city}, ${i.region}` : "In flight",
		distance: s
	};
}
function Jt(e, t) {
	let n = kt(e.clock, t), r = Nt(e.from, e.to, n), i = e.status === "flying" || e.status === "at_stop";
	return {
		status: e.status,
		camera: i ? "follow" : "world",
		leg: r,
		trail: i ? [[r.lat, r.lng], ...e.recent.map((e) => [e.lat, e.lng])] : [],
		panel: qt(e, r, n, t)
	};
}
// src/santa-tracker-card.ts
var Yt = 1200, Xt = 1e3, Zt = 22, Qt = (e) => e < .5 ? 4 * e ** 3 : 1 - (-2 * e + 2) ** 3 / 2, $t = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? !1, en = class extends I {
	constructor(...e) {
		super(...e), this.ids = null, this.size = {
			w: 0,
			h: 0
		}, this.resize = new ResizeObserver(([e]) => {
			let { width: t, height: n } = e.contentRect;
			this.size = {
				w: Math.round(t),
				h: Math.round(n)
			}, this.requestUpdate();
		}), this.onVisibility = () => this.requestUpdate();
	}
	static {
		this.styles = Ot;
	}
	set hass(e) {
		this.ids = Dt(e), this.snap = Kt(e, this.ids), this.requestUpdate();
	}
	setConfig() {}
	getCardSize() {
		return 6;
	}
	getGridOptions() {
		return {
			columns: 12,
			rows: 6,
			min_columns: 6,
			min_rows: 4
		};
	}
	static getStubConfig() {
		return {};
	}
	connectedCallback() {
		super.connectedCallback(), document.addEventListener("visibilitychange", this.onVisibility);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), document.removeEventListener("visibilitychange", this.onVisibility), this.resize.disconnect(), this.cancelTick();
	}
	cancelTick() {
		window.clearTimeout(this.timer), this.frame !== void 0 && cancelAnimationFrame(this.frame), this.timer = this.frame = void 0;
	}
	scheduleTick() {
		if (this.cancelTick(), document.hidden || !this.isConnected || !this.view) return;
		let e = () => this.requestUpdate();
		this.mode === "follow" || this.tween ? this.frame = requestAnimationFrame(e) : this.timer = window.setTimeout(e, Xt);
	}
	willUpdate() {
		if (!this.snap || !this.ids) {
			this.view = void 0;
			return;
		}
		let e = Date.now(), t = Jt(this.snap, e);
		this.view = t;
		let { w: n, h: r } = this.size;
		if (!n || !r) {
			this.camera = void 0;
			return;
		}
		let i = t.camera === "follow" ? We(n, r, t.leg.lat, t.leg.lng) : Ue(n, r, this.snap.home?.[1] ?? 0);
		this.mode && this.mode !== t.camera && this.camera && !$t() && (this.tween = {
			from: this.camera,
			start: e
		}), this.mode = t.camera;
		let a = this.tween ? (e - this.tween.start) / Yt : 1;
		a >= 1 && (this.tween = void 0), this.camera = this.tween ? Ke(this.tween.from, i, Qt(a)) : i;
	}
	firstUpdated() {
		let e = this.renderRoot.querySelector(".root");
		e && this.resize.observe(e);
	}
	updated() {
		this.scheduleTick();
	}
	openMoreInfo() {
		this.ids && this.dispatchEvent(new CustomEvent("hass-more-info", {
			detail: { entityId: this.ids.location },
			bubbles: !0,
			composed: !0
		}));
	}
	render() {
		return D`<ha-card @click=${this.openMoreInfo}>
      <div class="root">${this.renderContent()}</div>
    </ha-card>`;
	}
	renderContent() {
		let { view: e, camera: t, snap: n } = this;
		if (!this.ids || !n) return D`<div class="hint">Add the Santa Tracker integration to start tracking Santa.</div>`;
		if (!e || !t || !this.size.w) return D``;
		let { w: r, h: i } = this.size, a = e.camera === "follow", o = a ? V(B(e.leg.lat, e.leg.lng), t, r, i) : ht(t, r, i), s = a ? o : {
			x: o.x,
			y: o.y - Zt
		};
		return D`
      <santa-map
        .camera=${t}
        .width=${r}
        .height=${i}
        .home=${n.home}
        .trail=${e.trail}
        .recentStops=${a ? n.recent : []}
        .nextStop=${a ? n.to : null}
        .showTrail=${a}
      ></santa-map>
      ${e.status === "unavailable" ? D`` : D`<santa-sleigh
            .heading=${e.leg.heading}
            .status=${e.leg.status}
            style=${L({ transform: `translate(${s.x}px, ${s.y}px)` })}
          ></santa-sleigh>`}
      <santa-panel .model=${e.panel}></santa-panel>
    `;
	}
};
customElements.get("santa-tracker-card") || (customElements.define("santa-tracker-card", en), window.customCards ??= [], window.customCards.push({
	type: "santa-tracker-card",
	name: "Santa Tracker",
	description: "Follow Santa's sleigh around the world on Christmas Eve.",
	preview: !0
}));
export { en as SantaTrackerCard };
