/*!
* Santa Tracker card for Home Assistant. Copyright 2026 Shaun Lim. Apache-2.0.
* Sleigh, chimney, North Pole, marker and village art: Copyright Google LLC, CC BY 4.0
* (https://github.com/google/santa-tracker-web), served unmodified from ./assets/.
* Panel styling, sleigh animation, village scene, heading mapping and route math reimplemented from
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
})(e) : e, { is: l, defineProperty: u, getOwnPropertyDescriptor: d, getOwnPropertyNames: f, getOwnPropertySymbols: ee, getPrototypeOf: te } = Object, p = globalThis, ne = p.trustedTypes, re = ne ? ne.emptyScript : "", ie = p.reactiveElementPolyfillSupport, m = (e, t) => e, ae = {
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
}, oe = (e, t) => !l(e, t), se = {
	attribute: !0,
	type: String,
	converter: ae,
	reflect: !1,
	useDefault: !1,
	hasChanged: oe
};
Symbol.metadata ??= Symbol("metadata"), p.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var h = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = se) {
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
		return this.elementProperties.get(e) ?? se;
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
			let i = (n.converter?.toAttribute === void 0 ? ae : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? ae : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? oe)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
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
h.elementStyles = [], h.shadowRootOptions = { mode: "open" }, h[m("elementProperties")] = /* @__PURE__ */ new Map(), h[m("finalized")] = /* @__PURE__ */ new Map(), ie?.({ ReactiveElement: h }), (p.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/.pnpm/lit-html@3.3.3/node_modules/lit-html/lit-html.js
var g = globalThis, ce = (e) => e, _ = g.trustedTypes, le = _ ? _.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, ue = "$lit$", v = `lit$${Math.random().toFixed(9).slice(2)}$`, de = "?" + v, fe = `<${de}>`, y = document, b = () => y.createComment(""), x = (e) => e === null || typeof e != "object" && typeof e != "function", S = Array.isArray, pe = (e) => S(e) || typeof e?.[Symbol.iterator] == "function", C = "[ 	\n\f\r]", w = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, me = /-->/g, he = />/g, T = RegExp(`>|${C}(?:([^\\s"'>=/]+)(${C}*=${C}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), ge = /'/g, _e = /"/g, ve = /^(?:script|style|textarea|title)$/i, ye = (e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}), E = ye(1), be = ye(2), D = Symbol.for("lit-noChange"), O = Symbol.for("lit-nothing"), xe = /* @__PURE__ */ new WeakMap(), k = y.createTreeWalker(y, 129);
function Se(e, t) {
	if (!S(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return le === void 0 ? t : le.createHTML(t);
}
var Ce = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = w;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === w ? c[1] === "!--" ? o = me : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = T) : (ve.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = T) : o = he : o === T ? c[0] === ">" ? (o = i ?? w, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? T : c[3] === "\"" ? _e : ge) : o === _e || o === ge ? o = T : o === me || o === he ? o = w : (o = T, i = void 0);
		let d = o === T && e[t + 1].startsWith("/>") ? " " : "";
		a += o === w ? n + fe : l >= 0 ? (r.push(s), n.slice(0, l) + ue + n.slice(l) + v + d) : n + v + (l === -2 ? t : d);
	}
	return [Se(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, A = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = Ce(t, n);
		if (this.el = e.createElement(l, r), k.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = k.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(ue)) {
					let t = u[o++], n = i.getAttribute(e).split(v), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? Te : r[1] === "?" ? Ee : r[1] === "@" ? De : N
					}), i.removeAttribute(e);
				} else e.startsWith(v) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (ve.test(i.tagName)) {
					let e = i.textContent.split(v), t = e.length - 1;
					if (t > 0) {
						i.textContent = _ ? _.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], b()), k.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], b());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === de) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(v, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += v.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = y.createElement("template");
		return n.innerHTML = e, n;
	}
};
function j(e, t, n = e, r) {
	if (t === D) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = x(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = j(e, i._$AS(e, t.values), i, r)), t;
}
var we = class {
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
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? y).importNode(t, !0);
		k.currentNode = r;
		let i = k.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new M(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new Oe(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = k.nextNode(), a++);
		}
		return k.currentNode = y, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, M = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = O, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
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
		e = j(this, e, t), x(e) ? e === O || e == null || e === "" ? (this._$AH !== O && this._$AR(), this._$AH = O) : e !== this._$AH && e !== D && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? pe(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== O && x(this._$AH) ? this._$AA.nextSibling.data = e : this.T(y.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = A.createElement(Se(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new we(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = xe.get(e.strings);
		return t === void 0 && xe.set(e.strings, t = new A(e)), t;
	}
	k(t) {
		S(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(b()), this.O(b()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = ce(e).nextSibling;
			ce(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, N = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = O, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = O;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = j(this, e, t, 0), a = !x(e) || e !== this._$AH && e !== D, a && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) s = j(this, r[n + o], t, o), s === D && (s = this._$AH[o]), a ||= !x(s) || s !== this._$AH[o], s === O ? e = O : e !== O && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === O ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, Te = class extends N {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === O ? void 0 : e;
	}
}, Ee = class extends N {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== O);
	}
}, De = class extends N {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = j(this, e, t, 0) ?? O) === D) return;
		let n = this._$AH, r = e === O && n !== O || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== O && (n === O || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, Oe = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		j(this, e);
	}
};
(0, g.litHtmlPolyfillSupport)?.(A, M), (g.litHtmlVersions ??= []).push("3.3.3");
var ke = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new M(t.insertBefore(b(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, P = globalThis, F = class extends h {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = ke(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return D;
	}
};
F._$litElement$ = !0, F.finalized = !0, P.litElementHydrateSupport?.({ LitElement: F }), (0, P.litElementPolyfillSupport)?.({ LitElement: F }), (P.litElementVersions ??= []).push("4.2.2");
// node_modules/.pnpm/lit-html@3.3.3/node_modules/lit-html/directive.js
var Ae = {
	ATTRIBUTE: 1,
	CHILD: 2,
	PROPERTY: 3,
	BOOLEAN_ATTRIBUTE: 4,
	EVENT: 5,
	ELEMENT: 6
}, je = (e) => (...t) => ({
	_$litDirective$: e,
	values: t
}), Me = class {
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
}, Ne = "important", Pe = " !" + Ne, I = je(class extends Me {
	constructor(e) {
		if (super(e), e.type !== Ae.ATTRIBUTE || e.name !== "style" || e.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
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
				let t = typeof r == "string" && r.endsWith(Pe);
				e.includes("-") || t ? n.setProperty(e, t ? r.slice(0, -11) : r, t ? Ne : "") : n[e] = r;
			}
		}
		return D;
	}
}), Fe = new URL(import.meta.url), Ie = new URL("assets/", Fe);
function L(e) {
	return `${new URL(e, Ie).pathname}${Fe.search}`;
}
function Le(e) {
	let t;
	return () => (t ??= e().catch((e) => {
		throw t = void 0, e;
	}), t);
}
async function Re(e) {
	let t = await fetch(L(e));
	if (!t.ok) throw Error(`${e}: HTTP ${t.status}`);
	return t;
}
var ze = Le(async () => new DOMParser().parseFromString(await (await Re("world.svg")).text(), "image/svg+xml").querySelector("path")?.getAttribute("d") ?? ""), Be = Le(async () => await (await Re("labels.json")).json()), R = [84.6, 168], Ve = .3, He = .7, z = 1024, Ue = 85, We = 65, Ge = 80, Ke = 64;
function B(e, t) {
	let n = Math.max(-85, Math.min(Ue, e)) * Math.PI / 180;
	return {
		x: (t + 180) / 360 * z,
		y: z / 2 - z / (2 * Math.PI) * Math.log(Math.tan(Math.PI / 4 + n / 2))
	};
}
function qe(e, t, n) {
	let r = e / z;
	return {
		cx: B(0, n).x,
		cy: B(Ge, 0).y + t / 2 / r,
		scale: r
	};
}
var Je = {
	x: 0,
	y: 0
};
function Ye(e, t, n, r) {
	if (!n || n.top >= t / 2 + r.halfH || n.right <= e / 2 - r.halfW) return Je;
	let i = Math.min((n.right + e) / 2, e - r.halfW), a = {
		x: Math.max(0, i - e / 2),
		y: 0
	};
	return i - r.halfW >= n.right || n.top < 2 * r.halfH ? a : {
		x: 0,
		y: n.top / 2 - t / 2
	};
}
function Xe(e, t, n, r, i = Je) {
	let { x: a, y: o } = B(n, r), s = e / (We / 360 * z);
	return {
		cx: a - i.x / s,
		cy: o - i.y / s,
		scale: s
	};
}
function Ze(e, t) {
	return e + Math.round((t - e) / z) * z;
}
function V(e, t, n, r) {
	return {
		x: (Ze(e.x, t.cx) - t.cx) * t.scale + n / 2,
		y: (e.y - t.cy) * t.scale + r / 2
	};
}
function Qe(e, t, n) {
	return {
		cx: e.cx + (Ze(t.cx, e.cx) - e.cx) * n,
		cy: e.cy + (t.cy - e.cy) * n,
		scale: e.scale * (t.scale / e.scale) ** n
	};
}
function $e(e, t, n, r) {
	let i = V(B(...R), e, t, n);
	return r ? {
		x: i.x,
		y: Math.max(i.y, Ke)
	} : i;
}
// src/core/labels.ts
var et = 256, tt = {
	country: 6.2,
	ocean: 8
}, nt = 14, rt = 4;
function it(e) {
	return Math.log2(z * e.scale / et);
}
var at = (e, t) => e.left < t.right && t.left < e.right && e.top < t.bottom && t.top < e.bottom;
function ot(e, t, n, r) {
	let i = it(t), a = [], o = [];
	for (let s of e) {
		if (s.min > i) continue;
		let { x: e, y: c } = V(B(s.lat, s.lng), t, n, r), l = s.name.length * tt[s.kind] / 2 + rt, u = {
			left: e - l,
			right: e + l,
			top: c - nt / 2,
			bottom: c + nt / 2
		};
		u.right < 0 || u.left > n || u.bottom < 0 || u.top > r || o.some((e) => at(e, u)) || (o.push(u), a.push({
			...s,
			x: e,
			y: c
		}));
	}
	return a;
}
// src/core/geo.ts
var st = 6378.137, H = (e) => e * Math.PI / 180, U = (e) => e * 180 / Math.PI;
function ct(e, t, n) {
	let r = n - t;
	return ((e - t) % r + r) % r + t;
}
function lt([e, t], [n, r]) {
	let [i, a] = [H(e), H(n)], o = i - a, s = H(t) - H(r);
	return 2 * Math.asin(Math.sqrt(Math.sin(o / 2) ** 2 + Math.cos(i) * Math.cos(a) * Math.sin(s / 2) ** 2));
}
function ut([e, t], [n, r]) {
	let [i, a] = [H(e), H(n)], o = H(r) - H(t);
	return ct(U(Math.atan2(Math.sin(o) * Math.cos(a), Math.cos(i) * Math.sin(a) - Math.sin(i) * Math.cos(a) * Math.cos(o))), -180, 180);
}
function dt(e, t, n) {
	let r = lt(e, t), i = Math.sin(r);
	if (i < 1e-6) return e;
	let [a, o, s, c] = [
		H(e[0]),
		H(e[1]),
		H(t[0]),
		H(t[1])
	], l = Math.sin((1 - n) * r) / i, u = Math.sin(n * r) / i, d = l * Math.cos(a) * Math.cos(o) + u * Math.cos(s) * Math.cos(c), f = l * Math.cos(a) * Math.sin(o) + u * Math.cos(s) * Math.sin(c), ee = l * Math.sin(a) + u * Math.sin(s);
	return [U(Math.atan2(ee, Math.sqrt(d * d + f * f))), U(Math.atan2(f, d))];
}
function ft(e, t) {
	return lt(e, t) * st;
}
var pt = 12;
function mt(e) {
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
function ht(e, t, n, r, i) {
	let a = mt(Array.from({ length: 13 }, (n, r) => {
		let [i, a] = dt(e, t, r / pt);
		return B(i, a);
	})), o = V(a[0], n, r, i).x - ((a[0].x - n.cx) * n.scale + r / 2);
	return a.map((e, t) => {
		let a = (e.x - n.cx) * n.scale + r / 2 + o, s = (e.y - n.cy) * n.scale + i / 2;
		return `${t ? "L" : "M"}${a.toFixed(1)},${s.toFixed(1)}`;
	}).join("");
}
function gt(e, t, n, r) {
	return e.slice(0, 21).flatMap((i, a) => {
		let o = e[a + 1];
		return !o || a >= 20 ? [] : [{
			d: ht(i, o, t, n, r),
			opacity: 1 - a / 20
		}];
	});
}
// src/styles/map-styles.ts
var _t = o`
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
`, vt = "M7.1 3.60004C7.1 1.80004 5.6 0.300049 3.8 0.300049C2 0.300049 0.5 1.80004 0.5 3.60004C0.5 4.50004 0.8 5.20005 1.4 5.80005L3.9 8.90005L6.4 5.80005C6.7 5.30005 7.1 4.50004 7.1 3.60004ZM3.7 4.80005C3.1 4.80005 2.5 4.30004 2.5 3.60004C2.5 3.00004 3 2.40005 3.7 2.40005C4.3 2.40005 4.9 2.90004 4.9 3.60004C4.9 4.30004 4.3 4.80005 3.7 4.80005Z", yt = [
	-z,
	0,
	z
], W = (e) => I({ transform: `translate(${e.x}px, ${e.y}px)` }), bt = class extends F {
	constructor(...e) {
		super(...e), this.camera = {
			cx: z / 2,
			cy: z / 2,
			scale: 1
		}, this.width = 0, this.height = 0, this.home = null, this.trail = [], this.recentStops = [], this.nextStop = null, this.showTrail = !1, this.land = "", this.labels = [];
	}
	static {
		this.styles = _t;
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
		super.connectedCallback(), ze().then((e) => this.land = e, console.error), Be().then((e) => this.labels = e, console.error);
	}
	screen(e, t) {
		return V(B(e, t), this.camera, this.width, this.height);
	}
	render() {
		let { camera: e, width: t, height: n } = this, r = `translate(${t / 2} ${n / 2}) scale(${e.scale}) translate(${-e.cx} ${-e.cy})`;
		return E`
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
        <g transform=${r}>${yt.map((e) => be`<use href="#land" x=${e}></use>`)}</g>
        ${this.showTrail ? this.renderTrail() : O}
      </svg>
      ${ot(this.labels, e, t, n).map((e) => E`<span class="label ${e.kind}" style=${W(e)}>${e.name}</span>`)}
      ${this.showTrail ? this.renderMarkers() : O}
      <img class="cloud" src=${L("northpole.png")} style=${W($e(e, t, n, !this.showTrail))} alt="" />
      ${this.renderHome()}
    `;
	}
	renderTrail() {
		return gt(this.trail, this.camera, this.width, this.height).map((e) => be`<path class="trail" d=${e.d} opacity=${e.opacity}></path>`);
	}
	renderMarkers() {
		let e = this.nextStop;
		return E`${this.recentStops.map((e) => E`<img class="marker" src=${L("marker.png")} style=${W(this.screen(e.lat, e.lng))} alt="" />`)}
    ${e ? E`<span class="next" style=${W(this.screen(e.lat, e.lng))}>${e.city}</span>` : O}`;
	}
	renderHome() {
		return this.home ? E`<svg class="pin" width="20" height="26" viewBox="0 0 8 9" style=${W(this.screen(...this.home))}>
      <path d=${vt} fill="#db4437"></path>
    </svg>` : O;
	}
};
customElements.get("santa-map") || customElements.define("santa-map", bt);
// src/styles/panel-styles.ts
var xt = o`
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
`, St = E`<svg width="10" height="13" viewBox="0 0 8 9" fill="none">
  <path d=${vt} fill="#FFFEAB" />
</svg>`, Ct = E`<svg width="13" height="10" viewBox="0 0 13 10" fill="none">
  <path
    d="M0.599609 8.59996H3.19961C4.19961 8.59996 4.99961 7.39995 4.99961 5.99995V5.29996C4.99961 3.89996 5.79961 2.69995 6.79961 2.69995H9.09961"
    stroke="#FFFEAB"
    stroke-width="2.2353"
    stroke-miterlimit="10"
  />
  <path d="M8.39941 5.29996L12.8994 2.69995L8.39941 0.199951V5.29996Z" fill="#FFFEAB" />
</svg>`, G = (e, t, n = "") => E`<h1 class=${n}>${e}</h1>
    <h2 class=${n}>${t}</h2>`, wt = class extends F {
	constructor(...e) {
		super(...e), this.model = { kind: "unavailable" };
	}
	static {
		this.styles = xt;
	}
	static {
		this.properties = { model: { attribute: !1 } };
	}
	render() {
		return E`<div class="outer">${this.body()}</div>`;
	}
	body() {
		let e = this.model;
		switch (e.kind) {
			case "unavailable": return E`<h2 class="message">Santa's signal is lost</h2>`;
			case "pre_flight": return E`<div class="grow">
          ${e.takeoffIn === null ? O : G("Takeoff in", e.takeoffIn)}
          ${e.distance === null ? O : G("Distance from home", e.distance)}
        </div>`;
			case "landed": return E`<div class="grow">${G("Gifts delivered", e.gifts)}</div>
          <hr />
          <h2>See you next year</h2>`;
			case "live": {
				let t = this.liveStats(e), n = e.stop === null ? O : E`<div class="sides grow">
                <div>
                  <h1>${e.atStop ? "Current stop" : "Next stop"}</h1>
                  <div class="icon">${e.atStop ? St : Ct}<h2>${e.stop}</h2></div>
                </div>
                <div>
                  <h1>${e.atStop ? "Departing in" : "Arriving in"}</h1>
                  <h2>${e.countdown}</h2>
                </div>
              </div>`;
				return E`${t}${t === O || n === O ? O : E`<hr />`}${n}`;
			}
		}
	}
	liveStats(e) {
		let { arrival: t, gifts: n, location: r, distance: i } = e;
		if (t === null && n === null && r === null && i === null) return O;
		let a = r === null ? i === null ? O : G("Distance from home", i, "wide") : G("Current location", i === null ? r : `${r} · ${i}`, "wide");
		return E`<div class="grow">
      ${t === null ? O : G("Arrival", t, "wide")}
      ${n === null ? O : G("Gifts delivered", n)} ${a}
    </div>`;
	}
};
customElements.get("santa-panel") || customElements.define("santa-panel", wt);
// src/core/direction.ts
var Tt = [
	"n",
	"ne",
	"e",
	"se",
	"s",
	"sw",
	"w",
	"nw"
], Et = 22.5;
function Dt(e) {
	if (Number.isNaN(e)) return "s";
	let t = ((e + Et) % 360 + 360) % 360;
	return Tt[Math.floor(t / 360 * Tt.length)];
}
// src/styles/sleigh-styles.ts
var Ot = o`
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
`, K = (e) => `url("${L(e)}")`, kt = class extends F {
	constructor(...e) {
		super(...e), this.heading = 0, this.status = "pre_flight";
	}
	static {
		this.styles = Ot;
	}
	static {
		this.properties = {
			heading: { type: Number },
			status: { type: String }
		};
	}
	render() {
		if (this.status === "at_stop") return E`<div id="outer">
        <div class="presents" style=${I({ backgroundImage: K(`sleigh/chimney${Math.floor(Math.abs(this.heading) % 2)}.gif`) })}></div>
      </div>`;
		let e = this.status === "flying", t = e ? Dt(this.heading) : "s", n = (e) => E`<div class=${e} style=${I({ backgroundImage: K(`sleigh/sleigh-${t}-${e}.svg`) })}></div>`;
		return E`<div id="outer">
      <div class="sleigh ${e ? "flying" : ""}" style=${I({ "--effects": K("sleigh/effects.svg") })}>
        ${n("back")} ${n("santa")} ${n("front")}
      </div>
    </div>`;
	}
};
customElements.get("santa-sleigh") || customElements.define("santa-sleigh", kt);
// src/core/village.ts
var q = {
	w: 2040,
	h: 1050
}, At = {
	x: 1020,
	y: 650
}, jt = (e, t, n) => Math.min(n, Math.max(t, e));
function Mt(e, t) {
	let n = Math.max(e / q.w, t / q.h);
	return {
		scale: n,
		x: jt(e / 2 - At.x * n, e - q.w * n, 0),
		y: jt(t / 2 - At.y * n, t - q.h * n, 0)
	};
}
// src/styles/village-styles.ts
var Nt = o`
  :host {
    position: absolute;
    inset: 0;
    overflow: hidden;
    background: #fff8bd;
  }
  .stage {
    position: absolute;
    left: 0;
    top: 0;
    width: 2040px;
    height: 1050px;
    transform-origin: 0 0;
    background: linear-gradient(180deg, #00c1f2 0%, #b4e5e6 17.71%, #fff8bd 41.67%);
  }
  .layer {
    position: absolute;
    inset: 0;
    background: transparent center bottom / 2040px no-repeat;
    overflow: hidden;
  }
  .layer div {
    background-repeat: no-repeat;
  }
  .layer1 { background-image: var(--img-1); }
  .layer2 { background-image: var(--img-2); }
  .layer3 { background-image: var(--img-3); }
  .layer4 { background-image: var(--img-4); }

  .elfski1,
  .elfski2 {
    position: absolute;
    width: 58px;
    height: 67px;
    animation: elfski 5000ms infinite linear forwards;
  }
  .elfski1 { top: 130px; left: calc(50% + 1040px); background-image: var(--img-elfski1); }
  .elfski2 { top: 110px; left: calc(50% + 1050px); background-image: var(--img-elfski2); animation-delay: 80ms; }
  @keyframes elfski {
    0% { transform: translate3d(0, 0, 0) rotateZ(10deg); }
    30% { transform: translate3d(-500px, 20px, 0) rotateZ(0deg); }
    40% { transform: translate3d(-750px, 190px, 0) rotateZ(0deg); }
    50% { transform: translate3d(-1000px, 260px, 0) rotateZ(10deg); }
    100% { transform: translate3d(-2150px, 260px, 0) rotateZ(10deg); }
  }

  .waterspout { position: absolute; width: 117px; height: 132px; left: calc(50% - 55px); top: 607px; overflow: hidden; }
  .waterspout-bottom {
    position: absolute; width: 9px; height: 79px; left: 53px; top: 54px;
    background-image: var(--img-waterspout-bottom);
    animation: waterspout-bottom 5000ms infinite ease-in-out;
  }
  .waterspout-top {
    position: absolute; width: 116px; height: 82px; left: 0; top: 0;
    background-image: var(--img-waterspout-top);
    animation: waterspout-top 5000ms infinite ease-in-out;
  }
  @keyframes waterspout-bottom {
    0%, 100% { transform: translate3d(0, 130px, 0) scale(0.6); }
    30%, 80% { transform: translate3d(0, 0, 0) scale(1); }
  }
  @keyframes waterspout-top {
    0%, 100% { transform: translate3d(0, 145px, 0) scale(0, 0) rotateZ(5deg); }
    33%, 50%, 70% { transform: translate3d(0, 0, 0) scale(1, 1) rotateZ(-5deg); }
    40%, 60%, 80% { transform: translate3d(0, 5px, 0) scale(1, 1) rotateZ(5deg); }
  }

  .snowman-build { position: absolute; width: 122px; height: 188px; left: calc(50% + 20px); top: 807px; }
  .snowman-build-bottom,
  .snowman-build-top { position: absolute; inset: 0; background-size: contain; }
  .snowman-build-bottom { background-image: var(--img-snowman-build-bottom); }
  .snowman-build-top {
    background-image: var(--img-snowman-build-top);
    animation: heavy-snow 7000ms infinite ease-in-out;
  }
  @keyframes heavy-snow {
    0%, 100% { transform: translate3d(0, 3px, 0) rotateZ(0deg); }
    50% { transform: translate3d(-20px, 11px, 0) rotateZ(-30deg); }
  }

  .peekaboo { position: absolute; top: 619px; left: calc(50% - 506px); width: 108px; height: 161px; }
  .peekaboo-elf {
    position: absolute; width: 73px; height: 95px; top: 11px; background-size: contain;
    background-image: var(--img-tree-elf);
    animation: peekaboo 8000ms infinite ease-in-out;
  }
  .peekaboo-tree {
    position: absolute; width: 98px; height: 161px; left: 12px; background-size: contain;
    background-image: var(--img-tree);
  }
  @keyframes peekaboo {
    0%, 50%, 100% { transform: translate3d(20px, 28px, 0) rotateZ(39deg); }
    10% { transform: translate3d(0, 0, 0) rotateZ(0deg); }
    60% { transform: translate3d(53px, 0, 0) rotateZ(40deg); }
  }

  @media (prefers-reduced-motion: reduce) {
    .stage *,
    .stage *::after {
      animation-play-state: paused !important;
    }
  }
`, Pt = o`
  .elfbike1, .elfbike2, .elfbike3, .elfbike4, .elfbike5, .elfbike6, .elfchair, .elfboard1, .elfboard2 {
    position: absolute;
    animation-duration: 14s;
    animation-iteration-count: infinite;
    animation-timing-function: linear;
    animation-fill-mode: forwards;
  }
  .elfbike1 { width: 80px; height: 94px; left: calc(50% + -165px); top: 590px; background-image: var(--img-elfbike1); animation-name: elfbike1; }
  .elfbike2 { width: 77px; height: 78px; left: calc(50% + -85px); top: 580px; background-image: var(--img-elfbike2); animation-name: elfbike2; }
  .elfbike3 { width: 81px; height: 93px; left: calc(50% + 243px); top: 580px; background-image: var(--img-elfbike3); animation-name: elfbike3; }
  .elfbike4 { width: 104px; height: 113px; left: calc(50% + 15px); top: 540px; background-image: var(--img-elfbike4); animation-name: elfbike4; }
  .elfbike5 { width: 103px; height: 120px; left: calc(50% + 125px); top: 560px; background-image: var(--img-elfbike5); animation-name: elfbike5; }
  .elfbike6 { width: 104px; height: 119px; left: calc(50% + -265px); top: 550px; background-image: var(--img-elfbike6); animation-name: elfbike6; }
  .elfchair { width: 97px; height: 77px; left: calc(50% + 392px); top: 620px; background-image: var(--img-elfchair); animation-name: elfchair; }
  .elfboard1 { width: 72px; height: 108px; left: calc(50% + 449px); top: 636px; background-image: var(--img-elfboard1); animation-name: elfboard1; }
  .elfboard2 { width: 65px; height: 94px; left: calc(50% + 545px); top: 624px; background-image: var(--img-elfboard2); animation-name: elfboard2; }
  .elfchair::after {
    content: "";
    position: absolute;
    left: 20px;
    top: 40px;
    width: 30px;
    height: 30px;
    background-image: var(--img-elfchair-wheel);
    animation: wheel 500ms infinite linear;
  }
  @keyframes wheel {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  @keyframes elfbike1 {
    0% { transform: translate3d(-945px, -145px, 0) rotateZ(20deg); }
    10% { transform: translate3d(-945px, -145px, 0) rotateZ(20deg); }
    25% { transform: translate3d(-425px, 25px, 0) rotateZ(-10deg); }
    50% { transform: translate3d(335px, -15px, 0) rotateZ(10deg); }
    65% { transform: translate3d(745px, 75px, 0) rotateZ(30deg); }
    90% { transform: translate3d(1005px, 465px, 0) rotateZ(50deg); }
    100% { transform: translate3d(1005px, 465px, 0) rotateZ(50deg); }
  }
  @keyframes elfbike2 {
    0% { transform: translate3d(-1015px, -45px, 0) rotateZ(15deg); }
    16% { transform: translate3d(-1015px, -45px, 0) rotateZ(15deg); }
    33% { transform: translate3d(-495px, 55px, 0) rotateZ(2deg); }
    49% { transform: translate3d(115px, -35px, 0) rotateZ(2deg); }
    62% { transform: translate3d(465px, -25px, 0) rotateZ(12deg); }
    85% { transform: translate3d(875px, 485px, 0) rotateZ(52deg); }
    100% { transform: translate3d(875px, 485px, 0) rotateZ(52deg); }
  }
  @keyframes elfbike3 {
    0% { transform: translate3d(-1355px, -56px, 0) rotateZ(5deg); }
    14% { transform: translate3d(-1355px, -56px, 0) rotateZ(5deg); }
    32% { transform: translate3d(-695px, 50px, 0) rotateZ(-5deg); }
    50% { transform: translate3d(-205px, -3px, 0) rotateZ(3deg); }
    65% { transform: translate3d(275px, 47px, 0) rotateZ(13deg); }
    90% { transform: translate3d(685px, 477px, 0) rotateZ(33deg); }
    100% { transform: translate3d(685px, 477px, 0) rotateZ(33deg); }
  }
  @keyframes elfbike4 {
    0% { transform: translate3d(-1135px, -75px, 0) rotateZ(15deg); }
    26% { transform: translate3d(-1135px, -75px, 0) rotateZ(15deg); }
    48% { transform: translate3d(-655px, 55px, 0) rotateZ(-5deg); }
    70% { transform: translate3d(-35px, -35px, 0) rotateZ(2deg); }
    84% { transform: translate3d(435px, 65px, 0) rotateZ(2deg); }
    99% { transform: translate3d(1015px, 515px, 0) rotateZ(42deg); }
    100% { transform: translate3d(1015px, 515px, 0) rotateZ(42deg); }
  }
  @keyframes elfbike5 {
    0% { transform: translate3d(-1255px, -65px, 0) rotateZ(2deg); }
    20% { transform: translate3d(-1255px, -65px, 0) rotateZ(2deg); }
    40% { transform: translate3d(-615px, 15px, 0) rotateZ(2deg); }
    60% { transform: translate3d(-45px, -15px, 0) rotateZ(0deg); }
    75% { transform: translate3d(445px, 15px, 0) rotateZ(18deg); }
    95% { transform: translate3d(715px, 505px, 0) rotateZ(29deg); }
    100% { transform: translate3d(715px, 505px, 0) rotateZ(29deg); }
  }
  @keyframes elfbike6 {
    0% { transform: translate3d(-865px, -115px, 0) rotateZ(19deg); }
    20% { transform: translate3d(-865px, -115px, 0) rotateZ(19deg); }
    45% { transform: translate3d(-245px, 65px, 0) rotateZ(-1deg); }
    65% { transform: translate3d(325px, -45px, 0) rotateZ(3deg); }
    80% { transform: translate3d(785px, 65px, 0) rotateZ(16deg); }
    97% { transform: translate3d(1215px, 515px, 0) rotateZ(36deg); }
    100% { transform: translate3d(1215px, 515px, 0) rotateZ(36deg); }
  }
  @keyframes elfchair {
    0% { transform: translate3d(-1555px, -165px, 0) rotateZ(0deg); }
    1% { transform: translate3d(-1555px, -165px, 0) rotateZ(0deg); }
    15% { transform: translate3d(-965px, 35px, 0) rotate(-6deg); }
    40% { transform: translate3d(-25px, -45px, 0) rotate(-6deg); }
    47% { transform: translate3d(204px, 35px, 0) rotate(8deg); }
    65% { transform: translate3d(534px, 435px, 0) rotate(15deg); }
    100% { transform: translate3d(534px, 435px, 0) rotate(15deg); }
  }
  @keyframes elfboard1 {
    0% { transform: translate3d(-1555px, -175px, 0) rotateZ(5deg); }
    6% { transform: translate3d(-1555px, -175px, 0) rotateZ(5deg); }
    25% { transform: translate3d(-935px, -15px, 0) rotateZ(-15deg); }
    47.5% { transform: translate3d(-215px, -115px, 0) rotateZ(15deg); }
    60% { transform: translate3d(150px, 0, 0) rotateZ(-5deg); }
    72% { transform: translate3d(305px, 415px, 0) rotateZ(5deg); }
    100% { transform: translate3d(305px, 415px, 0) rotateZ(5deg); }
  }
  @keyframes elfboard2 {
    0% { transform: translate3d(-1650px, -150px, 0) rotateZ(5deg); }
    4% { transform: translate3d(-1650px, -150px, 0) rotateZ(5deg); }
    20% { transform: translate3d(-1060px, -10px, 0) rotateZ(-15deg); }
    40% { transform: translate3d(-500px, -50px, 0) rotateZ(15deg); }
    55% { transform: translate3d(0, 0, 0) rotateZ(-5deg); }
    70% { transform: translate3d(410px, 430px, 0) rotateZ(5deg); }
    100% { transform: translate3d(410px, 430px, 0) rotateZ(5deg); }
  }
`, Ft = o`
  .elf-glitch {
    position: absolute;
    width: 84px;
    height: 133px;
    left: calc(50% - 477px);
    top: 494px;
  }
  .elf-glitch div {
    position: absolute;
    inset: 0;
    background-image: var(--img-elf-glitch-front);
    background-size: cover;
    transform: translate3d(0, 0, 0);
  }
  .elf-glitch div:nth-child(3) {
    background-color: rgba(255, 255, 255, 0.2);
    background-blend-mode: overlay;
    opacity: 0;
  }
  .elf-glitch.glitch div:nth-child(2) {
    transform: translate3d(3px, 0, 0);
    animation: glitch-anim-1-horizontal 3s infinite linear alternate;
  }
  .elf-glitch.glitch div:nth-child(3) {
    opacity: 1;
    transform: translate3d(-3px, 0, 0);
    animation: glitch-anim-2-horizontal 3s infinite linear alternate;
  }
  .elf-glitch.glitch div:nth-child(4) {
    transform: translate3d(0, -7px, 0) scale3d(-1, -1, 1);
    animation: glitch-anim-3-horizontal 3s infinite linear alternate;
  }
  @keyframes glitch-anim-1-horizontal {
    0% { clip-path: polygon(0 2%, 100% 2%, 100% 5%, 0 5%); }
    10% { clip-path: polygon(0 15%, 100% 15%, 100% 15%, 0 15%); }
    20% { clip-path: polygon(0 10%, 100% 10%, 100% 20%, 0 20%); }
    30% { clip-path: polygon(0 1%, 100% 1%, 100% 2%, 0 2%); }
    40% { clip-path: polygon(0 33%, 100% 33%, 100% 33%, 0 33%); }
    50% { clip-path: polygon(0 44%, 100% 44%, 100% 44%, 0 44%); }
    60% { clip-path: polygon(0 50%, 100% 50%, 100% 20%, 0 20%); }
    70% { clip-path: polygon(0 70%, 100% 70%, 100% 70%, 0 70%); }
    80% { clip-path: polygon(0 80%, 100% 80%, 100% 80%, 0 80%); }
    90% { clip-path: polygon(0 50%, 100% 50%, 100% 55%, 0 55%); }
    100% { clip-path: polygon(0 70%, 100% 70%, 100% 80%, 0 80%); }
  }
  @keyframes glitch-anim-2-horizontal {
    0% { clip-path: polygon(0 25%, 100% 25%, 100% 30%, 0 30%); }
    15% { clip-path: polygon(0 3%, 100% 3%, 100% 3%, 0 3%); }
    22% { clip-path: polygon(0 5%, 100% 5%, 100% 20%, 0 20%); }
    31% { clip-path: polygon(0 20%, 100% 20%, 100% 20%, 0 20%); }
    45% { clip-path: polygon(0 40%, 100% 40%, 100% 40%, 0 40%); }
    51% { clip-path: polygon(0 52%, 100% 52%, 100% 59%, 0 59%); }
    63% { clip-path: polygon(0 60%, 100% 60%, 100% 60%, 0 60%); }
    76% { clip-path: polygon(0 75%, 100% 75%, 100% 75%, 0 75%); }
    81% { clip-path: polygon(0 65%, 100% 65%, 100% 40%, 0 40%); }
    94% { clip-path: polygon(0 45%, 100% 45%, 100% 50%, 0 50%); }
    100% { clip-path: polygon(0 14%, 100% 14%, 100% 33%, 0 33%); }
  }
  @keyframes glitch-anim-3-horizontal {
    0% { clip-path: polygon(0 1%, 100% 1%, 100% 3%, 0 3%); }
    5% { clip-path: polygon(0 10%, 100% 10%, 100% 9%, 0 9%); }
    10% { clip-path: polygon(0 5%, 100% 5%, 100% 6%, 0 6%); }
    25% { clip-path: polygon(0 20%, 100% 20%, 100% 20%, 0 20%); }
    27% { clip-path: polygon(0 10%, 100% 10%, 100% 10%, 0 10%); }
    30% { clip-path: polygon(0 30%, 100% 30%, 100% 25%, 0 25%); }
    33% { clip-path: polygon(0 15%, 100% 15%, 100% 16%, 0 16%); }
    37% { clip-path: polygon(0 40%, 100% 40%, 100% 39%, 0 39%); }
    40% { clip-path: polygon(0 20%, 100% 20%, 100% 21%, 0 21%); }
    45% { clip-path: polygon(0 60%, 100% 60%, 100% 55%, 0 55%); }
    50% { clip-path: polygon(0 30%, 100% 30%, 100% 31%, 0 31%); }
    53% { clip-path: polygon(0 70%, 100% 70%, 100% 69%, 0 69%); }
    57% { clip-path: polygon(0 40%, 100% 40%, 100% 41%, 0 41%); }
    60% { clip-path: polygon(0 80%, 100% 80%, 100% 75%, 0 75%); }
    65% { clip-path: polygon(0 50%, 100% 50%, 100% 51%, 0 51%); }
    70% { clip-path: polygon(0 90%, 100% 90%, 100% 90%, 0 90%); }
    73% { clip-path: polygon(0 60%, 100% 60%, 100% 60%, 0 60%); }
    80% { clip-path: polygon(0 100%, 100% 100%, 100% 99%, 0 99%); }
    100% { clip-path: polygon(0 70%, 100% 70%, 100% 71%, 0 71%); }
  }
`, It = [
	"1",
	"2",
	"3",
	"4",
	"elf-glitch-front",
	"elfbike1",
	"elfbike2",
	"elfbike3",
	"elfbike4",
	"elfbike5",
	"elfbike6",
	"elfboard1",
	"elfboard2",
	"elfchair",
	"elfchair-wheel",
	"elfski1",
	"elfski2",
	"snowman-build-bottom",
	"snowman-build-top",
	"tree",
	"tree-elf",
	"waterspout-bottom",
	"waterspout-top"
], Lt = 5e3, Rt = 1e4, zt = Object.fromEntries(It.map((e) => [`--img-${e}`, `url("${L(`village/${e}.svg`)}")`])), Bt = [
	"elfbike4",
	"elfbike6",
	"elfbike2",
	"elfbike3",
	"elfbike5",
	"elfbike1",
	"elfchair",
	"elfboard1",
	"elfboard2"
], Vt = class extends F {
	constructor(...e) {
		super(...e), this.width = 0, this.height = 0, this.glitch = !1;
	}
	static {
		this.styles = [
			Nt,
			Pt,
			Ft
		];
	}
	static {
		this.properties = {
			width: { attribute: !1 },
			height: { attribute: !1 },
			glitch: { state: !0 }
		};
	}
	connectedCallback() {
		super.connectedCallback(), this.scheduleGlitch();
	}
	disconnectedCallback() {
		super.disconnectedCallback(), window.clearTimeout(this.timer), this.timer = void 0;
	}
	scheduleGlitch() {
		this.timer = window.setTimeout(() => {
			this.glitch = !this.glitch, this.scheduleGlitch();
		}, this.glitch ? Lt : Rt);
	}
	render() {
		let e = Mt(this.width, this.height);
		return E`<div class="stage" style=${I({
			...zt,
			transform: `translate(${e.x}px, ${e.y}px) scale(${e.scale})`
		})}>
      <div class="layer layer1"></div>
      <div class="layer layer2">
        <div class="elfski1"></div>
        <div class="elfski2"></div>
      </div>
      <div class="layer layer3">
        <div class="elf-glitch ${this.glitch ? "glitch" : ""}">
          <div></div>
          <div></div>
          <div></div>
          <div></div>
        </div>
        ${Bt.map((e) => E`<div class=${e}></div>`)}
      </div>
      <div class="layer layer4">
        <div class="peekaboo">
          <div class="peekaboo-elf"></div>
          <div class="peekaboo-tree"></div>
        </div>
        <div class="waterspout">
          <div class="waterspout-bottom"></div>
          <div class="waterspout-top"></div>
        </div>
        <div class="snowman-build">
          <div class="snowman-build-bottom"></div>
          <div class="snowman-build-top"></div>
        </div>
      </div>
    </div>`;
	}
};
customElements.get("santa-village") || customElements.define("santa-village", Vt);
// src/panel-model.ts
var Ht = {
	takeoff: !0,
	distance: !0,
	arrival: !0,
	gifts: !0,
	location: !0,
	next_stop: !0
}, J = (e, t) => e ? t : null;
function Ut(e, t) {
	switch (e.kind) {
		case "unavailable": return e;
		case "pre_flight": {
			let n = J(t.takeoff, e.takeoffIn), r = J(t.distance, e.distance);
			return n === null && r === null ? null : {
				...e,
				takeoffIn: n,
				distance: r
			};
		}
		case "landed": return t.gifts ? e : null;
		case "live": {
			let n = t.next_stop, r = {
				...e,
				arrival: J(t.arrival, e.arrival),
				gifts: J(t.gifts, e.gifts),
				location: J(t.location, e.location),
				distance: J(t.distance, e.distance),
				stop: J(n, e.stop),
				countdown: J(n, e.countdown)
			}, { arrival: i, gifts: a, location: o, distance: s, stop: c } = r;
			return [
				i,
				a,
				o,
				s,
				c
			].every((e) => e === null) ? null : r;
		}
	}
}
// src/config.ts
var Wt = Object.keys(Ht), Gt = {
	village_only: "Always show Santa's Village",
	show_takeoff: "Show takeoff countdown",
	show_distance: "Show distance from home",
	show_arrival: "Show arrival estimate",
	show_gifts: "Show gifts delivered",
	show_location: "Show current location",
	show_next_stop: "Show next stop"
}, Kt = {
	village_only: "Show the village scene all year, including during Santa's flight",
	show_next_stop: "Includes the arriving and departing countdown"
};
function qt(e) {
	let t = typeof e == "object" && e ? e : {}, n = Object.fromEntries(Wt.map((e) => [e, t[`show_${e}`] !== !1]));
	return {
		villageOnly: t.village_only === !0,
		show: n
	};
}
var Jt = {
	schema: [{
		name: "village_only",
		selector: { boolean: {} }
	}, ...Wt.map((e) => ({
		name: `show_${e}`,
		selector: { boolean: {} },
		default: !0
	}))],
	computeLabel: (e) => Gt[e.name],
	computeHelper: (e) => Kt[e.name]
}, Yt = "santa_tracker";
function Xt(e) {
	let t = {};
	for (let n of Object.values(e.entities)) n?.platform === Yt && n.translation_key && (t[n.translation_key] = n.entity_id);
	let { status: n, location: r } = t;
	return n && r ? {
		...t,
		status: n,
		location: r
	} : null;
}
// src/styles/card-styles.ts
var Zt = o`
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
function Qt(e, t) {
	return Math.round(e.virtual_anchor_ms + (t + e.offset_ms - e.real_anchor_ms) * e.speed);
}
// src/core/leg.ts
var $t = (e) => Math.min(1, Math.max(0, e)), en = (e, t, n) => t === e ? 1 : (n - e) / (t - e), tn = (e, t, n) => e + (t - e) * n, Y = (e) => [e.lat, e.lng];
function nn(e, t, n) {
	if (t === null) {
		let t = e ?? {
			lat: R[0],
			lng: R[1],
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
		lat: R[0],
		lng: R[1],
		heading: 0,
		presents: 0
	};
	let r = ut(Y(e), Y(t)), i = (n) => Math.round(tn(e.presents_delivered, t.presents_delivered, n));
	if (n >= t.arrival) {
		let e = Ve + $t(en(t.arrival, t.departure, n)) * He;
		return {
			status: "at_stop",
			lat: t.lat,
			lng: t.lng,
			heading: r,
			presents: i(e)
		};
	}
	let a = $t(en(e.departure, t.arrival, n)), [o, s] = dt(Y(e), Y(t), a);
	return {
		status: "flying",
		lat: o,
		lng: s,
		heading: r,
		presents: i(a * Ve)
	};
}
// src/core/format.ts
var X = 6e4, Z = 60 * X, rn = 24 * Z, an = (e, t) => `${e} ${t}${e === 1 ? "" : "s"}`;
function on(e) {
	if (e >= Z) {
		let t = Math.round(e / (Z / 2)), n = Math.floor(t / 2);
		return `about ${t % 2 ? `${n}½ hours` : an(n, "hour")}`;
	}
	return e < X ? "less than a minute" : `about ${an(Math.round(e / X), "minute")}`;
}
var Q = (e) => String(e).padStart(2, "0");
function sn(e) {
	let t = Math.max(0, Math.floor(e / 1e3)), [n, r, i, a] = [
		Math.floor(t / 86400),
		Math.floor(t / 3600) % 24,
		Math.floor(t / 60) % 60,
		t % 60
	];
	return e >= rn ? `${n}d ${r}h ${i}m` : e >= Z ? `${Math.floor(t / 3600)}:${Q(i)}:${Q(a)}` : `${i}:${Q(a)}`;
}
function $(e, t) {
	return new Intl.NumberFormat(t, { maximumFractionDigits: 0 }).format(e);
}
function cn(e, t) {
	return `${$(e, t)} km`;
}
// src/view-model.ts
var ln = [
	"pre_flight",
	"flying",
	"at_stop",
	"landed"
], un = 6e5, dn = {
	offset_ms: 0,
	real_anchor_ms: 0,
	virtual_anchor_ms: 0,
	speed: 1
}, fn = (e) => typeof e == "object" && !!e, pn = (e) => fn(e) ? e : null;
function mn(e, t) {
	let n = t ? Date.parse(e.states[t]?.state ?? "") : NaN;
	return Number.isNaN(n) ? null : n;
}
function hn(e) {
	let t = e.states["zone.home"]?.attributes, [n, r] = [t?.latitude, t?.longitude];
	return typeof n == "number" && typeof r == "number" ? [n, r] : null;
}
function gn(e, t) {
	let n = t ? e.states[t.status]?.state : void 0, r = t ? e.states[t.location]?.attributes : void 0, i = ln.includes(n) && fn(r?.clock);
	return {
		status: i ? n : "unavailable",
		from: pn(r?.from_stop),
		to: pn(r?.to_stop),
		recent: Array.isArray(r?.recent_stops) ? r.recent_stops : [],
		clock: i ? r?.clock : dn,
		home: hn(e),
		homeArrivalMs: mn(e, t?.arrival_at_home),
		takeoffMs: mn(e, t?.takeoff),
		locale: e.locale?.language
	};
}
function _n(e, t, n, r) {
	let { to: i, home: a, locale: o } = e, s = a ? cn(ft(a, [t.lat, t.lng]), o) : null, c = (t) => (t - n) / e.clock.speed;
	switch (e.status) {
		case "unavailable": return { kind: "unavailable" };
		case "pre_flight": return {
			kind: "pre_flight",
			takeoffIn: e.takeoffMs === null ? null : sn(e.takeoffMs - r),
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
		arrival: u > un ? `Santa will arrive in ${on(u)}` : null,
		gifts: $(t.presents, o),
		stop: i ? `${i.city}, ${i.region}` : "",
		countdown: i ? sn(c(l ? i.departure : i.arrival)) : "",
		location: l && i ? `${i.city}, ${i.region}` : "In flight",
		distance: s
	};
}
function vn(e, t, n = {}) {
	let r = Qt(e.clock, t), i = nn(e.from, e.to, r), a = e.status === "flying" || e.status === "at_stop";
	return {
		status: e.status,
		scene: n.villageOnly || e.status === "pre_flight" ? "village" : "map",
		camera: a ? "follow" : "world",
		leg: i,
		trail: a ? [[i.lat, i.lng], ...e.recent.map((e) => [e.lat, e.lng])] : [],
		panel: Ut(_n(e, i, r, t), n.show ?? Ht)
	};
}
// src/santa-tracker-card.ts
var yn = 1200, bn = 1e3, xn = 22, Sn = {
	halfW: 48,
	halfH: 42
}, Cn = (e) => e < .5 ? 4 * e ** 3 : 1 - (-2 * e + 2) ** 3 / 2, wn = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? !1, Tn = class extends F {
	constructor(...e) {
		super(...e), this.config = qt(void 0), this.ids = null, this.size = {
			w: 0,
			h: 0
		}, this.resize = new ResizeObserver(() => this.measure()), this.onVisibility = () => this.requestUpdate();
	}
	static {
		this.styles = Zt;
	}
	set hass(e) {
		this.ids = Xt(e), this.snap = gn(e, this.ids), this.requestUpdate();
	}
	setConfig(e) {
		this.config = qt(e), this.requestUpdate();
	}
	static getConfigForm() {
		return Jt;
	}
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
		super.connectedCallback(), document.addEventListener("visibilitychange", this.onVisibility), this.hasUpdated && (this.observeRoot(), this.requestUpdate());
	}
	disconnectedCallback() {
		super.disconnectedCallback(), document.removeEventListener("visibilitychange", this.onVisibility), this.resize.disconnect(), this.observedPanel = void 0, this.cancelTick();
	}
	observeRoot() {
		let e = this.renderRoot.querySelector(".root");
		e && this.resize.observe(e);
	}
	cancelTick() {
		window.clearTimeout(this.timer), this.frame !== void 0 && cancelAnimationFrame(this.frame), this.timer = this.frame = void 0;
	}
	scheduleTick() {
		if (this.cancelTick(), document.hidden || !this.isConnected || !this.view) return;
		let e = () => this.requestUpdate();
		this.mode === "follow" || this.tween ? this.frame = requestAnimationFrame(e) : this.timer = window.setTimeout(e, bn);
	}
	willUpdate() {
		if (!this.snap || !this.ids) {
			this.view = void 0;
			return;
		}
		let e = Date.now(), t = vn(this.snap, e, this.config);
		this.view = t;
		let { w: n, h: r } = this.size;
		if (!n || !r || t.scene === "village") {
			this.mode = this.tween = void 0, this.camera = void 0;
			return;
		}
		let i = t.camera === "follow" ? Xe(n, r, t.leg.lat, t.leg.lng, Ye(n, r, this.panelBox, Sn)) : qe(n, r, this.snap.home?.[1] ?? 0);
		this.mode && this.mode !== t.camera && this.camera && !wn() && (this.tween = {
			from: this.camera,
			start: e
		}), this.mode = t.camera;
		let a = this.tween ? (e - this.tween.start) / yn : 1;
		a >= 1 && (this.tween = void 0), this.camera = this.tween ? Qe(this.tween.from, i, Cn(a)) : i;
	}
	firstUpdated() {
		this.observeRoot();
	}
	updated() {
		let e = this.renderRoot.querySelector("santa-panel") ?? void 0;
		e !== this.observedPanel && (this.observedPanel && this.resize.unobserve(this.observedPanel), e ? this.resize.observe(e) : this.panelBox = void 0, this.observedPanel = e), this.scheduleTick();
	}
	measure() {
		let e = this.renderRoot.querySelector(".root");
		if (!e) return;
		this.size = {
			w: e.clientWidth,
			h: e.clientHeight
		};
		let t = this.observedPanel;
		this.panelBox = t && t.offsetWidth ? {
			right: t.offsetLeft + t.offsetWidth,
			top: t.offsetTop
		} : void 0, this.requestUpdate();
	}
	openMoreInfo() {
		this.ids && this.dispatchEvent(new CustomEvent("hass-more-info", {
			detail: { entityId: this.ids.location },
			bubbles: !0,
			composed: !0
		}));
	}
	render() {
		return E`<ha-card @click=${this.openMoreInfo}>
      <div class="root">${this.renderContent()}</div>
    </ha-card>`;
	}
	renderContent() {
		let { view: e, camera: t, snap: n } = this;
		if (!this.ids || !n) return E`<div class="hint">Santa Tracker integration is not set up. Add it under Settings > Devices &amp; services.</div>`;
		let { w: r, h: i } = this.size;
		if (e?.scene === "village" && r) return E`<santa-village .width=${r} .height=${i}></santa-village>${this.renderPanel()}`;
		if (!e || !t || !r) return E``;
		let a = e.camera === "follow", o = a ? V(B(e.leg.lat, e.leg.lng), t, r, i) : $e(t, r, i, !0), s = a ? o : {
			x: o.x,
			y: o.y - xn
		};
		return E`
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
      ${e.status === "unavailable" ? E`` : E`<santa-sleigh
            .heading=${e.leg.heading}
            .status=${e.leg.status}
            style=${I({ transform: `translate(${s.x}px, ${s.y}px)` })}
          ></santa-sleigh>`}
      ${this.renderPanel()}
    `;
	}
	renderPanel() {
		let e = this.view?.panel;
		return e ? E`<santa-panel .model=${e}></santa-panel>` : O;
	}
};
customElements.get("santa-tracker-card") || (customElements.define("santa-tracker-card", Tn), window.customCards ??= [], window.customCards.push({
	type: "santa-tracker-card",
	name: "Santa Tracker",
	description: "Follow Santa's sleigh around the world on Christmas Eve.",
	preview: !0
}));
export { Tn as SantaTrackerCard };
