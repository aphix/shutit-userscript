// ==UserScript==
// @name         ShutIt - duct tape for yappers
// @namespace    https://github.com/aphix/shutit-userscript
// @version      0.1.0
// @description  Duct-tapes open mouths on YouTube thumbnails (MediaPipe Face Landmarker userscript)
// @match        https://www.youtube.com/*
// @match        https://m.youtube.com/*
// @match        https://www.youtube.com/*/*
// @match        https://m.youtube.com/*/*
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_setClipboard
// @connect      i.ytimg.com
// @connect      cdn.jsdelivr.net
// @connect      storage.googleapis.com
// @connect      *
// @run-at       document-idle
// @noframes
// ==/UserScript==
(function() {
	// node_modules/@mediapipe/tasks-vision/vision_bundle.mjs
	var t = "undefined" != typeof self ? self : {};
	function e(e, r) {
		e = e.split(".");
		for (var n, i = t; e.length && (n = e.shift());) e.length || void 0 === r ? i = i[n] && i[n] !== Object.prototype[n] ? i[n] : i[n] = {} : i[n] = r;
	}
	function r() {
		throw Error("Invalid UTF8");
	}
	function n(t, e) {
		return e = String.fromCharCode.apply(null, e), null == t ? e : t + e;
	}
	var i;
	var s;
	var o;
	var a;
	var h = void 0;
	var u = "undefined" != typeof TextDecoder;
	var c = "undefined" != typeof TextEncoder;
	function l(t) {
		if (c) t = (s ||= new TextEncoder()).encode(t);
		else {
			let r = 0, n = new Uint8Array(3 * t.length);
			for (let i = 0; i < t.length; i++) {
				var e = t.charCodeAt(i);
				if (e < 128) n[r++] = e;
				else {
					if (e < 2048) n[r++] = e >> 6 | 192;
					else {
						if (e >= 55296 && e <= 57343) {
							if (e <= 56319 && i < t.length) {
								let s = t.charCodeAt(++i);
								if (s >= 56320 && s <= 57343) {
									e = 1024 * (e - 55296) + s - 56320 + 65536, n[r++] = e >> 18 | 240, n[r++] = e >> 12 & 63 | 128, n[r++] = e >> 6 & 63 | 128, n[r++] = 63 & e | 128;
									continue;
								}
								i--;
							}
							e = 65533;
						}
						n[r++] = e >> 12 | 224, n[r++] = e >> 6 & 63 | 128;
					}
					n[r++] = 63 & e | 128;
				}
			}
			t = r === n.length ? n : n.subarray(0, r);
		}
		return t;
	}
	t: {
		for (var d = ["CLOSURE_FLAGS"], f = t, p = 0; p < d.length; p++) if (null == (f = f[d[p]])) {
			a = null;
			break t;
		}
		a = f;
	}
	var m = a && a[748402147];
	function g() {
		var e = t.navigator;
		return e && (e = e.userAgent) ? e : "";
	}
	function v(t) {
		return v[" "](t), t;
	}
	o = null == m || m, v[" "] = function() {};
	var _ = {};
	var y = null;
	function E(t) {
		var e = t.length, r = 3 * e / 4;
		r % 3 ? r = Math.floor(r) : -1 != "=.".indexOf(t[e - 1]) && (r = -1 != "=.".indexOf(t[e - 2]) ? r - 2 : r - 1);
		var n = new Uint8Array(r), i = 0;
		return function(t, e) {
			function r(e) {
				for (; n < t.length;) {
					let e = t.charAt(n++), r = y[e];
					if (null != r) return r;
					if (!/^[\s\xa0]*$/.test(e)) throw Error("Unknown base64 encoding at char: " + e);
				}
				return e;
			}
			A();
			for (var n = 0;;) {
				let t = r(-1), n = r(0), i = r(64), s = r(64);
				if (64 === s && -1 === t) break;
				e(t << 2 | n >> 4), 64 != i && (e(n << 4 & 240 | i >> 2), 64 != s && e(i << 6 & 192 | s));
			}
		}(t, function(t) {
			n[i++] = t;
		}), i !== r ? n.subarray(0, i) : n;
	}
	function A() {
		if (!y) {
			y = {};
			var t = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""), e = [
				"+/=",
				"+/",
				"-_=",
				"-_.",
				"-_"
			];
			for (let r = 0; r < 5; r++) {
				let n = t.concat(e[r].split(""));
				_[r] = n;
				for (let t = 0; t < n.length; t++) {
					let e = n[t];
					void 0 === y[e] && (y[e] = t);
				}
			}
		}
	}
	var w = "undefined" != typeof Uint8Array;
	var T = !(-1 != g().indexOf("Trident") || -1 != g().indexOf("MSIE")) && "function" == typeof btoa;
	var b = /[-_.]/g;
	var k = {
		"-": "+",
		_: "/",
		".": "="
	};
	function S(t) {
		return k[t] || "";
	}
	function L(t) {
		if (!T) return E(t);
		t = b.test(t) ? t.replace(b, S) : t, t = atob(t);
		var e = new Uint8Array(t.length);
		for (let r = 0; r < t.length; r++) e[r] = t.charCodeAt(r);
		return e;
	}
	function x(t) {
		return w && null != t && t instanceof Uint8Array;
	}
	var R = {};
	function I(t) {
		O(R);
		var e = t.h;
		return null == (e = null == e || x(e) ? e : "string" == typeof e ? L(e) : null) ? e : t.h = e;
	}
	var F;
	var C = class {
		i() {
			return new Uint8Array(I(this) || 0);
		}
		constructor(t, e) {
			if (O(e), this.h = t, null != t && 0 === t.length) throw Error("ByteString should be constructed with non-empty values");
		}
	};
	function N() {
		return F ||= new C(null, R);
	}
	function O(t) {
		if (t !== R) throw Error("illegal external caller");
	}
	function M(t, e) {
		t.__closure__error__context__984382 || (t.__closure__error__context__984382 = {}), t.__closure__error__context__984382.severity = e;
	}
	var D = void 0;
	function P(t) {
		return M(t = Error(t), "warning"), t;
	}
	function $(e, r) {
		if (null != e) {
			var n = D ??= {}, i = n[e] || 0;
			i >= r || (n[e] = i + 1, M(e = Error(), "incident"), function(e) {
				t.setTimeout(() => {
					throw e;
				}, 0);
			}(e));
		}
	}
	function U() {
		return "function" == typeof BigInt;
	}
	var B = "function" == typeof Symbol && "symbol" == typeof Symbol();
	function j(t, e, r = !1) {
		return "function" == typeof Symbol && "symbol" == typeof Symbol() ? r && Symbol.for && t ? Symbol.for(t) : null != t ? Symbol(t) : Symbol() : e;
	}
	var G;
	var V = j("jas", void 0, !0);
	var H = j(void 0, "0di");
	var K = j(void 0, "1oa");
	var X = j(void 0, Symbol());
	var W = j(void 0, "0ub");
	var Y = j(void 0, "0ubs");
	var z = j(void 0, "0ubsb");
	var q = j(void 0, "0actk");
	var J = j("m_m", "ib", !0);
	var Z = { Ua: {
		value: 0,
		configurable: !0,
		writable: !0,
		enumerable: !1
	} };
	var Q = Object.defineProperties;
	var tt = B ? V : "Ua";
	var et = [];
	function rt(t, e) {
		B || tt in t || Q(t, Z), t[tt] |= e;
	}
	function nt(t, e) {
		B || tt in t || Q(t, Z), t[tt] = e;
	}
	function it(t) {
		return rt(t, 34), t;
	}
	function st(t) {
		return rt(t, 8192), t;
	}
	function ot(t, e) {
		return 2 & e && (t |= 2), 1 | t;
	}
	nt(et, 7), G = Object.freeze(et);
	var at = {};
	function ht(t) {
		return null != t && t[J] === at;
	}
	function ut(t, e) {
		return void 0 === e ? t.i !== ct && !!(2 & t.B[tt]) : !!(2 & e) && t.i !== ct;
	}
	var ct = {};
	function lt(t, e) {
		if (null != t) {
			if ("string" == typeof t) t = t ? new C(t, R) : N();
			else if (!(t instanceof C)) if (x(t)) t = t.length ? new C(new Uint8Array(t), R) : N();
			else {
				if (!e) throw Error();
				t = void 0;
			}
		}
		return t;
	}
	var dt = class {
		constructor(t, e, r) {
			this.h = t, this.i = e, this.l = r;
		}
		next() {
			var t = this.h.next();
			return t.done || (t.value = this.i.call(this.l, t.value)), t;
		}
		[Symbol.iterator]() {
			return this;
		}
	};
	function ft(t, e, r) {
		var n, i = 128 & e ? 0 : -1, s = t.length;
		(n = !!s) && (n = null != (n = t[s - 1]) && "object" == typeof n && n.constructor === Object);
		var o = s + (n ? -1 : 0);
		for (e = 128 & e ? 1 : 0; e < o; e++) r(e - i, t[e]);
		if (n) {
			t = t[s - 1];
			for (let e in t) !isNaN(e) && r(+e, t[e]);
		}
	}
	Object.freeze({});
	var pt = {};
	function mt(t) {
		return 128 & t ? pt : void 0;
	}
	function gt(t) {
		return t.gb = !0, t;
	}
	var vt = gt((t) => "number" == typeof t);
	var _t = gt((t) => "string" == typeof t);
	var yt = gt((t) => "boolean" == typeof t);
	var Et = "function" == typeof t.BigInt && "bigint" == typeof t.BigInt(0);
	function At(t) {
		var e = t;
		if (_t(e)) {
			if (!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(e)) throw Error(String(e));
		} else if (vt(e) && !Number.isSafeInteger(e)) throw Error(String(e));
		return Et ? BigInt(t) : t = yt(t) ? t ? "1" : "0" : _t(t) ? t.trim() || "0" : String(t);
	}
	var wt = gt((t) => Et ? t >= bt && t <= St : "-" === t[0] ? Lt(t, Tt) : Lt(t, kt));
	var Tt = Number.MIN_SAFE_INTEGER.toString();
	var bt = Et ? BigInt(Number.MIN_SAFE_INTEGER) : void 0;
	var kt = Number.MAX_SAFE_INTEGER.toString();
	var St = Et ? BigInt(Number.MAX_SAFE_INTEGER) : void 0;
	function Lt(t, e) {
		if (t.length > e.length) return !1;
		if (t.length < e.length || t === e) return !0;
		for (let r = 0; r < t.length; r++) {
			let n = t[r], i = e[r];
			if (n > i) return !1;
			if (n < i) return !0;
		}
	}
	var xt;
	var Rt = "function" == typeof Uint8Array.prototype.slice;
	function It(t, e, r) {
		var n = t < 0;
		n && (t = 0 - t);
		var i = t >>> 0;
		return t = (t - i) / 4294967296 >>> 0, n ? Bt(i, t, e, r) : e.call(r, i, t);
	}
	function Ft(t) {
		var e = xt ||= /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(8));
		return e.setFloat32(0, +t, !0), e.getUint32(0, !0);
	}
	function Ct(t, e) {
		var r = 4294967296 * e + (t >>> 0);
		return Number.isSafeInteger(r) ? r : Dt(t, e);
	}
	function Nt(t, e) {
		return At(U() ? BigInt.asUintN(64, (BigInt(e >>> 0) << BigInt(32)) + BigInt(t >>> 0)) : Dt(t, e));
	}
	function Ot(t, e) {
		var r = 0x80000000 & e;
		return r && (e = ~e >>> 0, 0 == (t = 1 + ~t >>> 0) && (e = e + 1 >>> 0)), "number" == typeof (t = Ct(t, e)) ? r ? -t : t : r ? "-" + t : t;
	}
	function Mt(t, e) {
		return U() ? At(BigInt.asIntN(64, (BigInt.asUintN(32, BigInt(e)) << BigInt(32)) + BigInt.asUintN(32, BigInt(t)))) : At($t(t, e));
	}
	function Dt(t, e) {
		if (t >>>= 0, (e >>>= 0) <= 2097151) var r = "" + (4294967296 * e + t);
		else U() ? r = "" + (BigInt(e) << BigInt(32) | BigInt(t)) : (t = (0xffffff & t) + 6777216 * (r = 0xffffff & (t >>> 24 | e << 8)) + 6710656 * (e = e >> 16 & 65535), r += 8147497 * e, e *= 2, t >= 1e7 && (r += t / 1e7 >>> 0, t %= 1e7), r >= 1e7 && (e += r / 1e7 >>> 0, r %= 1e7), r = e + Pt(r) + Pt(t));
		return r;
	}
	function Pt(t) {
		return t = String(t), "0000000".slice(t.length) + t;
	}
	function $t(t, e) {
		return 0x80000000 & e ? U() ? "" + (BigInt(0 | e) << BigInt(32) | BigInt(t >>> 0)) : "-" + Bt(t, e, Dt) : Dt(t, e);
	}
	function Ut(t, e, r) {
		if (t.length < 16) return It(Number(t), e, r);
		if (U()) return t = BigInt(t), e.call(r, Number(t & BigInt(0xffffffff)) >>> 0, Number(t >> BigInt(32) & BigInt(0xffffffff)));
		var n = +("-" === t[0]), i = 0, s = 0, o = t.length;
		for (let e = 0 + n, r = (o - n) % 6 + n; r <= o; e = r, r += 6) s *= 1e6, (i = 1e6 * i + Number(t.slice(e, r))) >= 4294967296 && (s += Math.trunc(i / 4294967296), i >>>= 0), s >>>= 0;
		return n ? Bt(i, s, e, r) : e.call(r, i, s);
	}
	function Bt(t, e, r, n) {
		return e = ~e, t ? t = 1 + ~t : e += 1, r.call(n, t >>> 0, e >>> 0);
	}
	function jt(t) {
		return Array.prototype.slice.call(t);
	}
	var Gt = "function" == typeof BigInt ? BigInt.asIntN : void 0;
	var Vt = "function" == typeof BigInt ? BigInt.asUintN : void 0;
	var Ht = Number.isSafeInteger;
	var Kt = Number.isFinite;
	var Xt = Math.trunc;
	var Wt = At(0);
	function Yt(t) {
		if ("number" != typeof t) throw Error(`Value of float/double field must be a number, found ${typeof t}: ${t}`);
		return t;
	}
	function zt(t) {
		return null == t || "number" == typeof t ? t : "NaN" === t || "Infinity" === t || "-Infinity" === t ? Number(t) : void 0;
	}
	function qt(t) {
		if ("boolean" != typeof t) {
			var e = typeof t;
			throw Error(`Expected boolean but got ${"object" != e ? e : t ? Array.isArray(t) ? "array" : e : "null"}: ${t}`);
		}
		return t;
	}
	var Jt = /^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;
	function Zt(t) {
		switch (typeof t) {
			case "bigint": return !0;
			case "number": return Kt(t);
			case "string": return Jt.test(t);
			default: return !1;
		}
	}
	function Qt(t) {
		if (null != t) {
			if (!Kt(t)) throw P("enum");
			t |= 0;
		}
		return t;
	}
	function te(t) {
		if (null == t) return t;
		if ("string" == typeof t && t) t = +t;
		else if ("number" != typeof t) return;
		return Kt(t) ? 0 | t : void 0;
	}
	function ee(t) {
		if (null == t) return t;
		if ("string" == typeof t && t) t = +t;
		else if ("number" != typeof t) return;
		return Kt(t) ? t >>> 0 : void 0;
	}
	function re(t, e) {
		if (e ??= 1024, !Zt(t)) throw P("int64");
		var r = typeof t;
		switch (e) {
			case 512: switch (r) {
				case "string": return ae(t);
				case "bigint": return String(Gt(64, t));
				default: return oe(t);
			}
			case 1024: switch (r) {
				case "string": return he(t);
				case "bigint": return At(Gt(64, t));
				default: return At(Ht(t) ? t : oe(t));
			}
			case 0: switch (r) {
				case "string": return ae(t);
				case "bigint": return At(Gt(64, t));
				default: return se(t);
			}
			default: return function(t, e = `unexpected value ${t}!`) {
				throw Error(e);
			}(e, "Unknown format requested type for int64");
		}
	}
	function ne(t) {
		if ("-" === t[0]) return !1;
		var e = t.length;
		return e < 20 || 20 === e && t <= "18446744073709551615";
	}
	function ie(t) {
		var e = t.length;
		return "-" === t[0] ? e < 20 || 20 === e && t <= "-9223372036854775808" : e < 19 || 19 === e && t <= "9223372036854775807";
	}
	function se(t) {
		return t = Xt(t), Ht(t) ? t : It(t, Ot);
	}
	function oe(t) {
		return t = Xt(t), Ht(t) ? String(t) : It(t, $t);
	}
	function ae(t) {
		var e = Xt(Number(t));
		return Ht(e) ? String(e) : (-1 !== (e = t.indexOf(".")) && (t = t.substring(0, e)), ie(t) ? t : Ut(t, $t));
	}
	function he(t) {
		var e = Xt(Number(t));
		return Ht(e) ? At(e) : (-1 !== (e = t.indexOf(".")) && (t = t.substring(0, e)), U() ? At(Gt(64, BigInt(t))) : At(ie(t) ? t : Ut(t, $t)));
	}
	function ue(t) {
		var e = typeof t;
		return null == t ? t : "bigint" === e ? At(Gt(64, t)) : Zt(t) ? "string" === e ? he(t) : At(Ht(t) ? t : oe(t)) : void 0;
	}
	function ce(t) {
		if (null == t) return t;
		var e = typeof t;
		if ("bigint" === e) return At(Gt(64, t));
		if (Zt(t)) {
			if ("string" === e) return ae(t);
			if ("number" === e) return se(t);
		}
	}
	function le(t) {
		if (null == t) return t;
		var e = typeof t;
		if ("bigint" === e) return At(Vt(64, t));
		if (Zt(t)) {
			if ("string" === e) return e = Xt(Number(t)), Ht(e) && e >= 0 ? t = String(e) : (-1 !== (e = t.indexOf(".")) && (t = t.substring(0, e)), t = ne(t) ? t : Ut(t, Dt)), t;
			if ("number" === e) return function(t) {
				return (t = Xt(t)) >= 0 && Ht(t) ? t : It(t, Ct);
			}(t);
		}
	}
	function de(t) {
		if (null == t || "string" == typeof t || t instanceof C) return t;
	}
	function fe(t) {
		if ("string" != typeof t) throw Error();
		return t;
	}
	function pe(t) {
		if (null != t && "string" != typeof t) throw Error();
		return t;
	}
	function me(t) {
		return null == t || "string" == typeof t ? t : void 0;
	}
	function ge(t, e, r, n) {
		return ht(t) ? t : Array.isArray(t) ? ((n = (r = 0 | t[tt]) | 32 & n | 2 & n) !== r && nt(t, n), new e(t)) : (r ? 2 & n ? ((t = e[H]) || (it((t = new e()).B), t = e[H] = t), e = t) : e = new e() : e = void 0, e);
	}
	function ve(t, e, r) {
		return e ? re(t, 1024) : ue(t) ?? (r ? Wt : void 0);
	}
	function _e(t) {
		return t;
	}
	var ye = {};
	var Ee = function() {
		try {
			return v(new class extends Map {
				constructor() {
					super();
				}
			}()), !1;
		} catch {
			return !0;
		}
	}();
	var Ae = class {
		constructor() {
			this.h = /* @__PURE__ */ new Map();
		}
		get(t) {
			return this.h.get(t);
		}
		set(t, e) {
			return this.h.set(t, e), this.size = this.h.size, this;
		}
		delete(t) {
			return t = this.h.delete(t), this.size = this.h.size, t;
		}
		clear() {
			this.h.clear(), this.size = this.h.size;
		}
		has(t) {
			return this.h.has(t);
		}
		entries() {
			return this.h.entries();
		}
		keys() {
			return this.h.keys();
		}
		values() {
			return this.h.values();
		}
		forEach(t, e) {
			return this.h.forEach(t, e);
		}
		[Symbol.iterator]() {
			return this.entries();
		}
	};
	var we = Ee ? (Object.setPrototypeOf(Ae.prototype, Map.prototype), Object.defineProperties(Ae.prototype, { size: {
		value: 0,
		configurable: !0,
		enumerable: !0,
		writable: !0
	} }), Ae) : class extends Map {
		constructor() {
			super();
		}
	};
	function Te(t) {
		return t;
	}
	function be(t) {
		if (2 & t.N) throw Error("Cannot mutate an immutable Map");
	}
	var ke;
	var Se = class extends we {
		constructor(t, e, r = Te, n = Te) {
			super(), this.N = 0 | t[tt], this.O = e, this.ca = r, this.ma = this.O ? Le : n;
			for (let i = 0; i < t.length; i++) {
				let s = t[i], o = r(s[0], !1, !0), a = s[1];
				e ? void 0 === a && (a = null) : a = n(s[1], !1, !0, void 0, void 0, this.N), super.set(o, a);
			}
		}
		fa(t) {
			return st(Array.from(super.entries(), t));
		}
		clear() {
			be(this), super.clear();
		}
		delete(t) {
			return be(this), super.delete(this.ca(t, !0, !1));
		}
		entries() {
			if (this.O) {
				var t = super.keys();
				t = new dt(t, xe, this);
			} else t = super.entries();
			return t;
		}
		values() {
			if (this.O) {
				var t = super.keys();
				t = new dt(t, Se.prototype.get, this);
			} else t = super.values();
			return t;
		}
		forEach(t, e) {
			this.O ? super.forEach((r, n, i) => {
				t.call(e, i.get(n), n, i);
			}) : super.forEach(t, e);
		}
		set(t, e) {
			return be(this), null == (t = this.ca(t, !0, !1)) ? this : null == e ? (super.delete(t), this) : super.set(t, this.ma(e, !0, !0, this.O, !1, this.N));
		}
		eb(t) {
			var e = this.ca(t[0], !1, !0);
			t = t[1], t = this.O ? void 0 === t ? null : t : this.ma(t, !1, !0, void 0, !1, this.N), super.set(e, t);
		}
		has(t) {
			return super.has(this.ca(t, !1, !1));
		}
		get(t) {
			t = this.ca(t, !1, !1);
			var e = super.get(t);
			if (void 0 !== e) {
				var r = this.O;
				return r ? ((r = this.ma(e, !1, !0, r, this.Ea, this.N)) !== e && super.set(t, r), r) : e;
			}
		}
		[Symbol.iterator]() {
			return this.entries();
		}
	};
	function Le(t, e, r, n, i, s) {
		return t = ge(t, n, r, s), i && (t = Ye(t)), t;
	}
	function xe(t) {
		return [t, this.get(t)];
	}
	function Re() {
		return ke ||= new Se(it([]), void 0, void 0, void 0, ye);
	}
	function Ie(t) {
		return X ? t[X] : void 0;
	}
	function Fe(t, e) {
		for (let r in t) !isNaN(r) && e(t, +r, t[r]);
	}
	Se.prototype.toJSON = void 0;
	var Ne;
	var Oe;
	var Me = class {};
	function De(t, e) {
		e < 100 || $(Y, 1);
	}
	function Pe(t, e, r, n) {
		var i = void 0 !== n;
		n = !!n;
		var s, o = X;
		!i && B && o && (s = t[o]) && Fe(s, De), o = [];
		var a = t.length;
		s = 0xffffffff;
		var h = !1, u = !!(64 & e), c = u ? 128 & e ? 0 : -1 : void 0;
		if (!(1 & e)) {
			var l = a && t[a - 1];
			null != l && "object" == typeof l && l.constructor === Object ? s = --a : l = void 0, !u || 128 & e || i || (h = !0, s = _e(s - c, c, t, l, void 0) + c);
		}
		e = void 0;
		for (var d = 0; d < a; d++) {
			let i = t[d];
			if (null != i && null != (i = r(i, n))) if (u && d >= s) {
				let t = d - c;
				(e ??= {})[t] = i;
			} else o[d] = i;
		}
		if (l) for (let t in l) {
			if (null == (a = l[t]) || null == (a = r(a, n))) continue;
			let i;
			d = +t, u && !Number.isNaN(d) && (i = d + c) < s ? o[i] = a : (e ??= {})[t] = a;
		}
		return e && (h ? o.push(e) : o[s] = e), i && (r = X) && (t = Ie(t)) && t instanceof Me && (o[r] = function(t) {
			var e = new Me();
			return Fe(t, (t, r, n) => {
				e[r] = jt(n);
			}), e.h = t.h, e;
		}(t)), o;
	}
	function $e(t) {
		return t[0] = Ue(t[0]), t[1] = Ue(t[1]), t;
	}
	function Ue(t) {
		switch (typeof t) {
			case "number": return Number.isFinite(t) ? t : "" + t;
			case "bigint": return wt(t) ? Number(t) : "" + t;
			case "boolean": return t ? 1 : 0;
			case "object":
				if (Array.isArray(t)) {
					var e = 0 | t[tt];
					return 0 === t.length && 1 & e ? void 0 : Pe(t, e, Ue);
				}
				if (ht(t)) return Be(t);
				if (t instanceof C) {
					if (null == (e = t.h)) t = "";
					else if ("string" == typeof e) t = e;
					else {
						if (T) {
							for (var r = "", n = 0, i = e.length - 10240; n < i;) r += String.fromCharCode.apply(null, e.subarray(n, n += 10240));
							r += String.fromCharCode.apply(null, n ? e.subarray(n) : e), e = btoa(r);
						} else {
							void 0 === r && (r = 0), A(), r = _[r], n = Array(Math.floor(e.length / 3)), i = r[64] || "";
							let t = 0, u = 0;
							for (; t < e.length - 2; t += 3) {
								var s = e[t], o = e[t + 1], a = e[t + 2], h = r[s >> 2];
								s = r[(3 & s) << 4 | o >> 4], o = r[(15 & o) << 2 | a >> 6], a = r[63 & a], n[u++] = h + s + o + a;
							}
							switch (h = 0, a = i, e.length - t) {
								case 2: a = r[(15 & (h = e[t + 1])) << 2] || i;
								case 1: e = e[t], n[u] = r[e >> 2] + r[(3 & e) << 4 | h >> 4] + a + i;
							}
							e = n.join("");
						}
						t = t.h = e;
					}
					return t;
				}
				return t instanceof Se ? t = 0 !== t.size ? t.fa($e) : void 0 : void 0;
		}
		return t;
	}
	function Be(t) {
		return Pe(t = t.B, 0 | t[tt], Ue);
	}
	function je(t, e) {
		return Ge(t, e[0], e[1]);
	}
	function Ge(t, e, r, n = 0) {
		if (null == t) {
			var i = 32;
			r ? (t = [r], i |= 128) : t = [], e && (i = -0xffc001 & i | (1023 & e) << 14);
		} else {
			if (!Array.isArray(t)) throw Error("narr");
			if (i = 0 | t[tt], o && 1 & i) throw Error("rfarr");
			if (2048 & i && !(2 & i) && function() {
				if (o) throw Error("carr");
				$(q, 5);
			}(), 256 & i) throw Error("farr");
			if (64 & i) return (i | n) !== i && nt(t, i | n), t;
			if (r && (i |= 128, r !== t[0])) throw Error("mid");
			t: {
				i |= 64;
				var s = (r = t).length;
				if (s) {
					var a = s - 1;
					let t = r[a];
					if (null != t && "object" == typeof t && t.constructor === Object) {
						if ((a -= e = 128 & i ? 0 : -1) >= 1024) throw Error("pvtlmt");
						for (var h in t) (s = +h) < a && (r[s + e] = t[h], delete t[h]);
						i = -0xffc001 & i | (1023 & a) << 14;
						break t;
					}
				}
				if (e) {
					if ((h = Math.max(e, s - (128 & i ? 0 : -1))) > 1024) throw Error("spvt");
					i = -0xffc001 & i | (1023 & h) << 14;
				}
			}
		}
		return nt(t, 64 | i | n), t;
	}
	function Ve(t, e) {
		if ("object" != typeof t) return t;
		if (Array.isArray(t)) {
			var r = 0 | t[tt];
			return 0 === t.length && 1 & r ? void 0 : He(t, r, e);
		}
		if (ht(t)) return Xe(t);
		if (t instanceof Se) {
			if (2 & (e = t.N)) return t;
			if (!t.size) return;
			if (r = it(t.fa()), t.O) for (t = 0; t < r.length; t++) {
				let n = r[t], i = n[1];
				i = null == i || "object" != typeof i ? void 0 : ht(i) ? Xe(i) : Array.isArray(i) ? He(i, 0 | i[tt], !!(32 & e)) : void 0, n[1] = i;
			}
			return r;
		}
		return t instanceof C ? t : void 0;
	}
	function He(t, e, r) {
		return 2 & e || (!r || 4096 & e || 16 & e ? t = We(t, e, !1, r && !(16 & e)) : (rt(t, 34), 4 & e && Object.freeze(t))), t;
	}
	function Ke(t, e, r) {
		return t = new t.constructor(e), r && (t.i = ct), t.o = ct, t;
	}
	function Xe(t) {
		var e = t.B, r = 0 | e[tt];
		return ut(t, r) ? t : Ze(t, e, r) ? Ke(t, e) : We(e, r);
	}
	function We(t, e, r, n) {
		return n ??= !!(34 & e), t = Pe(t, e, Ve, n), n = 32, r && (n |= 2), nt(t, e = 0xffe0c1 & e | n), t;
	}
	function Ye(t) {
		var e = t.B, r = 0 | e[tt];
		return ut(t, r) ? Ze(t, e, r) ? Ke(t, e, !0) : new t.constructor(We(e, r, !1)) : t;
	}
	function ze(t) {
		if (t.i !== ct) return !1;
		var e = t.B;
		return rt(e = We(e, 0 | e[tt]), 2048), t.B = e, t.i = void 0, t.o = void 0, !0;
	}
	function qe(t) {
		if (!ze(t) && ut(t, 0 | t.B[tt])) throw Error();
	}
	function Je(t, e) {
		void 0 === e && (e = 0 | t[tt]), 32 & e && !(4096 & e) && nt(t, 4096 | e);
	}
	function Ze(t, e, r) {
		return !!(2 & r) || !(!(32 & r) || 4096 & r) && (nt(e, 2 | r), t.i = ct, !0);
	}
	var Qe = At(0);
	var tr = {};
	function er(t, e, r, n) {
		if (null !== (e = rr(t.B, e, void 0, n)) || r && t.o !== ct) return e;
	}
	function rr(t, e, r, n) {
		if (-1 === e) return null;
		var i = e + (r ? 0 : -1), s = t.length - 1;
		if (!(s < 1 + (r ? 0 : -1))) {
			if (i >= s) {
				var o = t[s];
				if (null != o && "object" == typeof o && o.constructor === Object) {
					r = o[e];
					var a = !0;
				} else {
					if (i !== s) return;
					r = o;
				}
			} else r = t[i];
			if (n && null != r) {
				if (null == (n = n(r))) return n;
				if (!Object.is(n, r)) return a ? o[e] = n : t[i] = n, n;
			}
			return r;
		}
	}
	function nr(t, e, r, n) {
		qe(t);
		var i = t.B;
		return ir(i, 0 | i[tt], e, r, n), t;
	}
	function ir(t, e, r, n, i) {
		var s = r + (i ? 0 : -1), o = t.length - 1;
		if (o >= 1 + (i ? 0 : -1) && s >= o) {
			let i = t[o];
			if (null != i && "object" == typeof i && i.constructor === Object) return i[r] = n, e;
		}
		return s <= o ? (t[s] = n, e) : (void 0 !== n && (r >= (o = (e ??= 0 | t[tt]) >> 14 & 1023 || 536870912) ? null != n && (t[o + (i ? 0 : -1)] = { [r]: n }) : t[s] = n), e);
	}
	function sr(t, e) {
		return ht(t = rr(t.B, e)) || Array.isArray(t);
	}
	function or(t, e, r) {
		return sr(t, e = mr(t, r) === e ? e : -1);
	}
	function ar(t, e, r, n, i) {
		var s = t.B, o = 0 | s[tt];
		n = n && 4 !== n ? 1 !== n && (t ? ut(t, o) : 2 & o) ? 1 : n : 4, i = !!i || 3 === n, 2 === n && ze(t) && (o = 0 | (s = t.B)[tt]);
		var a = (t = ur(s, e)) === G ? 7 : 0 | t[tt], h = ot(a, o), u = !(4 & h);
		if (u) {
			let e = 0, n = 0;
			for (; e < t.length; e++) {
				let i = r(t[e]);
				null != i && (t[n++] = i);
			}
			n < e && (t.length = n), r = -513 & h | 4, h = r &= -1025, h &= -4097;
		}
		return h !== a && (nt(t, h), 2 & h && Object.freeze(t)), hr(t, h, s, o, e, n, u, i);
	}
	function hr(t, e, r, n, i, s, o, a) {
		var h = e, u = cr(e);
		return u && 2 === s && (t = jt(t), h = 0, e = xr(e, n), n = ir(r, n, i, t), u = !1), u || (1 === s || 4 === s && (2 & e || !(16 & e) && 32 & n) ? ((e |= !t.length || o && !(4096 & e) || 32 & n && !(4096 & e || 16 & e) ? 2 : 256) !== h && nt(t, e), Object.freeze(t)) : (a || (e |= 16), e !== h && nt(t, e))), 2 & e || !(4096 & e || 16 & e) || Je(r, n), t;
	}
	function ur(t, e, r) {
		return t = rr(t, e, r), Array.isArray(t) ? t : G;
	}
	function cr(t) {
		return !!(2 & t) && !!(4 & t) || !!(256 & t);
	}
	function lr(t) {
		return lt(t, !0);
	}
	function dr(t) {
		t = jt(t);
		for (let e = 0; e < t.length; e++) {
			let r = t[e] = jt(t[e]);
			Array.isArray(r[1]) && (r[1] = it(r[1]));
		}
		return st(t);
	}
	function fr(t, e, r, n) {
		qe(t), ir(t = t.B, 0 | t[tt], e, ("0" === n ? 0 === Number(r) : r === n) ? void 0 : r);
	}
	function pr(t, e, r) {
		if (2 & e) throw Error();
		var n = mt(e), i = ur(t, r, n), s = i === G ? 7 : 0 | i[tt], o = ot(s, e);
		return (2 & o || cr(o) || 16 & o) && (o === s || cr(o) || nt(i, o), i = jt(i), s = 0, o = xr(o, e), ir(t, e, r, i, n)), (o &= -13) !== s && nt(i, o), i;
	}
	function mr(t, e) {
		return _r(gr(t = t.B), t, void 0, e);
	}
	function gr(t) {
		if (B) return t[K] ?? (t[K] = /* @__PURE__ */ new Map());
		if (K in t) return t[K];
		var e = /* @__PURE__ */ new Map();
		return Object.defineProperty(t, K, { value: e }), e;
	}
	function vr(t, e, r, n, i) {
		var s = gr(t), o = _r(s, t, e, r, i);
		return o !== n && (o && (e = ir(t, e, o, void 0, i)), s.set(r, n)), e;
	}
	function _r(t, e, r, n, i) {
		var s = t.get(n);
		if (null != s) return s;
		s = 0;
		for (let t = 0; t < n.length; t++) {
			let o = n[t];
			null != rr(e, o, i) && (0 !== s && (r = ir(e, r, s, void 0, i)), s = o);
		}
		return t.set(n, s), s;
	}
	function yr(t, e, r) {
		var n = 0 | t[tt], i = mt(n), s = rr(t, r, i);
		if (ht(s)) {
			if (!ut(s)) return ze(s), s.B;
			var o = s.B;
		} else Array.isArray(s) && (o = s, 2 & n && it(o));
		if (o) {
			let t = 0 | o[tt];
			2 & t && (o = We(o, t));
		}
		return (o = je(o, e)) !== s && ir(t, n, r, o, i), o;
	}
	function Er(t, e, r, n, i) {
		var s = !1;
		if (n = function(t, e, r, n) {
			return rr(t, e, r, n);
		}(t, n, i, (t) => {
			var n = ge(t, r, !1, e);
			return s = n !== t && null != n, n;
		}), null != n) return s && !ut(n) && Je(t, e), n;
	}
	function Ar(t, e, r, n) {
		var i = t.B, s = 0 | i[tt];
		if (null == (e = Er(i, s, e, r, n))) return e;
		if (!ut(t, s = 0 | i[tt])) {
			let o = Ye(e);
			o !== e && (ze(t) && (s = 0 | (i = t.B)[tt]), Je(i, s = ir(i, s, r, e = o, n)));
		}
		return e;
	}
	function wr(t, e, r, n, i, s, o, a) {
		s = s && 4 !== s ? 1 !== s && (t ? ut(t, r) : 2 & r) ? 1 : s : 4, o = !!o || 3 === s;
		var h = !!a && !(t ? ut(t, r) : 2 & r);
		(2 === s || h) && t && ze(t) && (r = 0 | (e = t.B)[tt]);
		var u = (t = ur(e, i)) === G ? 7 : 0 | t[tt], c = ot(u, r);
		if (a = !(4 & c)) {
			var l = t, d = r;
			let e = !!(2 & c);
			e && (d |= 2);
			let i = !e, s = !0, o = 0, a = 0;
			for (; o < l.length; o++) {
				let t = ge(l[o], n, !1, d);
				if (t instanceof n) {
					if (!e) {
						let e = ut(t);
						i &&= !e, s &&= e;
					}
					l[a++] = t;
				}
			}
			a < o && (l.length = a), c |= 4, c = s ? -4097 & c : 4096 | c, c = i ? 8 | c : -9 & c;
		}
		if (c !== u && (nt(t, c), 2 & c && Object.freeze(t)), h && !(8 & c || !t.length && (1 === s || 4 === s && (2 & c || !(16 & c) && 32 & r)))) {
			for (cr(c) && (t = jt(t), c = xr(c, r), r = ir(e, r, i, t)), n = t, h = c, u = 0; u < n.length; u++) (l = n[u]) !== (c = Ye(l)) && (n[u] = c);
			h |= 8, nt(t, c = h = n.length ? 4096 | h : -4097 & h);
		}
		return hr(t, c, e, r, i, s, a, o);
	}
	function Tr(t, e, r) {
		var n = t.B;
		return wr(t, n, 0 | n[tt], e, r, void 0, !1, !0);
	}
	function br(t) {
		return t ??= void 0, t;
	}
	function kr(t, e, r, n, i) {
		return nr(t, r, n = br(n), i), n && !ut(n) && Je(t.B), t;
	}
	function Sr(t, e, r, n) {
		t: {
			var i = n = br(n);
			qe(t);
			let s = t.B, o = 0 | s[tt];
			if (null == i) {
				let t = gr(s);
				if (_r(t, s, o, r) !== e) break t;
				t.set(r, 0);
			} else o = vr(s, o, r, e);
			ir(s, o, e, i);
		}
		return n && !ut(n) && Je(t.B), t;
	}
	function Lr(t, e, r) {
		qe(t);
		var n = t.B, i = 0 | n[tt];
		if (null == r) ir(n, i, e);
		else {
			var s = r === G ? 7 : 0 | r[tt], o = s, a = cr(s), h = a || Object.isFrozen(r), u = !0, c = !0;
			for (let t = 0; t < r.length; t++) {
				var l = r[t];
				a || (l = ut(l), u &&= !l, c &&= l);
			}
			a || (s = u ? 13 : 5, s = c ? -4097 & s : 4096 | s), h && s === o || (r = jt(r), o = 0, s = xr(s, i)), s !== o && nt(r, s), i = ir(n, i, e, r), 2 & s || !(4096 & s || 16 & s) || Je(n, i);
		}
		return t;
	}
	function xr(t, e) {
		return -273 & (2 & e ? 2 | t : -3 & t);
	}
	function Rr(t, e, r, n) {
		qe(t);
		var i = t.B;
		t = wr(t, i, 0 | i[tt], r, e, 2, !0), n = null != n ? n : new r(), t.push(n), e = r = t === G ? 7 : 0 | t[tt], (n = ut(n)) ? (r &= -9, 1 === t.length && (r &= -4097)) : r |= 4096, r !== e && nt(t, r), n || Je(i);
	}
	function Ir(t, e, r) {
		return te(er(t, e, r));
	}
	function Fr(t, e) {
		return er(t, e, void 0, zt) ?? 0;
	}
	function Cr(t, e, r, n) {
		return Ar(t, e, r = mr(t, n) === r ? r : -1, void 0);
	}
	function Nr(t, e) {
		fr(t, 3, null == e ? e : qt(e), !1);
	}
	function Or(t, e, r) {
		if (null != r) {
			if ("number" != typeof r) throw P("int32");
			if (!Kt(r)) throw P("int32");
			r |= 0;
		}
		nr(t, e, r);
	}
	function Mr(t, e, r) {
		return nr(t, e, null == r ? r : re(r));
	}
	function Dr(t, e, r) {
		return nr(t, e, null == r ? r : function(t) {
			if (!Zt(t)) throw P("uint64");
			switch (typeof t) {
				case "string":
					var e = Xt(Number(t));
					return Ht(e) && e >= 0 ? t = At(e) : (-1 !== (e = t.indexOf(".")) && (t = t.substring(0, e)), t = U() ? At(Vt(64, BigInt(t))) : At(ne(t) ? t : Ut(t, Dt))), t;
				case "bigint": return At(Vt(64, t));
				default: return t >= 0 && Ht(t) || (t = (t = Xt(t)) >= 0 && Ht(t) ? String(t) : It(t, Dt)), At(t);
			}
		}(r));
	}
	function Pr(t, e, r) {
		nr(t, e, null == r ? r : Yt(r));
	}
	function $r(t, e, r) {
		fr(t, e, null == r ? r : Yt(r), 0);
	}
	function Ur(t, e, r) {
		fr(t, e, pe(r), "");
	}
	function Br(t, e, r) {
		{
			qe(t);
			let o = t.B, a = 0 | o[tt];
			if (null == r) ir(o, a, e);
			else {
				var n = t = r === G ? 7 : 0 | r[tt], i = cr(t), s = i || Object.isFrozen(r);
				for (i || (t = 0), s || (r = jt(r), n = 0, t = xr(t, a), s = !1), t |= 5, t |= (4 & t ? 512 & t ? 512 : 1024 & t ? 1024 : 0 : void 0) ?? 1024, i = 0; i < r.length; i++) {
					let e = r[i], o = fe(e);
					Object.is(e, o) || (s && (r = jt(r), n = 0, t = xr(t, a), s = !1), r[i] = o);
				}
				t !== n && (s && (r = jt(r), t = xr(t, a)), nt(r, t)), ir(o, a, e, r);
			}
		}
	}
	function jr(t, e, r) {
		qe(t), ar(t, e, me, 2, !0).push(fe(r));
	}
	var Gr = class {
		constructor(t, e, r) {
			if (this.buffer = t, r && !e) throw Error();
			this.h = e;
		}
	};
	function Vr(t, e) {
		if ("string" == typeof t) return new Gr(L(t), e);
		if (Array.isArray(t)) return new Gr(new Uint8Array(t), e);
		if (t.constructor === Uint8Array) return new Gr(t, !1);
		if (t.constructor === ArrayBuffer) return t = new Uint8Array(t), new Gr(t, !1);
		if (t.constructor === C) return e = I(t) || /* @__PURE__ */ new Uint8Array(0), new Gr(e, !0, t);
		if (t instanceof Uint8Array) return t = t.constructor === Uint8Array ? t : new Uint8Array(t.buffer, t.byteOffset, t.byteLength), new Gr(t, !1);
		throw Error();
	}
	function Hr(t, e) {
		var r = 0, n = 0, i = 0, s = t.i, o = t.h;
		do {
			var a = s[o++];
			r |= (127 & a) << i, i += 7;
		} while (i < 32 && 128 & a);
		if (i > 32) for (n |= (127 & a) >> 4, i = 3; i < 32 && 128 & a; i += 7) n |= (127 & (a = s[o++])) << i;
		if (Zr(t, o), !(128 & a)) return e(r >>> 0, n >>> 0);
		throw Error();
	}
	function Kr(t) {
		for (var e = 0, r = t.h, n = r + 10, i = t.i; r < n;) {
			let n = i[r++];
			if (e |= n, !(128 & n)) return Zr(t, r), !!(127 & e);
		}
		throw Error();
	}
	function Xr(t) {
		var e = t.i, r = t.h, n = e[r++], i = 127 & n;
		if (128 & n && (i |= (127 & (n = e[r++])) << 7, 128 & n && (i |= (127 & (n = e[r++])) << 14, 128 & n && (i |= (127 & (n = e[r++])) << 21, 128 & n && (i |= (n = e[r++]) << 28, 128 & n && 128 & e[r++] && 128 & e[r++] && 128 & e[r++] && 128 & e[r++] && 128 & e[r++]))))) throw Error();
		return Zr(t, r), i;
	}
	function Wr(t) {
		return Xr(t) >>> 0;
	}
	function Yr(t) {
		return Hr(t, Mt);
	}
	function zr(t) {
		var e = t.i, r = t.h, n = e[r + 0], i = e[r + 1], s = e[r + 2];
		return e = e[r + 3], Zr(t, t.h + 4), (n | i << 8 | s << 16 | e << 24) >>> 0;
	}
	function qr(t) {
		var e = zr(t);
		t = 2 * (e >> 31) + 1;
		var r = e >>> 23 & 255;
		return e &= 8388607, 255 == r ? e ? NaN : t * (1 / 0) : 0 == r ? 1401298464324817e-60 * t * e : t * Math.pow(2, r - 150) * (e + 8388608);
	}
	function Jr(t) {
		return Xr(t);
	}
	function Zr(t, e) {
		if (t.h = e, e > t.l) throw Error();
	}
	function Qr(t, e) {
		if (e < 0) throw Error();
		var r = t.h;
		if ((e = r + e) > t.l) throw Error();
		return t.h = e, r;
	}
	function tn(t, e) {
		if (0 == e) return N();
		var r = Qr(t, e);
		return t.ga && t.u ? r = t.i.subarray(r, r + e) : (t = t.i, r = r === (e = r + e) ? /* @__PURE__ */ new Uint8Array(0) : Rt ? t.slice(r, e) : new Uint8Array(t.subarray(r, e))), 0 == r.length ? N() : new C(r, R);
	}
	var en = class {
		constructor(t, e, r, n) {
			this.i = null, this.u = !1, this.h = this.l = this.o = 0, this.init(t, e, r, n);
		}
		init(t, e, r, { ga: n = !1, la: i = !1 } = {}) {
			this.ga = n, this.la = i, t && (t = Vr(t, this.la), this.i = t.buffer, this.u = t.h, this.o = e || 0, this.l = void 0 !== r ? this.o + r : this.i.length, this.h = this.o);
		}
		clear() {
			this.i = null, this.u = !1, this.h = this.l = this.o = 0, this.ga = !1;
		}
	};
	var rn = [];
	var nn = 0;
	function sn(t, e, r, n) {
		if (mn.length) {
			let i = mn.pop();
			return i.A(n), i.h.init(t, e, r, n), i;
		}
		return new pn(t, e, r, n);
	}
	function on(t) {
		t.h.clear(), t.l = -1, t.i = -1, mn.length < 100 && mn.push(t);
	}
	function an(t) {
		var e = t.h;
		if (e.h == e.l) return !1;
		t.o = t.h.h;
		var r = Wr(t.h);
		if (e = r >>> 3, !((r &= 7) >= 0 && r <= 5)) throw Error();
		if (e < 1) throw Error();
		return t.l = e, t.i = r, !0;
	}
	function hn(t) {
		try {
			switch (t.i) {
				case 0:
					0 != t.i ? hn(t) : Kr(t.h);
					break;
				case 1:
					var e = t.h;
					Zr(e, e.h + 8);
					break;
				case 2:
					if (2 != t.i) hn(t);
					else {
						var r = Wr(t.h), n = t.h;
						Zr(n, n.h + r);
					}
					break;
				case 5:
					var i = t.h;
					Zr(i, i.h + 4);
					break;
				case 3:
					un();
					let s = t.l;
					try {
						for (;;) {
							if (!an(t)) throw Error();
							if (4 == t.i) {
								if (t.l != s) throw Error();
								break;
							}
							hn(t);
						}
					} catch (t) {
						if (t instanceof RangeError) throw new SyntaxError();
						throw t;
					} finally {
						nn > 0 && nn--;
					}
					break;
				default: throw Error();
			}
		} catch (t) {
			if (t instanceof RangeError) throw new SyntaxError();
			throw t;
		}
	}
	function un() {
		if (nn >= 100) throw new SyntaxError();
		nn++;
	}
	function cn(t, e, r) {
		var n = t.h.l, i = Wr(t.h), s = (i = t.h.h + i) - n;
		if (s <= 0 && (t.h.l = i, r(e, t, void 0, void 0, void 0), s = i - t.h.h), s) throw Error();
		return t.h.h = i, t.h.l = n, e;
	}
	function ln(t) {
		var e = Wr(t.h), s = Qr(t = t.h, e);
		if (t = t.i, u) {
			var o, a = t;
			(o = i) || (o = i = new TextDecoder("utf-8", { fatal: !0 })), e = s + e, a = 0 === s && e === a.length ? a : a.subarray(s, e);
			try {
				var c = o.decode(a);
			} catch (t) {
				if (void 0 === h) {
					try {
						o.decode(new Uint8Array([128]));
					} catch (t) {}
					try {
						o.decode(new Uint8Array([97])), h = !0;
					} catch (t) {
						h = !1;
					}
				}
				throw !h && (i = void 0), t;
			}
		} else {
			e = (c = s) + e, s = [];
			let i, h = null;
			for (; c < e;) {
				var l = t[c++];
				l < 128 ? s.push(l) : l < 224 ? c >= e ? r() : (i = t[c++], l < 194 || 128 != (192 & i) ? (c--, r()) : s.push((31 & l) << 6 | 63 & i)) : l < 240 ? c >= e - 1 ? r() : (i = t[c++], 128 != (192 & i) || 224 === l && i < 160 || 237 === l && i >= 160 || 128 != (192 & (o = t[c++])) ? (c--, r()) : s.push((15 & l) << 12 | (63 & i) << 6 | 63 & o)) : l <= 244 ? c >= e - 2 ? r() : (i = t[c++], 128 != (192 & i) || i - 144 + (l << 28) >> 30 || 128 != (192 & (o = t[c++])) || 128 != (192 & (a = t[c++])) ? (c--, r()) : (l = (7 & l) << 18 | (63 & i) << 12 | (63 & o) << 6 | 63 & a, l -= 65536, s.push(55296 + (l >> 10 & 1023), 56320 + (1023 & l)))) : r(), s.length >= 8192 && (h = n(h, s), s.length = 0);
			}
			c = n(h, s);
		}
		return c;
	}
	function dn(t) {
		var e = Wr(t.h);
		return tn(t.h, e);
	}
	function fn(t, e, r) {
		var n = Wr(t.h);
		for (n = t.h.h + n; t.h.h < n;) r.push(e(t.h));
	}
	var pn = class {
		constructor(t, e, r, n) {
			if (rn.length) {
				let i = rn.pop();
				i.init(t, e, r, n), t = i;
			} else t = new en(t, e, r, n);
			this.h = t, this.o = this.h.h, this.i = this.l = -1, this.A(n);
		}
		A({ qa: t = !1 } = {}) {
			this.qa = t;
		}
	};
	var mn = [];
	function gn(t, e) {
		return new En(t, e);
	}
	function vn(t, e) {
		return new In(t, e);
	}
	function _n(t) {
		return new En(0xffffffff & t, Math.floor(t / 4294967296));
	}
	var yn;
	var En = class {
		constructor(t, e) {
			this.i = t >>> 0, this.h = e >>> 0;
		}
	};
	function An(t) {
		return new In(0xffffffff & t, Math.floor(t / 4294967296));
	}
	var wn;
	var Tn;
	var bn;
	var kn;
	var Sn;
	var Ln;
	var xn;
	var Rn;
	var In = class {
		constructor(t, e) {
			this.i = t >>> 0, this.h = e >>> 0;
		}
	};
	function Fn(t, e, r) {
		return "undefined" != typeof BigInt64Array ? (xn || (xn = /* @__PURE__ */ new BigInt64Array(1), Rn = new Uint32Array(xn.buffer), xn[0] = BigInt(1), Ln = 1 === Rn[0]), xn[0] = t, new e(Rn[t = Ln ? 0 : 1], Rn[1 - t])) : (Sn || (Tn = BigInt(Number.MIN_SAFE_INTEGER), bn = BigInt(Number.MAX_SAFE_INTEGER), kn = BigInt(0xffffffff), Sn = BigInt(32)), t >= Tn && t <= bn ? r(Number(t)) : (t = BigInt.asUintN(64, t), new e(Number(t & kn), Number(t >> Sn))));
	}
	function Cn(t, e, r) {
		for (; r > 0 || e > 127;) t.h.push(127 & e | 128), e = (e >>> 7 | r << 25) >>> 0, r >>>= 7;
		t.h.push(e);
	}
	function Nn(t, e) {
		t.h.push(e >>> 0 & 255), t.h.push(e >>> 8 & 255), t.h.push(e >>> 16 & 255), t.h.push(e >>> 24 & 255);
	}
	function On(t, e) {
		for (; e > 127;) t.h.push(127 & e | 128), e >>>= 7;
		t.h.push(e);
	}
	function Mn(t, e) {
		if (e >= 0) On(t, e);
		else {
			for (let r = 0; r < 9; r++) t.h.push(127 & e | 128), e >>= 7;
			t.h.push(1);
		}
	}
	var Dn = class {
		constructor() {
			this.h = [];
		}
		length() {
			return this.h.length;
		}
		end() {
			var t = this.h;
			return this.h = [], t;
		}
	};
	function Pn(t, e) {
		Cn(this, t, e);
	}
	function $n(t, e) {
		var r = e >> 31;
		Cn(this, (t << 1 ^ r) >>> 0, e = ((e << 1 | t >>> 31) ^ r) >>> 0);
	}
	function Un(t, e) {
		0 !== e.length && (t.l.push(e), t.i += e.length);
	}
	function Bn(t, e, r) {
		On(t.h, 8 * e + r);
	}
	function jn(t, e) {
		return Bn(t, e, 2), e = t.h.end(), Un(t, e), e.push(t.i), e;
	}
	function Gn(t, e) {
		var r = e.pop();
		for (r = t.i + t.h.length() - r; r > 127;) e.push(127 & r | 128), r >>>= 7, t.i++;
		e.push(r), t.i++;
	}
	function Vn(t, e, r) {
		if (null != r) switch (Bn(t, e, 0), typeof r) {
			case "number":
				It(r, Pn, t.h);
				break;
			case "bigint":
				e = Fn(r, In, An), Cn(t.h, e.i, e.h);
				break;
			default: e = r ? /^-?\d+$/.test(r) ? Ut(r, vn) : null : wn ||= new In(0, 0), Cn(t.h, e.i, e.h);
		}
	}
	function Hn(t, e, r) {
		Bn(t, e, 2), On(t.h, r.length), Un(t, t.h.end()), Un(t, r);
	}
	function Kn(t, e, r, n) {
		null != r && (e = jn(t, e), n(r, t), Gn(t, e));
	}
	var Xn = class {
		constructor() {
			this.l = [], this.i = 0, this.h = new Dn();
		}
	};
	function Wn() {
		var t = class {
			constructor() {
				throw Error();
			}
		};
		return Object.setPrototypeOf(t, t.prototype), t;
	}
	var Yn = Wn();
	var zn = Wn();
	var qn = Wn();
	var Jn = Wn();
	var Zn = Wn();
	var Qn = Wn();
	var ti = Wn();
	var ei = Wn();
	var ri = Wn();
	var ni = Wn();
	var ii = Wn();
	var si = Wn();
	function oi(t, e, r) {
		var n = t.B;
		X && X in n && (n = n[X]) && delete n[e.h], e.i ? e.u(t, e.i, e.h, r, e.l) : e.u(t, e.h, r, e.l);
	}
	var ai = class {
		constructor(t, e) {
			this.B = Ge(t, e, void 0, 2048);
		}
		toJSON() {
			return Be(this);
		}
		u() {
			var t = Ia, e = this.B, r = t.h, n = X;
			return B && n && null != e[n]?.[r] && $(W, 3), t.i ? t.o(this, t.i, t.h, t.l) : t.o(this, t.h, t.defaultValue, t.l);
		}
		clone() {
			var t = this.B, e = 0 | t[tt];
			return Ze(this, t, e) ? Ke(this, t, !0) : new this.constructor(We(t, e, !1));
		}
	};
	ai.prototype[J] = at, ai.prototype.toString = function() {
		return this.B.toString();
	};
	var hi = class {
		constructor(t, e, r) {
			this.h = t, this.i = e, t = Yn, this.l = !!t && r === t || !1;
		}
	};
	function ui(t, e) {
		return new hi(t, e, Yn);
	}
	function ci(t, e, r, n, i) {
		Kn(t, r, wi(e, n), i);
	}
	var li;
	var di;
	var fi = ui(function(t, e, r, n, i) {
		return 2 === t.i && (cn(t, yr(e, n, r), i), !0);
	}, ci);
	var pi = ui(function(t, e, r, n, i) {
		return 2 === t.i && (cn(t, yr(e, n, r), i), !0);
	}, ci);
	var mi = Symbol();
	var gi = Symbol();
	var vi = Symbol();
	var _i = Symbol();
	var yi = Symbol();
	function Ei(t, e, r, n) {
		var i = n[t];
		if (i) return i;
		(i = {}).Da = n, i.da = function(t) {
			switch (typeof t) {
				case "boolean": return Ne ||= [
					0,
					void 0,
					!0
				];
				case "number": return t > 0 ? void 0 : 0 === t ? Oe ||= [0, void 0] : [-t, void 0];
				case "string": return [0, t];
				case "object": return t;
			}
		}(n[0]);
		var s = n[1], o = 1;
		s && s.constructor === Object && (i.extensions = s, "function" == typeof (s = n[++o]) && s.length > 0 && (i.va = !0, li ??= s, di ??= n[o + 1], s = n[o += 2]));
		for (var a = {}; s && Array.isArray(s) && s.length && "number" == typeof s[0] && s[0] > 0;) {
			for (var h = 0; h < s.length; h++) a[s[h]] = s;
			s = n[++o];
		}
		for (h = 1; void 0 !== s;) {
			let t;
			"number" == typeof s && (h += s, s = n[++o]);
			var u = void 0;
			if (s instanceof hi ? t = s : (t = fi, o--), t?.l) {
				s = n[++o], u = n;
				var c = o;
				"function" == typeof s && (s = s(), u[c] = s), u = s;
			}
			for (c = h + 1, "number" == typeof (s = n[++o]) && s < 0 && (c -= s, s = n[++o]); h < c; h++) {
				let n = a[h];
				u ? r(i, h, t, u, n) : e(i, h, t, n);
			}
		}
		return n[t] = i;
	}
	function Ai(t) {
		return Array.isArray(t) ? t[0] instanceof hi ? t : [pi, t] : [t, void 0];
	}
	function wi(t, e) {
		return t instanceof ai ? t.B : Array.isArray(t) ? je(t, e) : void 0;
	}
	function Ti(t, e, r, n) {
		var i = r.h;
		t[e] = n ? (t, e, r) => i(t, e, r, n) : i;
	}
	function bi(t, e, r, n, i) {
		var s, o, a = r.h;
		t[e] = (t, e, r) => a(t, e, r, o ||= Ei(gi, Ti, bi, n).da, s ||= ki(n), i);
	}
	function ki(t) {
		var e = t[vi];
		if (null != e) return e;
		var r = Ei(gi, Ti, bi, t);
		return e = r.va ? (t, e) => li(t, e, r) : (t, e) => {
			t: {
				un();
				try {
					for (; an(e) && 4 != e.i;) {
						let h = e.l, u = r[h];
						if (null == u) {
							let t = r.extensions;
							if (t) {
								let e = t[h];
								if (e) {
									let t = Li(e);
									null != t && (u = r[h] = t);
								}
							}
						}
						if (null == u || !u(e, t, h)) {
							var n = e;
							let r = n.o;
							if (hn(n), n.qa) var i = void 0;
							else {
								let t = n.h.h - r;
								n.h.h = r, i = tn(n.h, t);
							}
							n = void 0;
							var s = t, o = h, a = i;
							a && ((n = s[X] ?? (s[X] = new Me()))[o] ?? (n[o] = [])).push(a);
						}
					}
					let u = Ie(t);
					u && (u.h = r.Da[yi]);
					var h = !0;
					break t;
				} catch (t) {
					if (t instanceof RangeError) throw new SyntaxError();
					throw t;
				} finally {
					nn > 0 && nn--;
				}
			}
			return h;
		}, t[vi] = e, t[yi] = Si.bind(t), e;
	}
	function Si(t, e, r, n) {
		var i = this[gi], s = this[vi], o = je(void 0, i.da), a = Ie(t);
		if (a) {
			var h = !1, u = i.extensions;
			if (u) {
				if (i = (e, r, i) => {
					if (0 !== i.length) if (u[r]) for (let t of i) {
						e = sn(t);
						try {
							h = !0, s(o, e);
						} finally {
							on(e);
						}
					}
					else n?.(t, r, i);
				}, null == e) Fe(a, i);
				else if (null != a) {
					let t = a[e];
					t && i(a, e, t);
				}
				if (h) {
					let n = 0 | t[tt];
					if (2 & n && 2048 & n && !r?.kb) throw Error();
					let i = mt(n), s = (e, s) => {
						if (null != rr(t, e, i)) {
							if (1 === r?.jb) return;
							throw Error();
						}
						null != s && (n = ir(t, n, e, s, i)), delete a[e];
					};
					null == e ? ft(o, 0 | o[tt], (t, e) => {
						s(t, e);
					}) : s(e, rr(o, e, i));
				}
			}
		}
	}
	function Li(t) {
		var e = (t = Ai(t))[0].h;
		if (t = t[1]) {
			let r = ki(t), n = Ei(gi, Ti, bi, t).da;
			return (t, i, s) => e(t, i, s, n, r);
		}
		return e;
	}
	function xi(t, e, r) {
		t[e] = r.i;
	}
	function Ri(t, e, r, n) {
		var i, s, o = r.i;
		t[e] = (t, e, r) => o(t, e, r, s ||= Ei(mi, xi, Ri, n).da, i ||= Ii(n));
	}
	function Ii(t) {
		var e = t[_i];
		if (!e) {
			let r = Ei(mi, xi, Ri, t);
			e = (t, e) => Fi(t, e, r), t[_i] = e;
		}
		return e;
	}
	function Fi(t, e, r) {
		ft(t, 0 | t[tt], (t, n) => {
			if (null != n) {
				var i = function(t, e) {
					var r = t[e];
					if (r) return r;
					if ((r = t.extensions) && (r = r[e])) {
						var n = (r = Ai(r))[0].i;
						if (r = r[1]) {
							let e = Ii(r), i = Ei(mi, xi, Ri, r).da;
							r = t.va ? di(i, e) : (t, r, s) => n(t, r, s, i, e);
						} else r = n;
						return t[e] = r;
					}
				}(r, t);
				i ? i(e, n, t) : t < 500 || $(z, 3);
			}
		}), (t = Ie(t)) && Fe(t, (t, r, n) => {
			for (Un(e, e.h.end()), t = 0; t < n.length; t++) Un(e, I(n[t]) || /* @__PURE__ */ new Uint8Array(0));
		});
	}
	var Ci = At(0);
	function Ni(t, e, r) {
		if (Array.isArray(e)) {
			var n = 0 | e[tt];
			if (4 & n) return e;
			for (var i = 0, s = 0; i < e.length; i++) {
				let r = t(e[i]);
				null != r && (e[s++] = r);
			}
			return s < i && (e.length = s), t = 1 | n, r && (t = -1537 & t | 4), t !== n && nt(e, t), r && 2 & t && Object.freeze(e), e;
		}
	}
	var Oi = (t, e) => {
		var r = new Xn();
		Fi(t.B, r, Ei(mi, xi, Ri, e)), Un(r, r.h.end()), t = new Uint8Array(r.i);
		var n = (e = r.l).length, i = 0;
		for (let r = 0; r < n; r++) {
			let n = e[r];
			t.set(n, i), i += n.length;
		}
		return r.l = [t], t;
	};
	function Mi(t, e, r) {
		return new hi(t, e, r);
	}
	function Di(t, e, r) {
		return new hi(t, e, r);
	}
	function Pi(t, e, r) {
		ir(t, 0 | t[tt], e, r, mt(0 | t[tt]));
	}
	var $i = ui(function(t, e, r, n, i) {
		if (2 !== t.i) return !1;
		if (t = jt(t = cn(t, je([void 0, void 0], n), i)), i = mt(n = 0 | e[tt]), 2 & n) throw Error();
		var s = rr(e, r, i);
		if (s instanceof Se) 2 & s.N ? ((s = s.fa()).push(t), ir(e, n, r, s, i)) : s.eb(t);
		else if (Array.isArray(s)) {
			var o = 0 | s[tt];
			8192 & o || nt(s, o |= 8192), 2 & o && ir(e, n, r, s = dr(s), i), s.push(t);
		} else ir(e, n, r, st([t]), i);
		return !0;
	}, function(t, e, r, n, i) {
		if (e instanceof Se) e.forEach((e, s) => {
			Kn(t, r, je([s, e], n), i);
		});
		else if (Array.isArray(e)) {
			for (let s = 0; s < e.length; s++) {
				let o = e[s];
				Array.isArray(o) && Kn(t, r, je(o, n), i);
			}
			st(e);
		}
	});
	function Ui(t, e, r) {
		null != (e = zt(e)) && (Bn(t, r, 5), Nn(t.h, Ft(e)));
	}
	function Bi(t, e, r) {
		null != (e = ce(e)) && Vn(t, r, e);
	}
	function ji(t, e, r) {
		null != (e = te(e)) && null != e && (Bn(t, r, 0), Mn(t.h, e));
	}
	function Gi(t, e, r) {
		null != (e = null == e || "boolean" == typeof e ? e : "number" == typeof e ? !!e : void 0) && (Bn(t, r, 0), t.h.h.push(e ? 1 : 0));
	}
	function Vi(t, e, r) {
		null != (e = me(e)) && Hn(t, r, l(e));
	}
	function Hi(t, e, r, n, i) {
		Kn(t, r, wi(e, n), i);
	}
	function Ki(t, e, r) {
		null != (e = de(e)) && Hn(t, r, Vr(e, !0).buffer);
	}
	function Xi(t, e, r) {
		null != (e = ee(e)) && null != e && (Bn(t, r, 0), On(t.h, e));
	}
	function Wi(t, e, r) {
		null != (e = te(e)) && (e = parseInt(e, 10), Bn(t, r, 0), Mn(t.h, e));
	}
	function Yi(t, e, r) {
		return (5 === t.i || 2 === t.i) && (e = pr(e, 0 | e[tt], r), 2 == t.i ? fn(t, qr, e) : e.push(qr(t.h)), !0);
	}
	function zi(t, e, r) {
		return 0 === t.i && (Pi(e, r, Yr(t.h)), !0);
	}
	function qi(t, e, r) {
		return (0 === t.i || 2 === t.i) && (e = pr(e, 0 | e[tt], r), 2 == t.i ? fn(t, Xr, e) : e.push(Xr(t.h)), !0);
	}
	function Ji(t, e, r) {
		return 2 === t.i && (Pi(e, r, (t = dn(t)) === N() ? void 0 : t), !0);
	}
	var Zi = Mi(function(t, e, r) {
		if (1 !== t.i) return !1;
		var n = t.h;
		t = zr(n);
		var i = zr(n);
		n = 2 * (i >> 31) + 1;
		var s = i >>> 20 & 2047;
		return t = 4294967296 * (0xfffff & i) + t, Pi(e, r, 2047 == s ? t ? NaN : n * (1 / 0) : 0 == s ? 5e-324 * n * t : n * Math.pow(2, s - 1075) * (t + 0x10000000000000)), !0;
	}, function(t, e, r) {
		null != (e = zt(e)) && (Bn(t, r, 1), t = t.h, (r = xt ||= /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(8))).setFloat64(0, +e, !0), e = r.getUint32(0, !0), r = r.getUint32(4, !0), Nn(t, e), Nn(t, r));
	}, ni);
	var Qi = Mi(function(t, e, r) {
		return 5 === t.i && (Pi(e, r, qr(t.h)), !0);
	}, Ui, ri);
	var ts = Di(Yi, function(t, e, r) {
		if (null != (e = Ni(zt, e, !0))) for (let o = 0; o < e.length; o++) {
			var n = t, i = r, s = e[o];
			null != s && (Bn(n, i, 5), Nn(n.h, Ft(s)));
		}
	}, ri);
	var es = Di(Yi, function(t, e, r) {
		if (null != (e = Ni(zt, e, !0)) && e.length) for (Bn(t, r, 2), On(t.h, 4 * e.length), r = 0; r < e.length; r++) Nn(t.h, Ft(e[r]));
	}, ri);
	var rs = Mi(function(t, e, r) {
		return 5 === t.i && (Pi(e, r, 0 === (t = qr(t.h)) ? void 0 : t), !0);
	}, Ui, ri);
	var ns = Mi(function(t, e, r) {
		return zi(t, e, r);
	}, Bi, Qn);
	var is = Mi(function(t, e, r) {
		return zi(t, e, r);
	}, Bi, Qn);
	var ss = Di(function(t, e, r) {
		return 0 !== t.i && 2 !== t.i ? t = !1 : (e = pr(e, 0 | e[tt], r), 2 == t.i ? fn(t, Yr, e) : e.push(Yr(t.h)), t = !0), t;
	}, function(t, e, r) {
		if (null != (e = Ni(ce, e, !1))) for (let n = 0; n < e.length; n++) Vn(t, r, e[n]);
	}, Qn);
	var os = Mi(function(t, e, r) {
		return 0 !== t.i ? e = !1 : (Pi(e, r, (t = Yr(t.h)) === Ci ? void 0 : t), e = !0), e;
	}, Bi, Qn);
	var as = Mi(function(t, e, r) {
		return 0 !== t.i ? t = !1 : (Pi(e, r, Hr(t.h, Nt)), t = !0), t;
	}, function(t, e, r) {
		if (null != (e = le(e)) && null != e) switch (Bn(t, r, 0), typeof e) {
			case "number":
				It(e, Pn, t.h);
				break;
			case "bigint":
				r = Fn(e, En, _n), Cn(t.h, r.i, r.h);
				break;
			default: r = e ? /^\d+$/.test(e) ? Ut(e, gn) : null : yn ||= new En(0, 0), Cn(t.h, r.i, r.h);
		}
	}, ti);
	var hs = Mi(function(t, e, r) {
		return 0 === t.i && (Pi(e, r, Xr(t.h)), !0);
	}, ji, Jn);
	var us = Di(qi, function(t, e, r) {
		if (null != (e = Ni(te, e, !0))) for (let o = 0; o < e.length; o++) {
			var n = t, i = r, s = e[o];
			null != s && (Bn(n, i, 0), Mn(n.h, s));
		}
	}, Jn);
	var cs = Di(qi, function(t, e, r) {
		if (null != (e = Ni(te, e, !0)) && e.length) {
			r = jn(t, r);
			for (let r = 0; r < e.length; r++) Mn(t.h, e[r]);
			Gn(t, r);
		}
	}, Jn);
	var ls = Mi(function(t, e, r) {
		return 0 === t.i && (Pi(e, r, 0 === (t = Xr(t.h)) ? void 0 : t), !0);
	}, ji, Jn);
	var ds = Mi(function(t, e, r) {
		return 0 === t.i && (Pi(e, r, Kr(t.h)), !0);
	}, Gi, zn);
	var fs = Mi(function(t, e, r) {
		return 0 === t.i && (Pi(e, r, !1 === (t = Kr(t.h)) ? void 0 : t), !0);
	}, Gi, zn);
	var ps = Di(function(t, e, r) {
		return 2 === t.i && (t = ln(t), pr(e, 0 | e[tt], r).push(t), !0);
	}, function(t, e, r) {
		if (null != (e = Ni(me, e, !0))) for (let o = 0; o < e.length; o++) {
			var n = t, i = r, s = e[o];
			null != s && Hn(n, i, l(s));
		}
	}, qn);
	var ms = Mi(function(t, e, r) {
		return 2 === t.i && (Pi(e, r, "" === (t = ln(t)) ? void 0 : t), !0);
	}, Vi, qn);
	var gs = Mi(function(t, e, r) {
		return 2 === t.i && (Pi(e, r, ln(t)), !0);
	}, Vi, qn);
	var vs = function(t, e, r = Yn) {
		return new hi(t, e, r);
	}(function(t, e, r, n, i) {
		return 2 === t.i && (n = je(void 0, n), pr(e, 0 | e[tt], r).push(n), cn(t, n, i), !0);
	}, function(t, e, r, n, i) {
		if (Array.isArray(e)) {
			for (let s = 0; s < e.length; s++) Hi(t, e[s], r, n, i);
			1 & (t = 0 | e[tt]) || nt(e, 1 | t);
		}
	});
	var _s = ui(function(t, e, r, n, i, s) {
		if (2 !== t.i) return !1;
		var o = 0 | e[tt];
		return vr(e, o, s, r, mt(o)), cn(t, e = yr(e, n, r), i), !0;
	}, Hi);
	var ys = Mi(function(t, e, r) {
		return 2 === t.i && (Pi(e, r, dn(t)), !0);
	}, Ki, ii);
	var Es = Di(function(t, e, r) {
		return 2 === t.i && (t = dn(t), pr(e, 0 | e[tt], r).push(t), !0);
	}, function(t, e, r) {
		if (null != (e = Ni(de, e, !1))) for (let o = 0; o < e.length; o++) {
			var n = t, i = r, s = e[o];
			null != s && Hn(n, i, Vr(s, !0).buffer);
		}
	}, ii);
	var As = Mi(function(t, e, r) {
		return 0 === t.i && (Pi(e, r, Wr(t.h)), !0);
	}, Xi, Zn);
	var ws = Di(function(t, e, r) {
		return (0 === t.i || 2 === t.i) && (e = pr(e, 0 | e[tt], r), 2 == t.i ? fn(t, Wr, e) : e.push(Wr(t.h)), !0);
	}, function(t, e, r) {
		if (null != (e = Ni(ee, e, !0))) for (let o = 0; o < e.length; o++) {
			var n = t, i = r, s = e[o];
			null != s && (Bn(n, i, 0), On(n.h, s));
		}
	}, Zn);
	var Ts = Mi(function(t, e, r) {
		return 0 === t.i && (Pi(e, r, 0 === (t = Wr(t.h)) ? void 0 : t), !0);
	}, Xi, Zn);
	var bs = Mi(function(t, e, r) {
		return 0 === t.i && (Pi(e, r, Xr(t.h)), !0);
	}, Wi, si);
	var ks = Mi(function(t, e, r) {
		return 0 === t.i && (Pi(e, r, 0 === (t = Xr(t.h)) ? void 0 : t), !0);
	}, Wi, si);
	var Ss = Mi(function(t, e, r) {
		return 0 !== t.i ? t = !1 : (Pi(e, r, function(t) {
			return Hr(t, (t, e) => {
				var r = -(1 & t);
				return Mt(t = (t >>> 1 | e << 31) ^ r, e >>> 1 ^ r);
			});
		}(t.h)), t = !0), t;
	}, function(t, e, r) {
		if (null != (e = ce(e)) && null != e) switch (Bn(t, r, 0), typeof e) {
			case "number":
				var n = e;
				r = n < 0, n = ((n = 2 * Math.abs(n)) - (e = n >>> 0)) / 4294967296 >>> 0, r && (0 == e ? 0 == n ? n = e = 0xffffffff : (n--, e = 0xffffffff) : e--), Cn(t.h, e, n);
				break;
			case "bigint":
				r = e << BigInt(1) ^ e >> BigInt(63), Cn(t.h, Number(BigInt.asUintN(32, r)), Number(BigInt.asUintN(32, r >> BigInt(32))));
				break;
			default: Ut(e, $n, t.h);
		}
	}, ei);
	var Ls = class {
		constructor(t, e) {
			var r = eo;
			this.h = t, this.i = e, this.o = Ar, this.u = kr, this.defaultValue = void 0, this.l = null != r.hb ? pt : void 0;
		}
		register() {
			v(this);
		}
	};
	function xs(t, e) {
		return new Ls(t, e);
	}
	function Rs(t, e) {
		return (r, n) => {
			t: {
				let s = { la: !0 };
				n && Object.assign(s, n), r = sn(r, void 0, void 0, s);
				try {
					let n = new t(), s = n.B;
					ki(e)(s, r);
					var i = n;
					break t;
				} catch (t) {
					if (t instanceof RangeError) throw new SyntaxError();
					throw t;
				} finally {
					on(r);
				}
			}
			return i;
		};
	}
	function Is(t) {
		return (e) => Oi(e, t);
	}
	function Fs(t) {
		return function() {
			return Oi(this, t);
		};
	}
	var Cs = [
		0,
		ys,
		Es,
		ds,
		gs
	];
	var Ns = [
		0,
		ms,
		[
			0,
			ks,
			[
				0,
				os,
				ls
			],
			ks,
			-1,
			[0, bs],
			ks,
			-1
		],
		Mi(Ji, Ki, ii)
	];
	var Os;
	var Ms = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var Ds = [
		0,
		ms,
		Mi(Ji, function(t, e, r) {
			if (null != e) {
				if (e instanceof ai) {
					let n = e.lb;
					n ? (e = n(e), null != e && Hn(t, r, Vr(e, !0).buffer)) : $(z, 3);
					return;
				}
				if (Array.isArray(e)) return void $(z, 3);
			}
			Ki(t, e, r);
		}, ii)
	];
	var Ps = [
		0,
		1,
		[
			0,
			12,
			hs,
			10,
			ds
		],
		[
			0,
			7,
			[
				0,
				hs,
				-1
			]
		]
	];
	var $s = globalThis.trustedTypes;
	var Us = class {
		constructor(t) {
			this.h = t;
		}
		toString() {
			return this.h + "";
		}
	};
	function Bs(t) {
		var e;
		return void 0 === Os && (Os = function() {
			var t = null;
			if (!$s) return t;
			try {
				let e = (t) => t;
				t = $s.createPolicy("goog#html", {
					createHTML: e,
					createScript: e,
					createScriptURL: e
				});
			} catch (t) {}
			return t;
		}()), t = (e = Os) ? e.createScriptURL(t) : t, new Us(t);
	}
	function js(t, ...e) {
		if (0 === e.length) return Bs(t[0]);
		var r = t[0];
		for (let n = 0; n < e.length; n++) r += encodeURIComponent(e[n]) + t[n + 1];
		return Bs(r);
	}
	var Gs = [
		0,
		hs,
		bs,
		ds,
		-1,
		cs,
		bs,
		-1,
		ds,
		-1
	];
	var Vs = [
		0,
		bs,
		-1,
		ds
	];
	var Hs = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var Ks = [
		0,
		ds,
		gs,
		ds,
		bs,
		-1,
		Di(function(t, e, r) {
			return (0 === t.i || 2 === t.i) && (e = pr(e, 0 | e[tt], r), 2 == t.i ? fn(t, Jr, e) : e.push(Xr(t.h)), !0);
		}, function(t, e, r) {
			if (null != (e = Ni(te, e, !0)) && e.length) {
				r = jn(t, r);
				for (let r = 0; r < e.length; r++) Mn(t.h, e[r]);
				Gn(t, r);
			}
		}, si),
		gs,
		-1,
		[
			0,
			ds,
			-1
		],
		bs,
		ds,
		-1,
		Vs
	];
	var Xs = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var Ws = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var Ys = class extends ai {
		constructor(t) {
			super(t);
		}
		h() {
			return sr(this, 9);
		}
	};
	var zs = [
		0,
		3,
		ds,
		-1,
		2,
		[
			0,
			[2],
			hs,
			_s,
			[0, As]
		],
		[
			0,
			bs,
			ds,
			bs,
			ds,
			bs,
			4,
			[
				0,
				ds,
				gs,
				-1,
				ds,
				hs,
				-1,
				ds
			],
			bs,
			ds,
			-4,
			bs,
			ps,
			ds,
			ps,
			ds,
			-1,
			hs,
			ds,
			-3,
			[
				0,
				ds,
				hs
			],
			[
				0,
				gs,
				hs,
				-1
			],
			[0, ds],
			[
				0,
				ds,
				-1
			],
			[
				0,
				ds,
				hs,
				-1
			]
		],
		[
			0,
			[3, 4],
			gs,
			-1,
			_s,
			[0, hs],
			_s,
			[
				0,
				bs,
				-2
			]
		],
		[0],
		gs,
		ds
	];
	var qs = [
		0,
		gs,
		-2
	];
	var Js = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var Zs = [0];
	var Qs = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var to = [
		0,
		hs,
		ds,
		1,
		ds,
		-4
	];
	var eo = class extends ai {
		constructor(t) {
			super(t, 2);
		}
	};
	var ro$1 = {};
	ro$1[336783863] = [
		0,
		gs,
		ds,
		-1,
		hs,
		[
			0,
			[
				1,
				2,
				3,
				4,
				5,
				6,
				7,
				8,
				9
			],
			_s,
			Zs,
			_s,
			Ks,
			_s,
			qs,
			_s,
			to,
			_s,
			Gs,
			_s,
			[
				0,
				gs,
				-2
			],
			_s,
			[
				0,
				gs,
				bs
			],
			_s,
			zs,
			_s,
			Vs
		],
		[0, gs],
		ds,
		[
			0,
			[1, 3],
			[2, 4],
			_s,
			[0, cs],
			-1,
			_s,
			[0, ps],
			-1,
			vs,
			[
				0,
				gs,
				-1
			]
		],
		gs
	];
	var no = [
		0,
		os,
		-1,
		fs,
		-3,
		os,
		cs,
		ms,
		ls,
		os,
		-1,
		fs,
		ls,
		fs,
		-2,
		ms
	];
	function io$1(t, e) {
		jr(t, 3, e);
	}
	function so(t, e) {
		jr(t, 4, e);
	}
	var oo = class extends ai {
		constructor(t) {
			super(t, 500);
		}
		A(t) {
			return kr(this, 0, 7, t);
		}
	};
	var ao = [-1, {}];
	var ho = [
		0,
		gs,
		1,
		ao
	];
	var uo = [
		0,
		gs,
		ps,
		ao
	];
	function co(t, e) {
		Rr(t, 1, oo, e);
	}
	function lo(t, e) {
		jr(t, 10, e);
	}
	function fo(t, e) {
		jr(t, 15, e);
	}
	var po = class extends ai {
		constructor(t) {
			super(t, 500);
		}
		A(t) {
			return kr(this, 0, 1001, t);
		}
	};
	var mo$1 = [
		-500,
		vs,
		[
			-500,
			ms,
			-1,
			ps,
			-3,
			[
				-2,
				ro$1,
				ds
			],
			vs,
			Ds,
			ls,
			-1,
			ho,
			uo,
			vs,
			[
				0,
				ms,
				fs
			],
			ms,
			no,
			ls,
			ps,
			987,
			ps
		],
		4,
		vs,
		[
			-500,
			gs,
			-1,
			[-1, {}],
			998,
			gs
		],
		vs,
		[
			-500,
			gs,
			ps,
			-1,
			[
				-2,
				{},
				ds
			],
			997,
			ps,
			-1
		],
		ls,
		vs,
		[
			-500,
			gs,
			ps,
			ao,
			998,
			ps
		],
		ps,
		ls,
		ho,
		uo,
		vs,
		[
			0,
			ms,
			-1,
			ao
		],
		ps,
		-2,
		no,
		ms,
		-1,
		fs,
		[
			0,
			fs,
			Ts
		],
		978,
		ao,
		vs,
		Ds
	];
	po.prototype.h = Fs(mo$1);
	var go = Rs(po, mo$1);
	var vo = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var _o = class extends ai {
		constructor(t) {
			super(t);
		}
		h() {
			return Tr(this, vo, 1);
		}
	};
	var yo = [
		0,
		vs,
		[
			0,
			hs,
			Qi,
			gs,
			-1
		]
	];
	var Eo = Rs(_o, yo);
	var Ao = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var wo = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var To = class extends ai {
		constructor(t) {
			super(t);
		}
		l() {
			return Ar(this, Ao, 2);
		}
		h() {
			return Tr(this, wo, 5);
		}
	};
	var bo = Rs(class extends ai {
		constructor(t) {
			super(t);
		}
	}, [
		0,
		ps,
		cs,
		es,
		[
			0,
			bs,
			[
				0,
				hs,
				-3
			],
			[
				0,
				Qi,
				-3
			],
			[
				0,
				hs,
				-1,
				[
					0,
					vs,
					[
						0,
						hs,
						-2
					]
				]
			],
			vs,
			[
				0,
				Qi,
				-1,
				gs,
				Qi
			]
		],
		gs,
		-1,
		is,
		vs,
		[
			0,
			hs,
			Qi
		],
		ps,
		is
	]);
	var ko = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var So = Rs(class extends ai {
		constructor(t) {
			super(t);
		}
	}, [
		0,
		vs,
		[
			0,
			Qi,
			-4
		]
	]);
	var Lo = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var xo = Rs(class extends ai {
		constructor(t) {
			super(t);
		}
	}, [
		0,
		vs,
		[
			0,
			Qi,
			-4
		]
	]);
	var Ro = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var Io = [
		0,
		hs,
		-1,
		es,
		bs
	];
	var Fo = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	Fo.prototype.h = Fs([
		0,
		Qi,
		-4,
		is
	]);
	var Co = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var No = Rs(class extends ai {
		constructor(t) {
			super(t);
		}
	}, [
		0,
		vs,
		[
			0,
			1,
			hs,
			gs,
			yo
		],
		is
	]);
	var Oo = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var Mo = class extends ai {
		constructor(t) {
			super(t);
		}
		h() {
			var t = er(this, 1, void 0, lr);
			return null == t ? N() : t;
		}
	};
	var Do = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var Po = [1, 2];
	var $o = Rs(class extends ai {
		constructor(t) {
			super(t);
		}
	}, [
		0,
		vs,
		[
			0,
			Po,
			_s,
			[0, es],
			_s,
			[0, ys],
			hs,
			gs
		],
		is
	]);
	var Uo = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var Bo = [
		0,
		gs,
		hs,
		Qi,
		ps,
		-1
	];
	var jo = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var Go = [
		0,
		ds,
		-1
	];
	var Vo = class extends ai {
		constructor(t) {
			super(t);
		}
		h() {
			return or(this, 2, Ho);
		}
		l() {
			return Cr(this, Ys, 6, Ho);
		}
	};
	var Ho = [
		1,
		2,
		3,
		4,
		5,
		6
	];
	var Ko = class extends ai {
		constructor(t) {
			super(t);
		}
		h() {
			return null != er(this, 1, void 0, lr);
		}
		l() {
			return null != me(er(this, 2));
		}
	};
	var Xo = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var Wo = [
		0,
		ys,
		gs,
		[
			0,
			hs,
			is,
			-1
		],
		[
			0,
			as,
			is
		]
	];
	var Yo = [
		0,
		Wo,
		ds,
		[
			0,
			Ho,
			_s,
			to,
			_s,
			Ks,
			_s,
			Gs,
			_s,
			Zs,
			_s,
			qs,
			_s,
			zs
		],
		bs
	];
	var zo = Is(Yo);
	var qo = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var Jo = [
		0,
		Yo,
		Qi,
		-1,
		hs
	];
	var Zo = xs(502141897, qo);
	ro$1[502141897] = Jo;
	var Qo = Rs(class extends ai {
		constructor(t) {
			super(t);
		}
	}, [
		0,
		[
			0,
			bs,
			-1,
			ts,
			ws
		],
		Io
	]);
	var ta = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var ea = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var ra = [
		0,
		Yo,
		Qi,
		[0, Yo],
		ds
	];
	var na = xs(508968150, ea);
	ro$1[508968150] = [
		0,
		Yo,
		Jo,
		ra,
		Qi,
		[0, [0, Wo]]
	], ro$1[508968149] = ra;
	var ia = class extends ai {
		constructor(t) {
			super(t);
		}
		l() {
			return Ar(this, Uo, 2);
		}
		h() {
			nr(this, 2);
		}
	};
	var sa = [
		0,
		Yo,
		Bo
	];
	ro$1[478825465] = sa;
	var oa = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var aa = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var ha = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var ua = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var ca = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var la = [
		0,
		Yo,
		[0, Yo],
		sa,
		-1
	];
	var da = [
		0,
		Yo,
		Qi,
		hs
	];
	var fa = [
		0,
		Yo,
		Qi
	];
	var pa = [
		0,
		Yo,
		da,
		fa,
		Qi
	];
	var ma = xs(479097054, ca);
	ro$1[479097054] = [
		0,
		Yo,
		pa,
		la
	], ro$1[463370452] = la, ro$1[464864288] = da;
	var ga = xs(462713202, ua);
	ro$1[462713202] = pa, ro$1[474472470] = fa;
	var va = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var _a = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var ya = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var Ea = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var Aa = [
		0,
		Yo,
		Qi,
		-1,
		hs
	];
	var wa = [
		0,
		Yo,
		Qi,
		ds
	];
	Ea.prototype.h = Fs([
		0,
		Yo,
		fa,
		[0, Yo],
		Jo,
		ra,
		Aa,
		wa
	]);
	var Ta = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var ba = xs(456383383, Ta);
	ro$1[456383383] = [
		0,
		Yo,
		Bo
	];
	var ka = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var Sa = xs(476348187, ka);
	ro$1[476348187] = [
		0,
		Yo,
		Go
	];
	var La = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var xa = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var Ra = [
		0,
		bs,
		-1
	];
	var Ia = xs(458105876, class extends ai {
		constructor(t) {
			super(t);
		}
		h() {
			var t = this.B, e = 0 | t[tt], r = ut(this, e);
			return t = function(t, e, r, n) {
				var i = xa;
				!n && ze(t) && (r = 0 | (e = t.B)[tt]);
				var s = rr(e, 2);
				if (t = !1, null == s) {
					if (n) return Re();
					s = [];
				} else if (s.constructor === Se) {
					if (!(2 & s.N) || n) return s;
					s = s.fa();
				} else Array.isArray(s) ? t = !!(2 & s[tt]) : s = [];
				if (n) {
					if (!s.length) return Re();
					t || (t = !0, it(s));
				} else t && (t = !1, st(s), s = dr(s));
				return !t && 32 & r && rt(s, 32), r = ir(e, r, 2, n = new Se(s, i, ve, void 0)), t || Je(e, r), n;
			}(this, t, e, r), !r && xa && (t.Ea = !0), t;
		}
	});
	ro$1[458105876] = [
		0,
		Ra,
		$i,
		[
			!0,
			is,
			[
				0,
				gs,
				-1,
				ps
			]
		],
		[
			0,
			cs,
			ds,
			bs
		],
		ds
	];
	var Fa = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var Ca = xs(458105758, Fa);
	ro$1[458105758] = [
		0,
		Yo,
		gs,
		Ra
	];
	var Na = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var Oa = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var Ma = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var Da = Is([
		0,
		vs,
		[
			0,
			ks,
			vs,
			[
				0,
				rs,
				-1
			],
			fs
		]
	]);
	var Pa = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var $a = [
		0,
		rs,
		-1,
		fs
	];
	var Ua = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var Ba = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var ja = [1, 2];
	Ba.prototype.h = Fs([
		0,
		ja,
		_s,
		$a,
		_s,
		[
			0,
			vs,
			$a
		]
	]);
	var Ga = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var Va = xs(443442058, Ga);
	ro$1[443442058] = [
		0,
		Yo,
		gs,
		hs,
		Qi,
		ps,
		-1,
		ds,
		Qi
	], ro$1[514774813] = Aa;
	var Ha = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var Ka = xs(516587230, Ha);
	function Xa(t, e) {
		return e = e ? e.clone() : new Uo(), void 0 !== t.displayNamesLocale ? nr(e, 1, pe(t.displayNamesLocale)) : void 0 === t.displayNamesLocale && nr(e, 1), void 0 !== t.maxResults ? Or(e, 2, t.maxResults) : "maxResults" in t && nr(e, 2), void 0 !== t.scoreThreshold ? Pr(e, 3, t.scoreThreshold) : "scoreThreshold" in t && nr(e, 3), void 0 !== t.categoryAllowlist ? Br(e, 4, t.categoryAllowlist) : "categoryAllowlist" in t && nr(e, 4), void 0 !== t.categoryDenylist ? Br(e, 5, t.categoryDenylist) : "categoryDenylist" in t && nr(e, 5), e;
	}
	function Wa(t) {
		var e = Number(t);
		return Number.isSafeInteger(e) ? e : String(t);
	}
	function Ya(t, e = -1, r = "") {
		return {
			categories: t.map((t) => ({
				index: Ir(t, 1) ?? 0 ?? -1,
				score: Fr(t, 2) ?? 0,
				categoryName: me(er(t, 3)) ?? "" ?? "",
				displayName: me(er(t, 4)) ?? "" ?? ""
			})),
			headIndex: e,
			headName: r
		};
	}
	function za(t) {
		var e = { classifications: Tr(t, Co, 1).map((t) => Ya(Ar(t, _o, 4)?.h() ?? [], Ir(t, 2) ?? 0, me(er(t, 3)) ?? "")) };
		return null != function(t) {
			return null == t ? t : "bigint" == typeof t ? (wt(t) ? t = Number(t) : (t = Gt(64, t), t = wt(t) ? Number(t) : String(t)), t) : Zt(t) ? "number" == typeof t ? se(t) : ae(t) : void 0;
		}(er(t, 2, void 0, ue)) && (e.timestampMs = Wa(er(t, 2, void 0, ue) ?? Qe)), e;
	}
	function qa(t) {
		var e = ar(t, 3, zt), r = ar(t, 2, te), n = ar(t, 1, me), i = ar(t, 9, me), s = {
			categories: [],
			keypoints: []
		};
		for (let t = 0; t < e.length; t++) s.categories.push({
			score: e[t],
			index: r[t] ?? -1,
			categoryName: n[t] ?? "",
			displayName: i[t] ?? ""
		});
		if ((e = Ar(t, To, 4)?.l()) && (s.boundingBox = {
			originX: Ir(e, 1, tr) ?? 0,
			originY: Ir(e, 2, tr) ?? 0,
			width: Ir(e, 3, tr) ?? 0,
			height: Ir(e, 4, tr) ?? 0,
			angle: 0
		}), Ar(t, To, 4)?.h().length) for (let e of Ar(t, To, 4).h()) s.keypoints.push({
			x: er(e, 1, tr, zt) ?? 0,
			y: er(e, 2, tr, zt) ?? 0,
			score: er(e, 4, tr, zt) ?? 0,
			label: me(er(e, 3, tr)) ?? ""
		});
		return s;
	}
	function Ja(t) {
		var e = [];
		for (let r of Tr(t, Lo, 1)) t = {
			x: Fr(r, 1) ?? 0,
			y: Fr(r, 2) ?? 0,
			z: Fr(r, 3) ?? 0,
			visibility: Fr(r, 4) ?? 0
		}, null != er(r, 5, void 0, zt) && (t.presence = Fr(r, 5) ?? 0), e.push(t);
		return e;
	}
	function Za(t) {
		var e = [];
		for (let r of Tr(t, ko, 1)) t = {
			x: Fr(r, 1) ?? 0,
			y: Fr(r, 2) ?? 0,
			z: Fr(r, 3) ?? 0,
			visibility: Fr(r, 4) ?? 0
		}, null != er(r, 5, void 0, zt) && (t.presence = Fr(r, 5) ?? 0), e.push(t);
		return e;
	}
	function Qa(t) {
		return Array.from(t, (t) => t > 127 ? t - 256 : t);
	}
	function th(t, e) {
		if (t.length !== e.length) throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${t.length} vs. ${e.length}).`);
		var r = 0, n = 0, i = 0;
		for (let s = 0; s < t.length; s++) r += t[s] * e[s], n += t[s] * t[s], i += e[s] * e[s];
		if (n <= 0 || i <= 0) throw Error("Cannot compute cosine similarity on embedding with 0 norm.");
		return r / Math.sqrt(n * i);
	}
	function eh(t, e, r) {
		return r = `wasm${r ? "_module" : ""}_internal`, Promise.resolve({
			wasmLoaderPath: `${e}/${t}_${r}.js`,
			wasmBinaryPath: `${e}/${t}_${r}.wasm`
		});
	}
	ro$1[516587230] = [
		0,
		Yo,
		Aa,
		wa,
		Qi
	], ro$1[518928384] = wa;
	var rh = class {};
	function nh(t) {
		return nr(new ih(), 1, Qt(t));
	}
	rh.forVisionTasks = function(t, e = !1) {
		return eh("vision", t ?? js``, e);
	}, rh.forTextTasks = function(t, e = !1) {
		return eh("text", t ?? js``, e);
	}, rh.forRetrievalTasks = function(t, e = !1) {
		return eh("retrieval", t ?? js``, e);
	}, rh.forDecisionTasks = function(t, e = !1) {
		return eh("decision", t ?? js``, e);
	}, rh.forAudioTasks = function(t, e = !1) {
		return eh("audio", t ?? js``, e);
	};
	var ih = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var sh = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var oh = [
		0,
		bs,
		2,
		as,
		-2,
		is,
		vs,
		[
			0,
			bs,
			is
		]
	];
	var ah = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var hh = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	function uh(t, e) {
		return nr(t, 1, Qt(e));
	}
	function ch(t, e) {
		return nr(t, 2, Qt(e));
	}
	var lh = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var dh = [
		3,
		4,
		5,
		6,
		7
	];
	var fh = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	var ph = class extends ai {
		constructor(t) {
			super(t);
		}
	};
	ph.prototype.h = Fs([
		0,
		[
			0,
			bs,
			gs,
			-3,
			bs
		],
		[
			0,
			dh,
			bs,
			-1,
			_s,
			[
				0,
				bs,
				gs,
				as
			],
			_s,
			oh,
			_s,
			[
				0,
				1,
				oh
			],
			_s,
			[0, bs],
			_s,
			[
				0,
				bs,
				gs,
				as
			]
		]
	]);
	var mh = class {
		constructor() {
			this.h = "undefined" != typeof AbortController;
		}
		async send(t, e, r) {
			var n = !!t.keepalive && function(t) {
				return t ? "string" == typeof t ? new TextEncoder().encode(t).length : t.byteLength : 0;
			}(t.body) <= 61440, i = this.h && !n ? new AbortController() : void 0, s = i && t.ka > 0 ? setTimeout(() => {
				i.abort();
			}, t.ka) : void 0;
			try {
				let s = await fetch(t.url, {
					method: t.ab,
					headers: { ...t.Za },
					...t.body && { body: t.body },
					...t.withCredentials && { credentials: "include" },
					...n && { keepalive: !0 },
					signal: t.ka && i ? i.signal : null
				});
				s.ok ? e?.(await s.text()) : r?.(s.status);
			} catch (t) {
				if ("AbortError" === t?.name) r?.(408);
				else r?.(0);
			} finally {
				clearTimeout(s);
			}
		}
	};
	var gh = class extends ai {
		constructor(t) {
			super(t, 37);
		}
	};
	var vh = [
		-4,
		{},
		Ps,
		bs,
		Ns
	];
	var _h = [
		0,
		gs,
		bs,
		1,
		gs,
		-1,
		bs,
		1,
		bs,
		1,
		is
	];
	var yh = [
		0,
		bs,
		gs,
		-2
	];
	var Eh = [
		0,
		gs,
		bs
	];
	var Ah = [
		0,
		gs,
		bs
	];
	var wh = [
		0,
		ds,
		-3
	];
	var Th = [
		0,
		bs,
		gs,
		-1,
		is,
		hs,
		-1,
		gs,
		-5,
		vs,
		[
			0,
			gs,
			-4
		],
		-1,
		ds,
		[
			0,
			ds,
			-3
		],
		bs
	];
	var bh = class extends ai {
		constructor(t) {
			super(t, 19);
		}
	};
	var kh = Is([
		-19,
		{},
		[
			0,
			bs,
			1,
			[
				0,
				gs,
				-6,
				is,
				hs,
				gs,
				-1,
				is
			],
			1,
			[
				0,
				gs,
				1,
				gs,
				-5
			],
			gs,
			-1,
			[
				0,
				bs,
				gs,
				-8
			],
			[
				0,
				gs,
				-3
			],
			[
				0,
				gs,
				bs,
				gs,
				-2
			],
			[
				0,
				gs,
				-1,
				bs,
				gs,
				-1,
				bs,
				gs,
				-1,
				[
					0,
					vs,
					[
						0,
						gs,
						-1
					],
					ds,
					gs,
					-5
				],
				[
					0,
					bs,
					ds,
					hs,
					-2
				]
			],
			is,
			[
				0,
				gs,
				-3,
				is,
				hs,
				gs,
				-1
			],
			[
				0,
				bs,
				gs,
				-1
			],
			[
				0,
				gs,
				-9
			],
			[
				0,
				gs,
				-6,
				bs,
				gs,
				1,
				gs,
				ds,
				bs,
				-1,
				ds,
				gs,
				-2,
				bs,
				gs,
				bs,
				gs,
				hs,
				-1
			],
			1,
			[0, bs],
			1,
			[
				0,
				gs,
				-4
			],
			1,
			_h,
			[
				0,
				[
					1,
					2,
					3,
					4,
					5,
					6
				],
				_s,
				_h,
				_s,
				Eh,
				_s,
				Ah,
				_s,
				[0, bs],
				_s,
				Th,
				_s,
				yh
			],
			Eh,
			Ah,
			Th,
			[
				0,
				[
					0,
					bs,
					gs,
					-1,
					is,
					hs,
					-1,
					gs,
					-4,
					vs,
					[
						0,
						gs,
						-4
					],
					-1,
					1,
					wh
				],
				[
					0,
					bs,
					gs,
					-1,
					is,
					hs,
					-1,
					gs,
					-4,
					wh
				]
			],
			yh,
			[
				0,
				gs,
				[
					0,
					hs,
					-3,
					bs
				],
				bs,
				-2,
				[
					0,
					hs,
					-1
				],
				ds
			],
			4,
			[
				0,
				gs,
				bs,
				gs,
				-1,
				is,
				bs,
				gs,
				-1,
				bs,
				hs,
				-1
			]
		],
		bs,
		vs,
		[
			-37,
			{},
			ns,
			gs,
			vs,
			[
				0,
				gs,
				-1
			],
			ys,
			1,
			ys,
			[
				0,
				ps,
				-1,
				us,
				ss,
				-1
			],
			gs,
			[
				0,
				hs,
				gs,
				-1
			],
			ds,
			hs,
			is,
			gs,
			-1,
			Ss,
			Cs,
			ns,
			ys,
			bs,
			us,
			is,
			-1,
			[
				0,
				bs,
				-1
			],
			gs,
			ds,
			gs,
			cs,
			gs,
			-1,
			Zi,
			1,
			Zi,
			vh,
			ds,
			[
				0,
				bs,
				[
					0,
					Qi,
					hs,
					-2
				],
				[0, Qi]
			],
			[
				0,
				bs,
				is
			]
		],
		ns,
		Es,
		gs,
		-1,
		ns,
		bs,
		-1,
		[
			0,
			ds,
			-1,
			bs,
			ds
		],
		[
			0,
			is,
			-1,
			gs
		],
		[
			0,
			ns,
			ds,
			is
		],
		is,
		1,
		As,
		1,
		vh
	]);
	var Sh = class {
		constructor(t) {
			this.i = [], this.o = new mh(), this.l = t ?? "", this.h = setInterval(() => {
				this.flush();
			}, 6e4);
		}
		close() {
			void 0 !== this.h && (clearInterval(this.h), this.h = void 0), this.flush();
		}
		flush(t, e) {
			if (this.error) e?.("net-send-failed");
			else if (0 === this.i.length) t?.();
			else {
				var r = this.i;
				this.i = [], r = function(t) {
					var e = new bh();
					return Lr(e = nr(e, 2, Qt(1786)), 3, t);
				}(r), r = kh(r), this.o.send({
					url: "https://odml.pa.googleapis.com/v1/log",
					ab: "POST",
					ka: 1e4,
					body: r,
					fb: 2,
					Za: {
						"Content-Type": "application/x-protobuf",
						"x-goog-api-key": this.l
					},
					withCredentials: !1
				}, () => {
					t?.();
				}, (t) => {
					this.error = Error(`Logging failed with HTTP error: ${t}`), this.i = [], void 0 !== this.h && (clearInterval(this.h), this.h = void 0), e?.("net-send-failed", t);
				});
			}
		}
	};
	var Lh = class {
		constructor() {
			this.ba = this.V = this.Y = this.S = this.W = this.U = this.R = 0;
		}
	};
	function xh(t, e) {
		var r = new ph();
		r = kr(r, 0, 1, t.C), r = kr(r, 0, 2, e), e = nr(e = new gh(), 6, lt(r = r.h(), !1)), (t = t.m).error || t.i.push(e);
	}
	function Rh(t, e) {
		var r = {
			R: e.R - t.l.R,
			U: e.U - t.l.U,
			W: e.W - t.l.W,
			S: e.S - t.l.S,
			Y: e.Y - t.l.Y,
			V: e.V,
			ba: e.ba
		}, n = ch(uh(new lh(), t.D), 1);
		r = Ih(t, r), xh(t, n = Sr(n, 4, dh, r)), t.l = e;
	}
	function Ih(t, e) {
		var r = new sh();
		return t = Dr(t = Mr(t = nr(r, 1, Qt(t.F)), 7, e.S), 5, e.V), t = Dr(t, 6, e.ba), e.W > 0 && Dr(t, 4, e.Y / e.W), 0 !== e.R && (r = Mr(r = nh(3), 2, e.R), Rr(t, 8, ih, r)), 0 !== e.U && (e = Mr(r = nh(4), 2, e.U), Rr(t, 8, ih, e)), t;
	}
	var Fh = class {
		constructor(t, e, r) {
			this.v = performance.now(), this.o = performance.now(), this.i = /* @__PURE__ */ new Map(), this.u = 0, this.h = new Lh(), this.l = new Lh(), this.m = new Sh(r), this.D = function(t) {
				switch (t) {
					case "AudioClassifier": return 4;
					case "AudioEmbedder": return 5;
					case "TextClassifier": return 6;
					case "TextEmbedder": return 7;
					case "GestureRecognizer": return 8;
					case "HandDetector": return 9;
					case "HandLandmarker": return 10;
					case "ImageClassifier": return 11;
					case "ImageEmbedder": return 12;
					case "ImageSegmenter": return 13;
					case "ObjectDetector": return 14;
					case "FaceDetector": return 15;
					case "FaceLandmarker": return 16;
					case "InteractiveSegmenter":
					case "InteractiveSegmenterLegacy": return 18;
					case "HolisticLandmarker": return 20;
					case "LlmInference": return 21;
					case "LanguageDetector": return 22;
					case "PoseLandmarker": return 23;
					case "UniversalEmbedder": return 28;
					case "SemanticRetriever": return 29;
					case "DecisionMaker": return 30;
					case "TextSummarizer": return 26;
					case "TextProofreader": return 27;
					case "AudioTranscriber": return 31;
					case "TextToSpeech": return 32;
					case "AudioDictation": return 33;
					default: return 0;
				}
			}(t), this.F = function(t) {
				switch (t) {
					case "IMAGE": return 11;
					case "VIDEO": return 12;
					case "LIVE_STREAM": return 13;
					case "AUDIO_CLIPS": return 14;
					case "AUDIO_STREAM": return 15;
					default: return 10;
				}
			}(e), t = new fh(), "undefined" == typeof navigator ? e = 0 : (e = navigator.userAgent, e = /Android/i.test(e) ? 1 : /iPhone|iPad|iPod/i.test(e) ? 2 : /Windows/i.test(e) ? 5 : /Macintosh/i.test(e) ? 4 : /Linux/i.test(e) ? 3 : 0), t = nr(t, 1, Qt(e)), t = nr(t, 2, pe("")), t = nr(t, 3, pe("")), t = nr(t, 4, pe("1.3.0")), t = nr(t, 5, pe("")), this.C = nr(t, 6, Qt(function() {
				var t = globalThis.__HOST_ENVIRONMENT__;
				if ("string" == typeof t) switch (t) {
					case "ANDROID": return 1;
					case "IOS": return 2;
					case "PYTHON": return 3;
					case "WEB": break;
					case "FLUTTER": return 5;
					case "FLUTTER_WEB": return 6;
					default: return 0;
				}
				return 4;
			}()));
		}
		xa() {
			var t = new hh();
			t = Dr(t = nr(t, 1, Qt(this.F)), 3, performance.now() - this.v), xh(this, t = Sr(ch(uh(new lh(), this.D), 0), 3, dh, t)), this.o = performance.now();
		}
		ya(t) {
			var e = this.i.get(t);
			if (void 0 !== e && (this.i.delete(t), t = performance.now() - e, ++this.h.W, this.h.Y += t, this.h.V = Math.max(this.h.V, t), this.u = Math.max(this.u, t), performance.now() > this.o + 3e4)) {
				for (let [r, n] of this.i.entries()) t = r, n < e && (this.h.S++, this.i.delete(t));
				e = {
					...this.h,
					ba: performance.now() - this.o
				}, this.h.V = 0, this.o = performance.now(), Rh(this, e);
			}
		}
		wa() {
			var t = {
				...this.h,
				S: this.h.S + this.i.size,
				V: this.u,
				ba: performance.now() - this.v
			};
			Rh(this, t);
			var e = new ah();
			e = kr(e, 0, 2, t = Ih(this, t)), xh(this, e = Sr(t = ch(uh(new lh(), this.D), 2), 5, dh, e));
		}
		close() {
			var t = this.m;
			"function" == typeof t.close ? t.close() : t.flush();
		}
	};
	function Ch() {
		var t = navigator;
		return "undefined" != typeof OffscreenCanvas && (!function(t = navigator) {
			return (t = t.userAgent).includes("Safari") && !t.includes("Chrome");
		}(t) || !!((t = t.userAgent.match(/Version\/([\d]+).*Safari/)) && t.length >= 1 && Number(t[1]) >= 17));
	}
	async function Nh(t) {
		if ("function" != typeof importScripts) {
			let e = document.createElement("script");
			return e.src = t.toString(), e.crossOrigin = "anonymous", new Promise((t, r) => {
				e.addEventListener("load", () => {
					t();
				}, !1), e.addEventListener("error", (t) => {
					r(t);
				}, !1), document.body.appendChild(e);
			});
		}
		try {
			importScripts(t.toString());
		} catch (e) {
			if (!(e instanceof TypeError)) throw e;
			{
				let e = self.import;
				e ? await e(t.toString()) : await import(t.toString());
			}
		}
	}
	function Oh(t) {
		return void 0 !== t.videoWidth ? [t.videoWidth, t.videoHeight] : void 0 !== t.naturalWidth ? [t.naturalWidth, t.naturalHeight] : void 0 !== t.displayWidth ? [t.displayWidth, t.displayHeight] : [t.width, t.height];
	}
	function Mh(t, e, r) {
		t.o || console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"), r(e = t.j.stringToNewUTF8(e)), t.j._free(e);
	}
	function Dh(t, e, r) {
		if (!t.j.canvas) throw Error("No OpenGL canvas configured.");
		if (r ? t.j._bindTextureToStream(r) : t.j._bindTextureToCanvas(), !(r = t.j.canvas.getContext("webgl2") || t.j.canvas.getContext("webgl"))) throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");
		t.j.gpuOriginForWebTexturesIsBottomLeft && r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL, !0), r.texImage2D(r.TEXTURE_2D, 0, r.RGBA, r.RGBA, r.UNSIGNED_BYTE, e), t.j.gpuOriginForWebTexturesIsBottomLeft && r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL, !1);
		var [n, i] = Oh(e);
		return !t.l || n === t.j.canvas.width && i === t.j.canvas.height || (t.j.canvas.width = n, t.j.canvas.height = i), [n, i];
	}
	function Ph(t, e, r) {
		t.o || console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");
		var n = new Uint32Array(e.length);
		for (let r = 0; r < e.length; r++) n[r] = t.j.stringToNewUTF8(e[r]);
		e = t.j._malloc(4 * n.length), t.j.HEAPU32.set(n, e >> 2), r(e);
		for (let e of n) t.j._free(e);
		t.j._free(e);
	}
	function $h(t, e, r) {
		t.j.simpleListeners = t.j.simpleListeners || {}, t.j.simpleListeners[e] = r;
	}
	function Uh(t, e, r) {
		var n = [];
		t.j.simpleListeners = t.j.simpleListeners || {}, t.j.simpleListeners[e] = (t, e, i) => {
			e ? (r(n, i), n = []) : n.push(t);
		};
	}
	var Bh = class {
		constructor(t, e) {
			this.l = !0, this.j = t, this.h = null, this.i = 0, this.o = "function" == typeof this.j._addIntToInputStream, void 0 !== e ? this.j.canvas = e : Ch() ? this.j.canvas = new OffscreenCanvas(1, 1) : (console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."), this.j.canvas = document.createElement("canvas"));
		}
		async initializeGraph(t) {
			var e = await (await fetch(t)).arrayBuffer();
			t = !(t.endsWith(".pbtxt") || t.endsWith(".textproto")), this.setGraph(new Uint8Array(e), t);
		}
		setGraphFromString(t) {
			this.setGraph(new TextEncoder().encode(t), !1);
		}
		setGraph(t, e) {
			var r = t.length, n = this.j._malloc(r);
			this.j.HEAPU8.set(t, n), e ? this.j._changeBinaryGraph(r, n) : this.j._changeTextGraph(r, n), this.j._free(n);
		}
		configureAudio(t, e, r, n, i) {
			this.j._configureAudio || console.warn("Attempting to use configureAudio without support for input audio. Is build dep \":gl_graph_runner_audio\" missing?"), Mh(this, n || "input_audio", (n) => {
				Mh(this, i = i || "audio_header", (i) => {
					this.j._configureAudio(n, i, t, e ?? 0, r);
				});
			});
		}
		setAutoResizeCanvas(t) {
			this.l = t;
		}
		setAutoRenderToScreen(t) {
			this.j._setAutoRenderToScreen(t);
		}
		setGpuBufferVerticalFlip(t) {
			this.j.gpuOriginForWebTexturesIsBottomLeft = t;
		}
		ja(t) {
			$h(this, "__graph_config__", (e) => {
				t(e);
			}), Mh(this, "__graph_config__", (t) => {
				this.j._getGraphConfig(t, void 0);
			}), delete this.j.simpleListeners.__graph_config__;
		}
		attachErrorListener(t) {
			this.j.errorListener = t;
		}
		attachEmptyPacketListener(t, e) {
			this.j.emptyPacketListeners = this.j.emptyPacketListeners || {}, this.j.emptyPacketListeners[t] = e;
		}
		addAudioToStream(t, e, r) {
			this.addAudioToStreamWithShape(t, 0, 0, e, r);
		}
		addAudioToStreamWithShape(t, e, r, n, i) {
			var s = 4 * t.length;
			this.i !== s && (this.h && this.j._free(this.h), this.h = this.j._malloc(s), this.i = s), this.j.HEAPF32.set(t, this.h / 4), Mh(this, n, (t) => {
				this.j._addAudioToInputStream(this.h, e, r, t, i);
			});
		}
		addGpuBufferToStream(t, e, r) {
			Mh(this, e, (e) => {
				var [n, i] = Dh(this, t, e);
				this.j._addBoundTextureToStream(e, n, i, r);
			});
		}
		addBoolToStream(t, e, r) {
			Mh(this, e, (e) => {
				this.j._addBoolToInputStream(t, e, r);
			});
		}
		addDoubleToStream(t, e, r) {
			Mh(this, e, (e) => {
				this.j._addDoubleToInputStream(t, e, r);
			});
		}
		addFloatToStream(t, e, r) {
			Mh(this, e, (e) => {
				this.j._addFloatToInputStream(t, e, r);
			});
		}
		addIntToStream(t, e, r) {
			Mh(this, e, (e) => {
				this.j._addIntToInputStream(t, e, r);
			});
		}
		addUintToStream(t, e, r) {
			Mh(this, e, (e) => {
				this.j._addUintToInputStream(t, e, r);
			});
		}
		addStringToStream(t, e, r) {
			Mh(this, e, (e) => {
				Mh(this, t, (t) => {
					this.j._addStringToInputStream(t, e, r);
				});
			});
		}
		addStringRecordToStream(t, e, r) {
			Mh(this, e, (e) => {
				Ph(this, Object.keys(t), (n) => {
					Ph(this, Object.values(t), (i) => {
						this.j._addFlatHashMapToInputStream(n, i, Object.keys(t).length, e, r);
					});
				});
			});
		}
		addProtoToStream(t, e, r, n) {
			Mh(this, r, (r) => {
				Mh(this, e, (e) => {
					var i = this.j._malloc(t.length);
					this.j.HEAPU8.set(t, i), this.j._addProtoToInputStream(i, t.length, e, r, n), this.j._free(i);
				});
			});
		}
		addEmptyPacketToStream(t, e) {
			Mh(this, t, (t) => {
				this.j._addEmptyPacketToInputStream(t, e);
			});
		}
		addBoolVectorToStream(t, e, r) {
			Mh(this, e, (e) => {
				var n = this.j._allocateBoolVector(t.length);
				if (!n) throw Error("Unable to allocate new bool vector on heap.");
				for (let e of t) this.j._addBoolVectorEntry(n, e);
				this.j._addBoolVectorToInputStream(n, e, r);
			});
		}
		addDoubleVectorToStream(t, e, r) {
			Mh(this, e, (e) => {
				var n = this.j._allocateDoubleVector(t.length);
				if (!n) throw Error("Unable to allocate new double vector on heap.");
				for (let e of t) this.j._addDoubleVectorEntry(n, e);
				this.j._addDoubleVectorToInputStream(n, e, r);
			});
		}
		addFloatVectorToStream(t, e, r) {
			Mh(this, e, (e) => {
				var n = this.j._allocateFloatVector(t.length);
				if (!n) throw Error("Unable to allocate new float vector on heap.");
				for (let e of t) this.j._addFloatVectorEntry(n, e);
				this.j._addFloatVectorToInputStream(n, e, r);
			});
		}
		addIntVectorToStream(t, e, r) {
			Mh(this, e, (e) => {
				var n = this.j._allocateIntVector(t.length);
				if (!n) throw Error("Unable to allocate new int vector on heap.");
				for (let e of t) this.j._addIntVectorEntry(n, e);
				this.j._addIntVectorToInputStream(n, e, r);
			});
		}
		addUintVectorToStream(t, e, r) {
			Mh(this, e, (e) => {
				var n = this.j._allocateUintVector(t.length);
				if (!n) throw Error("Unable to allocate new unsigned int vector on heap.");
				for (let e of t) this.j._addUintVectorEntry(n, e);
				this.j._addUintVectorToInputStream(n, e, r);
			});
		}
		addStringVectorToStream(t, e, r) {
			Mh(this, e, (e) => {
				var n = this.j._allocateStringVector(t.length);
				if (!n) throw Error("Unable to allocate new string vector on heap.");
				for (let e of t) Mh(this, e, (t) => {
					this.j._addStringVectorEntry(n, t);
				});
				this.j._addStringVectorToInputStream(n, e, r);
			});
		}
		addBoolToInputSidePacket(t, e) {
			Mh(this, e, (e) => {
				this.j._addBoolToInputSidePacket(t, e);
			});
		}
		addDoubleToInputSidePacket(t, e) {
			Mh(this, e, (e) => {
				this.j._addDoubleToInputSidePacket(t, e);
			});
		}
		addFloatToInputSidePacket(t, e) {
			Mh(this, e, (e) => {
				this.j._addFloatToInputSidePacket(t, e);
			});
		}
		addIntToInputSidePacket(t, e) {
			Mh(this, e, (e) => {
				this.j._addIntToInputSidePacket(t, e);
			});
		}
		addUintToInputSidePacket(t, e) {
			Mh(this, e, (e) => {
				this.j._addUintToInputSidePacket(t, e);
			});
		}
		addStringToInputSidePacket(t, e) {
			Mh(this, e, (e) => {
				Mh(this, t, (t) => {
					this.j._addStringToInputSidePacket(t, e);
				});
			});
		}
		addProtoToInputSidePacket(t, e, r) {
			Mh(this, r, (r) => {
				Mh(this, e, (e) => {
					var n = this.j._malloc(t.length);
					this.j.HEAPU8.set(t, n), this.j._addProtoToInputSidePacket(n, t.length, e, r), this.j._free(n);
				});
			});
		}
		addBoolVectorToInputSidePacket(t, e) {
			Mh(this, e, (e) => {
				var r = this.j._allocateBoolVector(t.length);
				if (!r) throw Error("Unable to allocate new bool vector on heap.");
				for (let e of t) this.j._addBoolVectorEntry(r, e);
				this.j._addBoolVectorToInputSidePacket(r, e);
			});
		}
		addDoubleVectorToInputSidePacket(t, e) {
			Mh(this, e, (e) => {
				var r = this.j._allocateDoubleVector(t.length);
				if (!r) throw Error("Unable to allocate new double vector on heap.");
				for (let e of t) this.j._addDoubleVectorEntry(r, e);
				this.j._addDoubleVectorToInputSidePacket(r, e);
			});
		}
		addFloatVectorToInputSidePacket(t, e) {
			Mh(this, e, (e) => {
				var r = this.j._allocateFloatVector(t.length);
				if (!r) throw Error("Unable to allocate new float vector on heap.");
				for (let e of t) this.j._addFloatVectorEntry(r, e);
				this.j._addFloatVectorToInputSidePacket(r, e);
			});
		}
		addIntVectorToInputSidePacket(t, e) {
			Mh(this, e, (e) => {
				var r = this.j._allocateIntVector(t.length);
				if (!r) throw Error("Unable to allocate new int vector on heap.");
				for (let e of t) this.j._addIntVectorEntry(r, e);
				this.j._addIntVectorToInputSidePacket(r, e);
			});
		}
		addUintVectorToInputSidePacket(t, e) {
			Mh(this, e, (e) => {
				var r = this.j._allocateUintVector(t.length);
				if (!r) throw Error("Unable to allocate new unsigned int vector on heap.");
				for (let e of t) this.j._addUintVectorEntry(r, e);
				this.j._addUintVectorToInputSidePacket(r, e);
			});
		}
		addStringVectorToInputSidePacket(t, e) {
			Mh(this, e, (e) => {
				var r = this.j._allocateStringVector(t.length);
				if (!r) throw Error("Unable to allocate new string vector on heap.");
				for (let e of t) Mh(this, e, (t) => {
					this.j._addStringVectorEntry(r, t);
				});
				this.j._addStringVectorToInputSidePacket(r, e);
			});
		}
		attachBoolListener(t, e) {
			$h(this, t, e), Mh(this, t, (t) => {
				this.j._attachBoolListener(t);
			});
		}
		attachBoolVectorListener(t, e) {
			Uh(this, t, e), Mh(this, t, (t) => {
				this.j._attachBoolVectorListener(t);
			});
		}
		attachIntListener(t, e) {
			$h(this, t, e), Mh(this, t, (t) => {
				this.j._attachIntListener(t);
			});
		}
		attachIntVectorListener(t, e) {
			Uh(this, t, e), Mh(this, t, (t) => {
				this.j._attachIntVectorListener(t);
			});
		}
		attachUintListener(t, e) {
			$h(this, t, e), Mh(this, t, (t) => {
				this.j._attachUintListener(t);
			});
		}
		attachUintVectorListener(t, e) {
			Uh(this, t, e), Mh(this, t, (t) => {
				this.j._attachUintVectorListener(t);
			});
		}
		attachDoubleListener(t, e) {
			$h(this, t, e), Mh(this, t, (t) => {
				this.j._attachDoubleListener(t);
			});
		}
		attachDoubleVectorListener(t, e) {
			Uh(this, t, e), Mh(this, t, (t) => {
				this.j._attachDoubleVectorListener(t);
			});
		}
		attachFloatListener(t, e) {
			$h(this, t, e), Mh(this, t, (t) => {
				this.j._attachFloatListener(t);
			});
		}
		attachFloatVectorListener(t, e) {
			Uh(this, t, e), Mh(this, t, (t) => {
				this.j._attachFloatVectorListener(t);
			});
		}
		attachStringListener(t, e) {
			$h(this, t, e), Mh(this, t, (t) => {
				this.j._attachStringListener(t);
			});
		}
		attachStringVectorListener(t, e) {
			Uh(this, t, e), Mh(this, t, (t) => {
				this.j._attachStringVectorListener(t);
			});
		}
		attachProtoListener(t, e, r) {
			$h(this, t, e), Mh(this, t, (t) => {
				this.j._attachProtoListener(t, r || !1);
			});
		}
		attachProtoVectorListener(t, e, r) {
			Uh(this, t, e), Mh(this, t, (t) => {
				this.j._attachProtoVectorListener(t, r || !1);
			});
		}
		attachAudioListener(t, e, r) {
			this.j._attachAudioListener || console.warn("Attempting to use attachAudioListener without support for output audio. Is build dep \":gl_graph_runner_audio_out\" missing?"), $h(this, t, (t, r) => {
				t = new Float32Array(t.buffer, t.byteOffset, t.length / 4), e(t, r);
			}), Mh(this, t, (t) => {
				this.j._attachAudioListener(t, r || !1);
			});
		}
		finishProcessing() {
			this.j._waitUntilIdle();
		}
		closeGraph() {
			this.j._closeGraph(), this.j.simpleListeners = void 0, this.j.emptyPacketListeners = void 0;
		}
	};
	function jh(t) {
		return class extends t {
			get oa() {
				return this.j;
			}
			Ra() {
				if ("function" == typeof this.oa._mediapipeLoggerGetEncodedApiKey) {
					let t = this.oa._mediapipeLoggerGetEncodedApiKey();
					return this.oa._decodeBase64(t);
				}
			}
		};
	}
	function Gh(t) {
		return class extends t {
			Ya() {
				this.j._registerModelResourcesGraphService();
			}
		};
	}
	var Vh = jh(Gh(Bh));
	var Hh = class extends Vh {};
	async function Kh(t, e, r, n) {
		return t = await (async (t, e, r, n, i) => {
			if (e && await Nh(e), !self.ModuleFactory) throw Error("ModuleFactory not set.");
			if (r && (await Nh(r), !self.ModuleFactory)) throw Error("ModuleFactory not set.");
			return self.Module && i && ((e = self.Module).locateFile = i.locateFile, i.mainScriptUrlOrBlob && (e.mainScriptUrlOrBlob = i.mainScriptUrlOrBlob)), i = await self.ModuleFactory(self.Module || i), self.ModuleFactory = self.Module = void 0, new t(i, n);
		})(t, r.wasmLoaderPath, r.assetLoaderPath, e, { locateFile: (t) => t.endsWith(".wasm") ? r.wasmBinaryPath.toString() : r.assetBinaryPath && t.endsWith(".data") ? r.assetBinaryPath.toString() : t }), function(t, e) {
			e = e.runningMode ?? "";
			var r = t.h.Ra();
			t.o = new Fh(t.D(), e, r);
		}(t, n), await t.A(n), t;
	}
	async function Xh(t, e, r, n) {
		return Kh(t, e, r, n);
	}
	function Wh(t, e, r) {
		try {
			t.h.j.FS_unlink(`/${r}`);
		} catch {}
		t.h.j.FS_createDataFile("/", r, e, !0, !1, !0), Yh(t, `/${r}`);
	}
	function Yh(t, e) {
		var r = Ar(t.baseOptions, Ko, 1) || new Ko();
		"string" == typeof e ? (nr(r, 2, pe(e)), nr(r, 1)) : e instanceof Uint8Array && (nr(r, 1, lt(e, !1)), nr(r, 2)), kr(t.baseOptions, 0, 1, r);
	}
	function zh(t) {
		try {
			let e = t.L.length;
			if (1 === e) throw Error(t.L[0].message);
			if (e > 1) throw Error("Encountered multiple errors: " + t.L.map((t) => t.message).join(", "));
		} finally {
			t.L = [];
		}
	}
	function qh(t, e) {
		t.J = Math.max(t.J, e);
	}
	function Jh(t, e) {
		t.F = new oo(), Ur(t.F, 2, "PassThroughCalculator"), io$1(t.F, "free_memory"), so(t.F, "free_memory_unused_out"), lo(e, "free_memory"), co(e, t.F);
	}
	function Zh(t, e) {
		io$1(t.F, e), so(t.F, e + "_unused_out");
	}
	function Qh(t) {
		t.h.addBoolToStream(!0, "free_memory", t.J);
	}
	var tu = class {
		constructor(t) {
			this.h = t, this.L = [], this.J = 0, this.h.setAutoRenderToScreen(!1);
		}
		l(t, e = !0, r = !1, n = !1) {
			if (e) {
				let e = t.baseOptions || {};
				if (t.baseOptions?.modelAssetBuffer && t.baseOptions?.modelAssetPath) throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");
				if (!(Ar(this.baseOptions, Ko, 1)?.h() || Ar(this.baseOptions, Ko, 1)?.l() || t.baseOptions?.modelAssetBuffer || t.baseOptions?.modelAssetPath)) throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");
				(function(t, e, r = !1) {
					var n = Ar(t.baseOptions, Vo, 3);
					if (!n) {
						var i = n = new Vo(), s = new Js();
						Sr(i, 4, Ho, s);
					}
					"delegate" in e && ("GPU" === e.delegate ? (e = n, i = new Hs(), Sr(e, 2, Ho, i)) : (e = n, i = new Js(), Sr(e, 4, Ho, i))), r && (r = n.l(), e = n.h() || !0 === r?.h(), r = new Ys(), e ? kr(r, 0, 9, e = new Ws()) : kr(r, 0, 8, e = new Xs()), Sr(n, 6, Ho, r)), kr(t.baseOptions, 0, 3, n);
				})(this, e, n);
				let i = r ? "model.litertlm" : "model.dat";
				if (e.modelAssetPath) return fetch(e.modelAssetPath.toString()).then((t) => {
					if (t.ok) return t.arrayBuffer();
					throw Error(`Failed to fetch model: ${e.modelAssetPath} (${t.status})`);
				}).then((t) => {
					Wh(this, new Uint8Array(t), i), this.u(), this.M();
				});
				if (e.modelAssetBuffer instanceof Uint8Array) r ? Wh(this, e.modelAssetBuffer, i) : Yh(this, e.modelAssetBuffer);
				else if (e.modelAssetBuffer) return async function(t) {
					for (var e = [], r = 0;;) {
						let { done: n, value: i } = await t.read();
						if (n) break;
						e.push(i), r += i.length;
					}
					if (0 === e.length) return /* @__PURE__ */ new Uint8Array(0);
					if (1 === e.length) return e[0];
					t = new Uint8Array(r), r = 0;
					for (let n of e) t.set(n, r), r += n.length;
					return t;
				}(e.modelAssetBuffer).then((t) => {
					r ? Wh(this, t, i) : Yh(this, t), this.u(), this.M();
				});
			}
			return this.u(), this.M(), Promise.resolve();
		}
		M() {}
		ja() {
			var t;
			if (this.h.ja((e) => {
				t = go(e);
			}), !t) throw Error("Failed to retrieve CalculatorGraphConfig");
			return t;
		}
		setGraph(t, e) {
			this.h.attachErrorListener((t, e) => {
				this.L.push(Error(e));
			}), this.h.Ya(), this.h.setGraph(t, e), this.o?.xa(), this.F = void 0, zh(this);
		}
		finishProcessing(t) {
			this.h.finishProcessing(), zh(this), this.o && void 0 !== t && this.o.ya(t);
		}
		close() {
			this.F = void 0, this.o?.wa(), this.o?.close(), this.h.closeGraph();
		}
	};
	function eu(t, e) {
		if (!t) throw Error(`Unable to obtain required WebGL resource: ${e}`);
		return t;
	}
	tu.prototype.close = tu.prototype.close;
	var ru = class {
		constructor(t, e, r, n) {
			this.h = t, this.i = e, this.o = r, this.l = n;
		}
		bind() {
			this.h.bindVertexArray(this.i);
		}
		close() {
			this.h.deleteVertexArray(this.i), this.h.deleteBuffer(this.o), this.h.deleteBuffer(this.l);
		}
	};
	function nu(t, e, r) {
		var n = t.h;
		if (r = eu(n.createShader(r), "Failed to create WebGL shader"), n.shaderSource(r, e), n.compileShader(r), !n.getShaderParameter(r, n.COMPILE_STATUS)) throw Error(`Could not compile WebGL shader: ${n.getShaderInfoLog(r)}`);
		return n.attachShader(t.i, r), r;
	}
	function iu(t, e) {
		var r = t.h, n = eu(r.createVertexArray(), "Failed to create vertex array");
		r.bindVertexArray(n);
		var i = eu(r.createBuffer(), "Failed to create buffer");
		r.bindBuffer(r.ARRAY_BUFFER, i), r.enableVertexAttribArray(t.G), r.vertexAttribPointer(t.G, 2, r.FLOAT, !1, 0, 0), r.bufferData(r.ARRAY_BUFFER, new Float32Array([
			-1,
			-1,
			-1,
			1,
			1,
			1,
			1,
			-1
		]), r.STATIC_DRAW);
		var s = eu(r.createBuffer(), "Failed to create buffer");
		return r.bindBuffer(r.ARRAY_BUFFER, s), r.enableVertexAttribArray(t.L), r.vertexAttribPointer(t.L, 2, r.FLOAT, !1, 0, 0), r.bufferData(r.ARRAY_BUFFER, new Float32Array(e ? [
			0,
			1,
			0,
			0,
			1,
			0,
			1,
			1
		] : [
			0,
			0,
			0,
			1,
			1,
			1,
			1,
			0
		]), r.STATIC_DRAW), r.bindBuffer(r.ARRAY_BUFFER, null), r.bindVertexArray(null), new ru(r, n, i, s);
	}
	function su(t, e) {
		if (t.h) {
			if (e !== t.h) throw Error("Cannot change GL context once initialized");
		} else t.h = e;
	}
	function ou(t, e, r, n) {
		return su(t, e), t.i || (t.o(), t.J()), r ? (t.m || (t.m = iu(t, !0)), r = t.m) : (t.F || (t.F = iu(t, !1)), r = t.F), e.useProgram(t.i), r.bind(), t.l(), t = n(), r.h.bindVertexArray(null), t;
	}
	function au(t, e, r) {
		return su(t, e), t = eu(e.createTexture(), "Failed to create texture"), e.bindTexture(e.TEXTURE_2D, t), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, r ?? e.LINEAR), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, r ?? e.LINEAR), e.bindTexture(e.TEXTURE_2D, null), t;
	}
	function hu(t, e, r) {
		su(t, e), t.D || (t.D = eu(e.createFramebuffer(), "Failed to create framebuffe.")), e.bindFramebuffer(e.FRAMEBUFFER, t.D), e.framebufferTexture2D(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0, e.TEXTURE_2D, r, 0);
	}
	function uu(t) {
		t.h?.bindFramebuffer(t.h.FRAMEBUFFER, null);
	}
	var cu = class {
		C() {
			return "\n  precision mediump float;\n  varying vec2 vTex;\n  uniform sampler2D inputTexture;\n  void main() {\n    gl_FragColor = texture2D(inputTexture, vTex);\n  }\n ";
		}
		o() {
			var t = this.h;
			if (this.i = eu(t.createProgram(), "Failed to create WebGL program"), this.ea = nu(this, "\n  attribute vec2 aVertex;\n  attribute vec2 aTex;\n  varying vec2 vTex;\n  void main(void) {\n    gl_Position = vec4(aVertex, 0.0, 1.0);\n    vTex = aTex;\n  }", t.VERTEX_SHADER), this.aa = nu(this, this.C(), t.FRAGMENT_SHADER), t.linkProgram(this.i), !t.getProgramParameter(this.i, t.LINK_STATUS)) throw Error(`Error during program linking: ${t.getProgramInfoLog(this.i)}`);
			this.G = t.getAttribLocation(this.i, "aVertex"), this.L = t.getAttribLocation(this.i, "aTex");
		}
		J() {}
		l() {}
		close() {
			if (this.i) {
				let t = this.h;
				t.deleteProgram(this.i), t.deleteShader(this.ea), t.deleteShader(this.aa);
			}
			this.D && this.h.deleteFramebuffer(this.D), this.F && this.F.close(), this.m && this.m.close();
		}
	};
	var lu = class extends cu {
		C() {
			return "\n  precision mediump float;\n  uniform sampler2D backgroundTexture;\n  uniform sampler2D maskTexture;\n  uniform sampler2D colorMappingTexture;\n  varying vec2 vTex;\n  void main() {\n    vec4 backgroundColor = texture2D(backgroundTexture, vTex);\n    float category = texture2D(maskTexture, vTex).r;\n    vec4 categoryColor = texture2D(colorMappingTexture, vec2(category, 0.0));\n    gl_FragColor = mix(backgroundColor, categoryColor, categoryColor.a);\n  }\n ";
		}
		J() {
			var t = this.h;
			t.activeTexture(t.TEXTURE1), this.v = au(this, t, t.LINEAR), t.activeTexture(t.TEXTURE2), this.u = au(this, t, t.NEAREST);
		}
		o() {
			super.o();
			var t = this.h;
			this.P = eu(t.getUniformLocation(this.i, "backgroundTexture"), "Uniform location"), this.Z = eu(t.getUniformLocation(this.i, "colorMappingTexture"), "Uniform location"), this.M = eu(t.getUniformLocation(this.i, "maskTexture"), "Uniform location");
		}
		l() {
			super.l();
			var t = this.h;
			t.uniform1i(this.M, 0), t.uniform1i(this.P, 1), t.uniform1i(this.Z, 2);
		}
		close() {
			this.v && this.h.deleteTexture(this.v), this.u && this.h.deleteTexture(this.u), super.close();
		}
	};
	var du = class extends cu {
		C() {
			return "\n  precision mediump float;\n  uniform sampler2D maskTexture;\n  uniform sampler2D defaultTexture;\n  uniform sampler2D overlayTexture;\n  varying vec2 vTex;\n  void main() {\n    float confidence = texture2D(maskTexture, vTex).r;\n    vec4 defaultColor = texture2D(defaultTexture, vTex);\n    vec4 overlayColor = texture2D(overlayTexture, vTex);\n    // Apply the alpha from the overlay and merge in the default color\n    overlayColor = mix(defaultColor, overlayColor, overlayColor.a);\n    gl_FragColor = mix(defaultColor, overlayColor, confidence);\n  }\n ";
		}
		J() {
			var t = this.h;
			t.activeTexture(t.TEXTURE1), this.u = au(this, t), t.activeTexture(t.TEXTURE2), this.v = au(this, t);
		}
		o() {
			super.o();
			var t = this.h;
			this.M = eu(t.getUniformLocation(this.i, "defaultTexture"), "Uniform location"), this.P = eu(t.getUniformLocation(this.i, "overlayTexture"), "Uniform location"), this.K = eu(t.getUniformLocation(this.i, "maskTexture"), "Uniform location");
		}
		l() {
			super.l();
			var t = this.h;
			t.uniform1i(this.K, 0), t.uniform1i(this.M, 1), t.uniform1i(this.P, 2);
		}
		close() {
			this.u && this.h.deleteTexture(this.u), this.v && this.h.deleteTexture(this.v), super.close();
		}
	};
	function fu(t, e) {
		switch (e) {
			case 0: return t.h.find((t) => t instanceof Uint8Array);
			case 1: return t.h.find((t) => t instanceof Float32Array);
			case 2: return t.h.find((t) => "undefined" != typeof WebGLTexture && t instanceof WebGLTexture);
			default: throw Error(`Type is not supported: ${e}`);
		}
	}
	function pu(t) {
		var e = fu(t, 1);
		if (!e) {
			if (e = fu(t, 0)) e = new Float32Array(e).map((t) => t / 255);
			else {
				e = new Float32Array(t.width * t.height);
				let n = gu(t);
				var r = _u(t);
				if (hu(r, n, mu(t)), "iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform) || navigator.userAgent.includes("Mac") && "document" in self && "ontouchend" in self.document) {
					r = new Float32Array(t.width * t.height * 4), n.readPixels(0, 0, t.width, t.height, n.RGBA, n.FLOAT, r);
					for (let t = 0, n = 0; t < e.length; ++t, n += 4) e[t] = r[n];
				} else n.readPixels(0, 0, t.width, t.height, n.RED, n.FLOAT, e);
			}
			t.h.push(e);
		}
		return e;
	}
	function mu(t) {
		var e = fu(t, 2);
		if (!e) {
			let r = gu(t);
			e = yu(t);
			let n = pu(t), i = vu(t);
			r.texImage2D(r.TEXTURE_2D, 0, i, t.width, t.height, 0, r.RED, r.FLOAT, n), Eu(t);
		}
		return e;
	}
	function gu(t) {
		if (!t.canvas) throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");
		return t.i || (t.i = eu(t.canvas.getContext("webgl2"), "You cannot use a canvas that is already bound to a different type of rendering context.")), t.i;
	}
	function vu(t) {
		if (t = gu(t), !Au) if (t.getExtension("EXT_color_buffer_float") && t.getExtension("OES_texture_float_linear") && t.getExtension("EXT_float_blend")) Au = t.R32F;
		else {
			if (!t.getExtension("EXT_color_buffer_half_float")) throw Error("GPU does not fully support 4-channel float32 or float16 formats");
			Au = t.R16F;
		}
		return Au;
	}
	function _u(t) {
		return t.l || (t.l = new cu()), t.l;
	}
	function yu(t) {
		var e = gu(t);
		e.viewport(0, 0, t.width, t.height), e.activeTexture(e.TEXTURE0);
		var r = fu(t, 2);
		return r || (r = au(_u(t), e, t.o ? e.LINEAR : e.NEAREST), t.h.push(r), t.u = !0), e.bindTexture(e.TEXTURE_2D, r), r;
	}
	function Eu(t) {
		t.i.bindTexture(t.i.TEXTURE_2D, null);
	}
	var Au;
	var wu = class {
		constructor(t, e, r, n, i, s, o) {
			this.h = t, this.o = e, this.u = r, this.canvas = n, this.l = i, this.width = s, this.height = o, this.u && 0 === --Tu && console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.");
		}
		Ta() {
			return !!fu(this, 0);
		}
		ta() {
			return !!fu(this, 1);
		}
		X() {
			return !!fu(this, 2);
		}
		sa() {
			return (e = fu(t = this, 0)) || (e = pu(t), e = new Uint8Array(e.map((t) => Math.round(255 * t))), t.h.push(e)), e;
			var t, e;
		}
		ra() {
			return pu(this);
		}
		T() {
			return mu(this);
		}
		clone() {
			var t = [];
			for (let e of this.h) {
				let r;
				if (e instanceof Uint8Array) r = new Uint8Array(e);
				else if (e instanceof Float32Array) r = new Float32Array(e);
				else {
					if (!(e instanceof WebGLTexture)) throw Error(`Type is not supported: ${e}`);
					{
						let t = gu(this), e = _u(this);
						t.activeTexture(t.TEXTURE1), r = au(e, t, this.o ? t.LINEAR : t.NEAREST), t.bindTexture(t.TEXTURE_2D, r);
						let n = vu(this);
						t.texImage2D(t.TEXTURE_2D, 0, n, this.width, this.height, 0, t.RED, t.FLOAT, null), t.bindTexture(t.TEXTURE_2D, null), hu(e, t, r), ou(e, t, !1, () => {
							yu(this), t.clearColor(0, 0, 0, 0), t.clear(t.COLOR_BUFFER_BIT), t.drawArrays(t.TRIANGLE_FAN, 0, 4), Eu(this);
						}), uu(e), Eu(this);
					}
				}
				t.push(r);
			}
			return new wu(t, this.o, this.X(), this.canvas, this.l, this.width, this.height);
		}
		close() {
			this.u && gu(this).deleteTexture(fu(this, 2)), Tu = -1;
		}
	};
	wu.prototype.close = wu.prototype.close, wu.prototype.clone = wu.prototype.clone, wu.prototype.getAsWebGLTexture = wu.prototype.T, wu.prototype.getAsFloat32Array = wu.prototype.ra, wu.prototype.getAsUint8Array = wu.prototype.sa, wu.prototype.hasWebGLTexture = wu.prototype.X, wu.prototype.hasFloat32Array = wu.prototype.ta, wu.prototype.hasUint8Array = wu.prototype.Ta;
	var Tu = 250;
	var bu = {
		color: "white",
		lineWidth: 4,
		radius: 6
	};
	function ku(t) {
		return {
			...bu,
			fillColor: (t = t || {}).color,
			...t
		};
	}
	function Su(t, e) {
		return t instanceof Function ? t(e) : t;
	}
	function Lu(t, e, r) {
		return Math.max(Math.min(e, r), Math.min(Math.max(e, r), t));
	}
	function xu(t) {
		if (!t.l) throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");
		return t.l;
	}
	function Ru(t) {
		if (!t.u) throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");
		return t.u;
	}
	function Iu(t, e, r) {
		if (e.X()) r(e.T());
		else {
			let n = e.ta() ? e.ra() : e.sa();
			t.o = t.o ?? new cu();
			let i = Ru(t);
			r((t = new wu([n], e.o, !1, i.canvas, t.o, e.width, e.height)).T()), t.close();
		}
	}
	function Fu(t, e, r, n) {
		var i = function(t) {
			return t.h || (t.h = new lu()), t.h;
		}(t), s = Ru(t), o = Array.isArray(r) ? new ImageData(new Uint8ClampedArray(r), 1, 1) : r;
		ou(i, s, !0, () => {
			(function(t, e, r, n) {
				var i = t.h;
				if (i.activeTexture(i.TEXTURE0), i.bindTexture(i.TEXTURE_2D, e), i.activeTexture(i.TEXTURE1), i.bindTexture(i.TEXTURE_2D, t.v), i.texImage2D(i.TEXTURE_2D, 0, i.RGBA, i.RGBA, i.UNSIGNED_BYTE, r), t.K && function(t, e) {
					if (t !== e) return !1;
					t = t.entries(), e = e.entries();
					for (let [r, n] of t) {
						t = r;
						let i = n, s = e.next();
						if (s.done) return !1;
						let [o, a] = s.value;
						if (t !== o || i[0] !== a[0] || i[1] !== a[1] || i[2] !== a[2] || i[3] !== a[3]) return !1;
					}
					return !!e.next().done;
				}(t.K, n)) i.activeTexture(i.TEXTURE2), i.bindTexture(i.TEXTURE_2D, t.u);
				else {
					t.K = n;
					let e = Array(1024).fill(0);
					n.forEach((t, r) => {
						if (4 !== t.length) throw Error(`Color at index ${r} is not a four-channel value.`);
						e[4 * r] = t[0], e[4 * r + 1] = t[1], e[4 * r + 2] = t[2], e[4 * r + 3] = t[3];
					}), i.activeTexture(i.TEXTURE2), i.bindTexture(i.TEXTURE_2D, t.u), i.texImage2D(i.TEXTURE_2D, 0, i.RGBA, 256, 1, 0, i.RGBA, i.UNSIGNED_BYTE, new Uint8Array(e));
				}
			})(i, e, o, n), s.clearColor(0, 0, 0, 0), s.clear(s.COLOR_BUFFER_BIT), s.drawArrays(s.TRIANGLE_FAN, 0, 4);
			var t = i.h;
			t.activeTexture(t.TEXTURE0), t.bindTexture(t.TEXTURE_2D, null), t.activeTexture(t.TEXTURE1), t.bindTexture(t.TEXTURE_2D, null), t.activeTexture(t.TEXTURE2), t.bindTexture(t.TEXTURE_2D, null);
		});
	}
	function Cu(t, e, r, n) {
		var i = Ru(t), s = function(t) {
			return t.i || (t.i = new du()), t.i;
		}(t), o = Array.isArray(r) ? new ImageData(new Uint8ClampedArray(r), 1, 1) : r, a = Array.isArray(n) ? new ImageData(new Uint8ClampedArray(n), 1, 1) : n;
		ou(s, i, !0, () => {
			var t = s.h;
			t.activeTexture(t.TEXTURE0), t.bindTexture(t.TEXTURE_2D, e), t.activeTexture(t.TEXTURE1), t.bindTexture(t.TEXTURE_2D, s.u), t.texImage2D(t.TEXTURE_2D, 0, t.RGBA, t.RGBA, t.UNSIGNED_BYTE, o), t.activeTexture(t.TEXTURE2), t.bindTexture(t.TEXTURE_2D, s.v), t.texImage2D(t.TEXTURE_2D, 0, t.RGBA, t.RGBA, t.UNSIGNED_BYTE, a), i.clearColor(0, 0, 0, 0), i.clear(i.COLOR_BUFFER_BIT), i.drawArrays(i.TRIANGLE_FAN, 0, 4), i.bindTexture(i.TEXTURE_2D, null), (t = s.h).activeTexture(t.TEXTURE0), t.bindTexture(t.TEXTURE_2D, null), t.activeTexture(t.TEXTURE1), t.bindTexture(t.TEXTURE_2D, null), t.activeTexture(t.TEXTURE2), t.bindTexture(t.TEXTURE_2D, null);
		});
	}
	var Nu = class {
		constructor(t, e) {
			"undefined" != typeof CanvasRenderingContext2D && t instanceof CanvasRenderingContext2D || t instanceof OffscreenCanvasRenderingContext2D ? (this.l = t, this.u = e) : this.u = t;
		}
		La(t, e) {
			if (t) {
				var r = xu(this);
				e = ku(e), r.save();
				var n = r.canvas, i = 0;
				for (let s of t) r.fillStyle = Su(e.fillColor, {
					index: i,
					from: s
				}), r.strokeStyle = Su(e.color, {
					index: i,
					from: s
				}), r.lineWidth = Su(e.lineWidth, {
					index: i,
					from: s
				}), (t = new Path2D()).arc(s.x * n.width, s.y * n.height, Su(e.radius, {
					index: i,
					from: s
				}), 0, 2 * Math.PI), r.fill(t), r.stroke(t), ++i;
				r.restore();
			}
		}
		Ka(t, e, r) {
			if (t && e) {
				var n = xu(this);
				r = ku(r), n.save();
				var i = n.canvas, s = 0;
				for (let o of e) {
					n.beginPath(), e = t[o.start];
					let a = t[o.end];
					e && a && (n.strokeStyle = Su(r.color, {
						index: s,
						from: e,
						to: a
					}), n.lineWidth = Su(r.lineWidth, {
						index: s,
						from: e,
						to: a
					}), n.moveTo(e.x * i.width, e.y * i.height), n.lineTo(a.x * i.width, a.y * i.height)), ++s, n.stroke();
				}
				n.restore();
			}
		}
		Ha(t, e) {
			var r = xu(this);
			e = ku(e), r.save(), r.beginPath(), r.lineWidth = Su(e.lineWidth, {}), r.strokeStyle = Su(e.color, {}), r.fillStyle = Su(e.fillColor, {}), r.moveTo(t.originX, t.originY), r.lineTo(t.originX + t.width, t.originY), r.lineTo(t.originX + t.width, t.originY + t.height), r.lineTo(t.originX, t.originY + t.height), r.lineTo(t.originX, t.originY), r.stroke(), r.fill(), r.restore();
		}
		Ia(t, e, r = [
			0,
			0,
			0,
			255
		]) {
			this.l ? function(t, e, r, n) {
				var i = Ru(t);
				Iu(t, e, (e) => {
					Fu(t, e, r, n), (e = xu(t)).drawImage(i.canvas, 0, 0, e.canvas.width, e.canvas.height);
				});
			}(this, t, r, e) : Fu(this, t.T(), r, e);
		}
		Ja(t, e, r) {
			this.l ? function(t, e, r, n) {
				var i = Ru(t);
				Iu(t, e, (e) => {
					Cu(t, e, r, n), (e = xu(t)).drawImage(i.canvas, 0, 0, e.canvas.width, e.canvas.height);
				});
			}(this, t, e, r) : Cu(this, t.T(), e, r);
		}
		close() {
			this.h?.close(), this.h = void 0, this.i?.close(), this.i = void 0, this.o?.close(), this.o = void 0;
		}
	};
	function Ou(t, e) {
		switch (e) {
			case 0: return t.h.find((t) => t instanceof ImageData);
			case 1: return t.h.find((t) => "undefined" != typeof ImageBitmap && t instanceof ImageBitmap);
			case 2: return t.h.find((t) => "undefined" != typeof WebGLTexture && t instanceof WebGLTexture);
			default: throw Error(`Type is not supported: ${e}`);
		}
	}
	function Mu(t) {
		var e = Ou(t, 0);
		if (!e) {
			e = Pu(t);
			let r = $u(t), n = new Uint8Array(t.width * t.height * 4);
			hu(r, e, Du(t)), e.readPixels(0, 0, t.width, t.height, e.RGBA, e.UNSIGNED_BYTE, n), uu(r), e = new ImageData(new Uint8ClampedArray(n.buffer), t.width, t.height), t.h.push(e);
		}
		return e;
	}
	function Du(t) {
		var e = Ou(t, 2);
		if (!e) {
			let r = Pu(t);
			e = Uu(t);
			let n = Ou(t, 1) || Mu(t);
			r.texImage2D(r.TEXTURE_2D, 0, r.RGBA, r.RGBA, r.UNSIGNED_BYTE, n), Bu(t);
		}
		return e;
	}
	function Pu(t) {
		if (!t.canvas) throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");
		return t.i || (t.i = eu(t.canvas.getContext("webgl2"), "You cannot use a canvas that is already bound to a different type of rendering context.")), t.i;
	}
	function $u(t) {
		return t.l || (t.l = new cu()), t.l;
	}
	function Uu(t) {
		var e = Pu(t);
		e.viewport(0, 0, t.width, t.height), e.activeTexture(e.TEXTURE0);
		var r = Ou(t, 2);
		return r || (r = au($u(t), e), t.h.push(r), t.o = !0), e.bindTexture(e.TEXTURE_2D, r), r;
	}
	function Bu(t) {
		t.i.bindTexture(t.i.TEXTURE_2D, null);
	}
	function ju(t) {
		var e = Pu(t);
		return ou($u(t), e, !0, () => function(t, e) {
			var r = t.canvas;
			if (r.width === t.width && r.height === t.height) return e();
			var n = r.width, i = r.height;
			return r.width = t.width, r.height = t.height, t = e(), r.width = n, r.height = i, t;
		}(t, () => {
			if (e.bindFramebuffer(e.FRAMEBUFFER, null), e.clearColor(0, 0, 0, 0), e.clear(e.COLOR_BUFFER_BIT), e.drawArrays(e.TRIANGLE_FAN, 0, 4), !(t.canvas instanceof OffscreenCanvas)) throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");
			return t.canvas.transferToImageBitmap();
		}));
	}
	Nu.prototype.close = Nu.prototype.close, Nu.prototype.drawConfidenceMask = Nu.prototype.Ja, Nu.prototype.drawCategoryMask = Nu.prototype.Ia, Nu.prototype.drawBoundingBox = Nu.prototype.Ha, Nu.prototype.drawConnectors = Nu.prototype.Ka, Nu.prototype.drawLandmarks = Nu.prototype.La, Nu.lerp = function(t, e, r, n, i) {
		return Lu(n * (1 - (t - e) / (r - e)) + i * (1 - (r - t) / (r - e)), n, i);
	}, Nu.clamp = Lu;
	var Gu = class {
		constructor(t, e, r, n, i, s, o) {
			this.h = t, this.u = e, this.o = r, this.canvas = n, this.l = i, this.width = s, this.height = o, (this.u || this.o) && 0 === --Vu && console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.");
		}
		Sa() {
			return !!Ou(this, 0);
		}
		ua() {
			return !!Ou(this, 1);
		}
		X() {
			return !!Ou(this, 2);
		}
		Pa() {
			return Mu(this);
		}
		Oa() {
			var t = Ou(this, 1);
			return t || (Du(this), Uu(this), t = ju(this), Bu(this), this.h.push(t), this.u = !0), t;
		}
		T() {
			return Du(this);
		}
		clone() {
			var t = [];
			for (let e of this.h) {
				let r;
				if (e instanceof ImageData) r = new ImageData(e.data, this.width, this.height);
				else if (e instanceof WebGLTexture) {
					let t = Pu(this), e = $u(this);
					t.activeTexture(t.TEXTURE1), r = au(e, t), t.bindTexture(t.TEXTURE_2D, r), t.texImage2D(t.TEXTURE_2D, 0, t.RGBA, this.width, this.height, 0, t.RGBA, t.UNSIGNED_BYTE, null), t.bindTexture(t.TEXTURE_2D, null), hu(e, t, r), ou(e, t, !1, () => {
						Uu(this), t.clearColor(0, 0, 0, 0), t.clear(t.COLOR_BUFFER_BIT), t.drawArrays(t.TRIANGLE_FAN, 0, 4), Bu(this);
					}), uu(e), Bu(this);
				} else {
					if (!(e instanceof ImageBitmap)) throw Error(`Type is not supported: ${e}`);
					Du(this), Uu(this), r = ju(this), Bu(this);
				}
				t.push(r);
			}
			return new Gu(t, this.ua(), this.X(), this.canvas, this.l, this.width, this.height);
		}
		close() {
			this.u && Ou(this, 1).close(), this.o && Pu(this).deleteTexture(Ou(this, 2)), Vu = -1;
		}
	};
	Gu.prototype.close = Gu.prototype.close, Gu.prototype.clone = Gu.prototype.clone, Gu.prototype.getAsWebGLTexture = Gu.prototype.T, Gu.prototype.getAsImageBitmap = Gu.prototype.Oa, Gu.prototype.getAsImageData = Gu.prototype.Pa, Gu.prototype.hasWebGLTexture = Gu.prototype.X, Gu.prototype.hasImageBitmap = Gu.prototype.ua, Gu.prototype.hasImageData = Gu.prototype.Sa;
	var Vu = 250;
	function Hu(...t) {
		return t.map(([t, e]) => ({
			start: t,
			end: e
		}));
	}
	var Ku;
	var Xu = Gh((Ku = jh(Bh), class extends Ku {
		get na() {
			return this.j;
		}
		Ca(t, e, r) {
			Mh(this, e, (e) => {
				var [n, i] = Dh(this, t, e);
				this.na._addBoundTextureAsImageToStream(e, n, i, r);
			});
		}
		ha(t, e) {
			$h(this, t, e), Mh(this, t, (t) => {
				this.na._attachImageListener(t);
			});
		}
		ia(t, e) {
			Uh(this, t, e), Mh(this, t, (t) => {
				this.na._attachImageVectorListener(t);
			});
		}
	}));
	var Wu = class extends Xu {};
	async function Yu(t, e, r) {
		return Xh(t, r.canvas ?? (Ch() ? void 0 : document.createElement("canvas")), e, r);
	}
	function zu(t, e, r, n) {
		if (t.o && void 0 !== n) {
			var i = Ar(t.baseOptions, Vo, 3);
			i?.h() || i?.l()?.h() ? (++(i = t.o).h.U, i.i.set(n, performance.now())) : (++(i = t.o).h.R, i.i.set(n, performance.now()));
		}
		if (t.pa) {
			if (i = new Fo(), r?.regionOfInterest) {
				if (!t.Ba) throw Error("This task doesn't support region-of-interest.");
				let e = r.regionOfInterest;
				if (e.left >= e.right || e.top >= e.bottom) throw Error("Expected RectF with left < right and top < bottom.");
				if (e.left < 0 || e.top < 0 || e.right > 1 || e.bottom > 1) throw Error("Expected RectF values to be in [0,1].");
				Pr(i, 1, (e.left + e.right) / 2), Pr(i, 2, (e.top + e.bottom) / 2), Pr(i, 4, e.right - e.left), Pr(i, 3, e.bottom - e.top);
			} else Pr(i, 1, .5), Pr(i, 2, .5), Pr(i, 4, 1), Pr(i, 3, 1);
			if (r?.rotationDegrees) {
				if (r?.rotationDegrees % 90 != 0) throw Error("Expected rotation to be a multiple of 90°.");
				if (Pr(i, 5, -Math.PI * r.rotationDegrees / 180), r?.rotationDegrees % 180 != 0) {
					let [t, n] = Oh(e);
					r = Fr(i, 4) * t / n, Pr(i, 4, Fr(i, 3) * n / t), Pr(i, 3, r);
				}
			}
			t.h.addProtoToStream(i.h(), "mediapipe.NormalizedRect", t.pa, n);
		}
		t.h.Ca(e, t.Aa, n ?? performance.now()), t.finishProcessing(n);
	}
	function qu(t, e, r) {
		if (t.K) throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");
		zu(t, e, r, t.J + 1);
	}
	function Ju(t, e, r, n) {
		if (!t.K) throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");
		zu(t, e, r, n);
	}
	function Zu(t, e, r, n) {
		var i = e.data, s = e.width, o = s * (e = e.height);
		if ((i instanceof Uint8Array || i instanceof Float32Array) && i.length !== o) throw Error("Unsupported channel count: " + i.length / o);
		return t = new wu([i], r, !1, t.h.j.canvas, t.ea, s, e), n ? t.clone() : t;
	}
	var Qu = class extends tu {
		constructor(t, e, r, n) {
			super(t), this.h = t, this.Aa = e, this.pa = r, this.Ba = n, this.ea = new cu(), this.K = !1;
		}
		l(t, e = !0, r = !1, n = !1) {
			if ("runningMode" in t) {
				var i = this.K = !!t.runningMode && "IMAGE" !== t.runningMode;
				nr(this.baseOptions, 2, null == i ? i : qt(i));
			}
			if (void 0 !== t.canvas && this.h.j.canvas !== t.canvas) throw Error("You must create a new task to reset the canvas.");
			return super.l(t, e, r, n);
		}
		close() {
			this.ea.close(), super.close();
		}
	};
	Qu.prototype.close = Qu.prototype.close;
	var tc = class extends Qu {
		constructor(t, e) {
			super(new Wu(t, e), "image_in", "norm_rect_in", !1), this.m = { detections: [] }, kr(t = this.i = new qo(), 0, 1, e = new Xo()), Pr(this.i, 2, .5), Pr(this.i, 3, .3);
		}
		D() {
			return "FaceDetector";
		}
		get baseOptions() {
			return Ar(this.i, Xo, 1);
		}
		set baseOptions(t) {
			kr(this.i, 0, 1, t);
		}
		A(t) {
			return "minDetectionConfidence" in t && Pr(this.i, 2, t.minDetectionConfidence ?? .5), "minSuppressionThreshold" in t && Pr(this.i, 3, t.minSuppressionThreshold ?? .3), this.l(t);
		}
		H(t, e) {
			return this.m = { detections: [] }, qu(this, t, e), this.m;
		}
		I(t, e, r) {
			return this.m = { detections: [] }, Ju(this, t, r, e), this.m;
		}
		u() {
			var t = new po();
			lo(t, "image_in"), lo(t, "norm_rect_in"), fo(t, "detections");
			var e = new eo();
			oi(e, Zo, this.i);
			var r = new oo();
			Ur(r, 2, "mediapipe.tasks.vision.face_detector.FaceDetectorGraph"), io$1(r, "IMAGE:image_in"), io$1(r, "NORM_RECT:norm_rect_in"), so(r, "DETECTIONS:detections"), r.A(e), co(t, r), this.h.attachProtoVectorListener("detections", (t, e) => {
				for (let e of t) t = bo(e), this.m.detections.push(qa(t));
				qh(this, e);
			}), this.h.attachEmptyPacketListener("detections", (t) => {
				qh(this, t);
			}), t = t.h(), this.setGraph(new Uint8Array(t), !0);
		}
	};
	tc.prototype.detectForVideo = tc.prototype.I, tc.prototype.detect = tc.prototype.H, tc.prototype.setOptions = tc.prototype.A, tc.createFromModelPath = async function(t, e) {
		return Yu(tc, t, { baseOptions: { modelAssetPath: e } });
	}, tc.createFromModelBuffer = function(t, e) {
		return Yu(tc, t, { baseOptions: { modelAssetBuffer: e } });
	}, tc.createFromOptions = function(t, e) {
		return Yu(tc, t, e);
	};
	var ec = Hu([61, 146], [146, 91], [91, 181], [181, 84], [84, 17], [17, 314], [314, 405], [405, 321], [321, 375], [375, 291], [61, 185], [185, 40], [40, 39], [39, 37], [37, 0], [0, 267], [267, 269], [269, 270], [270, 409], [409, 291], [78, 95], [95, 88], [88, 178], [178, 87], [87, 14], [14, 317], [317, 402], [402, 318], [318, 324], [324, 308], [78, 191], [191, 80], [80, 81], [81, 82], [82, 13], [13, 312], [312, 311], [311, 310], [310, 415], [415, 308]);
	var rc = Hu([263, 249], [249, 390], [390, 373], [373, 374], [374, 380], [380, 381], [381, 382], [382, 362], [263, 466], [466, 388], [388, 387], [387, 386], [386, 385], [385, 384], [384, 398], [398, 362]);
	var nc = Hu([276, 283], [283, 282], [282, 295], [295, 285], [300, 293], [293, 334], [334, 296], [296, 336]);
	var ic = Hu([474, 475], [475, 476], [476, 477], [477, 474]);
	var sc = Hu([33, 7], [7, 163], [163, 144], [144, 145], [145, 153], [153, 154], [154, 155], [155, 133], [33, 246], [246, 161], [161, 160], [160, 159], [159, 158], [158, 157], [157, 173], [173, 133]);
	var oc = Hu([46, 53], [53, 52], [52, 65], [65, 55], [70, 63], [63, 105], [105, 66], [66, 107]);
	var ac = Hu([469, 470], [470, 471], [471, 472], [472, 469]);
	var hc = Hu([10, 338], [338, 297], [297, 332], [332, 284], [284, 251], [251, 389], [389, 356], [356, 454], [454, 323], [323, 361], [361, 288], [288, 397], [397, 365], [365, 379], [379, 378], [378, 400], [400, 377], [377, 152], [152, 148], [148, 176], [176, 149], [149, 150], [150, 136], [136, 172], [172, 58], [58, 132], [132, 93], [93, 234], [234, 127], [127, 162], [162, 21], [21, 54], [54, 103], [103, 67], [67, 109], [109, 10]);
	var uc = [
		...ec,
		...rc,
		...nc,
		...sc,
		...oc,
		...hc
	];
	var cc = Hu([127, 34], [34, 139], [139, 127], [11, 0], [0, 37], [37, 11], [232, 231], [231, 120], [120, 232], [72, 37], [37, 39], [39, 72], [128, 121], [121, 47], [47, 128], [232, 121], [121, 128], [128, 232], [104, 69], [69, 67], [67, 104], [175, 171], [171, 148], [148, 175], [118, 50], [50, 101], [101, 118], [73, 39], [39, 40], [40, 73], [9, 151], [151, 108], [108, 9], [48, 115], [115, 131], [131, 48], [194, 204], [204, 211], [211, 194], [74, 40], [40, 185], [185, 74], [80, 42], [42, 183], [183, 80], [40, 92], [92, 186], [186, 40], [230, 229], [229, 118], [118, 230], [202, 212], [212, 214], [214, 202], [83, 18], [18, 17], [17, 83], [76, 61], [61, 146], [146, 76], [160, 29], [29, 30], [30, 160], [56, 157], [157, 173], [173, 56], [106, 204], [204, 194], [194, 106], [135, 214], [214, 192], [192, 135], [203, 165], [165, 98], [98, 203], [21, 71], [71, 68], [68, 21], [51, 45], [45, 4], [4, 51], [144, 24], [24, 23], [23, 144], [77, 146], [146, 91], [91, 77], [205, 50], [50, 187], [187, 205], [201, 200], [200, 18], [18, 201], [91, 106], [106, 182], [182, 91], [90, 91], [91, 181], [181, 90], [85, 84], [84, 17], [17, 85], [206, 203], [203, 36], [36, 206], [148, 171], [171, 140], [140, 148], [92, 40], [40, 39], [39, 92], [193, 189], [189, 244], [244, 193], [159, 158], [158, 28], [28, 159], [247, 246], [246, 161], [161, 247], [236, 3], [3, 196], [196, 236], [54, 68], [68, 104], [104, 54], [193, 168], [168, 8], [8, 193], [117, 228], [228, 31], [31, 117], [189, 193], [193, 55], [55, 189], [98, 97], [97, 99], [99, 98], [126, 47], [47, 100], [100, 126], [166, 79], [79, 218], [218, 166], [155, 154], [154, 26], [26, 155], [209, 49], [49, 131], [131, 209], [135, 136], [136, 150], [150, 135], [47, 126], [126, 217], [217, 47], [223, 52], [52, 53], [53, 223], [45, 51], [51, 134], [134, 45], [211, 170], [170, 140], [140, 211], [67, 69], [69, 108], [108, 67], [43, 106], [106, 91], [91, 43], [230, 119], [119, 120], [120, 230], [226, 130], [130, 247], [247, 226], [63, 53], [53, 52], [52, 63], [238, 20], [20, 242], [242, 238], [46, 70], [70, 156], [156, 46], [78, 62], [62, 96], [96, 78], [46, 53], [53, 63], [63, 46], [143, 34], [34, 227], [227, 143], [123, 117], [117, 111], [111, 123], [44, 125], [125, 19], [19, 44], [236, 134], [134, 51], [51, 236], [216, 206], [206, 205], [205, 216], [154, 153], [153, 22], [22, 154], [39, 37], [37, 167], [167, 39], [200, 201], [201, 208], [208, 200], [36, 142], [142, 100], [100, 36], [57, 212], [212, 202], [202, 57], [20, 60], [60, 99], [99, 20], [28, 158], [158, 157], [157, 28], [35, 226], [226, 113], [113, 35], [160, 159], [159, 27], [27, 160], [204, 202], [202, 210], [210, 204], [113, 225], [225, 46], [46, 113], [43, 202], [202, 204], [204, 43], [62, 76], [76, 77], [77, 62], [137, 123], [123, 116], [116, 137], [41, 38], [38, 72], [72, 41], [203, 129], [129, 142], [142, 203], [64, 98], [98, 240], [240, 64], [49, 102], [102, 64], [64, 49], [41, 73], [73, 74], [74, 41], [212, 216], [216, 207], [207, 212], [42, 74], [74, 184], [184, 42], [169, 170], [170, 211], [211, 169], [170, 149], [149, 176], [176, 170], [105, 66], [66, 69], [69, 105], [122, 6], [6, 168], [168, 122], [123, 147], [147, 187], [187, 123], [96, 77], [77, 90], [90, 96], [65, 55], [55, 107], [107, 65], [89, 90], [90, 180], [180, 89], [101, 100], [100, 120], [120, 101], [63, 105], [105, 104], [104, 63], [93, 137], [137, 227], [227, 93], [15, 86], [86, 85], [85, 15], [129, 102], [102, 49], [49, 129], [14, 87], [87, 86], [86, 14], [55, 8], [8, 9], [9, 55], [100, 47], [47, 121], [121, 100], [145, 23], [23, 22], [22, 145], [88, 89], [89, 179], [179, 88], [6, 122], [122, 196], [196, 6], [88, 95], [95, 96], [96, 88], [138, 172], [172, 136], [136, 138], [215, 58], [58, 172], [172, 215], [115, 48], [48, 219], [219, 115], [42, 80], [80, 81], [81, 42], [195, 3], [3, 51], [51, 195], [43, 146], [146, 61], [61, 43], [171, 175], [175, 199], [199, 171], [81, 82], [82, 38], [38, 81], [53, 46], [46, 225], [225, 53], [144, 163], [163, 110], [110, 144], [52, 65], [65, 66], [66, 52], [229, 228], [228, 117], [117, 229], [34, 127], [127, 234], [234, 34], [107, 108], [108, 69], [69, 107], [109, 108], [108, 151], [151, 109], [48, 64], [64, 235], [235, 48], [62, 78], [78, 191], [191, 62], [129, 209], [209, 126], [126, 129], [111, 35], [35, 143], [143, 111], [117, 123], [123, 50], [50, 117], [222, 65], [65, 52], [52, 222], [19, 125], [125, 141], [141, 19], [221, 55], [55, 65], [65, 221], [3, 195], [195, 197], [197, 3], [25, 7], [7, 33], [33, 25], [220, 237], [237, 44], [44, 220], [70, 71], [71, 139], [139, 70], [122, 193], [193, 245], [245, 122], [247, 130], [130, 33], [33, 247], [71, 21], [21, 162], [162, 71], [170, 169], [169, 150], [150, 170], [188, 174], [174, 196], [196, 188], [216, 186], [186, 92], [92, 216], [2, 97], [97, 167], [167, 2], [141, 125], [125, 241], [241, 141], [164, 167], [167, 37], [37, 164], [72, 38], [38, 12], [12, 72], [38, 82], [82, 13], [13, 38], [63, 68], [68, 71], [71, 63], [226, 35], [35, 111], [111, 226], [101, 50], [50, 205], [205, 101], [206, 92], [92, 165], [165, 206], [209, 198], [198, 217], [217, 209], [165, 167], [167, 97], [97, 165], [220, 115], [115, 218], [218, 220], [133, 112], [112, 243], [243, 133], [239, 238], [238, 241], [241, 239], [214, 135], [135, 169], [169, 214], [190, 173], [173, 133], [133, 190], [171, 208], [208, 32], [32, 171], [125, 44], [44, 237], [237, 125], [86, 87], [87, 178], [178, 86], [85, 86], [86, 179], [179, 85], [84, 85], [85, 180], [180, 84], [83, 84], [84, 181], [181, 83], [201, 83], [83, 182], [182, 201], [137, 93], [93, 132], [132, 137], [76, 62], [62, 183], [183, 76], [61, 76], [76, 184], [184, 61], [57, 61], [61, 185], [185, 57], [212, 57], [57, 186], [186, 212], [214, 207], [207, 187], [187, 214], [34, 143], [143, 156], [156, 34], [79, 239], [239, 237], [237, 79], [123, 137], [137, 177], [177, 123], [44, 1], [1, 4], [4, 44], [201, 194], [194, 32], [32, 201], [64, 102], [102, 129], [129, 64], [213, 215], [215, 138], [138, 213], [59, 166], [166, 219], [219, 59], [242, 99], [99, 97], [97, 242], [2, 94], [94, 141], [141, 2], [75, 59], [59, 235], [235, 75], [24, 110], [110, 228], [228, 24], [25, 130], [130, 226], [226, 25], [23, 24], [24, 229], [229, 23], [22, 23], [23, 230], [230, 22], [26, 22], [22, 231], [231, 26], [112, 26], [26, 232], [232, 112], [189, 190], [190, 243], [243, 189], [221, 56], [56, 190], [190, 221], [28, 56], [56, 221], [221, 28], [27, 28], [28, 222], [222, 27], [29, 27], [27, 223], [223, 29], [30, 29], [29, 224], [224, 30], [247, 30], [30, 225], [225, 247], [238, 79], [79, 20], [20, 238], [166, 59], [59, 75], [75, 166], [60, 75], [75, 240], [240, 60], [147, 177], [177, 215], [215, 147], [20, 79], [79, 166], [166, 20], [187, 147], [147, 213], [213, 187], [112, 233], [233, 244], [244, 112], [233, 128], [128, 245], [245, 233], [128, 114], [114, 188], [188, 128], [114, 217], [217, 174], [174, 114], [131, 115], [115, 220], [220, 131], [217, 198], [198, 236], [236, 217], [198, 131], [131, 134], [134, 198], [177, 132], [132, 58], [58, 177], [143, 35], [35, 124], [124, 143], [110, 163], [163, 7], [7, 110], [228, 110], [110, 25], [25, 228], [356, 389], [389, 368], [368, 356], [11, 302], [302, 267], [267, 11], [452, 350], [350, 349], [349, 452], [302, 303], [303, 269], [269, 302], [357, 343], [343, 277], [277, 357], [452, 453], [453, 357], [357, 452], [333, 332], [332, 297], [297, 333], [175, 152], [152, 377], [377, 175], [347, 348], [348, 330], [330, 347], [303, 304], [304, 270], [270, 303], [9, 336], [336, 337], [337, 9], [278, 279], [279, 360], [360, 278], [418, 262], [262, 431], [431, 418], [304, 408], [408, 409], [409, 304], [310, 415], [415, 407], [407, 310], [270, 409], [409, 410], [410, 270], [450, 348], [348, 347], [347, 450], [422, 430], [430, 434], [434, 422], [313, 314], [314, 17], [17, 313], [306, 307], [307, 375], [375, 306], [387, 388], [388, 260], [260, 387], [286, 414], [414, 398], [398, 286], [335, 406], [406, 418], [418, 335], [364, 367], [367, 416], [416, 364], [423, 358], [358, 327], [327, 423], [251, 284], [284, 298], [298, 251], [281, 5], [5, 4], [4, 281], [373, 374], [374, 253], [253, 373], [307, 320], [320, 321], [321, 307], [425, 427], [427, 411], [411, 425], [421, 313], [313, 18], [18, 421], [321, 405], [405, 406], [406, 321], [320, 404], [404, 405], [405, 320], [315, 16], [16, 17], [17, 315], [426, 425], [425, 266], [266, 426], [377, 400], [400, 369], [369, 377], [322, 391], [391, 269], [269, 322], [417, 465], [465, 464], [464, 417], [386, 257], [257, 258], [258, 386], [466, 260], [260, 388], [388, 466], [456, 399], [399, 419], [419, 456], [284, 332], [332, 333], [333, 284], [417, 285], [285, 8], [8, 417], [346, 340], [340, 261], [261, 346], [413, 441], [441, 285], [285, 413], [327, 460], [460, 328], [328, 327], [355, 371], [371, 329], [329, 355], [392, 439], [439, 438], [438, 392], [382, 341], [341, 256], [256, 382], [429, 420], [420, 360], [360, 429], [364, 394], [394, 379], [379, 364], [277, 343], [343, 437], [437, 277], [443, 444], [444, 283], [283, 443], [275, 440], [440, 363], [363, 275], [431, 262], [262, 369], [369, 431], [297, 338], [338, 337], [337, 297], [273, 375], [375, 321], [321, 273], [450, 451], [451, 349], [349, 450], [446, 342], [342, 467], [467, 446], [293, 334], [334, 282], [282, 293], [458, 461], [461, 462], [462, 458], [276, 353], [353, 383], [383, 276], [308, 324], [324, 325], [325, 308], [276, 300], [300, 293], [293, 276], [372, 345], [345, 447], [447, 372], [352, 345], [345, 340], [340, 352], [274, 1], [1, 19], [19, 274], [456, 248], [248, 281], [281, 456], [436, 427], [427, 425], [425, 436], [381, 256], [256, 252], [252, 381], [269, 391], [391, 393], [393, 269], [200, 199], [199, 428], [428, 200], [266, 330], [330, 329], [329, 266], [287, 273], [273, 422], [422, 287], [250, 462], [462, 328], [328, 250], [258, 286], [286, 384], [384, 258], [265, 353], [353, 342], [342, 265], [387, 259], [259, 257], [257, 387], [424, 431], [431, 430], [430, 424], [342, 353], [353, 276], [276, 342], [273, 335], [335, 424], [424, 273], [292, 325], [325, 307], [307, 292], [366, 447], [447, 345], [345, 366], [271, 303], [303, 302], [302, 271], [423, 266], [266, 371], [371, 423], [294, 455], [455, 460], [460, 294], [279, 278], [278, 294], [294, 279], [271, 272], [272, 304], [304, 271], [432, 434], [434, 427], [427, 432], [272, 407], [407, 408], [408, 272], [394, 430], [430, 431], [431, 394], [395, 369], [369, 400], [400, 395], [334, 333], [333, 299], [299, 334], [351, 417], [417, 168], [168, 351], [352, 280], [280, 411], [411, 352], [325, 319], [319, 320], [320, 325], [295, 296], [296, 336], [336, 295], [319, 403], [403, 404], [404, 319], [330, 348], [348, 349], [349, 330], [293, 298], [298, 333], [333, 293], [323, 454], [454, 447], [447, 323], [15, 16], [16, 315], [315, 15], [358, 429], [429, 279], [279, 358], [14, 15], [15, 316], [316, 14], [285, 336], [336, 9], [9, 285], [329, 349], [349, 350], [350, 329], [374, 380], [380, 252], [252, 374], [318, 402], [402, 403], [403, 318], [6, 197], [197, 419], [419, 6], [318, 319], [319, 325], [325, 318], [367, 364], [364, 365], [365, 367], [435, 367], [367, 397], [397, 435], [344, 438], [438, 439], [439, 344], [272, 271], [271, 311], [311, 272], [195, 5], [5, 281], [281, 195], [273, 287], [287, 291], [291, 273], [396, 428], [428, 199], [199, 396], [311, 271], [271, 268], [268, 311], [283, 444], [444, 445], [445, 283], [373, 254], [254, 339], [339, 373], [282, 334], [334, 296], [296, 282], [449, 347], [347, 346], [346, 449], [264, 447], [447, 454], [454, 264], [336, 296], [296, 299], [299, 336], [338, 10], [10, 151], [151, 338], [278, 439], [439, 455], [455, 278], [292, 407], [407, 415], [415, 292], [358, 371], [371, 355], [355, 358], [340, 345], [345, 372], [372, 340], [346, 347], [347, 280], [280, 346], [442, 443], [443, 282], [282, 442], [19, 94], [94, 370], [370, 19], [441, 442], [442, 295], [295, 441], [248, 419], [419, 197], [197, 248], [263, 255], [255, 359], [359, 263], [440, 275], [275, 274], [274, 440], [300, 383], [383, 368], [368, 300], [351, 412], [412, 465], [465, 351], [263, 467], [467, 466], [466, 263], [301, 368], [368, 389], [389, 301], [395, 378], [378, 379], [379, 395], [412, 351], [351, 419], [419, 412], [436, 426], [426, 322], [322, 436], [2, 164], [164, 393], [393, 2], [370, 462], [462, 461], [461, 370], [164, 0], [0, 267], [267, 164], [302, 11], [11, 12], [12, 302], [268, 12], [12, 13], [13, 268], [293, 300], [300, 301], [301, 293], [446, 261], [261, 340], [340, 446], [330, 266], [266, 425], [425, 330], [426, 423], [423, 391], [391, 426], [429, 355], [355, 437], [437, 429], [391, 327], [327, 326], [326, 391], [440, 457], [457, 438], [438, 440], [341, 382], [382, 362], [362, 341], [459, 457], [457, 461], [461, 459], [434, 430], [430, 394], [394, 434], [414, 463], [463, 362], [362, 414], [396, 369], [369, 262], [262, 396], [354, 461], [461, 457], [457, 354], [316, 403], [403, 402], [402, 316], [315, 404], [404, 403], [403, 315], [314, 405], [405, 404], [404, 314], [313, 406], [406, 405], [405, 313], [421, 418], [418, 406], [406, 421], [366, 401], [401, 361], [361, 366], [306, 408], [408, 407], [407, 306], [291, 409], [409, 408], [408, 291], [287, 410], [410, 409], [409, 287], [432, 436], [436, 410], [410, 432], [434, 416], [416, 411], [411, 434], [264, 368], [368, 383], [383, 264], [309, 438], [438, 457], [457, 309], [352, 376], [376, 401], [401, 352], [274, 275], [275, 4], [4, 274], [421, 428], [428, 262], [262, 421], [294, 327], [327, 358], [358, 294], [433, 416], [416, 367], [367, 433], [289, 455], [455, 439], [439, 289], [462, 370], [370, 326], [326, 462], [2, 326], [326, 370], [370, 2], [305, 460], [460, 455], [455, 305], [254, 449], [449, 448], [448, 254], [255, 261], [261, 446], [446, 255], [253, 450], [450, 449], [449, 253], [252, 451], [451, 450], [450, 252], [256, 452], [452, 451], [451, 256], [341, 453], [453, 452], [452, 341], [413, 464], [464, 463], [463, 413], [441, 413], [413, 414], [414, 441], [258, 442], [442, 441], [441, 258], [257, 443], [443, 442], [442, 257], [259, 444], [444, 443], [443, 259], [260, 445], [445, 444], [444, 260], [467, 342], [342, 445], [445, 467], [459, 458], [458, 250], [250, 459], [289, 392], [392, 290], [290, 289], [290, 328], [328, 460], [460, 290], [376, 433], [433, 435], [435, 376], [250, 290], [290, 392], [392, 250], [411, 416], [416, 433], [433, 411], [341, 463], [463, 464], [464, 341], [453, 464], [464, 465], [465, 453], [357, 465], [465, 412], [412, 357], [343, 412], [412, 399], [399, 343], [360, 363], [363, 440], [440, 360], [437, 399], [399, 456], [456, 437], [420, 456], [456, 363], [363, 420], [401, 435], [435, 288], [288, 401], [372, 383], [383, 353], [353, 372], [339, 255], [255, 249], [249, 339], [448, 261], [261, 255], [255, 448], [133, 243], [243, 190], [190, 133], [133, 155], [155, 112], [112, 133], [33, 246], [246, 247], [247, 33], [33, 130], [130, 25], [25, 33], [398, 384], [384, 286], [286, 398], [362, 398], [398, 414], [414, 362], [362, 463], [463, 341], [341, 362], [263, 359], [359, 467], [467, 263], [263, 249], [249, 255], [255, 263], [466, 467], [467, 260], [260, 466], [75, 60], [60, 166], [166, 75], [238, 239], [239, 79], [79, 238], [162, 127], [127, 139], [139, 162], [72, 11], [11, 37], [37, 72], [121, 232], [232, 120], [120, 121], [73, 72], [72, 39], [39, 73], [114, 128], [128, 47], [47, 114], [233, 232], [232, 128], [128, 233], [103, 104], [104, 67], [67, 103], [152, 175], [175, 148], [148, 152], [119, 118], [118, 101], [101, 119], [74, 73], [73, 40], [40, 74], [107, 9], [9, 108], [108, 107], [49, 48], [48, 131], [131, 49], [32, 194], [194, 211], [211, 32], [184, 74], [74, 185], [185, 184], [191, 80], [80, 183], [183, 191], [185, 40], [40, 186], [186, 185], [119, 230], [230, 118], [118, 119], [210, 202], [202, 214], [214, 210], [84, 83], [83, 17], [17, 84], [77, 76], [76, 146], [146, 77], [161, 160], [160, 30], [30, 161], [190, 56], [56, 173], [173, 190], [182, 106], [106, 194], [194, 182], [138, 135], [135, 192], [192, 138], [129, 203], [203, 98], [98, 129], [54, 21], [21, 68], [68, 54], [5, 51], [51, 4], [4, 5], [145, 144], [144, 23], [23, 145], [90, 77], [77, 91], [91, 90], [207, 205], [205, 187], [187, 207], [83, 201], [201, 18], [18, 83], [181, 91], [91, 182], [182, 181], [180, 90], [90, 181], [181, 180], [16, 85], [85, 17], [17, 16], [205, 206], [206, 36], [36, 205], [176, 148], [148, 140], [140, 176], [165, 92], [92, 39], [39, 165], [245, 193], [193, 244], [244, 245], [27, 159], [159, 28], [28, 27], [30, 247], [247, 161], [161, 30], [174, 236], [236, 196], [196, 174], [103, 54], [54, 104], [104, 103], [55, 193], [193, 8], [8, 55], [111, 117], [117, 31], [31, 111], [221, 189], [189, 55], [55, 221], [240, 98], [98, 99], [99, 240], [142, 126], [126, 100], [100, 142], [219, 166], [166, 218], [218, 219], [112, 155], [155, 26], [26, 112], [198, 209], [209, 131], [131, 198], [169, 135], [135, 150], [150, 169], [114, 47], [47, 217], [217, 114], [224, 223], [223, 53], [53, 224], [220, 45], [45, 134], [134, 220], [32, 211], [211, 140], [140, 32], [109, 67], [67, 108], [108, 109], [146, 43], [43, 91], [91, 146], [231, 230], [230, 120], [120, 231], [113, 226], [226, 247], [247, 113], [105, 63], [63, 52], [52, 105], [241, 238], [238, 242], [242, 241], [124, 46], [46, 156], [156, 124], [95, 78], [78, 96], [96, 95], [70, 46], [46, 63], [63, 70], [116, 143], [143, 227], [227, 116], [116, 123], [123, 111], [111, 116], [1, 44], [44, 19], [19, 1], [3, 236], [236, 51], [51, 3], [207, 216], [216, 205], [205, 207], [26, 154], [154, 22], [22, 26], [165, 39], [39, 167], [167, 165], [199, 200], [200, 208], [208, 199], [101, 36], [36, 100], [100, 101], [43, 57], [57, 202], [202, 43], [242, 20], [20, 99], [99, 242], [56, 28], [28, 157], [157, 56], [124, 35], [35, 113], [113, 124], [29, 160], [160, 27], [27, 29], [211, 204], [204, 210], [210, 211], [124, 113], [113, 46], [46, 124], [106, 43], [43, 204], [204, 106], [96, 62], [62, 77], [77, 96], [227, 137], [137, 116], [116, 227], [73, 41], [41, 72], [72, 73], [36, 203], [203, 142], [142, 36], [235, 64], [64, 240], [240, 235], [48, 49], [49, 64], [64, 48], [42, 41], [41, 74], [74, 42], [214, 212], [212, 207], [207, 214], [183, 42], [42, 184], [184, 183], [210, 169], [169, 211], [211, 210], [140, 170], [170, 176], [176, 140], [104, 105], [105, 69], [69, 104], [193, 122], [122, 168], [168, 193], [50, 123], [123, 187], [187, 50], [89, 96], [96, 90], [90, 89], [66, 65], [65, 107], [107, 66], [179, 89], [89, 180], [180, 179], [119, 101], [101, 120], [120, 119], [68, 63], [63, 104], [104, 68], [234, 93], [93, 227], [227, 234], [16, 15], [15, 85], [85, 16], [209, 129], [129, 49], [49, 209], [15, 14], [14, 86], [86, 15], [107, 55], [55, 9], [9, 107], [120, 100], [100, 121], [121, 120], [153, 145], [145, 22], [22, 153], [178, 88], [88, 179], [179, 178], [197, 6], [6, 196], [196, 197], [89, 88], [88, 96], [96, 89], [135, 138], [138, 136], [136, 135], [138, 215], [215, 172], [172, 138], [218, 115], [115, 219], [219, 218], [41, 42], [42, 81], [81, 41], [5, 195], [195, 51], [51, 5], [57, 43], [43, 61], [61, 57], [208, 171], [171, 199], [199, 208], [41, 81], [81, 38], [38, 41], [224, 53], [53, 225], [225, 224], [24, 144], [144, 110], [110, 24], [105, 52], [52, 66], [66, 105], [118, 229], [229, 117], [117, 118], [227, 34], [34, 234], [234, 227], [66, 107], [107, 69], [69, 66], [10, 109], [109, 151], [151, 10], [219, 48], [48, 235], [235, 219], [183, 62], [62, 191], [191, 183], [142, 129], [129, 126], [126, 142], [116, 111], [111, 143], [143, 116], [118, 117], [117, 50], [50, 118], [223, 222], [222, 52], [52, 223], [94, 19], [19, 141], [141, 94], [222, 221], [221, 65], [65, 222], [196, 3], [3, 197], [197, 196], [45, 220], [220, 44], [44, 45], [156, 70], [70, 139], [139, 156], [188, 122], [122, 245], [245, 188], [139, 71], [71, 162], [162, 139], [149, 170], [170, 150], [150, 149], [122, 188], [188, 196], [196, 122], [206, 216], [216, 92], [92, 206], [164, 2], [2, 167], [167, 164], [242, 141], [141, 241], [241, 242], [0, 164], [164, 37], [37, 0], [11, 72], [72, 12], [12, 11], [12, 38], [38, 13], [13, 12], [70, 63], [63, 71], [71, 70], [31, 226], [226, 111], [111, 31], [36, 101], [101, 205], [205, 36], [203, 206], [206, 165], [165, 203], [126, 209], [209, 217], [217, 126], [98, 165], [165, 97], [97, 98], [237, 220], [220, 218], [218, 237], [237, 239], [239, 241], [241, 237], [210, 214], [214, 169], [169, 210], [140, 171], [171, 32], [32, 140], [241, 125], [125, 237], [237, 241], [179, 86], [86, 178], [178, 179], [180, 85], [85, 179], [179, 180], [181, 84], [84, 180], [180, 181], [182, 83], [83, 181], [181, 182], [194, 201], [201, 182], [182, 194], [177, 137], [137, 132], [132, 177], [184, 76], [76, 183], [183, 184], [185, 61], [61, 184], [184, 185], [186, 57], [57, 185], [185, 186], [216, 212], [212, 186], [186, 216], [192, 214], [214, 187], [187, 192], [139, 34], [34, 156], [156, 139], [218, 79], [79, 237], [237, 218], [147, 123], [123, 177], [177, 147], [45, 44], [44, 4], [4, 45], [208, 201], [201, 32], [32, 208], [98, 64], [64, 129], [129, 98], [192, 213], [213, 138], [138, 192], [235, 59], [59, 219], [219, 235], [141, 242], [242, 97], [97, 141], [97, 2], [2, 141], [141, 97], [240, 75], [75, 235], [235, 240], [229, 24], [24, 228], [228, 229], [31, 25], [25, 226], [226, 31], [230, 23], [23, 229], [229, 230], [231, 22], [22, 230], [230, 231], [232, 26], [26, 231], [231, 232], [233, 112], [112, 232], [232, 233], [244, 189], [189, 243], [243, 244], [189, 221], [221, 190], [190, 189], [222, 28], [28, 221], [221, 222], [223, 27], [27, 222], [222, 223], [224, 29], [29, 223], [223, 224], [225, 30], [30, 224], [224, 225], [113, 247], [247, 225], [225, 113], [99, 60], [60, 240], [240, 99], [213, 147], [147, 215], [215, 213], [60, 20], [20, 166], [166, 60], [192, 187], [187, 213], [213, 192], [243, 112], [112, 244], [244, 243], [244, 233], [233, 245], [245, 244], [245, 128], [128, 188], [188, 245], [188, 114], [114, 174], [174, 188], [134, 131], [131, 220], [220, 134], [174, 217], [217, 236], [236, 174], [236, 198], [198, 134], [134, 236], [215, 177], [177, 58], [58, 215], [156, 143], [143, 124], [124, 156], [25, 110], [110, 7], [7, 25], [31, 228], [228, 25], [25, 31], [264, 356], [356, 368], [368, 264], [0, 11], [11, 267], [267, 0], [451, 452], [452, 349], [349, 451], [267, 302], [302, 269], [269, 267], [350, 357], [357, 277], [277, 350], [350, 452], [452, 357], [357, 350], [299, 333], [333, 297], [297, 299], [396, 175], [175, 377], [377, 396], [280, 347], [347, 330], [330, 280], [269, 303], [303, 270], [270, 269], [151, 9], [9, 337], [337, 151], [344, 278], [278, 360], [360, 344], [424, 418], [418, 431], [431, 424], [270, 304], [304, 409], [409, 270], [272, 310], [310, 407], [407, 272], [322, 270], [270, 410], [410, 322], [449, 450], [450, 347], [347, 449], [432, 422], [422, 434], [434, 432], [18, 313], [313, 17], [17, 18], [291, 306], [306, 375], [375, 291], [259, 387], [387, 260], [260, 259], [424, 335], [335, 418], [418, 424], [434, 364], [364, 416], [416, 434], [391, 423], [423, 327], [327, 391], [301, 251], [251, 298], [298, 301], [275, 281], [281, 4], [4, 275], [254, 373], [373, 253], [253, 254], [375, 307], [307, 321], [321, 375], [280, 425], [425, 411], [411, 280], [200, 421], [421, 18], [18, 200], [335, 321], [321, 406], [406, 335], [321, 320], [320, 405], [405, 321], [314, 315], [315, 17], [17, 314], [423, 426], [426, 266], [266, 423], [396, 377], [377, 369], [369, 396], [270, 322], [322, 269], [269, 270], [413, 417], [417, 464], [464, 413], [385, 386], [386, 258], [258, 385], [248, 456], [456, 419], [419, 248], [298, 284], [284, 333], [333, 298], [168, 417], [417, 8], [8, 168], [448, 346], [346, 261], [261, 448], [417, 413], [413, 285], [285, 417], [326, 327], [327, 328], [328, 326], [277, 355], [355, 329], [329, 277], [309, 392], [392, 438], [438, 309], [381, 382], [382, 256], [256, 381], [279, 429], [429, 360], [360, 279], [365, 364], [364, 379], [379, 365], [355, 277], [277, 437], [437, 355], [282, 443], [443, 283], [283, 282], [281, 275], [275, 363], [363, 281], [395, 431], [431, 369], [369, 395], [299, 297], [297, 337], [337, 299], [335, 273], [273, 321], [321, 335], [348, 450], [450, 349], [349, 348], [359, 446], [446, 467], [467, 359], [283, 293], [293, 282], [282, 283], [250, 458], [458, 462], [462, 250], [300, 276], [276, 383], [383, 300], [292, 308], [308, 325], [325, 292], [283, 276], [276, 293], [293, 283], [264, 372], [372, 447], [447, 264], [346, 352], [352, 340], [340, 346], [354, 274], [274, 19], [19, 354], [363, 456], [456, 281], [281, 363], [426, 436], [436, 425], [425, 426], [380, 381], [381, 252], [252, 380], [267, 269], [269, 393], [393, 267], [421, 200], [200, 428], [428, 421], [371, 266], [266, 329], [329, 371], [432, 287], [287, 422], [422, 432], [290, 250], [250, 328], [328, 290], [385, 258], [258, 384], [384, 385], [446, 265], [265, 342], [342, 446], [386, 387], [387, 257], [257, 386], [422, 424], [424, 430], [430, 422], [445, 342], [342, 276], [276, 445], [422, 273], [273, 424], [424, 422], [306, 292], [292, 307], [307, 306], [352, 366], [366, 345], [345, 352], [268, 271], [271, 302], [302, 268], [358, 423], [423, 371], [371, 358], [327, 294], [294, 460], [460, 327], [331, 279], [279, 294], [294, 331], [303, 271], [271, 304], [304, 303], [436, 432], [432, 427], [427, 436], [304, 272], [272, 408], [408, 304], [395, 394], [394, 431], [431, 395], [378, 395], [395, 400], [400, 378], [296, 334], [334, 299], [299, 296], [6, 351], [351, 168], [168, 6], [376, 352], [352, 411], [411, 376], [307, 325], [325, 320], [320, 307], [285, 295], [295, 336], [336, 285], [320, 319], [319, 404], [404, 320], [329, 330], [330, 349], [349, 329], [334, 293], [293, 333], [333, 334], [366, 323], [323, 447], [447, 366], [316, 15], [15, 315], [315, 316], [331, 358], [358, 279], [279, 331], [317, 14], [14, 316], [316, 317], [8, 285], [285, 9], [9, 8], [277, 329], [329, 350], [350, 277], [253, 374], [374, 252], [252, 253], [319, 318], [318, 403], [403, 319], [351, 6], [6, 419], [419, 351], [324, 318], [318, 325], [325, 324], [397, 367], [367, 365], [365, 397], [288, 435], [435, 397], [397, 288], [278, 344], [344, 439], [439, 278], [310, 272], [272, 311], [311, 310], [248, 195], [195, 281], [281, 248], [375, 273], [273, 291], [291, 375], [175, 396], [396, 199], [199, 175], [312, 311], [311, 268], [268, 312], [276, 283], [283, 445], [445, 276], [390, 373], [373, 339], [339, 390], [295, 282], [282, 296], [296, 295], [448, 449], [449, 346], [346, 448], [356, 264], [264, 454], [454, 356], [337, 336], [336, 299], [299, 337], [337, 338], [338, 151], [151, 337], [294, 278], [278, 455], [455, 294], [308, 292], [292, 415], [415, 308], [429, 358], [358, 355], [355, 429], [265, 340], [340, 372], [372, 265], [352, 346], [346, 280], [280, 352], [295, 442], [442, 282], [282, 295], [354, 19], [19, 370], [370, 354], [285, 441], [441, 295], [295, 285], [195, 248], [248, 197], [197, 195], [457, 440], [440, 274], [274, 457], [301, 300], [300, 368], [368, 301], [417, 351], [351, 465], [465, 417], [251, 301], [301, 389], [389, 251], [394, 395], [395, 379], [379, 394], [399, 412], [412, 419], [419, 399], [410, 436], [436, 322], [322, 410], [326, 2], [2, 393], [393, 326], [354, 370], [370, 461], [461, 354], [393, 164], [164, 267], [267, 393], [268, 302], [302, 12], [12, 268], [312, 268], [268, 13], [13, 312], [298, 293], [293, 301], [301, 298], [265, 446], [446, 340], [340, 265], [280, 330], [330, 425], [425, 280], [322, 426], [426, 391], [391, 322], [420, 429], [429, 437], [437, 420], [393, 391], [391, 326], [326, 393], [344, 440], [440, 438], [438, 344], [458, 459], [459, 461], [461, 458], [364, 434], [434, 394], [394, 364], [428, 396], [396, 262], [262, 428], [274, 354], [354, 457], [457, 274], [317, 316], [316, 402], [402, 317], [316, 315], [315, 403], [403, 316], [315, 314], [314, 404], [404, 315], [314, 313], [313, 405], [405, 314], [313, 421], [421, 406], [406, 313], [323, 366], [366, 361], [361, 323], [292, 306], [306, 407], [407, 292], [306, 291], [291, 408], [408, 306], [291, 287], [287, 409], [409, 291], [287, 432], [432, 410], [410, 287], [427, 434], [434, 411], [411, 427], [372, 264], [264, 383], [383, 372], [459, 309], [309, 457], [457, 459], [366, 352], [352, 401], [401, 366], [1, 274], [274, 4], [4, 1], [418, 421], [421, 262], [262, 418], [331, 294], [294, 358], [358, 331], [435, 433], [433, 367], [367, 435], [392, 289], [289, 439], [439, 392], [328, 462], [462, 326], [326, 328], [94, 2], [2, 370], [370, 94], [289, 305], [305, 455], [455, 289], [339, 254], [254, 448], [448, 339], [359, 255], [255, 446], [446, 359], [254, 253], [253, 449], [449, 254], [253, 252], [252, 450], [450, 253], [252, 256], [256, 451], [451, 252], [256, 341], [341, 452], [452, 256], [414, 413], [413, 463], [463, 414], [286, 441], [441, 414], [414, 286], [286, 258], [258, 441], [441, 286], [258, 257], [257, 442], [442, 258], [257, 259], [259, 443], [443, 257], [259, 260], [260, 444], [444, 259], [260, 467], [467, 445], [445, 260], [309, 459], [459, 250], [250, 309], [305, 289], [289, 290], [290, 305], [305, 290], [290, 460], [460, 305], [401, 376], [376, 435], [435, 401], [309, 250], [250, 392], [392, 309], [376, 411], [411, 433], [433, 376], [453, 341], [341, 464], [464, 453], [357, 453], [453, 465], [465, 357], [343, 357], [357, 412], [412, 343], [437, 343], [343, 399], [399, 437], [344, 360], [360, 440], [440, 344], [420, 437], [437, 456], [456, 420], [360, 420], [420, 363], [363, 360], [361, 401], [401, 288], [288, 361], [265, 372], [372, 353], [353, 265], [390, 339], [339, 249], [249, 390], [339, 448], [448, 255], [255, 339]);
	function lc(t) {
		t.m = {
			faceLandmarks: [],
			faceBlendshapes: [],
			facialTransformationMatrixes: []
		};
	}
	var dc = class extends Qu {
		constructor(t, e) {
			super(new Wu(t, e), "image_in", "norm_rect", !1), this.m = {
				faceLandmarks: [],
				faceBlendshapes: [],
				facialTransformationMatrixes: []
			}, this.outputFacialTransformationMatrixes = this.outputFaceBlendshapes = !1, kr(t = this.i = new ea(), 0, 1, e = new Xo()), this.C = new ta(), kr(this.i, 0, 3, this.C), this.v = new qo(), kr(this.i, 0, 2, this.v), Or(this.v, 4, 1), Pr(this.v, 2, .5), Pr(this.C, 2, .5), Pr(this.i, 4, .5);
		}
		D() {
			return "FaceLandmarker";
		}
		get baseOptions() {
			return Ar(this.i, Xo, 1);
		}
		set baseOptions(t) {
			kr(this.i, 0, 1, t);
		}
		A(t) {
			return "numFaces" in t && Or(this.v, 4, t.numFaces ?? 1), "minFaceDetectionConfidence" in t && Pr(this.v, 2, t.minFaceDetectionConfidence ?? .5), "minTrackingConfidence" in t && Pr(this.i, 4, t.minTrackingConfidence ?? .5), "minFacePresenceConfidence" in t && Pr(this.C, 2, t.minFacePresenceConfidence ?? .5), "outputFaceBlendshapes" in t && (this.outputFaceBlendshapes = !!t.outputFaceBlendshapes), "outputFacialTransformationMatrixes" in t && (this.outputFacialTransformationMatrixes = !!t.outputFacialTransformationMatrixes), this.l(t);
		}
		H(t, e) {
			return lc(this), qu(this, t, e), this.m;
		}
		I(t, e, r) {
			return lc(this), Ju(this, t, r, e), this.m;
		}
		u() {
			var t = new po();
			lo(t, "image_in"), lo(t, "norm_rect"), fo(t, "face_landmarks");
			var e = new eo();
			oi(e, na, this.i);
			var r = new oo();
			Ur(r, 2, "mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"), io$1(r, "IMAGE:image_in"), io$1(r, "NORM_RECT:norm_rect"), so(r, "NORM_LANDMARKS:face_landmarks"), r.A(e), co(t, r), this.h.attachProtoVectorListener("face_landmarks", (t, e) => {
				for (let e of t) t = xo(e), this.m.faceLandmarks.push(Ja(t));
				qh(this, e);
			}), this.h.attachEmptyPacketListener("face_landmarks", (t) => {
				qh(this, t);
			}), this.outputFaceBlendshapes && (fo(t, "blendshapes"), so(r, "BLENDSHAPES:blendshapes"), this.h.attachProtoVectorListener("blendshapes", (t, e) => {
				if (this.outputFaceBlendshapes) for (let e of t) t = Eo(e), this.m.faceBlendshapes.push(Ya(t.h() ?? []));
				qh(this, e);
			}), this.h.attachEmptyPacketListener("blendshapes", (t) => {
				qh(this, t);
			})), this.outputFacialTransformationMatrixes && (fo(t, "face_geometry"), so(r, "FACE_GEOMETRY:face_geometry"), this.h.attachProtoVectorListener("face_geometry", (t, e) => {
				if (this.outputFacialTransformationMatrixes) for (let e of t) (t = Ar(t = Qo(e), Ro, 2)) && this.m.facialTransformationMatrixes.push({
					rows: Ir(t, 1) ?? 0 ?? 0,
					columns: Ir(t, 2) ?? 0 ?? 0,
					data: ar(t, 3, zt).slice() ?? []
				});
				qh(this, e);
			}), this.h.attachEmptyPacketListener("face_geometry", (t) => {
				qh(this, t);
			})), t = t.h(), this.setGraph(new Uint8Array(t), !0);
		}
	};
	dc.prototype.detectForVideo = dc.prototype.I, dc.prototype.detect = dc.prototype.H, dc.prototype.setOptions = dc.prototype.A, dc.createFromModelPath = function(t, e) {
		return Yu(dc, t, { baseOptions: { modelAssetPath: e } });
	}, dc.createFromModelBuffer = function(t, e) {
		return Yu(dc, t, { baseOptions: { modelAssetBuffer: e } });
	}, dc.createFromOptions = function(t, e) {
		return Yu(dc, t, e);
	}, dc.FACE_LANDMARKS_LIPS = ec, e("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LIPS", dc.FACE_LANDMARKS_LIPS), dc.FACE_LANDMARKS_LEFT_EYE = rc, e("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYE", dc.FACE_LANDMARKS_LEFT_EYE), dc.FACE_LANDMARKS_LEFT_EYEBROW = nc, e("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYEBROW", dc.FACE_LANDMARKS_LEFT_EYEBROW), dc.FACE_LANDMARKS_LEFT_IRIS = ic, e("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_IRIS", dc.FACE_LANDMARKS_LEFT_IRIS), dc.FACE_LANDMARKS_RIGHT_EYE = sc, e("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYE", dc.FACE_LANDMARKS_RIGHT_EYE), dc.FACE_LANDMARKS_RIGHT_EYEBROW = oc, e("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW", dc.FACE_LANDMARKS_RIGHT_EYEBROW), dc.FACE_LANDMARKS_RIGHT_IRIS = ac, e("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_IRIS", dc.FACE_LANDMARKS_RIGHT_IRIS), dc.FACE_LANDMARKS_FACE_OVAL = hc, e("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_FACE_OVAL", dc.FACE_LANDMARKS_FACE_OVAL), dc.FACE_LANDMARKS_CONTOURS = uc, e("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_CONTOURS", dc.FACE_LANDMARKS_CONTOURS), dc.FACE_LANDMARKS_TESSELATION = cc, e("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_TESSELATION", dc.FACE_LANDMARKS_TESSELATION);
	var fc = Hu([0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 7], [7, 8], [5, 9], [9, 10], [10, 11], [11, 12], [9, 13], [13, 14], [14, 15], [15, 16], [13, 17], [0, 17], [17, 18], [18, 19], [19, 20]);
	function pc(t) {
		t.gestures = [], t.landmarks = [], t.worldLandmarks = [], t.handedness = [];
	}
	function mc(t) {
		return 0 === t.gestures.length ? {
			gestures: [],
			landmarks: [],
			worldLandmarks: [],
			handedness: [],
			handednesses: []
		} : {
			gestures: t.gestures,
			landmarks: t.landmarks,
			worldLandmarks: t.worldLandmarks,
			handedness: t.handedness,
			handednesses: t.handedness
		};
	}
	function gc(t, e = !0) {
		var r = [];
		for (let i of t) {
			var n = Eo(i);
			t = [];
			for (let r of n.h()) n = e && null != Ir(r, 1) ? Ir(r, 1) ?? 0 : -1, t.push({
				score: Fr(r, 2) ?? 0,
				index: n,
				categoryName: me(er(r, 3)) ?? "" ?? "",
				displayName: me(er(r, 4)) ?? "" ?? ""
			});
			r.push(t);
		}
		return r;
	}
	var vc = class extends Qu {
		constructor(t, e) {
			super(new Wu(t, e), "image_in", "norm_rect", !1), this.gestures = [], this.landmarks = [], this.worldLandmarks = [], this.handedness = [], kr(t = this.m = new ca(), 0, 1, e = new Xo()), this.v = new ua(), kr(this.m, 0, 2, this.v), this.G = new ha(), kr(this.v, 0, 3, this.G), this.C = new aa(), kr(this.v, 0, 2, this.C), this.i = new oa(), kr(this.m, 0, 3, this.i), Pr(this.C, 2, .5), Pr(this.v, 4, .5), Pr(this.G, 2, .5);
		}
		D() {
			return "GestureRecognizer";
		}
		get baseOptions() {
			return Ar(this.m, Xo, 1);
		}
		set baseOptions(t) {
			kr(this.m, 0, 1, t);
		}
		A(t) {
			if (Or(this.C, 3, t.numHands ?? 1), "minHandDetectionConfidence" in t && Pr(this.C, 2, t.minHandDetectionConfidence ?? .5), "minTrackingConfidence" in t && Pr(this.v, 4, t.minTrackingConfidence ?? .5), "minHandPresenceConfidence" in t && Pr(this.G, 2, t.minHandPresenceConfidence ?? .5), t.cannedGesturesClassifierOptions) {
				var e = new ia(), r = e, n = Xa(t.cannedGesturesClassifierOptions, Ar(this.i, ia, 3)?.l());
				kr(r, 0, 2, n), kr(this.i, 0, 3, e);
			} else void 0 === t.cannedGesturesClassifierOptions && Ar(this.i, ia, 3)?.h();
			return t.customGesturesClassifierOptions ? (kr(r = e = new ia(), 0, 2, n = Xa(t.customGesturesClassifierOptions, Ar(this.i, ia, 4)?.l())), kr(this.i, 0, 4, e)) : void 0 === t.customGesturesClassifierOptions && Ar(this.i, ia, 4)?.h(), this.l(t);
		}
		Wa(t, e) {
			return pc(this), qu(this, t, e), mc(this);
		}
		Xa(t, e, r) {
			return pc(this), Ju(this, t, r, e), mc(this);
		}
		u() {
			var t = new po();
			lo(t, "image_in"), lo(t, "norm_rect"), fo(t, "hand_gestures"), fo(t, "hand_landmarks"), fo(t, "world_hand_landmarks"), fo(t, "handedness");
			var e = new eo();
			oi(e, ma, this.m);
			var r = new oo();
			Ur(r, 2, "mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"), io$1(r, "IMAGE:image_in"), io$1(r, "NORM_RECT:norm_rect"), so(r, "HAND_GESTURES:hand_gestures"), so(r, "LANDMARKS:hand_landmarks"), so(r, "WORLD_LANDMARKS:world_hand_landmarks"), so(r, "HANDEDNESS:handedness"), r.A(e), co(t, r), this.h.attachProtoVectorListener("hand_landmarks", (t, e) => {
				for (let e of t) t = xo(e), this.landmarks.push(Ja(t));
				qh(this, e);
			}), this.h.attachEmptyPacketListener("hand_landmarks", (t) => {
				qh(this, t);
			}), this.h.attachProtoVectorListener("world_hand_landmarks", (t, e) => {
				for (let e of t) t = So(e), this.worldLandmarks.push(Za(t));
				qh(this, e);
			}), this.h.attachEmptyPacketListener("world_hand_landmarks", (t) => {
				qh(this, t);
			}), this.h.attachProtoVectorListener("hand_gestures", (t, e) => {
				this.gestures.push(...gc(t, !1)), qh(this, e);
			}), this.h.attachEmptyPacketListener("hand_gestures", (t) => {
				qh(this, t);
			}), this.h.attachProtoVectorListener("handedness", (t, e) => {
				this.handedness.push(...gc(t)), qh(this, e);
			}), this.h.attachEmptyPacketListener("handedness", (t) => {
				qh(this, t);
			}), t = t.h(), this.setGraph(new Uint8Array(t), !0);
		}
	};
	function _c(t) {
		return {
			landmarks: t.landmarks,
			worldLandmarks: t.worldLandmarks,
			handednesses: t.handedness,
			handedness: t.handedness
		};
	}
	vc.prototype.recognizeForVideo = vc.prototype.Xa, vc.prototype.recognize = vc.prototype.Wa, vc.prototype.setOptions = vc.prototype.A, vc.createFromModelPath = function(t, e) {
		return Yu(vc, t, { baseOptions: { modelAssetPath: e } });
	}, vc.createFromModelBuffer = function(t, e) {
		return Yu(vc, t, { baseOptions: { modelAssetBuffer: e } });
	}, vc.createFromOptions = function(t, e) {
		return Yu(vc, t, e);
	}, vc.HAND_CONNECTIONS = fc, e("module$exports$google3$third_party$mediapipe$tasks$web$vision$gesture_recognizer$gesture_recognizer.GestureRecognizer.HAND_CONNECTIONS", vc.HAND_CONNECTIONS);
	var yc = class extends Qu {
		constructor(t, e) {
			super(new Wu(t, e), "image_in", "norm_rect", !1), this.landmarks = [], this.worldLandmarks = [], this.handedness = [], kr(t = this.i = new ua(), 0, 1, e = new Xo()), this.v = new ha(), kr(this.i, 0, 3, this.v), this.m = new aa(), kr(this.i, 0, 2, this.m), Or(this.m, 3, 1), Pr(this.m, 2, .5), Pr(this.v, 2, .5), Pr(this.i, 4, .5);
		}
		D() {
			return "HandLandmarker";
		}
		get baseOptions() {
			return Ar(this.i, Xo, 1);
		}
		set baseOptions(t) {
			kr(this.i, 0, 1, t);
		}
		A(t) {
			return "numHands" in t && Or(this.m, 3, t.numHands ?? 1), "minHandDetectionConfidence" in t && Pr(this.m, 2, t.minHandDetectionConfidence ?? .5), "minTrackingConfidence" in t && Pr(this.i, 4, t.minTrackingConfidence ?? .5), "minHandPresenceConfidence" in t && Pr(this.v, 2, t.minHandPresenceConfidence ?? .5), this.l(t);
		}
		H(t, e) {
			return this.landmarks = [], this.worldLandmarks = [], this.handedness = [], qu(this, t, e), _c(this);
		}
		I(t, e, r) {
			return this.landmarks = [], this.worldLandmarks = [], this.handedness = [], Ju(this, t, r, e), _c(this);
		}
		u() {
			var t = new po();
			lo(t, "image_in"), lo(t, "norm_rect"), fo(t, "hand_landmarks"), fo(t, "world_hand_landmarks"), fo(t, "handedness");
			var e = new eo();
			oi(e, ga, this.i);
			var r = new oo();
			Ur(r, 2, "mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"), io$1(r, "IMAGE:image_in"), io$1(r, "NORM_RECT:norm_rect"), so(r, "LANDMARKS:hand_landmarks"), so(r, "WORLD_LANDMARKS:world_hand_landmarks"), so(r, "HANDEDNESS:handedness"), r.A(e), co(t, r), this.h.attachProtoVectorListener("hand_landmarks", (t, e) => {
				for (let e of t) t = xo(e), this.landmarks.push(Ja(t));
				qh(this, e);
			}), this.h.attachEmptyPacketListener("hand_landmarks", (t) => {
				qh(this, t);
			}), this.h.attachProtoVectorListener("world_hand_landmarks", (t, e) => {
				for (let e of t) t = So(e), this.worldLandmarks.push(Za(t));
				qh(this, e);
			}), this.h.attachEmptyPacketListener("world_hand_landmarks", (t) => {
				qh(this, t);
			}), this.h.attachProtoVectorListener("handedness", (t, e) => {
				var r = this.handedness, n = r.push, i = [];
				for (let e of t) {
					t = Eo(e);
					let r = [];
					for (let e of t.h()) r.push({
						score: Fr(e, 2) ?? 0,
						index: Ir(e, 1) ?? 0 ?? -1,
						categoryName: me(er(e, 3)) ?? "" ?? "",
						displayName: me(er(e, 4)) ?? "" ?? ""
					});
					i.push(r);
				}
				n.call(r, ...i), qh(this, e);
			}), this.h.attachEmptyPacketListener("handedness", (t) => {
				qh(this, t);
			}), t = t.h(), this.setGraph(new Uint8Array(t), !0);
		}
	};
	yc.prototype.detectForVideo = yc.prototype.I, yc.prototype.detect = yc.prototype.H, yc.prototype.setOptions = yc.prototype.A, yc.createFromModelPath = function(t, e) {
		return Yu(yc, t, { baseOptions: { modelAssetPath: e } });
	}, yc.createFromModelBuffer = function(t, e) {
		return Yu(yc, t, { baseOptions: { modelAssetBuffer: e } });
	}, yc.createFromOptions = function(t, e) {
		return Yu(yc, t, e);
	}, yc.HAND_CONNECTIONS = fc, e("module$exports$google3$third_party$mediapipe$tasks$web$vision$hand_landmarker$hand_landmarker.HandLandmarker.HAND_CONNECTIONS", yc.HAND_CONNECTIONS);
	var Ec = Hu([0, 1], [1, 2], [2, 3], [3, 7], [0, 4], [4, 5], [5, 6], [6, 8], [9, 10], [11, 12], [11, 13], [13, 15], [15, 17], [15, 19], [15, 21], [17, 19], [12, 14], [14, 16], [16, 18], [16, 20], [16, 22], [18, 20], [11, 23], [12, 24], [23, 24], [23, 25], [24, 26], [25, 27], [26, 28], [27, 29], [28, 30], [29, 31], [30, 32], [27, 31], [28, 32]);
	function Ac(t) {
		t.i = {
			faceLandmarks: [],
			faceBlendshapes: [],
			poseLandmarks: [],
			poseWorldLandmarks: [],
			poseSegmentationMasks: [],
			leftHandLandmarks: [],
			leftHandWorldLandmarks: [],
			rightHandLandmarks: [],
			rightHandWorldLandmarks: []
		};
	}
	function wc(t) {
		try {
			if (!t.G) return t.i;
			t.G(t.i);
		} finally {
			Qh(t);
		}
	}
	function Tc(t, e) {
		t = xo(t), e.push(Ja(t));
	}
	var bc = class extends Qu {
		constructor(t, e) {
			super(new Wu(t, e), "input_frames_image", null, !1), this.i = {
				faceLandmarks: [],
				faceBlendshapes: [],
				poseLandmarks: [],
				poseWorldLandmarks: [],
				poseSegmentationMasks: [],
				leftHandLandmarks: [],
				leftHandWorldLandmarks: [],
				rightHandLandmarks: [],
				rightHandWorldLandmarks: []
			}, this.outputPoseSegmentationMasks = this.outputFaceBlendshapes = !1, kr(t = this.m = new Ea(), 0, 1, e = new Xo()), this.Z = new ha(), kr(this.m, 0, 2, this.Z), this.za = new va(), kr(this.m, 0, 3, this.za), this.v = new qo(), kr(this.m, 0, 4, this.v), this.P = new ta(), kr(this.m, 0, 5, this.P), this.C = new _a(), kr(this.m, 0, 6, this.C), this.aa = new ya(), kr(this.m, 0, 7, this.aa), Pr(this.v, 2, .5), Pr(this.v, 3, .3), Pr(this.P, 2, .5), Pr(this.C, 2, .5), Pr(this.C, 3, .3), Pr(this.aa, 2, .5), Pr(this.Z, 2, .5);
		}
		D() {
			return "HolisticLandmarker";
		}
		get baseOptions() {
			return Ar(this.m, Xo, 1);
		}
		set baseOptions(t) {
			kr(this.m, 0, 1, t);
		}
		A(t) {
			return "minFaceDetectionConfidence" in t && Pr(this.v, 2, t.minFaceDetectionConfidence ?? .5), "minFaceSuppressionThreshold" in t && Pr(this.v, 3, t.minFaceSuppressionThreshold ?? .3), "minFacePresenceConfidence" in t && Pr(this.P, 2, t.minFacePresenceConfidence ?? .5), "outputFaceBlendshapes" in t && (this.outputFaceBlendshapes = !!t.outputFaceBlendshapes), "minPoseDetectionConfidence" in t && Pr(this.C, 2, t.minPoseDetectionConfidence ?? .5), "minPoseSuppressionThreshold" in t && Pr(this.C, 3, t.minPoseSuppressionThreshold ?? .3), "minPosePresenceConfidence" in t && Pr(this.aa, 2, t.minPosePresenceConfidence ?? .5), "outputPoseSegmentationMasks" in t && (this.outputPoseSegmentationMasks = !!t.outputPoseSegmentationMasks), "minHandLandmarksConfidence" in t && Pr(this.Z, 2, t.minHandLandmarksConfidence ?? .5), this.l(t);
		}
		H(t, e, r) {
			var n = "function" != typeof e ? e : {};
			return this.G = "function" == typeof e ? e : r, Ac(this), qu(this, t, n), wc(this);
		}
		I(t, e, r, n) {
			var i = "function" != typeof r ? r : {};
			return this.G = "function" == typeof r ? r : n, Ac(this), Ju(this, t, i, e), wc(this);
		}
		u() {
			var t = new po();
			lo(t, "input_frames_image"), fo(t, "pose_landmarks"), fo(t, "pose_world_landmarks"), fo(t, "face_landmarks"), fo(t, "left_hand_landmarks"), fo(t, "left_hand_world_landmarks"), fo(t, "right_hand_landmarks"), fo(t, "right_hand_world_landmarks");
			var e = new eo(), r = new Ms();
			Ur(r, 1, "type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"), function(t, e) {
				if (null != e) if (Array.isArray(e)) nr(t, 2, Pe(e, 0, Ue));
				else {
					if (!("string" == typeof e || e instanceof C || x(e))) throw Error("invalid value in Any.value field: " + e + " expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");
					fr(t, 2, lt(e, !1), N());
				}
			}(r, this.m.h());
			var n = new oo();
			Ur(n, 2, "mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"), Rr(n, 8, Ms, r), io$1(n, "IMAGE:input_frames_image"), so(n, "POSE_LANDMARKS:pose_landmarks"), so(n, "POSE_WORLD_LANDMARKS:pose_world_landmarks"), so(n, "FACE_LANDMARKS:face_landmarks"), so(n, "LEFT_HAND_LANDMARKS:left_hand_landmarks"), so(n, "LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"), so(n, "RIGHT_HAND_LANDMARKS:right_hand_landmarks"), so(n, "RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"), n.A(e), co(t, n), Jh(this, t), this.h.attachProtoListener("pose_landmarks", (t, e) => {
				Tc(t, this.i.poseLandmarks), qh(this, e);
			}), this.h.attachEmptyPacketListener("pose_landmarks", (t) => {
				qh(this, t);
			}), this.h.attachProtoListener("pose_world_landmarks", (t, e) => {
				var r = this.i.poseWorldLandmarks;
				t = So(t), r.push(Za(t)), qh(this, e);
			}), this.h.attachEmptyPacketListener("pose_world_landmarks", (t) => {
				qh(this, t);
			}), this.outputPoseSegmentationMasks && (so(n, "POSE_SEGMENTATION_MASK:pose_segmentation_mask"), Zh(this, "pose_segmentation_mask"), this.h.ha("pose_segmentation_mask", (t, e) => {
				this.i.poseSegmentationMasks = [Zu(this, t, !0, !this.G)], qh(this, e);
			}), this.h.attachEmptyPacketListener("pose_segmentation_mask", (t) => {
				this.i.poseSegmentationMasks = [], qh(this, t);
			})), this.h.attachProtoListener("face_landmarks", (t, e) => {
				Tc(t, this.i.faceLandmarks), qh(this, e);
			}), this.h.attachEmptyPacketListener("face_landmarks", (t) => {
				qh(this, t);
			}), this.outputFaceBlendshapes && (fo(t, "extra_blendshapes"), so(n, "FACE_BLENDSHAPES:extra_blendshapes"), this.h.attachProtoListener("extra_blendshapes", (t, e) => {
				var r = this.i.faceBlendshapes;
				this.outputFaceBlendshapes && (t = Eo(t), r.push(Ya(t.h() ?? []))), qh(this, e);
			}), this.h.attachEmptyPacketListener("extra_blendshapes", (t) => {
				qh(this, t);
			})), this.h.attachProtoListener("left_hand_landmarks", (t, e) => {
				Tc(t, this.i.leftHandLandmarks), qh(this, e);
			}), this.h.attachEmptyPacketListener("left_hand_landmarks", (t) => {
				qh(this, t);
			}), this.h.attachProtoListener("left_hand_world_landmarks", (t, e) => {
				var r = this.i.leftHandWorldLandmarks;
				t = So(t), r.push(Za(t)), qh(this, e);
			}), this.h.attachEmptyPacketListener("left_hand_world_landmarks", (t) => {
				qh(this, t);
			}), this.h.attachProtoListener("right_hand_landmarks", (t, e) => {
				Tc(t, this.i.rightHandLandmarks), qh(this, e);
			}), this.h.attachEmptyPacketListener("right_hand_landmarks", (t) => {
				qh(this, t);
			}), this.h.attachProtoListener("right_hand_world_landmarks", (t, e) => {
				var r = this.i.rightHandWorldLandmarks;
				t = So(t), r.push(Za(t)), qh(this, e);
			}), this.h.attachEmptyPacketListener("right_hand_world_landmarks", (t) => {
				qh(this, t);
			}), t = t.h(), this.setGraph(new Uint8Array(t), !0);
		}
	};
	bc.prototype.detectForVideo = bc.prototype.I, bc.prototype.detect = bc.prototype.H, bc.prototype.setOptions = bc.prototype.A, bc.createFromModelPath = function(t, e) {
		return Yu(bc, t, { baseOptions: { modelAssetPath: e } });
	}, bc.createFromModelBuffer = function(t, e) {
		return Yu(bc, t, { baseOptions: { modelAssetBuffer: e } });
	}, bc.createFromOptions = function(t, e) {
		return Yu(bc, t, e);
	}, bc.HAND_CONNECTIONS = fc, e("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.HAND_CONNECTIONS", bc.HAND_CONNECTIONS), bc.POSE_CONNECTIONS = Ec, e("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.POSE_CONNECTIONS", bc.POSE_CONNECTIONS), bc.FACE_LANDMARKS_LIPS = ec, e("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LIPS", bc.FACE_LANDMARKS_LIPS), bc.FACE_LANDMARKS_LEFT_EYE = rc, e("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYE", bc.FACE_LANDMARKS_LEFT_EYE), bc.FACE_LANDMARKS_LEFT_EYEBROW = nc, e("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYEBROW", bc.FACE_LANDMARKS_LEFT_EYEBROW), bc.FACE_LANDMARKS_LEFT_IRIS = ic, e("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_IRIS", bc.FACE_LANDMARKS_LEFT_IRIS), bc.FACE_LANDMARKS_RIGHT_EYE = sc, e("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYE", bc.FACE_LANDMARKS_RIGHT_EYE), bc.FACE_LANDMARKS_RIGHT_EYEBROW = oc, e("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW", bc.FACE_LANDMARKS_RIGHT_EYEBROW), bc.FACE_LANDMARKS_RIGHT_IRIS = ac, e("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_IRIS", bc.FACE_LANDMARKS_RIGHT_IRIS), bc.FACE_LANDMARKS_FACE_OVAL = hc, e("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_FACE_OVAL", bc.FACE_LANDMARKS_FACE_OVAL), bc.FACE_LANDMARKS_CONTOURS = uc, e("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_CONTOURS", bc.FACE_LANDMARKS_CONTOURS), bc.FACE_LANDMARKS_TESSELATION = cc, e("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_TESSELATION", bc.FACE_LANDMARKS_TESSELATION);
	var kc = class extends Qu {
		constructor(t, e) {
			super(new Wu(t, e), "input_image", "norm_rect", !0), this.m = { classifications: [] }, kr(t = this.i = new Ta(), 0, 1, e = new Xo());
		}
		D() {
			return "ImageClassifier";
		}
		get baseOptions() {
			return Ar(this.i, Xo, 1);
		}
		set baseOptions(t) {
			kr(this.i, 0, 1, t);
		}
		A(t) {
			return kr(this.i, 0, 2, Xa(t, Ar(this.i, Uo, 2))), this.l(t);
		}
		Fa(t, e) {
			return this.m = { classifications: [] }, qu(this, t, e), this.m;
		}
		Ga(t, e, r) {
			return this.m = { classifications: [] }, Ju(this, t, r, e), this.m;
		}
		u() {
			var t = new po();
			lo(t, "input_image"), lo(t, "norm_rect"), fo(t, "classifications");
			var e = new eo();
			oi(e, ba, this.i);
			var r = new oo();
			Ur(r, 2, "mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"), io$1(r, "IMAGE:input_image"), io$1(r, "NORM_RECT:norm_rect"), so(r, "CLASSIFICATIONS:classifications"), r.A(e), co(t, r), this.h.attachProtoListener("classifications", (t, e) => {
				this.m = za(No(t)), qh(this, e);
			}), this.h.attachEmptyPacketListener("classifications", (t) => {
				qh(this, t);
			}), t = t.h(), this.setGraph(new Uint8Array(t), !0);
		}
	};
	kc.prototype.classifyForVideo = kc.prototype.Ga, kc.prototype.classify = kc.prototype.Fa, kc.prototype.setOptions = kc.prototype.A, kc.createFromModelPath = function(t, e) {
		return Yu(kc, t, { baseOptions: { modelAssetPath: e } });
	}, kc.createFromModelBuffer = function(t, e) {
		return Yu(kc, t, { baseOptions: { modelAssetBuffer: e } });
	}, kc.createFromOptions = function(t, e) {
		return Yu(kc, t, e);
	};
	var Sc = class extends Qu {
		constructor(t, e) {
			super(new Wu(t, e), "image_in", "norm_rect", !0), this.i = new ka(), this.embeddings = { embeddings: [] }, kr(t = this.i, 0, 1, e = new Xo());
		}
		D() {
			return "ImageEmbedder";
		}
		get baseOptions() {
			return Ar(this.i, Xo, 1);
		}
		set baseOptions(t) {
			kr(this.i, 0, 1, t);
		}
		A(t) {
			var e = this.i, r = Ar(this.i, jo, 2);
			if (r = r ? r.clone() : new jo(), void 0 !== t.l2Normalize) {
				var n = t.l2Normalize;
				nr(r, 1, null == n ? n : qt(n));
			} else "l2Normalize" in t && nr(r, 1);
			return void 0 !== t.quantize ? nr(r, 2, null == (n = t.quantize) ? n : qt(n)) : "quantize" in t && nr(r, 2), kr(e, 0, 2, r), this.l(t);
		}
		Ma(t, e) {
			return qu(this, t, e), this.embeddings;
		}
		Na(t, e, r) {
			return Ju(this, t, r, e), this.embeddings;
		}
		u() {
			var t = new po();
			lo(t, "image_in"), lo(t, "norm_rect"), fo(t, "embeddings_out");
			var e = new eo();
			oi(e, Sa, this.i);
			var r = new oo();
			Ur(r, 2, "mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"), io$1(r, "IMAGE:image_in"), io$1(r, "NORM_RECT:norm_rect"), so(r, "EMBEDDINGS:embeddings_out"), r.A(e), co(t, r), this.h.attachProtoListener("embeddings_out", (t, e) => {
				t = $o(t), this.embeddings = function(t) {
					return {
						embeddings: Tr(t, Do, 1).map((t) => {
							var e = {
								headIndex: Ir(t, 3) ?? 0 ?? -1,
								headName: me(er(t, 4)) ?? "" ?? ""
							};
							if (or(t, 1, Po)) t = ar(t = Cr(t, Oo, 1, Po), 1, zt), e.floatEmbedding = t.slice();
							else {
								let r = /* @__PURE__ */ new Uint8Array(0);
								e.quantizedEmbedding = Cr(t, Mo, 2, Po)?.h()?.i() ?? r;
							}
							return e;
						}),
						timestampMs: Wa(er(t, 2, void 0, ue) ?? Qe)
					};
				}(t), qh(this, e);
			}), this.h.attachEmptyPacketListener("embeddings_out", (t) => {
				qh(this, t);
			}), t = t.h(), this.setGraph(new Uint8Array(t), !0);
		}
	};
	Sc.cosineSimilarity = function(t, e) {
		if (t.floatEmbedding && e.floatEmbedding) t = th(t.floatEmbedding, e.floatEmbedding);
		else {
			if (!t.quantizedEmbedding || !e.quantizedEmbedding) throw Error("Cannot compute cosine similarity between quantized and float embeddings.");
			t = th(Qa(t.quantizedEmbedding), Qa(e.quantizedEmbedding));
		}
		return t;
	}, Sc.prototype.embedForVideo = Sc.prototype.Na, Sc.prototype.embed = Sc.prototype.Ma, Sc.prototype.setOptions = Sc.prototype.A, Sc.createFromModelPath = function(t, e) {
		return Yu(Sc, t, { baseOptions: { modelAssetPath: e } });
	}, Sc.createFromModelBuffer = function(t, e) {
		return Yu(Sc, t, { baseOptions: { modelAssetBuffer: e } });
	}, Sc.createFromOptions = function(t, e) {
		return Yu(Sc, t, e);
	};
	var Lc = class {
		constructor(t, e, r) {
			this.confidenceMasks = t, this.categoryMask = e, this.qualityScores = r;
		}
		close() {
			this.confidenceMasks?.forEach((t) => {
				t.close();
			}), this.categoryMask?.close();
		}
	};
	function xc(t) {
		var e = function(t) {
			return Tr(t, oo, 1);
		}(t.ja()).filter((t) => (me(er(t, 1)) ?? "").includes("mediapipe.tasks.TensorsToSegmentationCalculator"));
		if (t.v = [], e.length > 1) throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");
		1 === e.length && (Ar(e[0], eo, 7)?.u()?.h() ?? /* @__PURE__ */ new Map()).forEach((e, r) => {
			t.v[Number(r)] = me(er(e, 1)) ?? "";
		});
	}
	function Rc(t) {
		t.categoryMask = void 0, t.confidenceMasks = void 0, t.qualityScores = void 0;
	}
	function Ic(t) {
		try {
			let e = new Lc(t.confidenceMasks, t.categoryMask, t.qualityScores);
			if (!t.m) return e;
			t.m(e);
		} finally {
			Qh(t);
		}
	}
	Lc.prototype.close = Lc.prototype.close;
	var Fc = class extends Qu {
		constructor(t, e) {
			super(new Wu(t, e), "image_in", "norm_rect", !1), this.v = [], this.outputCategoryMask = !1, this.outputConfidenceMasks = !0, this.i = new Fa(), this.C = new La(), kr(this.i, 0, 3, this.C), kr(t = this.i, 0, 1, e = new Xo());
		}
		D() {
			return "ImageSegmenter";
		}
		get baseOptions() {
			return Ar(this.i, Xo, 1);
		}
		set baseOptions(t) {
			kr(this.i, 0, 1, t);
		}
		A(t) {
			return void 0 !== t.displayNamesLocale ? nr(this.i, 2, pe(t.displayNamesLocale)) : "displayNamesLocale" in t && nr(this.i, 2), "outputCategoryMask" in t && (this.outputCategoryMask = t.outputCategoryMask ?? !1), "outputConfidenceMasks" in t && (this.outputConfidenceMasks = t.outputConfidenceMasks ?? !0), super.l(t);
		}
		M() {
			xc(this);
		}
		segment(t, e, r) {
			var n = "function" != typeof e ? e : {};
			return this.m = "function" == typeof e ? e : r, Rc(this), qu(this, t, n), Ic(this);
		}
		bb(t, e, r, n) {
			var i = "function" != typeof r ? r : {};
			return this.m = "function" == typeof r ? r : n, Rc(this), Ju(this, t, i, e), Ic(this);
		}
		Qa() {
			return this.v;
		}
		u() {
			var t = new po();
			lo(t, "image_in"), lo(t, "norm_rect");
			var e = new eo();
			oi(e, Ca, this.i);
			var r = new oo();
			Ur(r, 2, "mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"), io$1(r, "IMAGE:image_in"), io$1(r, "NORM_RECT:norm_rect"), r.A(e), co(t, r), Jh(this, t), this.outputConfidenceMasks && (fo(t, "confidence_masks"), so(r, "CONFIDENCE_MASKS:confidence_masks"), Zh(this, "confidence_masks"), this.h.ia("confidence_masks", (t, e) => {
				this.confidenceMasks = t.map((t) => Zu(this, t, !0, !this.m)), qh(this, e);
			}), this.h.attachEmptyPacketListener("confidence_masks", (t) => {
				this.confidenceMasks = [], qh(this, t);
			})), this.outputCategoryMask && (fo(t, "category_mask"), so(r, "CATEGORY_MASK:category_mask"), Zh(this, "category_mask"), this.h.ha("category_mask", (t, e) => {
				this.categoryMask = Zu(this, t, !1, !this.m), qh(this, e);
			}), this.h.attachEmptyPacketListener("category_mask", (t) => {
				this.categoryMask = void 0, qh(this, t);
			})), fo(t, "quality_scores"), so(r, "QUALITY_SCORES:quality_scores"), this.h.attachFloatVectorListener("quality_scores", (t, e) => {
				this.qualityScores = t, qh(this, e);
			}), this.h.attachEmptyPacketListener("quality_scores", (t) => {
				this.categoryMask = void 0, qh(this, t);
			}), t = t.h(), this.setGraph(new Uint8Array(t), !0);
		}
	};
	Fc.prototype.getLabels = Fc.prototype.Qa, Fc.prototype.segmentForVideo = Fc.prototype.bb, Fc.prototype.segment = Fc.prototype.segment, Fc.prototype.setOptions = Fc.prototype.A, Fc.createFromModelPath = function(t, e) {
		return Yu(Fc, t, { baseOptions: { modelAssetPath: e } });
	}, Fc.createFromModelBuffer = function(t, e) {
		return Yu(Fc, t, { baseOptions: { modelAssetBuffer: e } });
	}, Fc.createFromOptions = function(t, e) {
		return Yu(Fc, t, e);
	};
	var Cc = {
		0: 0,
		1: 1,
		2: 2,
		3: 3
	};
	function Nc() {
		return Ch() ? void 0 : document.createElement("canvas");
	}
	var Oc = class extends tu {
		constructor(t, e) {
			super(new Hh(t, e)), this.v = new cu(), this.delegate = "CPU", this.i = 0, this.baseOptions = new Xo(), this.C = this.m = 0;
		}
		D() {
			return "InteractiveSegmenter";
		}
		get j() {
			return this.h.j;
		}
		A(t) {
			return this.delegate = t.baseOptions?.delegate ?? "CPU", super.l(t);
		}
		cb(t) {
			if (0 === this.i) throw Error("Segmenter is not initialized.");
			var e;
			if (0 !== this.m && (this.j._free(this.m), this.m = 0), !(e = "undefined" != typeof ImageData && t instanceof ImageData)) if ("object" != typeof t || null === t) e = !1;
			else {
				e = t.data;
				var r = t.width, n = t.height;
				e = Number.isInteger(r) && r > 0 && Number.isInteger(n) && n > 0 && (e instanceof Uint8ClampedArray || e instanceof Uint8Array);
			}
			if (e) e = t.width, r = t.height, t = t.data;
			else {
				if ([e, r] = Oh(t), "undefined" != typeof OffscreenCanvas) n = new OffscreenCanvas(e, r);
				else {
					if ("undefined" == typeof document) throw Error("Canvas is not supported in this environment.");
					n = document.createElement("canvas");
				}
				if (n.width = e, n.height = r, !(n = n.getContext("2d"))) throw Error("Canvas 2D context is not supported in this environment.");
				n.drawImage(t, 0, 0), t = n.getImageData(0, 0, e, r).data;
			}
			if (!t) throw Error("Unsupported image source or failed to extract image pixels.");
			n = function({ Va: t, width: e, height: r }) {
				if (e <= 0 || r <= 0) throw Error(`Invalid image dimensions: ${e}x${r}. Dimensions must be positive.`);
				if (t % (e * r) !== 0) throw Error(`Invalid image dimensions or pixel data length. Pixel data length ${t} is not a multiple of the number of pixels (${e * r}).`);
				if (4 !== (t /= e * r) && 3 !== t && 1 !== t) throw Error(`Invalid image dimensions or pixel data length. Calculated channels: ${t}. Expected 1, 3, or 4.`);
				return t;
			}({
				Va: t.length,
				width: e,
				height: r
			});
			var i = this.j._malloc(t.length);
			if (this.j.HEAPU8.set(t, i), this.m = i, !this.j._interactive_segmenter_set_image(this.i, i, e, r, n)) throw Error("Failed to set image on native engine.");
		}
		segment(t) {
			if (0 === this.i) throw Error("Segmenter is not initialized.");
			var e = function(t) {
				t = t.map(({ isCompleted: t, brushMode: e, point: r }) => {
					e = Cc[e] ?? 0, r = r.map(({ x: t, y: e }) => {
						var r = new Na();
						return $r(r, 1, t), $r(r, 2, e), r;
					});
					var n = new Oa();
					return Nr(n, t), fr(n, 1, Qt(e), 0), Lr(n, 2, r), n;
				});
				var e = new Ma();
				return Lr(e, 1, t), Da(e);
			}(t);
			t = this.j._malloc(e.length), this.j.HEAPU8.set(e, t);
			var r = this.j._malloc(12), n = r + 4, i = r + 8, s = 0, o = this.C++;
			try {
				if (this.o) if ("GPU" === this.delegate) {
					var a = this.o;
					++a.h.U, a.i.set(o, performance.now());
				} else {
					var h = this.o;
					++h.h.R, h.i.set(o, performance.now());
				}
				if (0 === (s = this.j._interactive_segmenter_segment(this.i, t, e.length, r, n, i))) throw Error("Segmentation failed.");
				this.o?.ya(o);
				let u = this.j.HEAPU32[r / 4], c = this.j.HEAPU32[n / 4], l = new Float32Array(this.j.HEAPU8.buffer, s, this.j.HEAPU32[i / 4] / 4), d = new Float32Array(l);
				if (a = u * c, (d instanceof Uint8Array || d instanceof Float32Array) && d.length !== a) throw Error("Unsupported channel count: " + d.length / a);
				return new wu([d], !0, !1, this.h.j.canvas ?? void 0, this.v, u, c);
			} finally {
				0 !== t && this.j._free(t), 0 !== r && this.j._free(r), 0 !== s && this.j._free(s);
			}
		}
		u() {
			0 !== this.i && (this.o?.wa(), this.j._interactive_segmenter_close(this.i), this.i = 0), 0 !== this.m && (this.j._free(this.m), this.m = 0);
			var t = new Vo();
			if ("GPU" === this.delegate) {
				var e = new Hs();
				Sr(t, 2, Ho, e);
			} else Or(e = new Qs(), 1, 4), Sr(t, 1, Ho, e);
			if (kr(this.baseOptions, 0, 3, t), t = zo(this.baseOptions), e = this.j._malloc(t.length), this.j.HEAPU8.set(t, e), this.i = this.j._interactive_segmenter_create(e, t.length), this.j._free(e), 0 === this.i) throw Error("Failed to create native InteractiveSegmenter engine.");
			this.o?.xa();
		}
		close() {
			0 !== this.i && (this.j._interactive_segmenter_close(this.i), this.i = 0), 0 !== this.m && (this.j._free(this.m), this.m = 0), this.v.close(), super.close();
		}
	};
	Oc.prototype.close = Oc.prototype.close, Oc.prototype.segment = Oc.prototype.segment, Oc.prototype.setImage = Oc.prototype.cb, Oc.prototype.setOptions = Oc.prototype.A, Oc.createFromModelPath = function(t, e) {
		return Xh(Oc, Nc(), t, { baseOptions: { modelAssetPath: e } });
	}, Oc.createFromModelBuffer = function(t, e) {
		return Xh(Oc, Nc(), t, { baseOptions: { modelAssetBuffer: e } });
	}, Oc.createFromOptions = function(t, e) {
		return Xh(Oc, e.canvas ?? Nc(), t, e);
	};
	var Mc = class {
		constructor(t, e, r) {
			this.confidenceMasks = t, this.categoryMask = e, this.qualityScores = r;
		}
		close() {
			this.confidenceMasks?.forEach((t) => {
				t.close();
			}), this.categoryMask?.close();
		}
	};
	Mc.prototype.close = Mc.prototype.close;
	var Dc = class extends Qu {
		constructor(t, e) {
			super(new Wu(t, e), "image_in", "norm_rect_in", !1), this.outputCategoryMask = !1, this.outputConfidenceMasks = !0, this.i = new Fa(), this.v = new La(), kr(this.i, 0, 3, this.v), kr(t = this.i, 0, 1, e = new Xo());
		}
		D() {
			return "InteractiveSegmenterLegacy";
		}
		get baseOptions() {
			return Ar(this.i, Xo, 1);
		}
		set baseOptions(t) {
			kr(this.i, 0, 1, t);
		}
		A(t) {
			return "outputCategoryMask" in t && (this.outputCategoryMask = t.outputCategoryMask ?? !1), "outputConfidenceMasks" in t && (this.outputConfidenceMasks = t.outputConfidenceMasks ?? !0), super.l(t);
		}
		segment(t, e, r, n) {
			var i = "function" != typeof r ? r : {};
			if (this.m = "function" == typeof r ? r : n, this.qualityScores = this.categoryMask = this.confidenceMasks = void 0, r = this.J + 1, n = new Ba(), e.keypoint && e.scribble) throw Error("Cannot provide both keypoint and scribble.");
			if (e.keypoint) {
				var s = new Pa();
				Nr(s, !0), $r(s, 1, e.keypoint.x), $r(s, 2, e.keypoint.y), Sr(n, 1, ja, s);
			} else {
				if (!e.scribble) throw Error("Must provide either a keypoint or a scribble.");
				{
					let t = new Ua();
					for (s of e.scribble) Nr(e = new Pa(), !0), $r(e, 1, s.x), $r(e, 2, s.y), Rr(t, 1, Pa, e);
					Sr(n, 2, ja, t);
				}
			}
			this.h.addProtoToStream(n.h(), "mediapipe.tasks.vision.interactive_segmenter_legacy.proto.RegionOfInterest", "roi_in", r), qu(this, t, i);
			t: {
				try {
					let t = new Mc(this.confidenceMasks, this.categoryMask, this.qualityScores);
					if (!this.m) {
						var o = t;
						break t;
					}
					this.m(t);
				} finally {
					Qh(this);
				}
				o = void 0;
			}
			return o;
		}
		u() {
			var t = new po();
			lo(t, "image_in"), lo(t, "roi_in"), lo(t, "norm_rect_in");
			var e = new eo();
			oi(e, Ca, this.i);
			var r = new oo();
			Ur(r, 2, "mediapipe.tasks.vision.interactive_segmenter_legacy.InteractiveSegmenterLegacyGraph"), io$1(r, "IMAGE:image_in"), io$1(r, "ROI:roi_in"), io$1(r, "NORM_RECT:norm_rect_in"), r.A(e), co(t, r), Jh(this, t), this.outputConfidenceMasks && (fo(t, "confidence_masks"), so(r, "CONFIDENCE_MASKS:confidence_masks"), Zh(this, "confidence_masks"), this.h.ia("confidence_masks", (t, e) => {
				this.confidenceMasks = t.map((t) => Zu(this, t, !0, !this.m)), qh(this, e);
			}), this.h.attachEmptyPacketListener("confidence_masks", (t) => {
				this.confidenceMasks = [], qh(this, t);
			})), this.outputCategoryMask && (fo(t, "category_mask"), so(r, "CATEGORY_MASK:category_mask"), Zh(this, "category_mask"), this.h.ha("category_mask", (t, e) => {
				this.categoryMask = Zu(this, t, !1, !this.m), qh(this, e);
			}), this.h.attachEmptyPacketListener("category_mask", (t) => {
				this.categoryMask = void 0, qh(this, t);
			})), fo(t, "quality_scores"), so(r, "QUALITY_SCORES:quality_scores"), this.h.attachFloatVectorListener("quality_scores", (t, e) => {
				this.qualityScores = t, qh(this, e);
			}), this.h.attachEmptyPacketListener("quality_scores", (t) => {
				this.categoryMask = void 0, qh(this, t);
			}), t = t.h(), this.setGraph(new Uint8Array(t), !0);
		}
	};
	Dc.prototype.segment = Dc.prototype.segment, Dc.prototype.setOptions = Dc.prototype.A, Dc.createFromModelPath = function(t, e) {
		return Yu(Dc, t, { baseOptions: { modelAssetPath: e } });
	}, Dc.createFromModelBuffer = function(t, e) {
		return Yu(Dc, t, { baseOptions: { modelAssetBuffer: e } });
	}, Dc.createFromOptions = function(t, e) {
		return Yu(Dc, t, e);
	};
	var Pc = class extends Qu {
		constructor(t, e) {
			super(new Wu(t, e), "input_frame_gpu", "norm_rect", !1), this.m = { detections: [] }, kr(t = this.i = new Ga(), 0, 1, e = new Xo());
		}
		D() {
			return "ObjectDetector";
		}
		get baseOptions() {
			return Ar(this.i, Xo, 1);
		}
		set baseOptions(t) {
			kr(this.i, 0, 1, t);
		}
		A(t) {
			return void 0 !== t.displayNamesLocale ? nr(this.i, 2, pe(t.displayNamesLocale)) : "displayNamesLocale" in t && nr(this.i, 2), void 0 !== t.maxResults ? Or(this.i, 3, t.maxResults) : "maxResults" in t && nr(this.i, 3), void 0 !== t.scoreThreshold ? Pr(this.i, 4, t.scoreThreshold) : "scoreThreshold" in t && nr(this.i, 4), void 0 !== t.categoryAllowlist ? Br(this.i, 5, t.categoryAllowlist) : "categoryAllowlist" in t && nr(this.i, 5), void 0 !== t.categoryDenylist ? Br(this.i, 6, t.categoryDenylist) : "categoryDenylist" in t && nr(this.i, 6), this.l(t);
		}
		H(t, e) {
			return this.m = { detections: [] }, qu(this, t, e), this.m;
		}
		I(t, e, r) {
			return this.m = { detections: [] }, Ju(this, t, r, e), this.m;
		}
		u() {
			var t = new po();
			lo(t, "input_frame_gpu"), lo(t, "norm_rect"), fo(t, "detections");
			var e = new eo();
			oi(e, Va, this.i);
			var r = new oo();
			Ur(r, 2, "mediapipe.tasks.vision.ObjectDetectorGraph"), io$1(r, "IMAGE:input_frame_gpu"), io$1(r, "NORM_RECT:norm_rect"), so(r, "DETECTIONS:detections"), r.A(e), co(t, r), this.h.attachProtoVectorListener("detections", (t, e) => {
				for (let e of t) t = bo(e), this.m.detections.push(qa(t));
				qh(this, e);
			}), this.h.attachEmptyPacketListener("detections", (t) => {
				qh(this, t);
			}), t = t.h(), this.setGraph(new Uint8Array(t), !0);
		}
	};
	Pc.prototype.detectForVideo = Pc.prototype.I, Pc.prototype.detect = Pc.prototype.H, Pc.prototype.setOptions = Pc.prototype.A, Pc.createFromModelPath = async function(t, e) {
		return Yu(Pc, t, { baseOptions: { modelAssetPath: e } });
	}, Pc.createFromModelBuffer = function(t, e) {
		return Yu(Pc, t, { baseOptions: { modelAssetBuffer: e } });
	}, Pc.createFromOptions = function(t, e) {
		return Yu(Pc, t, e);
	};
	var $c = class {
		constructor(t, e, r) {
			this.landmarks = t, this.worldLandmarks = e, this.segmentationMasks = r;
		}
		close() {
			this.segmentationMasks?.forEach((t) => {
				t.close();
			});
		}
	};
	function Uc(t) {
		t.landmarks = [], t.worldLandmarks = [], t.segmentationMasks = void 0;
	}
	function Bc(t) {
		try {
			let e = new $c(t.landmarks, t.worldLandmarks, t.segmentationMasks);
			if (!t.v) return e;
			t.v(e);
		} finally {
			Qh(t);
		}
	}
	$c.prototype.close = $c.prototype.close;
	var jc = class extends Qu {
		constructor(t, e) {
			super(new Wu(t, e), "image_in", "norm_rect", !1), this.landmarks = [], this.worldLandmarks = [], this.outputSegmentationMasks = !1, kr(t = this.i = new Ha(), 0, 1, e = new Xo()), this.C = new ya(), kr(this.i, 0, 3, this.C), this.m = new _a(), kr(this.i, 0, 2, this.m), Or(this.m, 4, 1), Pr(this.m, 2, .5), Pr(this.C, 2, .5), Pr(this.i, 4, .5);
		}
		D() {
			return "PoseLandmarker";
		}
		get baseOptions() {
			return Ar(this.i, Xo, 1);
		}
		set baseOptions(t) {
			kr(this.i, 0, 1, t);
		}
		A(t) {
			return "numPoses" in t && Or(this.m, 4, t.numPoses ?? 1), "minPoseDetectionConfidence" in t && Pr(this.m, 2, t.minPoseDetectionConfidence ?? .5), "minTrackingConfidence" in t && Pr(this.i, 4, t.minTrackingConfidence ?? .5), "minPosePresenceConfidence" in t && Pr(this.C, 2, t.minPosePresenceConfidence ?? .5), "outputSegmentationMasks" in t && (this.outputSegmentationMasks = t.outputSegmentationMasks ?? !1), this.l(t);
		}
		H(t, e, r) {
			var n = "function" != typeof e ? e : {};
			return this.v = "function" == typeof e ? e : r, Uc(this), qu(this, t, n), Bc(this);
		}
		I(t, e, r, n) {
			var i = "function" != typeof r ? r : {};
			return this.v = "function" == typeof r ? r : n, Uc(this), Ju(this, t, i, e), Bc(this);
		}
		u() {
			var t = new po();
			lo(t, "image_in"), lo(t, "norm_rect"), fo(t, "normalized_landmarks"), fo(t, "world_landmarks"), fo(t, "segmentation_masks");
			var e = new eo();
			oi(e, Ka, this.i);
			var r = new oo();
			Ur(r, 2, "mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"), io$1(r, "IMAGE:image_in"), io$1(r, "NORM_RECT:norm_rect"), so(r, "NORM_LANDMARKS:normalized_landmarks"), so(r, "WORLD_LANDMARKS:world_landmarks"), r.A(e), co(t, r), Jh(this, t), this.h.attachProtoVectorListener("normalized_landmarks", (t, e) => {
				this.landmarks = [];
				for (let e of t) t = xo(e), this.landmarks.push(Ja(t));
				qh(this, e);
			}), this.h.attachEmptyPacketListener("normalized_landmarks", (t) => {
				this.landmarks = [], qh(this, t);
			}), this.h.attachProtoVectorListener("world_landmarks", (t, e) => {
				this.worldLandmarks = [];
				for (let e of t) t = So(e), this.worldLandmarks.push(Za(t));
				qh(this, e);
			}), this.h.attachEmptyPacketListener("world_landmarks", (t) => {
				this.worldLandmarks = [], qh(this, t);
			}), this.outputSegmentationMasks && (so(r, "SEGMENTATION_MASK:segmentation_masks"), Zh(this, "segmentation_masks"), this.h.ia("segmentation_masks", (t, e) => {
				this.segmentationMasks = t.map((t) => Zu(this, t, !0, !this.v)), qh(this, e);
			}), this.h.attachEmptyPacketListener("segmentation_masks", (t) => {
				this.segmentationMasks = [], qh(this, t);
			})), t = t.h(), this.setGraph(new Uint8Array(t), !0);
		}
	};
	jc.prototype.detectForVideo = jc.prototype.I, jc.prototype.detect = jc.prototype.H, jc.prototype.setOptions = jc.prototype.A, jc.createFromModelPath = function(t, e) {
		return Yu(jc, t, { baseOptions: { modelAssetPath: e } });
	}, jc.createFromModelBuffer = function(t, e) {
		return Yu(jc, t, { baseOptions: { modelAssetBuffer: e } });
	}, jc.createFromOptions = function(t, e) {
		return Yu(jc, t, e);
	}, jc.POSE_CONNECTIONS = Ec, e("module$exports$google3$third_party$mediapipe$tasks$web$vision$pose_landmarker$pose_landmarker.PoseLandmarker.POSE_CONNECTIONS", jc.POSE_CONNECTIONS);
	// \0virtual:mp-loader
	var _virtual_mp_loader_default = (function(exports, module, define) {
		var ModuleFactory = (() => {
			var _scriptName = globalThis.document?.currentScript?.src;
			return async function(moduleArg = {}) {
				var Module = moduleArg;
				var ENVIRONMENT_IS_WEB = !!globalThis.window;
				var ENVIRONMENT_IS_WORKER = !!globalThis.WorkerGlobalScope;
				var ENVIRONMENT_IS_NODE = globalThis.process?.versions?.node && globalThis.process?.type != "renderer";
				var thisProgram = "./this.program";
				var quit_ = (status, toThrow) => {
					throw toThrow;
				};
				if (typeof __filename != "undefined") _scriptName = __filename;
				else if (ENVIRONMENT_IS_WORKER) _scriptName = self.location.href;
				var scriptDirectory = "";
				function locateFile(path) {
					if (Module["locateFile"]) return Module["locateFile"](path, scriptDirectory);
					return scriptDirectory + path;
				}
				var readAsync, readBinary;
				if (ENVIRONMENT_IS_NODE) {
					var fs = (0, globalThis.require)("node:fs");
					scriptDirectory = __dirname + "/";
					readBinary = (filename) => {
						filename = isFileURI(filename) ? new URL(filename) : filename;
						return fs.readFileSync(filename);
					};
					readAsync = async (filename, binary = true) => {
						filename = isFileURI(filename) ? new URL(filename) : filename;
						return fs.readFileSync(filename, binary ? void 0 : "utf8");
					};
					if (process.argv.length > 1) thisProgram = process.argv[1].replace(/\\/g, "/");
					process.argv.slice(2);
					quit_ = (status, toThrow) => {
						process.exitCode = status;
						throw toThrow;
					};
				} else if (ENVIRONMENT_IS_WEB || ENVIRONMENT_IS_WORKER) {
					try {
						scriptDirectory = new URL(".", _scriptName).href;
					} catch {}
					if (ENVIRONMENT_IS_WORKER) readBinary = (url) => {
						var xhr = new XMLHttpRequest();
						xhr.open("GET", url, false);
						xhr.responseType = "arraybuffer";
						xhr.send(null);
						return new Uint8Array(xhr.response);
					};
					readAsync = async (url) => {
						if (isFileURI(url)) return new Promise((resolve, reject) => {
							var xhr = new XMLHttpRequest();
							xhr.open("GET", url, true);
							xhr.responseType = "arraybuffer";
							xhr.onload = () => {
								if (xhr.status == 200 || xhr.status == 0 && xhr.response) {
									resolve(xhr.response);
									return;
								}
								reject(xhr.status);
							};
							xhr.onerror = reject;
							xhr.send(null);
						});
						var response = await fetch(url, { credentials: "same-origin" });
						if (response.ok) return response.arrayBuffer();
						throw new Error(response.status + " : " + response.url);
					};
				}
				var out = console.log.bind(console);
				var err = console.error.bind(console);
				var wasmBinary;
				var ABORT = false;
				var EXITSTATUS;
				/** @type {function(*, string=)} */ function assert(condition, text) {
					if (!condition) abort(text);
				}
				/**
				* Indicates whether filename is delivered via file protocol (as opposed to http/https)
				* @noinline
				*/ var isFileURI = (filename) => filename.startsWith("file://");
				function getMemoryBuffer() {
					return wasmMemory.buffer;
				}
				function updateMemoryViews() {
					if (HEAP8?.buffer?.resizable) return;
					var b = getMemoryBuffer();
					HEAP8 = new Int8Array(b);
					HEAP16 = new Int16Array(b);
					Module["HEAPU8"] = HEAPU8 = new Uint8Array(b);
					HEAPU16 = new Uint16Array(b);
					HEAP32 = new Int32Array(b);
					Module["HEAPU32"] = HEAPU32 = new Uint32Array(b);
					Module["HEAPF32"] = HEAPF32 = new Float32Array(b);
					Module["HEAPF64"] = HEAPF64 = new Float64Array(b);
				}
				function preRun() {
					var preRun = Module["preRun"];
					if (preRun) {
						if (typeof preRun == "function") preRun = [preRun];
						onPreRuns.push(...preRun);
					}
					callRuntimeCallbacks(onPreRuns);
				}
				function initRuntime() {
					if (!Module["noFSInit"] && !FS.initialized) FS.init();
					TTY.init();
					wasmExports["ud"]();
					FS.ignorePermissions = false;
				}
				function postRun() {
					var postRun = Module["postRun"];
					if (postRun) {
						if (typeof postRun == "function") postRun = [postRun];
						onPostRuns.push(...postRun);
					}
					callRuntimeCallbacks(onPostRuns);
				}
				/**
				* @param {string|number=} what
				*/ function abort(what) {
					Module["onAbort"]?.(what);
					what = `Aborted(${what})`;
					err(what);
					ABORT = true;
					what += ". Build with -sASSERTIONS for more info.";
					throw new WebAssembly.RuntimeError(what);
				}
				var wasmBinaryFile;
				function findWasmBinary() {
					return locateFile("vision_wasm_internal.wasm");
				}
				function getBinarySync(file) {
					if (readBinary) return readBinary(file);
					throw "both async and sync fetching of the wasm failed";
				}
				async function getWasmBinary(binaryFile) {
					if (!wasmBinary) try {
						var response = await readAsync(binaryFile);
						return new Uint8Array(response);
					} catch {}
					return getBinarySync(binaryFile);
				}
				async function instantiateArrayBuffer(binaryFile, imports) {
					try {
						var binary = await getWasmBinary(binaryFile);
						return await WebAssembly.instantiate(binary, imports);
					} catch (reason) {
						err(`failed to asynchronously prepare wasm: ${reason}`);
						abort(reason);
					}
				}
				async function instantiateAsync(binary, binaryFile, imports) {
					if (!binary && !isFileURI(binaryFile) && !ENVIRONMENT_IS_NODE) try {
						var response = fetch(binaryFile, { credentials: "same-origin" });
						return await WebAssembly.instantiateStreaming(response, imports);
					} catch (reason) {
						err(`wasm streaming compile failed: ${reason}`);
						err("falling back to ArrayBuffer instantiation");
					}
					return instantiateArrayBuffer(binaryFile, imports);
				}
				function getWasmImports() {
					return { "a": wasmImports };
				}
				async function createWasm() {
					function receiveInstance(instance) {
						wasmExports = instance.exports;
						assignWasmExports(wasmExports);
						updateMemoryViews();
						return wasmExports;
					}
					function receiveInstantiationResult(result) {
						return receiveInstance(result["instance"]);
					}
					var info = getWasmImports();
					var instantiateWasm = Module["instantiateWasm"];
					if (instantiateWasm) return new Promise((resolve) => {
						instantiateWasm(info, (inst) => resolve(receiveInstance(inst)));
					});
					wasmBinaryFile ??= findWasmBinary();
					return receiveInstantiationResult(await instantiateAsync(wasmBinary, wasmBinaryFile, info));
				}
				var tempDouble;
				var tempI64;
				var handleException = (e) => {
					if (e instanceof ExitStatus || e == "unwind") return EXITSTATUS;
					quit_(1, e);
				};
				class ExitStatus {
					name = "ExitStatus";
					constructor(status) {
						this.message = `Program terminated with exit(${status})`;
						this.status = status;
					}
				}
				var runtimeKeepaliveCounter = 0;
				var keepRuntimeAlive = () => noExitRuntime || runtimeKeepaliveCounter > 0;
				var _proc_exit = (code) => {
					EXITSTATUS = code;
					if (!keepRuntimeAlive()) {
						Module["onExit"]?.(code);
						ABORT = true;
					}
					quit_(code, new ExitStatus(code));
				};
				/** @param {boolean|number=} implicit */ var exitJS = (status, implicit) => {
					EXITSTATUS = status;
					_proc_exit(status);
				};
				var _exit = exitJS;
				var maybeExit = () => {
					if (!keepRuntimeAlive()) try {
						_exit(EXITSTATUS);
					} catch (e) {
						handleException(e);
					}
				};
				var callUserCallback = (func, ...args) => {
					if (ABORT) return;
					try {
						return func(...args);
					} catch (e) {
						handleException(e);
					} finally {
						maybeExit();
					}
				};
				function getFullscreenElement() {
					return document.fullscreenElement ?? document.webkitFullscreenElement;
				}
				/** @param {number=} timeout */ var safeSetTimeout = (func, timeout) => {
					var id = safeSetTimeout.nextId++;
					safeSetTimeout.pending.set(id, setTimeout(() => {
						safeSetTimeout.pending.delete(id);
						callUserCallback(func);
					}, timeout));
					return id;
				};
				var preloadPlugins = [];
				/** @type {!Int32Array} */ var HEAP32;
				/** @type {!Uint32Array} */ var HEAPU32;
				var Browser = {
					useWebGL: false,
					isFullscreen: false,
					pointerLock: false,
					moduleContextCreatedCallbacks: [],
					preloadedImages: {},
					preloadedAudios: {},
					getCanvas: () => Module["canvas"],
					init() {
						if (Browser.initted) return;
						Browser.initted = true;
						var imagePlugin = {};
						imagePlugin["canHandle"] = (name) => !Module["noImageDecoding"] && /\.(jpg|jpeg|png|bmp|webp)$/i.test(name);
						imagePlugin["handle"] = async (byteArray, name) => {
							var b = new Blob([byteArray], { type: Browser.getMimetype(name) });
							if (b.size !== byteArray.length) b = new Blob([new Uint8Array(byteArray).buffer], { type: Browser.getMimetype(name) });
							var url = URL.createObjectURL(b);
							return new Promise((resolve, reject) => {
								var img = new Image();
								img.onload = () => {
									var canvas = document.createElement("canvas");
									canvas.width = img.width;
									canvas.height = img.height;
									canvas.getContext("2d").drawImage(img, 0, 0);
									Browser.preloadedImages[name] = canvas;
									URL.revokeObjectURL(url);
									resolve(byteArray);
								};
								img.onerror = (event) => {
									err(`Image ${url} could not be decoded`);
									reject();
								};
								img.src = url;
							});
						};
						preloadPlugins.push(imagePlugin);
						var audioPlugin = {};
						audioPlugin["canHandle"] = (name) => !Module["noAudioDecoding"] && name.slice(-4) in {
							".ogg": 1,
							".wav": 1,
							".mp3": 1
						};
						audioPlugin["handle"] = async (byteArray, name) => new Promise((resolve, reject) => {
							var done = false;
							function finish(audio) {
								if (done) return;
								done = true;
								Browser.preloadedAudios[name] = audio;
								resolve(byteArray);
							}
							var b = new Blob([byteArray], { type: Browser.getMimetype(name) });
							var url = URL.createObjectURL(b);
							var audio = new Audio();
							audio.addEventListener("canplaythrough", () => finish(audio));
							audio.onerror = (event) => {
								if (done) return;
								err(`warning: browser could not fully decode audio ${name}, trying slower base64 approach`);
								function encode64(data) {
									var BASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
									var PAD = "=";
									var ret = "";
									var leftchar = 0;
									var leftbits = 0;
									for (var byte of data) {
										leftchar = leftchar << 8 | byte;
										leftbits += 8;
										while (leftbits >= 6) {
											var curr = leftchar >> leftbits - 6 & 63;
											leftbits -= 6;
											ret += BASE[curr];
										}
									}
									if (leftbits == 2) {
										ret += BASE[(leftchar & 3) << 4];
										ret += PAD + PAD;
									} else if (leftbits == 4) {
										ret += BASE[(leftchar & 15) << 2];
										ret += PAD;
									}
									return ret;
								}
								audio.src = "data:audio/x-" + name.slice(-3) + ";base64," + encode64(byteArray);
								finish(audio);
							};
							audio.src = url;
							safeSetTimeout(() => {
								finish(audio);
							}, 1e4);
						});
						preloadPlugins.push(audioPlugin);
						function pointerLockChange() {
							var canvas = Browser.getCanvas();
							Browser.pointerLock = document.pointerLockElement === canvas;
						}
						var canvas = Browser.getCanvas();
						if (canvas) {
							document.addEventListener("pointerlockchange", pointerLockChange);
							if (Module["elementPointerLock"]) canvas.addEventListener("click", (ev) => {
								if (!Browser.pointerLock && Browser.getCanvas().requestPointerLock) {
									Browser.getCanvas().requestPointerLock();
									ev.preventDefault();
								}
							});
						}
					},
					createContext(canvas, useWebGL, setInModule, webGLContextAttributes) {
						if (useWebGL && Module["ctx"] && canvas == Browser.getCanvas()) return Module["ctx"];
						var ctx;
						var contextHandle;
						if (useWebGL) {
							var contextAttributes = {
								antialias: false,
								alpha: false,
								majorVersion: typeof WebGL2RenderingContext != "undefined" ? 2 : 1
							};
							if (webGLContextAttributes) for (var attribute in webGLContextAttributes) contextAttributes[attribute] = webGLContextAttributes[attribute];
							if (typeof GL != "undefined") {
								contextHandle = GL.createContext(canvas, contextAttributes);
								if (contextHandle) ctx = GL.getContext(contextHandle).GLctx;
							}
						} else ctx = canvas.getContext("2d");
						if (!ctx) return null;
						if (setInModule) {
							Module["ctx"] = ctx;
							if (useWebGL) GL.makeContextCurrent(contextHandle);
							Browser.useWebGL = useWebGL;
							Browser.moduleContextCreatedCallbacks.forEach((callback) => callback());
							Browser.init();
						}
						return ctx;
					},
					fullscreenHandlersInstalled: false,
					lockPointer: void 0,
					resizeCanvas: void 0,
					requestFullscreen(lockPointer, resizeCanvas) {
						Browser.lockPointer = lockPointer;
						Browser.resizeCanvas = resizeCanvas;
						if (typeof Browser.lockPointer == "undefined") Browser.lockPointer = true;
						if (typeof Browser.resizeCanvas == "undefined") Browser.resizeCanvas = false;
						var canvas = Browser.getCanvas();
						function fullscreenChange() {
							Browser.isFullscreen = false;
							var canvasContainer = canvas.parentNode;
							if (getFullscreenElement() === canvasContainer) {
								canvas.exitFullscreen = Browser.exitFullscreen;
								if (Browser.lockPointer) canvas.requestPointerLock();
								Browser.isFullscreen = true;
								if (Browser.resizeCanvas) Browser.setFullscreenCanvasSize();
								else Browser.updateCanvasDimensions(canvas);
							} else {
								canvasContainer.parentNode.insertBefore(canvas, canvasContainer);
								canvasContainer.parentNode.removeChild(canvasContainer);
								if (Browser.resizeCanvas) Browser.setWindowedCanvasSize();
								else Browser.updateCanvasDimensions(canvas);
							}
						}
						if (!Browser.fullscreenHandlersInstalled) {
							Browser.fullscreenHandlersInstalled = true;
							document.addEventListener("fullscreenchange", fullscreenChange);
							document.addEventListener("webkitfullscreenchange", fullscreenChange);
						}
						var canvasContainer = document.createElement("div");
						canvas.parentNode.insertBefore(canvasContainer, canvas);
						canvasContainer.appendChild(canvas);
						/** @suppress {checkTypes} */ canvasContainer.requestFullscreen ??= (canvasContainer["webkitRequestFullscreen"] ? () => canvasContainer["webkitRequestFullscreen"](Element.ALLOW_KEYBOARD_INPUT) : null) ?? (canvasContainer["webkitRequestFullScreen"] ? () => canvasContainer["webkitRequestFullScreen"](Element.ALLOW_KEYBOARD_INPUT) : null);
						canvasContainer.requestFullscreen();
					},
					exitFullscreen() {
						if (!Browser.isFullscreen) return false;
						(document.exitFullscreen ?? document["webkitCancelFullScreen"]).apply(document, []);
						return true;
					},
					safeSetTimeout(func, timeout) {
						return safeSetTimeout(func, timeout);
					},
					getMimetype(name) {
						return {
							"jpg": "image/jpeg",
							"jpeg": "image/jpeg",
							"png": "image/png",
							"bmp": "image/bmp",
							"ogg": "audio/ogg",
							"wav": "audio/wav",
							"mp3": "audio/mpeg"
						}[name.slice(name.lastIndexOf(".") + 1)];
					},
					getUserMedia(func) {
						return navigator.mediaDevices.getUserMedia(func);
					},
					getMouseWheelDelta(event) {
						var delta = 0;
						switch (event.type) {
							case "DOMMouseScroll":
								delta = event.detail / 3;
								break;
							case "mousewheel":
								delta = event.wheelDelta / 120;
								break;
							case "wheel":
								delta = event.deltaY;
								switch (event.deltaMode) {
									case 0:
										delta /= 100;
										break;
									case 1:
										delta /= 3;
										break;
									case 2:
										delta *= 80;
										break;
									default: abort("unrecognized mouse wheel delta mode: " + event.deltaMode);
								}
								break;
							default: abort("unrecognized mouse wheel event: " + event.type);
						}
						return delta;
					},
					mouseX: 0,
					mouseY: 0,
					mouseMovementX: 0,
					mouseMovementY: 0,
					touches: {},
					lastTouches: {},
					calculateMouseCoords(pageX, pageY) {
						var canvas = Browser.getCanvas();
						var rect = canvas.getBoundingClientRect();
						var adjustedX = pageX - (window.scrollX + rect.left);
						var adjustedY = pageY - (window.scrollY + rect.top);
						adjustedX = adjustedX * (canvas.width / rect.width);
						adjustedY = adjustedY * (canvas.height / rect.height);
						return {
							x: adjustedX,
							y: adjustedY
						};
					},
					setMouseCoords(pageX, pageY) {
						const { x, y } = Browser.calculateMouseCoords(pageX, pageY);
						Browser.mouseMovementX = x - Browser.mouseX;
						Browser.mouseMovementY = y - Browser.mouseY;
						Browser.mouseX = x;
						Browser.mouseY = y;
					},
					calculateMouseEvent(event) {
						if (Browser.pointerLock) {
							Browser.mouseMovementX = event.movementX;
							Browser.mouseMovementY = event.movementY;
							Browser.mouseX += Browser.mouseMovementX;
							Browser.mouseY += Browser.mouseMovementY;
						} else {
							if (event.type === "touchstart" || event.type === "touchend" || event.type === "touchmove") {
								var touch = event.touch;
								if (touch === void 0) return;
								var coords = Browser.calculateMouseCoords(touch.pageX, touch.pageY);
								if (event.type === "touchstart") {
									Browser.lastTouches[touch.identifier] = coords;
									Browser.touches[touch.identifier] = coords;
								} else if (event.type === "touchend" || event.type === "touchmove") {
									var last = Browser.touches[touch.identifier];
									last ||= coords;
									Browser.lastTouches[touch.identifier] = last;
									Browser.touches[touch.identifier] = coords;
								}
								return;
							}
							Browser.setMouseCoords(event.pageX, event.pageY);
						}
					},
					resizeListeners: [],
					updateResizeListeners() {
						var canvas = Browser.getCanvas();
						Browser.resizeListeners.forEach((listener) => listener(canvas.width, canvas.height));
					},
					setCanvasSize(width, height, noUpdates) {
						var canvas = Browser.getCanvas();
						Browser.updateCanvasDimensions(canvas, width, height);
						if (!noUpdates) Browser.updateResizeListeners();
					},
					windowedWidth: 0,
					windowedHeight: 0,
					setFullscreenCanvasSize() {
						if (typeof SDL != "undefined") {
							var flags = HEAPU32[SDL.screen >> 2];
							flags = flags | 8388608;
							HEAP32[SDL.screen >> 2] = flags;
						}
						Browser.updateCanvasDimensions(Browser.getCanvas());
						Browser.updateResizeListeners();
					},
					setWindowedCanvasSize() {
						if (typeof SDL != "undefined") {
							var flags = HEAPU32[SDL.screen >> 2];
							flags = flags & -8388609;
							HEAP32[SDL.screen >> 2] = flags;
						}
						Browser.updateCanvasDimensions(Browser.getCanvas());
						Browser.updateResizeListeners();
					},
					updateCanvasDimensions(canvas, wNative, hNative) {
						if (wNative && hNative) {
							canvas.widthNative = wNative;
							canvas.heightNative = hNative;
						} else {
							wNative = canvas.widthNative;
							hNative = canvas.heightNative;
						}
						var w = wNative;
						var h = hNative;
						if (getFullscreenElement() === canvas.parentNode && typeof screen != "undefined") {
							var factor = Math.min(screen.width / w, screen.height / h);
							w = Math.round(w * factor);
							h = Math.round(h * factor);
						}
						if (Browser.resizeCanvas) {
							if (canvas.width != w) canvas.width = w;
							if (canvas.height != h) canvas.height = h;
							if (typeof canvas.style != "undefined") {
								canvas.style.removeProperty("width");
								canvas.style.removeProperty("height");
							}
						} else {
							if (canvas.width != wNative) canvas.width = wNative;
							if (canvas.height != hNative) canvas.height = hNative;
							if (typeof canvas.style != "undefined") {
								if (w != wNative || h != hNative) {
									canvas.style.setProperty("width", w + "px", "important");
									canvas.style.setProperty("height", h + "px", "important");
								} else {
									canvas.style.removeProperty("width");
									canvas.style.removeProperty("height");
								}
							}
						}
					}
				};
				/** @type {!Int8Array} */ var HEAP8;
				var callRuntimeCallbacks = (callbacks) => {
					while (callbacks.length > 0) callbacks.shift()(Module);
				};
				var onPostRuns = [];
				var onPreRuns = [];
				var noExitRuntime = true;
				var stackRestore = (val) => __emscripten_stack_restore(val);
				var stackSave = () => _emscripten_stack_get_current();
				class ExceptionInfo {
					constructor(excPtr) {
						this.excPtr = excPtr;
						this.ptr = excPtr - 24;
					}
					set_type(type) {
						HEAPU32[this.ptr + 4 >> 2] = type;
					}
					get_type() {
						return HEAPU32[this.ptr + 4 >> 2];
					}
					set_destructor(destructor) {
						HEAPU32[this.ptr + 8 >> 2] = destructor;
					}
					get_destructor() {
						return HEAPU32[this.ptr + 8 >> 2];
					}
					set_caught(caught) {
						caught = caught ? 1 : 0;
						HEAP8[this.ptr + 12] = caught;
					}
					get_caught() {
						return HEAP8[this.ptr + 12] != 0;
					}
					set_rethrown(rethrown) {
						rethrown = rethrown ? 1 : 0;
						HEAP8[this.ptr + 13] = rethrown;
					}
					get_rethrown() {
						return HEAP8[this.ptr + 13] != 0;
					}
					init(type, destructor) {
						this.set_adjusted_ptr(0);
						this.set_type(type);
						this.set_destructor(destructor);
					}
					set_adjusted_ptr(adjustedPtr) {
						HEAPU32[this.ptr + 16 >> 2] = adjustedPtr;
					}
					get_adjusted_ptr() {
						return HEAPU32[this.ptr + 16 >> 2];
					}
				}
				var uncaughtExceptionCount = 0;
				var __Unwind_RaiseException = (ex) => {
					abort();
				};
				var ___cxa_throw = (ptr, type, destructor) => {
					new ExceptionInfo(ptr).init(type, destructor);
					uncaughtExceptionCount++;
					__Unwind_RaiseException(ptr);
				};
				var PATH = {
					isAbs: (path) => path.charAt(0) === "/",
					splitPath: (filename) => {
						return /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/.exec(filename).slice(1);
					},
					normalizeArray: (parts, allowAboveRoot) => {
						var up = 0;
						for (var i = parts.length - 1; i >= 0; i--) {
							var last = parts[i];
							if (last === ".") parts.splice(i, 1);
							else if (last === "..") {
								parts.splice(i, 1);
								up++;
							} else if (up) {
								parts.splice(i, 1);
								up--;
							}
						}
						if (allowAboveRoot) for (; up; up--) parts.unshift("..");
						return parts;
					},
					normalize: (path) => {
						var isAbsolute = PATH.isAbs(path), trailingSlash = path.slice(-1) === "/";
						path = PATH.normalizeArray(path.split("/").filter((p) => !!p), !isAbsolute).join("/");
						if (!path && !isAbsolute) path = ".";
						if (path && trailingSlash) path += "/";
						return (isAbsolute ? "/" : "") + path;
					},
					dirname: (path) => {
						var result = PATH.splitPath(path), root = result[0], dir = result[1];
						if (!root && !dir) return ".";
						if (dir) dir = dir.slice(0, -1);
						return root + dir;
					},
					basename: (path) => path && path.match(/([^\/]+|\/)\/*$/)[1],
					join: (...paths) => PATH.normalize(paths.join("/")),
					join2: (l, r) => PATH.normalize(l + "/" + r)
				};
				var initRandomFill = () => {
					if (ENVIRONMENT_IS_NODE) {
						var nodeCrypto = (0, globalThis.require)("node:crypto");
						return (view) => (nodeCrypto.randomFillSync(view), 0);
					}
					return (view) => (crypto.getRandomValues(view), 0);
				};
				var randomFill = (view) => (randomFill = initRandomFill())(view);
				var PATH_FS = {
					resolve: (...args) => {
						var resolvedPath = "", resolvedAbsolute = false;
						for (var i = args.length - 1; i >= -1 && !resolvedAbsolute; i--) {
							var path = i >= 0 ? args[i] : FS.cwd();
							if (typeof path != "string") throw new TypeError("Arguments to path.resolve must be strings");
							else if (!path) return "";
							resolvedPath = path + "/" + resolvedPath;
							resolvedAbsolute = PATH.isAbs(path);
						}
						resolvedPath = PATH.normalizeArray(resolvedPath.split("/").filter((p) => !!p), !resolvedAbsolute).join("/");
						return (resolvedAbsolute ? "/" : "") + resolvedPath || ".";
					},
					relative: (from, to) => {
						from = PATH_FS.resolve(from).slice(1);
						to = PATH_FS.resolve(to).slice(1);
						function trim(arr) {
							var start = 0;
							for (; start < arr.length; start++) if (arr[start] !== "") break;
							var end = arr.length - 1;
							for (; end >= 0; end--) if (arr[end] !== "") break;
							if (start > end) return [];
							return arr.slice(start, end - start + 1);
						}
						var fromParts = trim(from.split("/"));
						var toParts = trim(to.split("/"));
						var length = Math.min(fromParts.length, toParts.length);
						var samePartsLength = length;
						for (var i = 0; i < length; i++) if (fromParts[i] !== toParts[i]) {
							samePartsLength = i;
							break;
						}
						var outputParts = [];
						for (var i = samePartsLength; i < fromParts.length; i++) outputParts.push("..");
						outputParts = outputParts.concat(toParts.slice(samePartsLength));
						return outputParts.join("/");
					}
				};
				var UTF8Decoder = new TextDecoder();
				/**
				* heapOrArray is either a regular array, or a JavaScript typed array view.
				* @param {number} idx
				* @param {number=} maxBytesToRead
				* @param {boolean=} ignoreNul
				* @return {number}
				*/ var findStringEnd = (heapOrArray, idx, maxBytesToRead, ignoreNul) => {
					var maxIdx = idx + maxBytesToRead;
					if (ignoreNul) return maxIdx;
					while (heapOrArray[idx] && !(idx >= maxIdx)) ++idx;
					return idx;
				};
				/**
				* Given a pointer 'idx' to a null-terminated UTF8-encoded string in the given
				* array that contains uint8 values, returns a copy of that string as a
				* Javascript String object.
				* heapOrArray is either a regular array, or a JavaScript typed array view.
				* @param {number=} idx
				* @param {number=} maxBytesToRead
				* @param {boolean=} ignoreNul - If true, the function will not stop on a NUL character.
				* @return {string}
				*/ var UTF8ArrayToString = (heapOrArray, idx = 0, maxBytesToRead, ignoreNul) => {
					var endPtr = findStringEnd(heapOrArray, idx, maxBytesToRead, ignoreNul);
					return UTF8Decoder.decode(heapOrArray.buffer ? heapOrArray.subarray(idx, endPtr) : new Uint8Array(heapOrArray.slice(idx, endPtr)));
				};
				var FS_stdin_getChar_buffer = [];
				var lengthBytesUTF8 = (str) => {
					var len = 0;
					for (var i = 0; i < str.length; ++i) {
						var c = str.charCodeAt(i);
						if (c <= 127) len++;
						else if (c <= 2047) len += 2;
						else if (c >= 55296 && c <= 57343) {
							len += 4;
							++i;
						} else len += 3;
					}
					return len;
				};
				var stringToUTF8Array = (str, heap, outIdx, maxBytesToWrite) => {
					if (!(maxBytesToWrite > 0)) return 0;
					var startIdx = outIdx;
					var endIdx = outIdx + maxBytesToWrite - 1;
					for (var i = 0; i < str.length; ++i) {
						var u = str.codePointAt(i);
						if (u <= 127) {
							if (outIdx >= endIdx) break;
							heap[outIdx++] = u;
						} else if (u <= 2047) {
							if (outIdx + 1 >= endIdx) break;
							heap[outIdx++] = 192 | u >> 6;
							heap[outIdx++] = 128 | u & 63;
						} else if (u <= 65535) {
							if (outIdx + 2 >= endIdx) break;
							heap[outIdx++] = 224 | u >> 12;
							heap[outIdx++] = 128 | u >> 6 & 63;
							heap[outIdx++] = 128 | u & 63;
						} else {
							if (outIdx + 3 >= endIdx) break;
							heap[outIdx++] = 240 | u >> 18;
							heap[outIdx++] = 128 | u >> 12 & 63;
							heap[outIdx++] = 128 | u >> 6 & 63;
							heap[outIdx++] = 128 | u & 63;
							i++;
						}
					}
					heap[outIdx] = 0;
					return outIdx - startIdx;
				};
				/** @type {function(string, boolean=, number=)} */ var intArrayFromString = (stringy, dontAddNull, length) => {
					var len = length > 0 ? length : lengthBytesUTF8(stringy) + 1;
					var u8array = new Array(len);
					var numBytesWritten = stringToUTF8Array(stringy, u8array, 0, u8array.length);
					if (dontAddNull) u8array.length = numBytesWritten;
					return u8array;
				};
				var FS_stdin_getChar = () => {
					if (!FS_stdin_getChar_buffer.length) {
						var result = null;
						if (ENVIRONMENT_IS_NODE) {
							var BUFSIZE = 256;
							var buf = Buffer.alloc(BUFSIZE);
							var bytesRead = 0;
							try {
								bytesRead = fs.readSync(process.stdin.fd, buf, 0, BUFSIZE);
							} catch (e) {
								if (e.toString().includes("EOF")) bytesRead = 0;
								else throw e;
							}
							if (bytesRead > 0) result = buf.toString("utf-8", 0, bytesRead);
						} else if (globalThis.window?.prompt) {
							result = window.prompt("Input: ");
							if (result !== null) result += "\n";
						}
						if (!result) return null;
						FS_stdin_getChar_buffer = intArrayFromString(result, true);
					}
					return FS_stdin_getChar_buffer.shift();
				};
				var TTY = {
					ttys: [],
					init() {},
					shutdown() {},
					register(dev, ops) {
						TTY.ttys[dev] = {
							input: [],
							output: [],
							ops
						};
						FS.registerDevice(dev, TTY.stream_ops);
					},
					stream_ops: {
						open(stream) {
							var tty = TTY.ttys[stream.node.rdev];
							if (!tty) throw new FS.ErrnoError(43);
							stream.tty = tty;
							stream.seekable = false;
						},
						close(stream) {
							stream.tty.ops.fsync(stream.tty);
						},
						fsync(stream) {
							stream.tty.ops.fsync(stream.tty);
						},
						read(stream, buffer, offset, length, pos) {
							if (!stream.tty || !stream.tty.ops.get_char) throw new FS.ErrnoError(60);
							var bytesRead = 0;
							for (var i = 0; i < length; i++) {
								var result;
								try {
									result = stream.tty.ops.get_char(stream.tty);
								} catch (e) {
									throw new FS.ErrnoError(29);
								}
								if (result === void 0 && !bytesRead) throw new FS.ErrnoError(6);
								if (result === null || result === void 0) break;
								bytesRead++;
								buffer[offset + i] = result;
								if (result === 10) break;
							}
							if (bytesRead) stream.node.atime = Date.now();
							return bytesRead;
						},
						write(stream, buffer, offset, length, pos) {
							if (!stream.tty || !stream.tty.ops.put_char) throw new FS.ErrnoError(60);
							try {
								for (var i = 0; i < length; i++) stream.tty.ops.put_char(stream.tty, buffer[offset + i]);
							} catch (e) {
								throw new FS.ErrnoError(29);
							}
							if (length) stream.node.mtime = stream.node.ctime = Date.now();
							return i;
						}
					},
					default_tty_ops: {
						get_char(tty) {
							return FS_stdin_getChar();
						},
						put_char(tty, val) {
							if (val === null || val === 10) {
								out(UTF8ArrayToString(tty.output));
								tty.output = [];
							} else if (val != 0) tty.output.push(val);
						},
						fsync(tty) {
							if (tty.output?.length > 0) {
								out(UTF8ArrayToString(tty.output));
								tty.output = [];
							}
						},
						ioctl_tcgets(tty) {
							return {
								c_iflag: 25856,
								c_oflag: 5,
								c_cflag: 191,
								c_lflag: 35387,
								c_cc: [
									3,
									28,
									127,
									21,
									4,
									0,
									1,
									0,
									17,
									19,
									26,
									0,
									18,
									15,
									23,
									22,
									0,
									0,
									0,
									0,
									0,
									0,
									0,
									0,
									0,
									0,
									0,
									0,
									0,
									0,
									0,
									0
								]
							};
						},
						ioctl_tcsets(tty, optional_actions, data) {
							return 0;
						},
						ioctl_tiocgwinsz(tty) {
							return [24, 80];
						}
					},
					default_tty1_ops: {
						put_char(tty, val) {
							if (val === null || val === 10) {
								err(UTF8ArrayToString(tty.output));
								tty.output = [];
							} else if (val != 0) tty.output.push(val);
						},
						fsync(tty) {
							if (tty.output?.length > 0) {
								err(UTF8ArrayToString(tty.output));
								tty.output = [];
							}
						}
					}
				};
				/** @type {!Uint8Array} */ var HEAPU8;
				var zeroMemory = (ptr, size) => HEAPU8.fill(0, ptr, ptr + size);
				var alignMemory = (size, alignment) => Math.ceil(size / alignment) * alignment;
				var mmapAlloc = (size) => {
					size = alignMemory(size, 65536);
					var ptr = _emscripten_builtin_memalign(65536, size);
					if (ptr) zeroMemory(ptr, size);
					return ptr;
				};
				var MEMFS = {
					ops_table: null,
					mount(mount) {
						return MEMFS.createNode(null, "/", 16895, 0);
					},
					createNode(parent, name, mode, dev) {
						if (FS.isBlkdev(mode) || FS.isFIFO(mode)) throw new FS.ErrnoError(63);
						MEMFS.ops_table ||= {
							dir: {
								node: {
									getattr: MEMFS.node_ops.getattr,
									setattr: MEMFS.node_ops.setattr,
									lookup: MEMFS.node_ops.lookup,
									mknod: MEMFS.node_ops.mknod,
									rename: MEMFS.node_ops.rename,
									unlink: MEMFS.node_ops.unlink,
									rmdir: MEMFS.node_ops.rmdir,
									readdir: MEMFS.node_ops.readdir,
									symlink: MEMFS.node_ops.symlink
								},
								stream: { llseek: MEMFS.stream_ops.llseek }
							},
							file: {
								node: {
									getattr: MEMFS.node_ops.getattr,
									setattr: MEMFS.node_ops.setattr
								},
								stream: {
									llseek: MEMFS.stream_ops.llseek,
									read: MEMFS.stream_ops.read,
									write: MEMFS.stream_ops.write,
									mmap: MEMFS.stream_ops.mmap,
									msync: MEMFS.stream_ops.msync
								}
							},
							link: {
								node: {
									getattr: MEMFS.node_ops.getattr,
									setattr: MEMFS.node_ops.setattr,
									readlink: MEMFS.node_ops.readlink
								},
								stream: {}
							},
							chrdev: {
								node: {
									getattr: MEMFS.node_ops.getattr,
									setattr: MEMFS.node_ops.setattr
								},
								stream: FS.chrdev_stream_ops
							}
						};
						var node = FS.createNode(parent, name, mode, dev);
						if (FS.isDir(node.mode)) {
							node.node_ops = MEMFS.ops_table.dir.node;
							node.stream_ops = MEMFS.ops_table.dir.stream;
							node.contents = {};
						} else if (FS.isFile(node.mode)) {
							node.node_ops = MEMFS.ops_table.file.node;
							node.stream_ops = MEMFS.ops_table.file.stream;
							node.usedBytes = 0;
							node.contents = MEMFS.emptyFileContents ??= /* @__PURE__ */ new Uint8Array(0);
						} else if (FS.isLink(node.mode)) {
							node.node_ops = MEMFS.ops_table.link.node;
							node.stream_ops = MEMFS.ops_table.link.stream;
						} else if (FS.isChrdev(node.mode)) {
							node.node_ops = MEMFS.ops_table.chrdev.node;
							node.stream_ops = MEMFS.ops_table.chrdev.stream;
						}
						node.atime = node.mtime = node.ctime = Date.now();
						if (parent) {
							parent.contents[name] = node;
							parent.atime = parent.mtime = parent.ctime = node.atime;
						}
						return node;
					},
					getFileDataAsTypedArray(node) {
						return node.contents.subarray(0, node.usedBytes);
					},
					expandFileStorage(node, newCapacity) {
						var prevCapacity = node.contents.length;
						if (prevCapacity >= newCapacity) return;
						newCapacity = Math.max(newCapacity, prevCapacity * (prevCapacity < 1048576 ? 2 : 1.125) >>> 0);
						if (prevCapacity) newCapacity = Math.max(newCapacity, 256);
						var oldContents = MEMFS.getFileDataAsTypedArray(node);
						node.contents = new Uint8Array(newCapacity);
						node.contents.set(oldContents);
					},
					resizeFileStorage(node, newSize) {
						if (node.usedBytes == newSize) return;
						var oldContents = node.contents;
						node.contents = new Uint8Array(newSize);
						node.contents.set(oldContents.subarray(0, Math.min(newSize, node.usedBytes)));
						node.usedBytes = newSize;
					},
					node_ops: {
						getattr(node) {
							var attr = {};
							attr.dev = FS.isChrdev(node.mode) ? node.id : 1;
							attr.ino = node.id;
							attr.mode = node.mode;
							attr.nlink = 1;
							attr.uid = 0;
							attr.gid = 0;
							attr.rdev = node.rdev;
							if (FS.isDir(node.mode)) attr.size = 4096;
							else if (FS.isFile(node.mode)) attr.size = node.usedBytes;
							else if (FS.isLink(node.mode)) attr.size = node.link.length;
							else attr.size = 0;
							attr.atime = new Date(node.atime);
							attr.mtime = new Date(node.mtime);
							attr.ctime = new Date(node.ctime);
							attr.blksize = 4096;
							attr.blocks = Math.ceil(attr.size / attr.blksize);
							return attr;
						},
						setattr(node, attr) {
							for (const key of [
								"mode",
								"atime",
								"mtime",
								"ctime"
							]) if (attr[key] != null) node[key] = attr[key];
							if (attr.size !== void 0) MEMFS.resizeFileStorage(node, attr.size);
						},
						lookup(parent, name) {
							if (!MEMFS.doesNotExistError) {
								MEMFS.doesNotExistError = new FS.ErrnoError(44);
								/** @suppress {checkTypes} */ MEMFS.doesNotExistError.stack = "<generic error, no stack>";
							}
							throw MEMFS.doesNotExistError;
						},
						mknod(parent, name, mode, dev) {
							return MEMFS.createNode(parent, name, mode, dev);
						},
						rename(old_node, new_dir, new_name) {
							var new_node;
							try {
								new_node = FS.lookupNode(new_dir, new_name);
							} catch (e) {}
							if (new_node && FS.isDir(old_node.mode)) for (var i in new_node.contents) throw new FS.ErrnoError(55);
							delete old_node.parent.contents[old_node.name];
							new_dir.contents[new_name] = old_node;
							old_node.name = new_name;
							new_dir.ctime = new_dir.mtime = old_node.parent.ctime = old_node.parent.mtime = Date.now();
						},
						unlink(parent, name) {
							delete parent.contents[name];
							parent.ctime = parent.mtime = Date.now();
						},
						rmdir(parent, name) {
							for (var i in FS.lookupNode(parent, name).contents) throw new FS.ErrnoError(55);
							delete parent.contents[name];
							parent.ctime = parent.mtime = Date.now();
						},
						readdir(node) {
							return [
								".",
								"..",
								...Object.keys(node.contents)
							];
						},
						symlink(parent, newname, oldpath) {
							var node = MEMFS.createNode(parent, newname, 41471, 0);
							node.link = oldpath;
							return node;
						},
						readlink(node) {
							if (!FS.isLink(node.mode)) throw new FS.ErrnoError(28);
							return node.link;
						}
					},
					stream_ops: {
						read(stream, buffer, offset, length, position) {
							var contents = stream.node.contents;
							if (position >= stream.node.usedBytes) return 0;
							var size = Math.min(stream.node.usedBytes - position, length);
							buffer.set(contents.subarray(position, position + size), offset);
							return size;
						},
						write(stream, buffer, offset, length, position, canOwn) {
							if (buffer.buffer === HEAP8.buffer) canOwn = false;
							if (!length) return 0;
							var node = stream.node;
							node.mtime = node.ctime = Date.now();
							if (canOwn) {
								node.contents = buffer.subarray(offset, offset + length);
								node.usedBytes = length;
							} else if (!node.usedBytes && !position) {
								node.contents = buffer.slice(offset, offset + length);
								node.usedBytes = length;
							} else {
								MEMFS.expandFileStorage(node, position + length);
								node.contents.set(buffer.subarray(offset, offset + length), position);
								node.usedBytes = Math.max(node.usedBytes, position + length);
							}
							return length;
						},
						llseek(stream, offset, whence) {
							var position = offset;
							if (whence === 1) position += stream.position;
							else if (whence === 2) {
								if (FS.isFile(stream.node.mode)) position += stream.node.usedBytes;
							}
							if (position < 0) throw new FS.ErrnoError(28);
							return position;
						},
						mmap(stream, length, position, prot, flags) {
							if (!FS.isFile(stream.node.mode)) throw new FS.ErrnoError(43);
							var ptr;
							var allocated;
							var contents = stream.node.contents;
							if (!(flags & 2) && contents.buffer === HEAP8.buffer) {
								allocated = false;
								ptr = contents.byteOffset;
							} else {
								allocated = true;
								ptr = mmapAlloc(length);
								if (!ptr) throw new FS.ErrnoError(48);
								if (contents) {
									if (position > 0 || position + length < contents.length) {
										if (contents.subarray) contents = contents.subarray(position, position + length);
										else contents = Array.prototype.slice.call(contents, position, position + length);
									}
									HEAP8.set(contents, ptr);
								}
							}
							return {
								ptr,
								allocated
							};
						},
						msync(stream, buffer, offset, length, mmapFlags) {
							MEMFS.stream_ops.write(stream, buffer, 0, length, offset, false);
							return 0;
						}
					}
				};
				var FS_modeStringToFlags = (str) => {
					if (typeof str != "string") return str;
					var flags = {
						"r": 0,
						"r+": 2,
						"w": 577,
						"w+": 578,
						"a": 1089,
						"a+": 1090
					}[str];
					if (typeof flags == "undefined") throw new Error(`Unknown file open mode: ${str}`);
					return flags;
				};
				var FS_fileDataToTypedArray = (data) => {
					if (typeof data == "string") data = intArrayFromString(data, true);
					if (!data.subarray) data = new Uint8Array(data);
					return data;
				};
				var FS_getMode = (canRead, canWrite) => {
					var mode = 0;
					if (canRead) mode |= 365;
					if (canWrite) mode |= 146;
					return mode;
				};
				var asyncLoad = async (url) => {
					var arrayBuffer = await readAsync(url);
					return new Uint8Array(arrayBuffer);
				};
				var FS_createDataFile = (...args) => FS.createDataFile(...args);
				var getUniqueRunDependency = (id) => id;
				var dependenciesPromise = null;
				var resolveRunDependencies = async () => dependenciesPromise;
				var runDependencies = 0;
				var dependenciesPromiseResolve = null;
				var removeRunDependency = (id) => {
					runDependencies--;
					Module["monitorRunDependencies"]?.(runDependencies);
					if (!runDependencies) dependenciesPromiseResolve();
				};
				var addRunDependency = (id) => {
					if (!runDependencies) dependenciesPromise = new Promise((resolve) => dependenciesPromiseResolve = resolve);
					runDependencies++;
					Module["monitorRunDependencies"]?.(runDependencies);
				};
				var FS_handledByPreloadPlugin = async (byteArray, fullname) => {
					if (typeof Browser != "undefined") Browser.init();
					for (var plugin of preloadPlugins) if (plugin["canHandle"](fullname)) return plugin["handle"](byteArray, fullname);
					return byteArray;
				};
				var FS_preloadFile = async (parent, name, url, canRead, canWrite, dontCreateFile, canOwn, preFinish) => {
					var fullname = name ? PATH_FS.resolve(PATH.join2(parent, name)) : parent;
					var dep = getUniqueRunDependency(`cp ${fullname}`);
					addRunDependency(dep);
					try {
						var byteArray = url;
						if (typeof url == "string") byteArray = await asyncLoad(url);
						byteArray = await FS_handledByPreloadPlugin(byteArray, fullname);
						preFinish?.();
						if (!dontCreateFile) FS_createDataFile(parent, name, byteArray, canRead, canWrite, canOwn);
					} finally {
						removeRunDependency(dep);
					}
				};
				var FS_createPreloadedFile = (parent, name, url, canRead, canWrite, onload, onerror, dontCreateFile, canOwn, preFinish) => {
					FS_preloadFile(parent, name, url, canRead, canWrite, dontCreateFile, canOwn, preFinish).then(onload).catch(onerror);
				};
				var FS = {
					root: null,
					mounts: [],
					devices: {},
					streams: [],
					nextInode: 1,
					nameTable: [],
					currentPath: "/",
					initialized: false,
					ignorePermissions: true,
					filesystems: null,
					syncFSRequests: 0,
					ErrnoError: class {
						name = "ErrnoError";
						constructor(errno) {
							this.errno = errno;
						}
					},
					FSStream: class {
						shared = {};
						get object() {
							return this.node;
						}
						set object(val) {
							this.node = val;
						}
						get isRead() {
							return (this.flags & 2097155) !== 1;
						}
						get isWrite() {
							return (this.flags & 2097155) !== 0;
						}
						get isAppend() {
							return this.flags & 1024;
						}
						get flags() {
							return this.shared.flags;
						}
						set flags(val) {
							this.shared.flags = val;
						}
						get position() {
							return this.shared.position;
						}
						set position(val) {
							this.shared.position = val;
						}
					},
					FSNode: class {
						node_ops = {};
						stream_ops = {};
						readMode = 365;
						writeMode = 146;
						mounted = null;
						constructor(parent, name, mode, rdev) {
							if (!parent) parent = this;
							this.parent = parent;
							this.mount = parent.mount;
							this.id = FS.nextInode++;
							this.name = name;
							this.mode = mode;
							this.rdev = rdev;
							this.atime = this.mtime = this.ctime = Date.now();
						}
						get read() {
							return (this.mode & this.readMode) === this.readMode;
						}
						set read(val) {
							val ? this.mode |= this.readMode : this.mode &= ~this.readMode;
						}
						get write() {
							return (this.mode & this.writeMode) === this.writeMode;
						}
						set write(val) {
							val ? this.mode |= this.writeMode : this.mode &= ~this.writeMode;
						}
						get isFolder() {
							return FS.isDir(this.mode);
						}
						get isDevice() {
							return FS.isChrdev(this.mode);
						}
						addListener(cb, exclusive = false) {
							var entry = {
								cb,
								exclusive
							};
							var listeners = this.listeners ??= /* @__PURE__ */ new Set();
							listeners.add(entry);
							return {
								listeners,
								entry
							};
						}
						notifyListeners(flags) {
							if (!this.listeners) return;
							var excl;
							for (var entry of this.listeners) if (entry.exclusive) (excl ||= []).push(entry);
							else entry.cb(flags);
							if (excl) {
								var i = (this.exclTurn || 0) % excl.length;
								this.exclTurn = i + 1;
								excl[i].cb(flags);
							}
						}
					},
					lookupPath(path, opts = {}) {
						if (!path) throw new FS.ErrnoError(44);
						opts.follow_mount ??= true;
						if (!PATH.isAbs(path)) path = FS.cwd() + "/" + path;
						linkloop: for (var nlinks = 0; nlinks < 40; nlinks++) {
							var parts = path.split("/").filter((p) => !!p);
							var current = FS.root;
							var current_path = "/";
							for (var i = 0; i < parts.length; i++) {
								var islast = i === parts.length - 1;
								if (islast && opts.parent) break;
								if (parts[i] === ".") continue;
								if (parts[i] === "..") {
									current_path = PATH.dirname(current_path);
									if (FS.isRoot(current)) {
										path = current_path + "/" + parts.slice(i + 1).join("/");
										nlinks--;
										continue linkloop;
									} else current = current.parent;
									continue;
								}
								current_path = PATH.join2(current_path, parts[i]);
								try {
									current = FS.lookupNode(current, parts[i]);
								} catch (e) {
									if (e?.errno === 44 && islast && opts.noent_okay) return { path: current_path };
									throw e;
								}
								if (FS.isMountpoint(current) && (!islast || opts.follow_mount)) current = current.mounted.root;
								if (FS.isLink(current.mode) && (!islast || opts.follow)) {
									if (!current.node_ops.readlink) throw new FS.ErrnoError(52);
									var link = current.node_ops.readlink(current);
									if (!PATH.isAbs(link)) link = PATH.dirname(current_path) + "/" + link;
									path = link + "/" + parts.slice(i + 1).join("/");
									continue linkloop;
								}
							}
							return {
								path: current_path,
								node: current
							};
						}
						throw new FS.ErrnoError(32);
					},
					getPath(node) {
						var path;
						while (true) {
							if (FS.isRoot(node)) {
								var mount = node.mount.mountpoint;
								if (!path) return mount;
								return mount[mount.length - 1] !== "/" ? `${mount}/${path}` : mount + path;
							}
							path = path ? `${node.name}/${path}` : node.name;
							node = node.parent;
						}
					},
					hashName(parentid, name) {
						var hash = 0;
						for (var i = 0; i < name.length; i++) hash = (hash << 5) - hash + name.charCodeAt(i) | 0;
						return (parentid + hash >>> 0) % FS.nameTable.length;
					},
					hashAddNode(node) {
						var hash = FS.hashName(node.parent.id, node.name);
						node.name_next = FS.nameTable[hash];
						FS.nameTable[hash] = node;
					},
					hashRemoveNode(node) {
						var hash = FS.hashName(node.parent.id, node.name);
						if (FS.nameTable[hash] === node) FS.nameTable[hash] = node.name_next;
						else {
							var current = FS.nameTable[hash];
							while (current) {
								if (current.name_next === node) {
									current.name_next = node.name_next;
									break;
								}
								current = current.name_next;
							}
						}
					},
					lookupNode(parent, name) {
						var errCode = FS.mayLookup(parent);
						if (errCode) throw new FS.ErrnoError(errCode);
						var hash = FS.hashName(parent.id, name);
						for (var node = FS.nameTable[hash]; node; node = node.name_next) {
							var nodeName = node.name;
							if (node.parent.id === parent.id && nodeName === name) return node;
						}
						return FS.lookup(parent, name);
					},
					createNode(parent, name, mode, rdev) {
						var node = new FS.FSNode(parent, name, mode, rdev);
						FS.hashAddNode(node);
						return node;
					},
					destroyNode(node) {
						FS.hashRemoveNode(node);
					},
					isRoot(node) {
						return node === node.parent;
					},
					isMountpoint(node) {
						return !!node.mounted;
					},
					isFile(mode) {
						return (mode & 61440) === 32768;
					},
					isDir(mode) {
						return (mode & 61440) === 16384;
					},
					isLink(mode) {
						return (mode & 61440) === 40960;
					},
					isChrdev(mode) {
						return (mode & 61440) === 8192;
					},
					isBlkdev(mode) {
						return (mode & 61440) === 24576;
					},
					isFIFO(mode) {
						return (mode & 61440) === 4096;
					},
					isSocket(mode) {
						return (mode & 49152) === 49152;
					},
					flagsToPermissionString(flag) {
						var perms = [
							"r",
							"w",
							"rw"
						][flag & 3];
						if (flag & 512) perms += "w";
						return perms;
					},
					nodePermissions(node, perms) {
						if (FS.ignorePermissions) return 0;
						if (perms.includes("r") && !(node.mode & 292)) return 2;
						if (perms.includes("w") && !(node.mode & 146)) return 2;
						if (perms.includes("x") && !(node.mode & 73)) return 2;
						return 0;
					},
					mayLookup(dir) {
						if (!FS.isDir(dir.mode)) return 54;
						var errCode = FS.nodePermissions(dir, "x");
						if (errCode) return errCode;
						if (!dir.node_ops.lookup) return 2;
						return 0;
					},
					mayCreate(dir, name) {
						if (!FS.isDir(dir.mode)) return 54;
						try {
							FS.lookupNode(dir, name);
							return 20;
						} catch (e) {}
						return FS.nodePermissions(dir, "wx");
					},
					mayDelete(dir, name, isdir) {
						var node;
						try {
							node = FS.lookupNode(dir, name);
						} catch (e) {
							return e.errno;
						}
						var errCode = FS.nodePermissions(dir, "wx");
						if (errCode) return errCode;
						if (isdir) {
							if (!FS.isDir(node.mode)) return 54;
							if (FS.isRoot(node) || FS.getPath(node) === FS.cwd()) return 10;
						} else if (FS.isDir(node.mode)) return 31;
						return 0;
					},
					mayOpen(node, flags) {
						if (!node) return 44;
						if (FS.isLink(node.mode)) return 32;
						var mode = FS.flagsToPermissionString(flags);
						if (FS.isDir(node.mode)) {
							if (mode !== "r" || flags & 576) return 31;
						}
						return FS.nodePermissions(node, mode);
					},
					checkOpExists(op, err) {
						if (!op) throw new FS.ErrnoError(err);
						return op;
					},
					MAX_OPEN_FDS: 4096,
					nextfd() {
						for (var fd = 0; fd <= FS.MAX_OPEN_FDS; fd++) if (!FS.streams[fd]) return fd;
						throw new FS.ErrnoError(33);
					},
					getStreamChecked(fd) {
						var stream = FS.getStream(fd);
						if (!stream) throw new FS.ErrnoError(8);
						return stream;
					},
					getStream: (fd) => FS.streams[fd],
					createStream(stream, fd = -1) {
						stream = Object.assign(new FS.FSStream(), stream);
						if (fd == -1) fd = FS.nextfd();
						stream.fd = fd;
						FS.streams[fd] = stream;
						return stream;
					},
					closeStream(fd) {
						FS.streams[fd] = null;
					},
					dupStream(origStream, fd = -1) {
						var stream = FS.createStream(origStream, fd);
						stream.stream_ops?.dup?.(stream);
						return stream;
					},
					doSetAttr(stream, node, attr) {
						var setattr = stream?.stream_ops.setattr;
						var arg = setattr ? stream : node;
						setattr ??= node.node_ops.setattr;
						FS.checkOpExists(setattr, 63);
						try {
							setattr(arg, attr);
						} catch (e) {
							if (e instanceof RangeError) throw new FS.ErrnoError(22);
							throw e;
						}
					},
					chrdev_stream_ops: {
						open(stream) {
							stream.stream_ops = FS.getDevice(stream.node.rdev).stream_ops;
							stream.stream_ops.open?.(stream);
						},
						llseek() {
							throw new FS.ErrnoError(70);
						}
					},
					major: (dev) => dev >> 8,
					minor: (dev) => dev & 255,
					makedev: (ma, mi) => ma << 8 | mi,
					registerDevice(dev, ops) {
						FS.devices[dev] = { stream_ops: ops };
					},
					getDevice: (dev) => FS.devices[dev],
					getMounts(mount) {
						var mounts = [];
						var check = [mount];
						while (check.length) {
							var m = check.pop();
							mounts.push(m);
							check.push(...m.mounts);
						}
						return mounts;
					},
					syncfs(populate, callback) {
						if (typeof populate == "function") {
							callback = populate;
							populate = false;
						}
						FS.syncFSRequests++;
						if (FS.syncFSRequests > 1) err(`warning: ${FS.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);
						var mounts = FS.getMounts(FS.root.mount);
						var completed = 0;
						function doCallback(errCode) {
							FS.syncFSRequests--;
							return callback(errCode);
						}
						function done(errCode) {
							if (errCode) {
								if (!done.errored) {
									done.errored = true;
									return doCallback(errCode);
								}
								return;
							}
							if (++completed >= mounts.length) doCallback(null);
						}
						for (var mount of mounts) if (mount.type.syncfs) mount.type.syncfs(mount, populate, done);
						else done(null);
					},
					mount(type, opts, mountpoint) {
						var root = mountpoint === "/";
						var pseudo = !mountpoint;
						var node;
						if (root && FS.root) throw new FS.ErrnoError(10);
						else if (!root && !pseudo) {
							var lookup = FS.lookupPath(mountpoint, { follow_mount: false });
							mountpoint = lookup.path;
							node = lookup.node;
							if (FS.isMountpoint(node)) throw new FS.ErrnoError(10);
							if (!FS.isDir(node.mode)) throw new FS.ErrnoError(54);
						}
						var mount = {
							type,
							opts,
							mountpoint,
							mounts: []
						};
						var mountRoot = type.mount(mount);
						mountRoot.mount = mount;
						mount.root = mountRoot;
						if (root) FS.root = mountRoot;
						else if (node) {
							node.mounted = mount;
							if (node.mount) node.mount.mounts.push(mount);
						}
						return mountRoot;
					},
					unmount(mountpoint) {
						var lookup = FS.lookupPath(mountpoint, { follow_mount: false });
						if (!FS.isMountpoint(lookup.node)) throw new FS.ErrnoError(28);
						var node = lookup.node;
						var mount = node.mounted;
						var mounts = FS.getMounts(mount);
						for (var [hash, current] of Object.entries(FS.nameTable)) while (current) {
							var next = current.name_next;
							if (mounts.includes(current.mount)) FS.destroyNode(current);
							current = next;
						}
						node.mounted = null;
						var idx = node.mount.mounts.indexOf(mount);
						node.mount.mounts.splice(idx, 1);
					},
					lookup(parent, name) {
						return parent.node_ops.lookup(parent, name);
					},
					mknod(path, mode, dev) {
						var parent = FS.lookupPath(path, { parent: true }).node;
						var name = PATH.basename(path);
						if (!name) throw new FS.ErrnoError(28);
						if (name === "." || name === "..") throw new FS.ErrnoError(20);
						var errCode = FS.mayCreate(parent, name);
						if (errCode) throw new FS.ErrnoError(errCode);
						if (!parent.node_ops.mknod) throw new FS.ErrnoError(63);
						return parent.node_ops.mknod(parent, name, mode, dev);
					},
					statfs(path) {
						return FS.statfsNode(FS.lookupPath(path, { follow: true }).node);
					},
					statfsStream(stream) {
						return FS.statfsNode(stream.node);
					},
					statfsNode(node) {
						var rtn = {
							bsize: 4096,
							frsize: 4096,
							blocks: 1e6,
							bfree: 5e5,
							bavail: 5e5,
							files: FS.nextInode,
							ffree: FS.nextInode - 1,
							fsid: 42,
							flags: 2,
							namelen: 255
						};
						if (node.node_ops.statfs) Object.assign(rtn, node.node_ops.statfs(node.mount.opts.root));
						return rtn;
					},
					create(path, mode = 438) {
						mode &= 4095;
						mode |= 32768;
						return FS.mknod(path, mode, 0);
					},
					mkdir(path, mode = 511) {
						mode &= 1023;
						mode |= 16384;
						return FS.mknod(path, mode, 0);
					},
					mkdirTree(path, mode = 511) {
						var dirs = path.split("/");
						var d = "";
						for (var dir of dirs) {
							if (!dir) continue;
							if (d || PATH.isAbs(path)) d += "/";
							d += dir;
							try {
								FS.mkdir(d, mode);
							} catch (e) {
								if (e.errno != 20) throw e;
							}
						}
					},
					mkdev(path, mode, dev) {
						if (typeof dev == "undefined") {
							dev = mode;
							mode = 438;
						}
						mode |= 8192;
						return FS.mknod(path, mode, dev);
					},
					symlink(oldpath, newpath) {
						if (!PATH_FS.resolve(oldpath)) throw new FS.ErrnoError(44);
						var parent = FS.lookupPath(newpath, { parent: true }).node;
						if (!parent) throw new FS.ErrnoError(44);
						var newname = PATH.basename(newpath);
						var errCode = FS.mayCreate(parent, newname);
						if (errCode) throw new FS.ErrnoError(errCode);
						if (!parent.node_ops.symlink) throw new FS.ErrnoError(63);
						return parent.node_ops.symlink(parent, newname, oldpath);
					},
					link(oldpath, newpath, flags) {
						var parent = FS.lookupPath(newpath, { parent: true }).node;
						if (!parent) throw new FS.ErrnoError(44);
						var newname = PATH.basename(newpath);
						var errCode = FS.mayCreate(parent, newname);
						if (errCode) throw new FS.ErrnoError(errCode);
						if (!parent.node_ops.link) throw new FS.ErrnoError(34);
						return parent.node_ops.link(parent, newname, oldpath, flags);
					},
					rename(old_path, new_path) {
						var old_dirname = PATH.dirname(old_path);
						var new_dirname = PATH.dirname(new_path);
						var old_name = PATH.basename(old_path);
						var new_name = PATH.basename(new_path);
						var lookup = FS.lookupPath(old_path, { parent: true }), old_dir = lookup.node, new_dir;
						lookup = FS.lookupPath(new_path, { parent: true });
						new_dir = lookup.node;
						if (!old_dir || !new_dir) throw new FS.ErrnoError(44);
						if (old_dir.mount !== new_dir.mount) throw new FS.ErrnoError(75);
						var old_node = FS.lookupNode(old_dir, old_name);
						var relative = PATH_FS.relative(old_path, new_dirname);
						if (relative.charAt(0) !== ".") throw new FS.ErrnoError(28);
						relative = PATH_FS.relative(new_path, old_dirname);
						if (relative.charAt(0) !== ".") throw new FS.ErrnoError(55);
						var new_node;
						try {
							new_node = FS.lookupNode(new_dir, new_name);
						} catch (e) {}
						if (old_node === new_node) return;
						var isdir = FS.isDir(old_node.mode);
						var errCode = FS.mayDelete(old_dir, old_name, isdir);
						if (errCode) throw new FS.ErrnoError(errCode);
						errCode = new_node ? FS.mayDelete(new_dir, new_name, isdir) : FS.mayCreate(new_dir, new_name);
						if (errCode) throw new FS.ErrnoError(errCode);
						if (!old_dir.node_ops.rename) throw new FS.ErrnoError(63);
						if (FS.isMountpoint(old_node) || new_node && FS.isMountpoint(new_node)) throw new FS.ErrnoError(10);
						if (new_dir !== old_dir) {
							errCode = FS.nodePermissions(old_dir, "w");
							if (errCode) throw new FS.ErrnoError(errCode);
						}
						FS.hashRemoveNode(old_node);
						try {
							old_dir.node_ops.rename(old_node, new_dir, new_name);
							if (new_node) FS.hashRemoveNode(new_node);
							old_node.parent = new_dir;
						} catch (e) {
							throw e;
						} finally {
							FS.hashAddNode(old_node);
						}
					},
					rmdir(path) {
						var parent = FS.lookupPath(path, { parent: true }).node;
						var name = PATH.basename(path);
						var node = FS.lookupNode(parent, name);
						var errCode = FS.mayDelete(parent, name, true);
						if (errCode) throw new FS.ErrnoError(errCode);
						if (!parent.node_ops.rmdir) throw new FS.ErrnoError(63);
						if (FS.isMountpoint(node)) throw new FS.ErrnoError(10);
						parent.node_ops.rmdir(parent, name);
						FS.destroyNode(node);
					},
					readdir(path) {
						var node = FS.lookupPath(path, { follow: true }).node;
						return FS.checkOpExists(node.node_ops.readdir, 54)(node);
					},
					unlink(path) {
						var parent = FS.lookupPath(path, { parent: true }).node;
						if (!parent) throw new FS.ErrnoError(44);
						var name = PATH.basename(path);
						var node = FS.lookupNode(parent, name);
						var errCode = FS.mayDelete(parent, name, false);
						if (errCode) throw new FS.ErrnoError(errCode);
						if (!parent.node_ops.unlink) throw new FS.ErrnoError(63);
						if (FS.isMountpoint(node)) throw new FS.ErrnoError(10);
						parent.node_ops.unlink(parent, name);
						FS.destroyNode(node);
					},
					readlink(path) {
						var link = FS.lookupPath(path).node;
						if (!link) throw new FS.ErrnoError(44);
						if (!link.node_ops.readlink) throw new FS.ErrnoError(28);
						return link.node_ops.readlink(link);
					},
					stat(path, dontFollow = false) {
						var node = FS.lookupPath(path, { follow: !dontFollow }).node;
						return FS.checkOpExists(node.node_ops.getattr, 63)(node);
					},
					fstat(fd) {
						var stream = FS.getStreamChecked(fd);
						var node = stream.node;
						var getattr = stream.stream_ops.getattr;
						var arg = getattr ? stream : node;
						getattr ??= node.node_ops.getattr;
						FS.checkOpExists(getattr, 63);
						return getattr(arg);
					},
					lstat(path) {
						return FS.stat(path, true);
					},
					doChmod(stream, node, mode, dontFollow = false) {
						FS.doSetAttr(stream, node, {
							mode: mode & 4095 | node.mode & -4096,
							ctime: Date.now(),
							dontFollow
						});
					},
					chmod(path, mode, dontFollow = false) {
						var node;
						if (typeof path == "string") node = FS.lookupPath(path, { follow: !dontFollow }).node;
						else node = path;
						FS.doChmod(null, node, mode, dontFollow);
					},
					lchmod(path, mode) {
						FS.chmod(path, mode, true);
					},
					fchmod(fd, mode) {
						var stream = FS.getStreamChecked(fd);
						FS.doChmod(stream, stream.node, mode, false);
					},
					doChown(stream, node, dontFollow = false) {
						FS.doSetAttr(stream, node, {
							timestamp: Date.now(),
							dontFollow
						});
					},
					chown(path, uid, gid, dontFollow = false) {
						var node;
						if (typeof path == "string") node = FS.lookupPath(path, { follow: !dontFollow }).node;
						else node = path;
						FS.doChown(null, node, dontFollow);
					},
					lchown(path, uid, gid) {
						FS.chown(path, uid, gid, true);
					},
					fchown(fd, uid, gid) {
						var stream = FS.getStreamChecked(fd);
						FS.doChown(stream, stream.node, false);
					},
					doTruncate(stream, node, len) {
						if (FS.isDir(node.mode)) throw new FS.ErrnoError(31);
						if (!FS.isFile(node.mode)) throw new FS.ErrnoError(28);
						var errCode = FS.nodePermissions(node, "w");
						if (errCode) throw new FS.ErrnoError(errCode);
						FS.doSetAttr(stream, node, {
							size: len,
							timestamp: Date.now()
						});
					},
					truncate(path, len) {
						if (len < 0) throw new FS.ErrnoError(28);
						var node;
						if (typeof path == "string") node = FS.lookupPath(path, { follow: true }).node;
						else node = path;
						FS.doTruncate(null, node, len);
					},
					ftruncate(fd, len) {
						var stream = FS.getStreamChecked(fd);
						if (len < 0 || (stream.flags & 2097155) === 0) throw new FS.ErrnoError(28);
						FS.doTruncate(stream, stream.node, len);
					},
					utime(path, atime, mtime, dontFollow = false) {
						var lookup = FS.lookupPath(path, { follow: !dontFollow });
						FS.doSetAttr(null, lookup.node, {
							atime,
							mtime,
							dontFollow
						});
					},
					open(path, flags, mode = 438) {
						if (path === "") throw new FS.ErrnoError(44);
						flags = FS_modeStringToFlags(flags);
						if (flags & 64) mode = mode & 4095 | 32768;
						else mode = 0;
						var node;
						var isDirPath;
						if (typeof path == "object") node = path;
						else {
							isDirPath = path.endsWith("/");
							var lookup = FS.lookupPath(path, {
								follow: !(flags & 131072),
								noent_okay: true
							});
							node = lookup.node;
							path = lookup.path;
						}
						var created = false;
						if (flags & 64) {
							if (node) {
								if (flags & 128) throw new FS.ErrnoError(20);
							} else if (isDirPath) throw new FS.ErrnoError(31);
							else {
								node = FS.mknod(path, mode | 511, 0);
								created = true;
							}
						}
						if (!node) throw new FS.ErrnoError(44);
						if (FS.isChrdev(node.mode)) flags &= -513;
						if (flags & 65536 && !FS.isDir(node.mode)) throw new FS.ErrnoError(54);
						if (!created) {
							var errCode = FS.mayOpen(node, flags);
							if (errCode) throw new FS.ErrnoError(errCode);
						}
						if (flags & 512 && !created) FS.truncate(node, 0);
						flags &= -131713;
						var stream = FS.createStream({
							node,
							path: FS.getPath(node),
							flags,
							seekable: true,
							position: 0,
							stream_ops: node.stream_ops,
							ungotten: [],
							error: false
						});
						if (stream.stream_ops.open) stream.stream_ops.open(stream);
						if (created) FS.chmod(node, mode & 511);
						return stream;
					},
					close(stream) {
						if (FS.isClosed(stream)) throw new FS.ErrnoError(8);
						if (stream.getdents) stream.getdents = null;
						stream.node?.notifyListeners(32);
						try {
							if (stream.stream_ops.close) stream.stream_ops.close(stream);
						} catch (e) {
							throw e;
						} finally {
							FS.closeStream(stream.fd);
						}
						stream.fd = null;
					},
					isClosed(stream) {
						return stream.fd === null;
					},
					llseek(stream, offset, whence) {
						if (FS.isClosed(stream)) throw new FS.ErrnoError(8);
						if (!stream.seekable || !stream.stream_ops.llseek) throw new FS.ErrnoError(70);
						if (whence != 0 && whence != 1 && whence != 2) throw new FS.ErrnoError(28);
						stream.position = stream.stream_ops.llseek(stream, offset, whence);
						stream.ungotten = [];
						return stream.position;
					},
					read(stream, buffer, offset, length, position) {
						if (length < 0 || position < 0) throw new FS.ErrnoError(28);
						if (FS.isClosed(stream)) throw new FS.ErrnoError(8);
						if ((stream.flags & 2097155) === 1) throw new FS.ErrnoError(8);
						if (FS.isDir(stream.node.mode)) throw new FS.ErrnoError(31);
						if (!stream.stream_ops.read) throw new FS.ErrnoError(28);
						var seeking = typeof position != "undefined";
						if (!seeking) position = stream.position;
						else if (!stream.seekable) throw new FS.ErrnoError(70);
						var bytesRead = stream.stream_ops.read(stream, buffer, offset, length, position);
						if (!seeking) stream.position += bytesRead;
						return bytesRead;
					},
					write(stream, buffer, offset, length, position, canOwn) {
						if (length < 0 || position < 0) throw new FS.ErrnoError(28);
						if (FS.isClosed(stream)) throw new FS.ErrnoError(8);
						if ((stream.flags & 2097155) === 0) throw new FS.ErrnoError(8);
						if (FS.isDir(stream.node.mode)) throw new FS.ErrnoError(31);
						if (!stream.stream_ops.write) throw new FS.ErrnoError(28);
						if (stream.seekable && stream.flags & 1024) FS.llseek(stream, 0, 2);
						var seeking = typeof position != "undefined";
						if (!seeking) position = stream.position;
						else if (!stream.seekable) throw new FS.ErrnoError(70);
						var bytesWritten = stream.stream_ops.write(stream, buffer, offset, length, position, canOwn);
						if (!seeking) stream.position += bytesWritten;
						return bytesWritten;
					},
					mmap(stream, length, position, prot, flags) {
						if (prot & 2 && !(flags & 2) && (stream.flags & 2097155) !== 2) throw new FS.ErrnoError(2);
						if ((stream.flags & 2097155) === 1) throw new FS.ErrnoError(2);
						if (!stream.stream_ops.mmap) throw new FS.ErrnoError(43);
						if (!length) throw new FS.ErrnoError(28);
						return stream.stream_ops.mmap(stream, length, position, prot, flags);
					},
					msync(stream, buffer, offset, length, mmapFlags) {
						if (!stream.stream_ops.msync) return 0;
						return stream.stream_ops.msync(stream, buffer, offset, length, mmapFlags);
					},
					ioctl(stream, cmd, arg) {
						if (!stream.stream_ops.ioctl) throw new FS.ErrnoError(59);
						return stream.stream_ops.ioctl(stream, cmd, arg);
					},
					readFile(path, opts = {}) {
						opts.flags ??= 0;
						opts.encoding ??= "binary";
						if (opts.encoding !== "utf8" && opts.encoding !== "binary") abort(`Invalid encoding type "${opts.encoding}"`);
						var stream = FS.open(path, opts.flags);
						var length = FS.stat(path).size;
						var buf = new Uint8Array(length);
						FS.read(stream, buf, 0, length, 0);
						if (opts.encoding === "utf8") buf = UTF8ArrayToString(buf);
						FS.close(stream);
						return buf;
					},
					writeFile(path, data, opts = {}) {
						opts.flags ??= 577;
						var stream = FS.open(path, opts.flags, opts.mode);
						data = FS_fileDataToTypedArray(data);
						FS.write(stream, data, 0, data.byteLength, void 0, opts.canOwn);
						FS.close(stream);
					},
					cwd: () => FS.currentPath,
					chdir(path) {
						var lookup = FS.lookupPath(path, { follow: true });
						if (lookup.node === null) throw new FS.ErrnoError(44);
						if (!FS.isDir(lookup.node.mode)) throw new FS.ErrnoError(54);
						var errCode = FS.nodePermissions(lookup.node, "x");
						if (errCode) throw new FS.ErrnoError(errCode);
						FS.currentPath = lookup.path;
					},
					createDefaultDirectories() {
						FS.mkdir("/tmp");
						FS.mkdir("/home");
						FS.mkdir("/home/web_user");
					},
					createDefaultDevices() {
						FS.mkdir("/dev");
						FS.registerDevice(FS.makedev(1, 3), {
							read: () => 0,
							write: (stream, buffer, offset, length, pos) => length,
							llseek: () => 0
						});
						FS.mkdev("/dev/null", FS.makedev(1, 3));
						TTY.register(FS.makedev(5, 0), TTY.default_tty_ops);
						TTY.register(FS.makedev(6, 0), TTY.default_tty1_ops);
						FS.mkdev("/dev/tty", FS.makedev(5, 0));
						FS.mkdev("/dev/tty1", FS.makedev(6, 0));
						var randomBuffer = /* @__PURE__ */ new Uint8Array(1024), randomLeft = 0;
						var randomByte = () => {
							if (!randomLeft) {
								randomFill(randomBuffer);
								randomLeft = randomBuffer.byteLength;
							}
							return randomBuffer[--randomLeft];
						};
						FS.createDevice("/dev", "random", randomByte);
						FS.createDevice("/dev", "urandom", randomByte);
						FS.mkdir("/dev/shm");
						FS.mkdir("/dev/shm/tmp");
					},
					createSpecialDirectories() {
						FS.mkdir("/proc");
						var proc_self = FS.mkdir("/proc/self");
						FS.mkdir("/proc/self/fd");
						FS.mount({ mount() {
							var node = FS.createNode(proc_self, "fd", 16895, 73);
							node.stream_ops = { llseek: MEMFS.stream_ops.llseek };
							node.node_ops = {
								lookup(parent, name) {
									var fd = +name;
									var stream = FS.getStreamChecked(fd);
									var ret = {
										parent: null,
										mount: { mountpoint: "fake" },
										node_ops: { readlink: () => stream.path },
										id: fd + 1
									};
									ret.parent = ret;
									return ret;
								},
								readdir() {
									return Array.from(FS.streams.entries()).filter(([k, v]) => v).map(([k, v]) => k.toString());
								}
							};
							return node;
						} }, {}, "/proc/self/fd");
					},
					createStandardStreams(input, output, error) {
						if (input) FS.createDevice("/dev", "stdin", input);
						else FS.symlink("/dev/tty", "/dev/stdin");
						if (output) FS.createDevice("/dev", "stdout", null, output);
						else FS.symlink("/dev/tty", "/dev/stdout");
						if (error) FS.createDevice("/dev", "stderr", null, error);
						else FS.symlink("/dev/tty1", "/dev/stderr");
						FS.open("/dev/stdin", 0);
						FS.open("/dev/stdout", 1);
						FS.open("/dev/stderr", 1);
					},
					staticInit() {
						FS.nameTable.length = 4096;
						FS.mount(MEMFS, {}, "/");
						FS.createDefaultDirectories();
						FS.createDefaultDevices();
						FS.createSpecialDirectories();
						FS.filesystems = { "MEMFS": MEMFS };
					},
					init(input, output, error) {
						FS.initialized = true;
						input ??= Module["stdin"];
						output ??= Module["stdout"];
						error ??= Module["stderr"];
						FS.createStandardStreams(input, output, error);
					},
					quit() {
						FS.initialized = false;
						for (var stream of FS.streams) if (stream) FS.close(stream);
					},
					analyzePath(path, dontResolveLastLink = false) {
						try {
							var lookup = FS.lookupPath(path, { follow: !dontResolveLastLink });
							path = lookup.path;
						} catch (e) {}
						var ret = {
							isRoot: false,
							exists: false,
							error: 0,
							name: null,
							path: null,
							object: null,
							parentExists: false,
							parentPath: null,
							parentObject: null
						};
						try {
							var lookup = FS.lookupPath(path, { parent: true });
							ret.parentExists = true;
							ret.parentPath = lookup.path;
							ret.parentObject = lookup.node;
							ret.name = PATH.basename(path);
							lookup = FS.lookupPath(path, { follow: !dontResolveLastLink });
							ret.exists = true;
							ret.path = lookup.path;
							ret.object = lookup.node;
							ret.name = lookup.node.name;
							ret.isRoot = lookup.path === "/";
						} catch (e) {
							ret.error = e.errno;
						}
						return ret;
					},
					createPath(parent, path, canRead, canWrite) {
						parent = typeof parent == "string" ? parent : FS.getPath(parent);
						var parts = path.split("/").reverse();
						while (parts.length) {
							var part = parts.pop();
							if (!part) continue;
							var current = PATH.join2(parent, part);
							try {
								FS.mkdir(current);
							} catch (e) {
								if (e.errno != 20) throw e;
							}
							parent = current;
						}
						return current;
					},
					createFile(parent, name, properties, canRead, canWrite) {
						var path = PATH.join2(typeof parent == "string" ? parent : FS.getPath(parent), name);
						var mode = FS_getMode(canRead, canWrite);
						return FS.create(path, mode);
					},
					createDataFile(parent, name, data, canRead, canWrite, canOwn) {
						var path = name;
						if (parent) {
							parent = typeof parent == "string" ? parent : FS.getPath(parent);
							path = name ? PATH.join2(parent, name) : parent;
						}
						var mode = FS_getMode(canRead, canWrite);
						var node = FS.create(path, mode);
						if (data) {
							data = FS_fileDataToTypedArray(data);
							FS.chmod(node, mode | 146);
							var stream = FS.open(node, 577);
							FS.write(stream, data, 0, data.length, 0, canOwn);
							FS.close(stream);
							FS.chmod(node, mode);
						}
					},
					createDevice(parent, name, input, output) {
						var path = PATH.join2(typeof parent == "string" ? parent : FS.getPath(parent), name);
						var mode = FS_getMode(!!input, !!output);
						FS.createDevice.major ??= 64;
						var dev = FS.makedev(FS.createDevice.major++, 0);
						FS.registerDevice(dev, {
							open(stream) {
								stream.seekable = false;
							},
							close(stream) {
								if (output?.buffer?.length) output(10);
							},
							read(stream, buffer, offset, length, pos) {
								var bytesRead = 0;
								for (var i = 0; i < length; i++) {
									var result;
									try {
										result = input();
									} catch (e) {
										throw new FS.ErrnoError(29);
									}
									if (result === void 0 && !bytesRead) throw new FS.ErrnoError(6);
									if (result === null || result === void 0) break;
									bytesRead++;
									buffer[offset + i] = result;
								}
								if (bytesRead) stream.node.atime = Date.now();
								return bytesRead;
							},
							write(stream, buffer, offset, length, pos) {
								for (var i = 0; i < length; i++) try {
									output(buffer[offset + i]);
								} catch (e) {
									throw new FS.ErrnoError(29);
								}
								if (length) stream.node.mtime = stream.node.ctime = Date.now();
								return i;
							}
						});
						return FS.mkdev(path, mode, dev);
					},
					forceLoadFile(obj) {
						if (obj.isDevice || obj.isFolder || obj.link || obj.contents) return true;
						if (globalThis.XMLHttpRequest) abort("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
						else try {
							obj.contents = readBinary(obj.url);
						} catch (e) {
							throw new FS.ErrnoError(29);
						}
					},
					createLazyFile(parent, name, url, canRead, canWrite) {
						class LazyUint8Array {
							lengthKnown = false;
							chunks = [];
							get(idx) {
								if (idx > this.length - 1 || idx < 0) return;
								var chunkOffset = idx % this.chunkSize;
								var chunkNum = idx / this.chunkSize | 0;
								return this.getter(chunkNum)[chunkOffset];
							}
							setDataGetter(getter) {
								this.getter = getter;
							}
							cacheLength() {
								var xhr = new XMLHttpRequest();
								xhr.open("HEAD", url, false);
								xhr.send(null);
								if (!(xhr.status >= 200 && xhr.status < 300 || xhr.status === 304)) abort(`Couldn't load ${url}. Status: ${xhr.status}`);
								var datalength = Number(xhr.getResponseHeader("Content-length"));
								var header;
								var hasByteServing = (header = xhr.getResponseHeader("Accept-Ranges")) && header === "bytes";
								var usesGzip = (header = xhr.getResponseHeader("Content-Encoding")) && header === "gzip";
								var chunkSize = 1048576;
								if (!hasByteServing) chunkSize = datalength;
								var doXHR = (from, to) => {
									if (from > to) abort(`invalid range (${from}, ${to}) or no bytes requested!`);
									if (to > datalength - 1) abort(`only ${datalength} bytes available! programmer error!`);
									var xhr = new XMLHttpRequest();
									xhr.open("GET", url, false);
									if (datalength !== chunkSize) xhr.setRequestHeader("Range", `bytes=${from}-${to}`);
									xhr.responseType = "arraybuffer";
									if (xhr.overrideMimeType) xhr.overrideMimeType("text/plain; charset=x-user-defined");
									xhr.send(null);
									if (!(xhr.status >= 200 && xhr.status < 300 || xhr.status === 304)) abort(`Couldn't load ${url}. Status: ${xhr.status}`);
									if (xhr.response !== void 0) return new Uint8Array(xhr.response || []);
									return intArrayFromString(xhr.responseText ?? "", true);
								};
								var lazyArray = this;
								lazyArray.setDataGetter((chunkNum) => {
									var start = chunkNum * chunkSize;
									var end = (chunkNum + 1) * chunkSize - 1;
									end = Math.min(end, datalength - 1);
									if (typeof lazyArray.chunks[chunkNum] == "undefined") lazyArray.chunks[chunkNum] = doXHR(start, end);
									if (typeof lazyArray.chunks[chunkNum] == "undefined") abort("doXHR failed!");
									return lazyArray.chunks[chunkNum];
								});
								if (usesGzip || !datalength) {
									chunkSize = datalength = 1;
									datalength = this.getter(0).length;
									chunkSize = datalength;
									out("LazyFiles on gzip forces download of the whole file when length is accessed");
								}
								this._length = datalength;
								this._chunkSize = chunkSize;
								this.lengthKnown = true;
							}
							get length() {
								if (!this.lengthKnown) this.cacheLength();
								return this._length;
							}
							get chunkSize() {
								if (!this.lengthKnown) this.cacheLength();
								return this._chunkSize;
							}
						}
						if (globalThis.XMLHttpRequest) {
							if (!ENVIRONMENT_IS_WORKER) abort("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");
							var properties = {
								isDevice: false,
								contents: new LazyUint8Array()
							};
						} else var properties = {
							isDevice: false,
							url
						};
						var node = FS.createFile(parent, name, properties, canRead, canWrite);
						if (properties.contents) node.contents = properties.contents;
						else if (properties.url) {
							node.contents = null;
							node.url = properties.url;
						}
						Object.defineProperties(node, { usedBytes: { get: function() {
							return this.contents.length;
						} } });
						var stream_ops = {};
						for (const [key, fn] of Object.entries(node.stream_ops)) stream_ops[key] = (...args) => {
							FS.forceLoadFile(node);
							return fn(...args);
						};
						function writeChunks(stream, buffer, offset, length, position) {
							var contents = stream.node.contents;
							if (position >= contents.length) return 0;
							var size = Math.min(contents.length - position, length);
							if (contents.slice) for (var i = 0; i < size; i++) buffer[offset + i] = contents[position + i];
							else for (var i = 0; i < size; i++) buffer[offset + i] = contents.get(position + i);
							return size;
						}
						stream_ops.read = (stream, buffer, offset, length, position) => {
							FS.forceLoadFile(node);
							return writeChunks(stream, buffer, offset, length, position);
						};
						stream_ops.mmap = (stream, length, position, prot, flags) => {
							FS.forceLoadFile(node);
							var ptr = mmapAlloc(length);
							if (!ptr) throw new FS.ErrnoError(48);
							writeChunks(stream, HEAP8, ptr, length, position);
							return {
								ptr,
								allocated: true
							};
						};
						node.stream_ops = stream_ops;
						return node;
					}
				};
				/**
				* Given a pointer 'ptr' to a null-terminated UTF8-encoded string in the
				* emscripten HEAP, returns a copy of that string as a Javascript String object.
				*
				* @param {number} ptr
				* @param {number=} maxBytesToRead - An optional length that specifies the
				*   maximum number of bytes to read. You can omit this parameter to scan the
				*   string until the first 0 byte. If maxBytesToRead is passed, and the string
				*   at [ptr, ptr+maxBytesToReadr[ contains a null byte in the middle, then the
				*   string will cut short at that byte index.
				* @param {boolean=} ignoreNul - If true, the function will not stop on a NUL character.
				* @return {string}
				*/ var UTF8ToString = (ptr, maxBytesToRead, ignoreNul) => {
					if (!ptr) return "";
					var end = findStringEnd(HEAPU8, ptr, maxBytesToRead, ignoreNul);
					return UTF8Decoder.decode(HEAPU8.subarray(ptr, end));
				};
				var SYSCALLS = {
					currentUmask: 18,
					calculateAt(dirfd, path, allowEmpty = false) {
						if (PATH.isAbs(path)) return path;
						var dir;
						if (dirfd === -100) dir = FS.cwd();
						else dir = SYSCALLS.getStreamFromFD(dirfd).path;
						if (path.length == 0) {
							if (!allowEmpty) throw new FS.ErrnoError(44);
							return dir;
						}
						return dir + "/" + path;
					},
					writeStat(buf, stat) {
						HEAPU32[buf >> 2] = stat.dev;
						HEAPU32[buf + 4 >> 2] = stat.mode;
						HEAPU32[buf + 8 >> 2] = stat.nlink;
						HEAPU32[buf + 12 >> 2] = stat.uid;
						HEAPU32[buf + 16 >> 2] = stat.gid;
						HEAPU32[buf + 20 >> 2] = stat.rdev;
						tempI64 = [stat.size >>> 0, (tempDouble = stat.size, +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)], HEAP32[buf + 24 >> 2] = tempI64[0], HEAP32[buf + 28 >> 2] = tempI64[1];
						HEAP32[buf + 32 >> 2] = 4096;
						HEAP32[buf + 36 >> 2] = stat.blocks;
						var atime = stat.atimeMs ?? stat.atime.getTime();
						var mtime = stat.mtimeMs ?? stat.mtime.getTime();
						var ctime = stat.ctimeMs ?? stat.ctime.getTime();
						tempI64 = [Math.floor(atime / 1e3) >>> 0, (tempDouble = Math.floor(atime / 1e3), +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)], HEAP32[buf + 40 >> 2] = tempI64[0], HEAP32[buf + 44 >> 2] = tempI64[1];
						HEAPU32[buf + 48 >> 2] = Math.floor(atime % 1e3 * 1e6);
						tempI64 = [Math.floor(mtime / 1e3) >>> 0, (tempDouble = Math.floor(mtime / 1e3), +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)], HEAP32[buf + 56 >> 2] = tempI64[0], HEAP32[buf + 60 >> 2] = tempI64[1];
						HEAPU32[buf + 64 >> 2] = Math.floor(mtime % 1e3 * 1e6);
						tempI64 = [Math.floor(ctime / 1e3) >>> 0, (tempDouble = Math.floor(ctime / 1e3), +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)], HEAP32[buf + 72 >> 2] = tempI64[0], HEAP32[buf + 76 >> 2] = tempI64[1];
						HEAPU32[buf + 80 >> 2] = Math.floor(ctime % 1e3 * 1e6);
						tempI64 = [stat.ino >>> 0, (tempDouble = stat.ino, +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)], HEAP32[buf + 88 >> 2] = tempI64[0], HEAP32[buf + 92 >> 2] = tempI64[1];
						return 0;
					},
					writeStatFs(buf, stats) {
						HEAPU32[buf + 4 >> 2] = stats.bsize;
						HEAPU32[buf + 60 >> 2] = stats.bsize;
						tempI64 = [stats.blocks >>> 0, (tempDouble = stats.blocks, +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)], HEAP32[buf + 8 >> 2] = tempI64[0], HEAP32[buf + 12 >> 2] = tempI64[1];
						tempI64 = [stats.bfree >>> 0, (tempDouble = stats.bfree, +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)], HEAP32[buf + 16 >> 2] = tempI64[0], HEAP32[buf + 20 >> 2] = tempI64[1];
						tempI64 = [stats.bavail >>> 0, (tempDouble = stats.bavail, +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)], HEAP32[buf + 24 >> 2] = tempI64[0], HEAP32[buf + 28 >> 2] = tempI64[1];
						tempI64 = [stats.files >>> 0, (tempDouble = stats.files, +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)], HEAP32[buf + 32 >> 2] = tempI64[0], HEAP32[buf + 36 >> 2] = tempI64[1];
						tempI64 = [stats.ffree >>> 0, (tempDouble = stats.ffree, +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)], HEAP32[buf + 40 >> 2] = tempI64[0], HEAP32[buf + 44 >> 2] = tempI64[1];
						HEAPU32[buf + 48 >> 2] = stats.fsid;
						HEAPU32[buf + 64 >> 2] = stats.flags;
						HEAPU32[buf + 56 >> 2] = stats.namelen;
					},
					doMsync(addr, stream, len, flags, offset) {
						if (!FS.isFile(stream.node.mode)) throw new FS.ErrnoError(43);
						if (flags & 2) return 0;
						var buffer = HEAPU8.subarray(addr, addr + len);
						FS.msync(stream, buffer, offset, len, flags);
					},
					getStreamFromFD(fd) {
						return FS.getStreamChecked(fd);
					},
					varargs: void 0,
					getStr(ptr) {
						return UTF8ToString(ptr);
					}
				};
				function ___syscall_dup(fd) {
					try {
						var old = SYSCALLS.getStreamFromFD(fd);
						return FS.dupStream(old).fd;
					} catch (e) {
						if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
						return -e.errno;
					}
				}
				function ___syscall_faccessat(dirfd, path, amode, flags) {
					try {
						path = SYSCALLS.getStr(path);
						path = SYSCALLS.calculateAt(dirfd, path);
						if (amode & -8) return -28;
						var node = FS.lookupPath(path, { follow: true }).node;
						if (!node) return -44;
						var perms = "";
						if (amode & 4) perms += "r";
						if (amode & 2) perms += "w";
						if (amode & 1) perms += "x";
						if (perms && FS.nodePermissions(node, perms)) return -2;
						return 0;
					} catch (e) {
						if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
						return -e.errno;
					}
				}
				var syscallGetVarargI = () => {
					var ret = HEAP32[+SYSCALLS.varargs >> 2];
					SYSCALLS.varargs += 4;
					return ret;
				};
				var syscallGetVarargP = syscallGetVarargI;
				/** @type {!Int16Array} */ var HEAP16;
				function ___syscall_fcntl64(fd, cmd, varargs) {
					SYSCALLS.varargs = varargs;
					try {
						var stream = SYSCALLS.getStreamFromFD(fd);
						switch (cmd) {
							case 0:
								var arg = syscallGetVarargI();
								if (arg < 0) return -28;
								while (FS.streams[arg]) arg++;
								return FS.dupStream(stream, arg).fd;
							case 1:
							case 2: return 0;
							case 3: return stream.flags;
							case 4:
								var arg = syscallGetVarargI();
								var mask = 289792;
								stream.flags = stream.flags & ~mask | arg & mask;
								return 0;
							case 12:
								var arg = syscallGetVarargP();
								var offset = 0;
								HEAP16[arg + offset >> 1] = 2;
								return 0;
							case 13:
							case 14: return 0;
						}
						return -28;
					} catch (e) {
						if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
						return -e.errno;
					}
				}
				function ___syscall_fstat64(fd, buf) {
					try {
						return SYSCALLS.writeStat(buf, FS.fstat(fd));
					} catch (e) {
						if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
						return -e.errno;
					}
				}
				var convertI32PairToI53Checked = (lo, hi) => hi + 2097152 >>> 0 < 4194305 - !!lo ? (lo >>> 0) + hi * 4294967296 : NaN;
				function ___syscall_ftruncate64(fd, length_low, length_high) {
					var length = convertI32PairToI53Checked(length_low, length_high);
					try {
						if (isNaN(length)) return -22;
						FS.ftruncate(fd, length);
						return 0;
					} catch (e) {
						if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
						return -e.errno;
					}
				}
				var stringToUTF8 = (str, outPtr, maxBytesToWrite) => stringToUTF8Array(str, HEAPU8, outPtr, maxBytesToWrite);
				function ___syscall_getcwd(buf, size) {
					try {
						if (!size) return -28;
						var cwd = FS.cwd();
						var cwdLengthInBytes = lengthBytesUTF8(cwd) + 1;
						if (size < cwdLengthInBytes) return -68;
						stringToUTF8(cwd, buf, size);
						return cwdLengthInBytes;
					} catch (e) {
						if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
						return -e.errno;
					}
				}
				function ___syscall_getdents64(fd, dirp, count) {
					try {
						var stream = SYSCALLS.getStreamFromFD(fd);
						stream.getdents ||= FS.readdir(stream.path);
						var struct_size = 280;
						var pos = 0;
						var off = FS.llseek(stream, 0, 1);
						var startIdx = Math.floor(off / struct_size);
						var endIdx = Math.min(stream.getdents.length, startIdx + Math.floor(count / struct_size));
						for (var idx = startIdx; idx < endIdx; idx++) {
							var id;
							var type;
							var name = stream.getdents[idx];
							if (name === ".") {
								id = stream.node.id;
								type = 4;
							} else if (name === "..") {
								id = FS.lookupPath(stream.path, { parent: true }).node.id;
								type = 4;
							} else {
								var child;
								try {
									child = FS.lookupNode(stream.node, name);
								} catch (e) {
									if (e?.errno === 28) continue;
									throw e;
								}
								id = child.id;
								type = FS.isChrdev(child.mode) ? 2 : FS.isDir(child.mode) ? 4 : FS.isLink(child.mode) ? 10 : 8;
							}
							tempI64 = [id >>> 0, (tempDouble = id, +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)], HEAP32[dirp + pos >> 2] = tempI64[0], HEAP32[dirp + pos + 4 >> 2] = tempI64[1];
							tempI64 = [(idx + 1) * struct_size >>> 0, (tempDouble = (idx + 1) * struct_size, +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)], HEAP32[dirp + pos + 8 >> 2] = tempI64[0], HEAP32[dirp + pos + 12 >> 2] = tempI64[1];
							HEAP16[dirp + pos + 16 >> 1] = 280;
							HEAP8[dirp + pos + 18] = type;
							stringToUTF8(name, dirp + pos + 19, 256);
							pos += struct_size;
						}
						FS.llseek(stream, idx * struct_size, 0);
						return pos;
					} catch (e) {
						if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
						return -e.errno;
					}
				}
				var ___syscall_getuid32 = () => 0;
				function ___syscall_ioctl(fd, op, varargs) {
					SYSCALLS.varargs = varargs;
					try {
						var stream = SYSCALLS.getStreamFromFD(fd);
						switch (op) {
							case 21509:
								if (!stream.tty) return -59;
								return 0;
							case 21505:
								if (!stream.tty) return -59;
								if (stream.tty.ops.ioctl_tcgets) {
									var termios = stream.tty.ops.ioctl_tcgets(stream);
									var argp = syscallGetVarargP();
									HEAP32[argp >> 2] = termios.c_iflag || 0;
									HEAP32[argp + 4 >> 2] = termios.c_oflag || 0;
									HEAP32[argp + 8 >> 2] = termios.c_cflag || 0;
									HEAP32[argp + 12 >> 2] = termios.c_lflag || 0;
									for (var i = 0; i < 32; i++) HEAP8[argp + i + 17] = termios.c_cc[i] || 0;
									return 0;
								}
								return 0;
							case 21510:
							case 21511:
							case 21512:
								if (!stream.tty) return -59;
								return 0;
							case 21506:
							case 21507:
							case 21508:
								if (!stream.tty) return -59;
								if (stream.tty.ops.ioctl_tcsets) {
									var argp = syscallGetVarargP();
									var c_iflag = HEAP32[argp >> 2];
									var c_oflag = HEAP32[argp + 4 >> 2];
									var c_cflag = HEAP32[argp + 8 >> 2];
									var c_lflag = HEAP32[argp + 12 >> 2];
									var c_cc = [];
									for (var i = 0; i < 32; i++) c_cc.push(HEAP8[argp + i + 17]);
									return stream.tty.ops.ioctl_tcsets(stream.tty, op, {
										c_iflag,
										c_oflag,
										c_cflag,
										c_lflag,
										c_cc
									});
								}
								return 0;
							case 21519:
								if (!stream.tty) return -59;
								var argp = syscallGetVarargP();
								HEAP32[argp >> 2] = 0;
								return 0;
							case 21520:
								if (!stream.tty) return -59;
								return -28;
							case 21537:
							case 21531:
								var argp = syscallGetVarargP();
								return FS.ioctl(stream, op, argp);
							case 21523:
								if (!stream.tty) return -59;
								if (stream.tty.ops.ioctl_tiocgwinsz) {
									var winsize = stream.tty.ops.ioctl_tiocgwinsz(stream.tty);
									var argp = syscallGetVarargP();
									HEAP16[argp >> 1] = winsize[0];
									HEAP16[argp + 2 >> 1] = winsize[1];
								}
								return 0;
							case 21524:
								if (!stream.tty) return -59;
								return 0;
							case 21515:
								if (!stream.tty) return -59;
								return 0;
							default: return -28;
						}
					} catch (e) {
						if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
						return -e.errno;
					}
				}
				function ___syscall_lstat64(path, buf) {
					try {
						path = SYSCALLS.getStr(path);
						return SYSCALLS.writeStat(buf, FS.lstat(path));
					} catch (e) {
						if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
						return -e.errno;
					}
				}
				function ___syscall_mkdirat(dirfd, path, mode) {
					try {
						path = SYSCALLS.getStr(path);
						path = SYSCALLS.calculateAt(dirfd, path);
						mode &= ~SYSCALLS.currentUmask;
						FS.mkdir(path, mode);
						return 0;
					} catch (e) {
						if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
						return -e.errno;
					}
				}
				function ___syscall_newfstatat(dirfd, path, buf, flags) {
					try {
						path = SYSCALLS.getStr(path);
						var nofollow = flags & 256;
						var allowEmpty = flags & 4096;
						flags = flags & -6401;
						path = SYSCALLS.calculateAt(dirfd, path, allowEmpty);
						return SYSCALLS.writeStat(buf, nofollow ? FS.lstat(path) : FS.stat(path));
					} catch (e) {
						if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
						return -e.errno;
					}
				}
				function ___syscall_openat(dirfd, path, flags, varargs) {
					SYSCALLS.varargs = varargs;
					try {
						path = SYSCALLS.getStr(path);
						path = SYSCALLS.calculateAt(dirfd, path);
						var mode = varargs ? syscallGetVarargI() : 0;
						if (flags & 64) mode &= ~SYSCALLS.currentUmask;
						return FS.open(path, flags, mode).fd;
					} catch (e) {
						if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
						return -e.errno;
					}
				}
				function ___syscall_readlinkat(dirfd, path, buf, bufsize) {
					try {
						path = SYSCALLS.getStr(path);
						path = SYSCALLS.calculateAt(dirfd, path);
						if (bufsize <= 0) return -28;
						var ret = FS.readlink(path);
						var len = Math.min(bufsize, lengthBytesUTF8(ret));
						var endChar = HEAP8[buf + len];
						stringToUTF8(ret, buf, bufsize + 1);
						HEAP8[buf + len] = endChar;
						return len;
					} catch (e) {
						if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
						return -e.errno;
					}
				}
				function ___syscall_rmdir(path) {
					try {
						path = SYSCALLS.getStr(path);
						FS.rmdir(path);
						return 0;
					} catch (e) {
						if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
						return -e.errno;
					}
				}
				function ___syscall_stat64(path, buf) {
					try {
						path = SYSCALLS.getStr(path);
						return SYSCALLS.writeStat(buf, FS.stat(path));
					} catch (e) {
						if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
						return -e.errno;
					}
				}
				function ___syscall_unlinkat(dirfd, path, flags) {
					try {
						path = SYSCALLS.getStr(path);
						path = SYSCALLS.calculateAt(dirfd, path);
						if (!flags) FS.unlink(path);
						else if (flags === 512) FS.rmdir(path);
						else return -28;
						return 0;
					} catch (e) {
						if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
						return -e.errno;
					}
				}
				var readI53FromI64 = (ptr) => HEAPU32[ptr >> 2] + HEAP32[ptr + 4 >> 2] * 4294967296;
				function ___syscall_utimensat(dirfd, path, times, flags) {
					try {
						var nofollow = flags & 256;
						path = SYSCALLS.getStr(path);
						path = SYSCALLS.calculateAt(dirfd, path, true);
						var now = Date.now(), atime, mtime;
						if (!times) {
							atime = now;
							mtime = now;
						} else {
							function readTimespec(ptr) {
								var tv_nsec = HEAP32[ptr + 8 >> 2];
								if (tv_nsec == 0x3fffffff) return now;
								if (tv_nsec == 0x3ffffffe) return null;
								var tv_sec = readI53FromI64(ptr);
								tv_nsec = (tv_nsec / 1e4 | 0) * 1e4;
								return (tv_sec + tv_nsec / 1e9) * 1e3;
							}
							atime = readTimespec(times);
							mtime = readTimespec(times + 16);
						}
						if ((mtime ?? atime) !== null) FS.utime(path, atime, mtime, nofollow);
						return 0;
					} catch (e) {
						if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
						return -e.errno;
					}
				}
				var __abort_js = () => abort("");
				var __embind_register_bigint = (primitiveType, name, size, minRange, maxRange) => {};
				var AsciiToString = (ptr) => {
					var str = "";
					while (1) {
						var ch = HEAPU8[ptr++];
						if (!ch) return str;
						str += String.fromCharCode(ch);
					}
				};
				var awaitingDependencies = {};
				var registeredTypes = {};
				var typeDependencies = {};
				class BindingError extends Error {
					constructor(message) {
						super(message);
						this.name = "BindingError";
					}
				}
				var throwBindingError = (message) => {
					throw new BindingError(message);
				};
				/** @param {Object=} options */ function sharedRegisterType(rawType, registeredInstance, options = {}) {
					var name = registeredInstance.name;
					if (!rawType) throwBindingError(`type "${name}" must have a positive integer typeid pointer`);
					if (registeredTypes.hasOwnProperty(rawType)) {
						if (options.ignoreDuplicateRegistrations) return;
						else throwBindingError(`Cannot register type '${name}' twice`);
					}
					registeredTypes[rawType] = registeredInstance;
					delete typeDependencies[rawType];
					if (awaitingDependencies.hasOwnProperty(rawType)) {
						var callbacks = awaitingDependencies[rawType];
						delete awaitingDependencies[rawType];
						callbacks.forEach((cb) => cb());
					}
				}
				/** @param {Object=} options */ function registerType(rawType, registeredInstance, options = {}) {
					return sharedRegisterType(rawType, registeredInstance, options);
				}
				/** @suppress {globalThis} */ var __embind_register_bool = (rawType, name, trueValue, falseValue) => {
					name = AsciiToString(name);
					registerType(rawType, {
						name,
						fromWireType: function(wt) {
							return !!wt;
						},
						toWireType: function(destructors, o) {
							return o ? trueValue : falseValue;
						},
						readValueFromPointer: function(pointer) {
							return this.fromWireType(HEAPU8[pointer]);
						},
						destructorFunction: null
					});
				};
				var emval_freelist = [];
				var emval_handles = [
					0,
					1,
					,
					1,
					null,
					1,
					true,
					1,
					false,
					1
				];
				var __emval_decref = (handle) => {
					if (handle > 9 && 0 === --emval_handles[handle + 1]) {
						emval_handles[handle];
						emval_handles[handle] = void 0;
						emval_freelist.push(handle);
					}
				};
				var Emval = {
					toValue: (handle) => {
						if (!handle) throwBindingError(`Cannot use deleted val. handle = ${handle}`);
						return emval_handles[handle];
					},
					toHandle: (value) => {
						switch (value) {
							case void 0: return 2;
							case null: return 4;
							case true: return 6;
							case false: return 8;
							default: {
								const handle = emval_freelist.pop() || emval_handles.length;
								emval_handles[handle] = value;
								emval_handles[handle + 1] = 1;
								return handle;
							}
						}
					}
				};
				/** @suppress {globalThis} */ function readPointer(pointer) {
					return this.fromWireType(HEAPU32[pointer >> 2]);
				}
				var EmValType = {
					name: "emscripten::val",
					fromWireType: (handle) => {
						var rv = Emval.toValue(handle);
						__emval_decref(handle);
						return rv;
					},
					toWireType: (destructors, value) => Emval.toHandle(value),
					readValueFromPointer: readPointer,
					destructorFunction: null
				};
				var __embind_register_emval = (rawType) => registerType(rawType, EmValType);
				/** @type {!Float32Array} */ var HEAPF32;
				/** @type {!Float64Array} */ var HEAPF64;
				var floatReadValueFromPointer = (name, width) => {
					switch (width) {
						case 4: return function(pointer) {
							return this.fromWireType(HEAPF32[pointer >> 2]);
						};
						case 8: return function(pointer) {
							return this.fromWireType(HEAPF64[pointer >> 3]);
						};
						default: throw new TypeError(`invalid float width (${width}): ${name}`);
					}
				};
				var __embind_register_float = (rawType, name, size) => {
					name = AsciiToString(name);
					registerType(rawType, {
						name,
						fromWireType: (value) => value,
						toWireType: (destructors, value) => value,
						readValueFromPointer: floatReadValueFromPointer(name, size),
						destructorFunction: null
					});
				};
				/** @type {!Uint16Array} */ var HEAPU16;
				var integerReadValueFromPointer = (name, width, signed) => {
					switch (width) {
						case 1: return signed ? (pointer) => HEAP8[pointer] : (pointer) => HEAPU8[pointer];
						case 2: return signed ? (pointer) => HEAP16[pointer >> 1] : (pointer) => HEAPU16[pointer >> 1];
						case 4: return signed ? (pointer) => HEAP32[pointer >> 2] : (pointer) => HEAPU32[pointer >> 2];
						default: throw new TypeError(`invalid integer width (${width}): ${name}`);
					}
				};
				/** @suppress {globalThis} */ var __embind_register_integer = (primitiveType, name, size, minRange, maxRange) => {
					name = AsciiToString(name);
					const isUnsignedType = minRange === 0;
					let fromWireType = (value) => value;
					if (isUnsignedType) {
						var bitshift = 32 - 8 * size;
						fromWireType = (value) => value << bitshift >>> bitshift;
						maxRange = fromWireType(maxRange);
					}
					registerType(primitiveType, {
						name,
						fromWireType,
						toWireType: (destructors, value) => value,
						readValueFromPointer: integerReadValueFromPointer(name, size, minRange !== 0),
						destructorFunction: null
					});
				};
				var __embind_register_memory_view = (rawType, dataTypeIndex, name) => {
					var TA = [
						Int8Array,
						Uint8Array,
						Int16Array,
						Uint16Array,
						Int32Array,
						Uint32Array,
						Float32Array,
						Float64Array
					][dataTypeIndex];
					function decodeMemoryView(handle) {
						var size = HEAPU32[handle >> 2];
						var data = HEAPU32[handle + 4 >> 2];
						return new TA(HEAP8.buffer, data, size);
					}
					name = AsciiToString(name);
					registerType(rawType, {
						name,
						fromWireType: decodeMemoryView,
						readValueFromPointer: decodeMemoryView
					}, { ignoreDuplicateRegistrations: true });
				};
				var __embind_register_std_string = (rawType, name) => {
					name = AsciiToString(name);
					var stdStringIsUTF8 = true;
					registerType(rawType, {
						name,
						fromWireType(value) {
							var length = HEAPU32[value >> 2];
							var payload = value + 4;
							var str;
							if (stdStringIsUTF8) str = UTF8ToString(payload, length, true);
							else {
								str = "";
								for (var i = 0; i < length; ++i) str += String.fromCharCode(HEAPU8[payload + i]);
							}
							_free(value);
							return str;
						},
						toWireType(destructors, value) {
							if (value instanceof ArrayBuffer) value = new Uint8Array(value);
							var length;
							var valueIsOfTypeString = typeof value == "string";
							if (!(valueIsOfTypeString || ArrayBuffer.isView(value) && value.BYTES_PER_ELEMENT == 1)) throwBindingError("Cannot pass non-string to std::string");
							if (stdStringIsUTF8 && valueIsOfTypeString) length = lengthBytesUTF8(value);
							else length = value.length;
							var base = _malloc(4 + length + 1);
							var ptr = base + 4;
							HEAPU32[base >> 2] = length;
							if (valueIsOfTypeString) {
								if (stdStringIsUTF8) stringToUTF8(value, ptr, length + 1);
								else for (var i = 0; i < length; ++i) {
									var charCode = value.charCodeAt(i);
									if (charCode > 255) {
										_free(base);
										throwBindingError("String has UTF-16 code units that do not fit in 8 bits");
									}
									HEAPU8[ptr + i] = charCode;
								}
							} else HEAPU8.set(value, ptr);
							if (destructors !== null) destructors.push(_free, base);
							return base;
						},
						readValueFromPointer: readPointer,
						destructorFunction(ptr) {
							_free(ptr);
						}
					});
				};
				var UTF16Decoder = new TextDecoder("utf-16le");
				var UTF16ToString = (ptr, maxBytesToRead, ignoreNul) => {
					var idx = ptr >> 1;
					var endIdx = findStringEnd(HEAPU16, idx, maxBytesToRead / 2, ignoreNul);
					return UTF16Decoder.decode(HEAPU16.subarray(idx, endIdx));
				};
				var stringToUTF16 = (str, outPtr, maxBytesToWrite = 0x7fffffff) => {
					if (maxBytesToWrite < 2) return 0;
					maxBytesToWrite -= 2;
					var startPtr = outPtr;
					var numCharsToWrite = maxBytesToWrite < str.length * 2 ? maxBytesToWrite / 2 : str.length;
					for (var i = 0; i < numCharsToWrite; ++i) {
						var codeUnit = str.charCodeAt(i);
						HEAP16[outPtr >> 1] = codeUnit;
						outPtr += 2;
					}
					HEAP16[outPtr >> 1] = 0;
					return outPtr - startPtr;
				};
				var lengthBytesUTF16 = (str) => str.length * 2;
				var UTF32ToString = (ptr, maxBytesToRead, ignoreNul) => {
					var str = "";
					var startIdx = ptr >> 2;
					for (var i = 0; !(i >= maxBytesToRead / 4); i++) {
						var utf32 = HEAPU32[startIdx + i];
						if (!utf32 && !ignoreNul) break;
						str += String.fromCodePoint(utf32);
					}
					return str;
				};
				var stringToUTF32 = (str, outPtr, maxBytesToWrite = 0x7fffffff) => {
					if (maxBytesToWrite < 4) return 0;
					var startPtr = outPtr;
					var endPtr = startPtr + maxBytesToWrite - 4;
					for (var i = 0; i < str.length; ++i) {
						var codePoint = str.codePointAt(i);
						if (codePoint > 65535) i++;
						HEAP32[outPtr >> 2] = codePoint;
						outPtr += 4;
						if (outPtr + 4 > endPtr) break;
					}
					HEAP32[outPtr >> 2] = 0;
					return outPtr - startPtr;
				};
				var lengthBytesUTF32 = (str) => {
					var len = 0;
					for (var i = 0; i < str.length; ++i) {
						if (str.codePointAt(i) > 65535) i++;
						len += 4;
					}
					return len;
				};
				var __embind_register_std_wstring = (rawType, charSize, name) => {
					name = AsciiToString(name);
					var decodeString, encodeString, lengthBytesUTF;
					if (charSize === 2) {
						decodeString = UTF16ToString;
						encodeString = stringToUTF16;
						lengthBytesUTF = lengthBytesUTF16;
					} else {
						decodeString = UTF32ToString;
						encodeString = stringToUTF32;
						lengthBytesUTF = lengthBytesUTF32;
					}
					registerType(rawType, {
						name,
						fromWireType: (value) => {
							var length = HEAPU32[value >> 2];
							var str = decodeString(value + 4, length * charSize, true);
							_free(value);
							return str;
						},
						toWireType: (destructors, value) => {
							if (!(typeof value == "string")) throwBindingError(`Cannot pass non-string to C++ string type ${name}`);
							var length = lengthBytesUTF(value);
							var ptr = _malloc(4 + length + charSize);
							HEAPU32[ptr >> 2] = length / charSize;
							encodeString(value, ptr + 4, length + charSize);
							if (destructors !== null) destructors.push(_free, ptr);
							return ptr;
						},
						readValueFromPointer: readPointer,
						destructorFunction(ptr) {
							_free(ptr);
						}
					});
				};
				var __embind_register_void = (rawType, name) => {
					name = AsciiToString(name);
					registerType(rawType, {
						isVoid: true,
						name,
						fromWireType: () => void 0,
						toWireType: (destructors, o) => void 0
					});
				};
				var emval_methodCallers = [];
				var emval_addMethodCaller = (caller) => {
					var id = emval_methodCallers.length;
					emval_methodCallers.push(caller);
					return id;
				};
				var getTypeName = (type) => {
					var ptr = ___getTypeName(type);
					var rv = AsciiToString(ptr);
					_free(ptr);
					return rv;
				};
				var requireRegisteredType = (rawType, humanName) => {
					var impl = registeredTypes[rawType];
					if (void 0 === impl) throwBindingError(`${humanName} has unknown type ${getTypeName(rawType)}`);
					return impl;
				};
				var emval_lookupTypes = (argCount, argTypes) => {
					var a = new Array(argCount);
					for (var i = 0; i < argCount; ++i) a[i] = requireRegisteredType(HEAPU32[argTypes + i * 4 >> 2], `parameter ${i}`);
					return a;
				};
				var createNamedFunction = (name, func) => Object.defineProperty(func, "name", { value: name });
				var emval_returnValue = (toReturnWire, destructorsRef, handle) => {
					var destructors = [];
					var result = toReturnWire(destructors, handle);
					if (destructors.length) HEAPU32[destructorsRef >> 2] = Emval.toHandle(destructors);
					return result;
				};
				var emval_symbols = {};
				var getStringOrSymbol = (address) => {
					var symbol = emval_symbols[address];
					if (symbol === void 0) return AsciiToString(address);
					return symbol;
				};
				var __emval_create_invoker = (argCount, argTypesPtr, kind) => {
					var GenericWireTypeSize = 8;
					var [retType, ...argTypes] = emval_lookupTypes(argCount, argTypesPtr);
					var toReturnWire = retType.toWireType.bind(retType);
					var argFromPtr = argTypes.map((type) => type.readValueFromPointer.bind(type));
					argCount--;
					var argN = new Array(argCount);
					var invokerFunction = (handle, methodName, destructorsRef, args) => {
						var offset = 0;
						for (var i = 0; i < argCount; ++i) {
							argN[i] = argFromPtr[i](args + offset);
							offset += GenericWireTypeSize;
						}
						var rv;
						switch (kind) {
							case 0:
								rv = Emval.toValue(handle).apply(null, argN);
								break;
							case 2:
								rv = Reflect.construct(Emval.toValue(handle), argN);
								break;
							case 3:
								rv = argN[0];
								break;
							case 1: rv = Emval.toValue(handle)[getStringOrSymbol(methodName)](...argN);
						}
						return emval_returnValue(toReturnWire, destructorsRef, rv);
					};
					return emval_addMethodCaller(createNamedFunction(`methodCaller<(${argTypes.map((t) => t.name)}) => ${retType.name}>`, invokerFunction));
				};
				var __emval_get_global = (name) => {
					if (!name) return Emval.toHandle(globalThis);
					name = getStringOrSymbol(name);
					return Emval.toHandle(globalThis[name]);
				};
				var __emval_get_property = (handle, key) => {
					handle = Emval.toValue(handle);
					key = Emval.toValue(key);
					return Emval.toHandle(handle[key]);
				};
				var __emval_incref = (handle) => {
					if (handle > 9) emval_handles[handle + 1] += 1;
				};
				var __emval_instanceof = (object, constructor) => {
					object = Emval.toValue(object);
					constructor = Emval.toValue(constructor);
					return object instanceof constructor;
				};
				var __emval_invoke = (caller, handle, methodName, destructorsRef, args) => emval_methodCallers[caller](handle, methodName, destructorsRef, args);
				var __emval_new_cstring = (v) => Emval.toHandle(getStringOrSymbol(v));
				var runDestructors = (destructors) => {
					while (destructors.length) {
						var ptr = destructors.pop();
						destructors.pop()(ptr);
					}
				};
				var __emval_run_destructors = (handle) => {
					runDestructors(Emval.toValue(handle));
					__emval_decref(handle);
				};
				var __emval_set_property = (handle, key, value) => {
					handle = Emval.toValue(handle);
					key = Emval.toValue(key);
					value = Emval.toValue(value);
					handle[key] = value;
				};
				var __emval_typeof = (handle) => {
					handle = Emval.toValue(handle);
					return Emval.toHandle(typeof handle);
				};
				function __gmtime_js(time_low, time_high, tmPtr) {
					var time = convertI32PairToI53Checked(time_low, time_high);
					var date = /* @__PURE__ */ new Date(time * 1e3);
					if (isNaN(date.getTime())) return 1;
					HEAP32[tmPtr >> 2] = date.getUTCSeconds();
					HEAP32[tmPtr + 4 >> 2] = date.getUTCMinutes();
					HEAP32[tmPtr + 8 >> 2] = date.getUTCHours();
					HEAP32[tmPtr + 12 >> 2] = date.getUTCDate();
					HEAP32[tmPtr + 16 >> 2] = date.getUTCMonth();
					HEAP32[tmPtr + 20 >> 2] = date.getUTCFullYear() - 1900;
					HEAP32[tmPtr + 24 >> 2] = date.getUTCDay();
					var start = Date.UTC(date.getUTCFullYear(), 0, 1, 0, 0, 0, 0);
					var yday = (date.getTime() - start) / 864e5 | 0;
					HEAP32[tmPtr + 28 >> 2] = yday;
					return 0;
				}
				var isLeapYear = (year) => year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
				var MONTH_DAYS_LEAP_CUMULATIVE = [
					0,
					31,
					60,
					91,
					121,
					152,
					182,
					213,
					244,
					274,
					305,
					335
				];
				var MONTH_DAYS_REGULAR_CUMULATIVE = [
					0,
					31,
					59,
					90,
					120,
					151,
					181,
					212,
					243,
					273,
					304,
					334
				];
				var ydayFromDate = (date) => {
					return (isLeapYear(date.getFullYear()) ? MONTH_DAYS_LEAP_CUMULATIVE : MONTH_DAYS_REGULAR_CUMULATIVE)[date.getMonth()] + date.getDate() - 1;
				};
				function __localtime_js(time_low, time_high, tmPtr) {
					var time = convertI32PairToI53Checked(time_low, time_high);
					var date = /* @__PURE__ */ new Date(time * 1e3);
					if (isNaN(date.getTime())) return 1;
					HEAP32[tmPtr >> 2] = date.getSeconds();
					HEAP32[tmPtr + 4 >> 2] = date.getMinutes();
					HEAP32[tmPtr + 8 >> 2] = date.getHours();
					HEAP32[tmPtr + 12 >> 2] = date.getDate();
					HEAP32[tmPtr + 16 >> 2] = date.getMonth();
					HEAP32[tmPtr + 20 >> 2] = date.getFullYear() - 1900;
					HEAP32[tmPtr + 24 >> 2] = date.getDay();
					var yday = ydayFromDate(date) | 0;
					HEAP32[tmPtr + 28 >> 2] = yday;
					HEAP32[tmPtr + 36 >> 2] = -(date.getTimezoneOffset() * 60);
					var start = new Date(date.getFullYear(), 0, 1);
					var summerOffset = new Date(date.getFullYear(), 6, 1).getTimezoneOffset();
					var winterOffset = start.getTimezoneOffset();
					var dst = (summerOffset != winterOffset && date.getTimezoneOffset() == Math.min(winterOffset, summerOffset)) | 0;
					HEAP32[tmPtr + 32 >> 2] = dst;
					return 0;
				}
				var setTempRet0 = (val) => __emscripten_tempret_set(val);
				var __mktime_js = function(tmPtr) {
					var ret = (() => {
						var date = new Date(HEAP32[tmPtr + 20 >> 2] + 1900, HEAP32[tmPtr + 16 >> 2], HEAP32[tmPtr + 12 >> 2], HEAP32[tmPtr + 8 >> 2], HEAP32[tmPtr + 4 >> 2], HEAP32[tmPtr >> 2], 0);
						if (isNaN(date.getTime())) return -1;
						var dst = HEAP32[tmPtr + 32 >> 2];
						var guessedOffset = date.getTimezoneOffset();
						var start = new Date(date.getFullYear(), 0, 1);
						var summerOffset = new Date(date.getFullYear(), 6, 1).getTimezoneOffset();
						var winterOffset = start.getTimezoneOffset();
						var dstOffset = Math.min(winterOffset, summerOffset);
						if (dst < 0) dst = Number(summerOffset != winterOffset && dstOffset == guessedOffset);
						else if (dst > 0 != (dstOffset == guessedOffset)) {
							var trueOffset = dst > 0 ? dstOffset : Math.max(winterOffset, summerOffset);
							date.setTime(date.getTime() + (trueOffset - guessedOffset) * 6e4);
							if (isNaN(date.getTime())) return -1;
						}
						HEAP32[tmPtr + 32 >> 2] = dst;
						HEAP32[tmPtr + 24 >> 2] = date.getDay();
						var yday = ydayFromDate(date) | 0;
						HEAP32[tmPtr + 28 >> 2] = yday;
						HEAP32[tmPtr >> 2] = date.getSeconds();
						HEAP32[tmPtr + 4 >> 2] = date.getMinutes();
						HEAP32[tmPtr + 8 >> 2] = date.getHours();
						HEAP32[tmPtr + 12 >> 2] = date.getDate();
						HEAP32[tmPtr + 16 >> 2] = date.getMonth();
						HEAP32[tmPtr + 20 >> 2] = date.getYear();
						return date.getTime() / 1e3;
					})();
					return setTempRet0((tempDouble = ret, +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)), ret >>> 0;
				};
				function __mmap_js(len, prot, flags, fd, offset_low, offset_high, allocated, addr) {
					var offset = convertI32PairToI53Checked(offset_low, offset_high);
					try {
						var stream = SYSCALLS.getStreamFromFD(fd);
						var res = FS.mmap(stream, len, offset, prot, flags);
						var ptr = res.ptr;
						HEAP32[allocated >> 2] = res.allocated;
						HEAPU32[addr >> 2] = ptr;
						return 0;
					} catch (e) {
						if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
						return -e.errno;
					}
				}
				function __munmap_js(addr, len, prot, flags, fd, offset_low, offset_high) {
					var offset = convertI32PairToI53Checked(offset_low, offset_high);
					try {
						var stream = SYSCALLS.getStreamFromFD(fd);
						if (prot & 2) SYSCALLS.doMsync(addr, stream, len, flags, offset);
					} catch (e) {
						if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
						return -e.errno;
					}
				}
				var __tzset_js = (timezone, daylight, std_name, dst_name) => {
					var currentYear = (/* @__PURE__ */ new Date()).getFullYear();
					var winter = new Date(currentYear, 0, 1);
					var summer = new Date(currentYear, 6, 1);
					var winterOffset = winter.getTimezoneOffset();
					var summerOffset = summer.getTimezoneOffset();
					var stdTimezoneOffset = Math.max(winterOffset, summerOffset);
					HEAPU32[timezone >> 2] = stdTimezoneOffset * 60;
					HEAP32[daylight >> 2] = Number(winterOffset != summerOffset);
					var extractZone = (timezoneOffset) => {
						var sign = timezoneOffset >= 0 ? "-" : "+";
						var absOffset = Math.abs(timezoneOffset);
						return `UTC${sign}${String(Math.floor(absOffset / 60)).padStart(2, "0")}${String(absOffset % 60).padStart(2, "0")}`;
					};
					var winterName = extractZone(winterOffset);
					var summerName = extractZone(summerOffset);
					if (summerOffset < winterOffset) {
						stringToUTF8(winterName, std_name, 17);
						stringToUTF8(summerName, dst_name, 17);
					} else {
						stringToUTF8(winterName, dst_name, 17);
						stringToUTF8(summerName, std_name, 17);
					}
				};
				var _emscripten_get_now = () => performance.now();
				var _emscripten_date_now = () => Date.now();
				var nowIsMonotonic = 1;
				var checkWasiClock = (clock_id) => clock_id >= 0 && clock_id <= 3;
				function _clock_time_get(clk_id, ignored_precision_low, ignored_precision_high, ptime) {
					convertI32PairToI53Checked(ignored_precision_low, ignored_precision_high);
					if (!checkWasiClock(clk_id)) return 28;
					var now;
					if (clk_id === 0) now = _emscripten_date_now();
					else if (nowIsMonotonic) now = _emscripten_get_now();
					else return 52;
					var nsec = Math.round(now * 1e6);
					tempI64 = [nsec >>> 0, (tempDouble = nsec, +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)], HEAP32[ptime >> 2] = tempI64[0], HEAP32[ptime + 4 >> 2] = tempI64[1];
					return 0;
				}
				var readEmAsmArgsArray = [];
				var readEmAsmArgs = (sigPtr, buf) => {
					readEmAsmArgsArray.length = 0;
					var ch;
					while (ch = HEAPU8[sigPtr++]) {
						var wide = ch != 105;
						wide &= ch != 112;
						buf += wide && buf % 8 ? 4 : 0;
						readEmAsmArgsArray.push(ch == 112 ? HEAPU32[buf >> 2] : ch == 105 ? HEAP32[buf >> 2] : HEAPF64[buf >> 3]);
						buf += wide ? 8 : 4;
					}
					return readEmAsmArgsArray;
				};
				var runEmAsmFunction = (code, sigPtr, argbuf) => {
					var args = readEmAsmArgs(sigPtr, argbuf);
					return ASM_CONSTS[code](...args);
				};
				var _emscripten_asm_const_int = (code, sigPtr, argbuf) => runEmAsmFunction(code, sigPtr, argbuf);
				var _emscripten_asm_const_ptr = (code, sigPtr, argbuf) => runEmAsmFunction(code, sigPtr, argbuf);
				var _emscripten_errn = (str, len) => err(UTF8ToString(str, len));
				var getHeapMax = () => 0x80000000;
				var _emscripten_get_heap_max = () => getHeapMax();
				var _emscripten_has_asyncify = () => 0;
				var _emscripten_outn = (str, len) => out(UTF8ToString(str, len));
				var UNWIND_CACHE = {};
				var stringToNewUTF8 = (str) => {
					var size = lengthBytesUTF8(str) + 1;
					var ret = _malloc(size);
					if (ret) stringToUTF8(str, ret, size);
					return ret;
				};
				/** @returns {number} */ var convertFrameToPC = (frame) => {
					var match;
					if (match = /\bwasm-function\[\d+\]:(0x[0-9a-f]+)/.exec(frame)) return +match[1];
					else if (match = /:(\d+):\d+(?:\)|$)/.exec(frame)) return 0x80000000 | +match[1];
					return 0;
				};
				var saveInUnwindCache = (callstack) => {
					for (var line of callstack) {
						var pc = convertFrameToPC(line);
						if (pc) UNWIND_CACHE[pc] = line;
					}
				};
				var jsStackTrace = () => (/* @__PURE__ */ new Error()).stack.toString();
				var _emscripten_stack_snapshot = () => {
					var callstack = jsStackTrace().split("\n");
					if (callstack[0] == "Error") callstack.shift();
					saveInUnwindCache(callstack);
					UNWIND_CACHE.last_addr = convertFrameToPC(callstack[3]);
					UNWIND_CACHE.last_stack = callstack;
					return UNWIND_CACHE.last_addr;
				};
				var _emscripten_pc_get_function = (pc) => {
					var frame = UNWIND_CACHE[pc];
					if (!frame) return 0;
					var name;
					var match;
					if (match = /^\s+at .*\.wasm\.(.*) \(.*\)$/.exec(frame)) name = match[1];
					else if (match = /^\s+at (.*) \(.*\)$/.exec(frame)) name = match[1];
					else if (match = /^(.+?)@/.exec(frame)) name = match[1];
					else return 0;
					_free(_emscripten_pc_get_function.ret ?? 0);
					_emscripten_pc_get_function.ret = stringToNewUTF8(name);
					return _emscripten_pc_get_function.ret;
				};
				var growMemory = (size) => {
					var pages = (size - wasmMemory.buffer.byteLength + 65535) / 65536 | 0;
					try {
						wasmMemory.grow(pages);
						updateMemoryViews();
						return 1;
					} catch (e) {}
				};
				var _emscripten_resize_heap = (requestedSize) => {
					var oldSize = HEAPU8.length;
					requestedSize >>>= 0;
					var maxHeapSize = getHeapMax();
					if (requestedSize > maxHeapSize) return false;
					for (var cutDown = 1; cutDown <= 4; cutDown *= 2) {
						var overGrownHeapSize = oldSize * (1 + .2 / cutDown);
						overGrownHeapSize = Math.min(overGrownHeapSize, requestedSize + 0x6000000);
						if (growMemory(Math.min(maxHeapSize, alignMemory(Math.max(requestedSize, overGrownHeapSize), 65536)))) return true;
					}
					return false;
				};
				var _emscripten_return_address = (level) => {
					var callstack = jsStackTrace().split("\n");
					if (callstack[0] == "Error") callstack.shift();
					return convertFrameToPC(callstack[level + 3]);
				};
				var _emscripten_stack_unwind_buffer = (addr, buffer, count) => {
					var stack;
					if (UNWIND_CACHE.last_addr == addr) stack = UNWIND_CACHE.last_stack;
					else {
						stack = jsStackTrace().split("\n");
						if (stack[0] == "Error") stack.shift();
						saveInUnwindCache(stack);
					}
					var offset = 3;
					while (stack[offset] && convertFrameToPC(stack[offset]) != addr) ++offset;
					for (var i = 0; i < count && stack[i + offset]; ++i) HEAPU32[buffer + i * 4 >> 2] = convertFrameToPC(stack[i + offset]);
					return i;
				};
				var GLctx;
				var webgl_enable_ANGLE_instanced_arrays = (ctx) => {
					var ext = ctx.getExtension("ANGLE_instanced_arrays");
					if (ext) {
						ctx["vertexAttribDivisor"] = (index, divisor) => ext["vertexAttribDivisorANGLE"](index, divisor);
						ctx["drawArraysInstanced"] = (mode, first, count, primcount) => ext["drawArraysInstancedANGLE"](mode, first, count, primcount);
						ctx["drawElementsInstanced"] = (mode, count, type, indices, primcount) => ext["drawElementsInstancedANGLE"](mode, count, type, indices, primcount);
						return 1;
					}
				};
				var webgl_enable_OES_vertex_array_object = (ctx) => {
					var ext = ctx.getExtension("OES_vertex_array_object");
					if (ext) {
						ctx["createVertexArray"] = () => ext["createVertexArrayOES"]();
						ctx["deleteVertexArray"] = (vao) => ext["deleteVertexArrayOES"](vao);
						ctx["bindVertexArray"] = (vao) => ext["bindVertexArrayOES"](vao);
						ctx["isVertexArray"] = (vao) => ext["isVertexArrayOES"](vao);
						return 1;
					}
				};
				var webgl_enable_WEBGL_draw_buffers = (ctx) => {
					var ext = ctx.getExtension("WEBGL_draw_buffers");
					if (ext) {
						ctx["drawBuffers"] = (n, bufs) => ext["drawBuffersWEBGL"](n, bufs);
						return 1;
					}
				};
				var webgl_enable_WEBGL_draw_instanced_base_vertex_base_instance = (ctx) => !!(ctx.dibvbi = ctx.getExtension("WEBGL_draw_instanced_base_vertex_base_instance"));
				var webgl_enable_WEBGL_multi_draw_instanced_base_vertex_base_instance = (ctx) => !!(ctx.mdibvbi = ctx.getExtension("WEBGL_multi_draw_instanced_base_vertex_base_instance"));
				var webgl_enable_EXT_polygon_offset_clamp = (ctx) => !!(ctx.extPolygonOffsetClamp = ctx.getExtension("EXT_polygon_offset_clamp"));
				var webgl_enable_EXT_clip_control = (ctx) => !!(ctx.extClipControl = ctx.getExtension("EXT_clip_control"));
				var webgl_enable_WEBGL_polygon_mode = (ctx) => !!(ctx.webglPolygonMode = ctx.getExtension("WEBGL_polygon_mode"));
				var webgl_enable_WEBGL_multi_draw = (ctx) => !!(ctx.multiDrawWebgl = ctx.getExtension("WEBGL_multi_draw"));
				var getEmscriptenSupportedExtensions = (ctx) => {
					var supportedExtensions = [
						"ANGLE_instanced_arrays",
						"EXT_blend_minmax",
						"EXT_disjoint_timer_query",
						"EXT_frag_depth",
						"EXT_shader_texture_lod",
						"EXT_sRGB",
						"OES_element_index_uint",
						"OES_fbo_render_mipmap",
						"OES_standard_derivatives",
						"OES_texture_float",
						"OES_texture_half_float",
						"OES_texture_half_float_linear",
						"OES_vertex_array_object",
						"WEBGL_color_buffer_float",
						"WEBGL_depth_texture",
						"WEBGL_draw_buffers",
						"EXT_color_buffer_float",
						"EXT_conservative_depth",
						"EXT_disjoint_timer_query_webgl2",
						"EXT_texture_norm16",
						"NV_shader_noperspective_interpolation",
						"WEBGL_clip_cull_distance",
						"EXT_clip_control",
						"EXT_color_buffer_half_float",
						"EXT_depth_clamp",
						"EXT_float_blend",
						"EXT_polygon_offset_clamp",
						"EXT_texture_compression_bptc",
						"EXT_texture_compression_rgtc",
						"EXT_texture_filter_anisotropic",
						"KHR_parallel_shader_compile",
						"OES_texture_float_linear",
						"WEBGL_blend_func_extended",
						"WEBGL_compressed_texture_astc",
						"WEBGL_compressed_texture_etc",
						"WEBGL_compressed_texture_etc1",
						"WEBGL_compressed_texture_s3tc",
						"WEBGL_compressed_texture_s3tc_srgb",
						"WEBGL_debug_renderer_info",
						"WEBGL_debug_shaders",
						"WEBGL_lose_context",
						"WEBGL_multi_draw",
						"WEBGL_polygon_mode"
					];
					return ctx.getSupportedExtensions()?.filter((ext) => supportedExtensions.includes(ext)) ?? [];
				};
				var registerPreMainLoop = (f) => {
					typeof MainLoop != "undefined" && MainLoop.preMainLoop.push(f);
				};
				var webglBufferSubData = (target, offset, size, data, src = HEAPU8) => {
					if (GL.currentContext.version >= 2) {
						size && GLctx.bufferSubData(target, offset, src, data, size);
						return;
					}
					GLctx.bufferSubData(target, offset, src.subarray(data, data + size));
				};
				var GL = {
					counter: 1,
					buffers: [],
					mappedBuffers: {},
					programs: [],
					framebuffers: [],
					renderbuffers: [],
					textures: [],
					shaders: [],
					vaos: [],
					contexts: [],
					offscreenCanvases: {},
					queries: [],
					samplers: [],
					transformFeedbacks: [],
					syncs: [],
					byteSizeByTypeRoot: 5120,
					byteSizeByType: [
						1,
						1,
						2,
						2,
						4,
						4,
						4,
						2,
						3,
						4,
						8
					],
					stringCache: {},
					stringiCache: {},
					unpackAlignment: 4,
					unpackRowLength: 0,
					recordError: (errorCode) => {
						if (!GL.lastError) GL.lastError = errorCode;
					},
					getNewId: (table) => {
						var ret = GL.counter++;
						for (var i = table.length; i < ret; i++) table[i] = null;
						while (table[ret]) ret = GL.counter++;
						return ret;
					},
					genObject: (n, buffers, createFunction, objectTable) => {
						for (var i = 0; i < n; i++) {
							var buffer = GLctx[createFunction]();
							var id = buffer && GL.getNewId(objectTable);
							if (buffer) {
								buffer.name = id;
								objectTable[id] = buffer;
							} else GL.recordError(1282);
							HEAP32[buffers + i * 4 >> 2] = id;
						}
					},
					MAX_TEMP_BUFFER_SIZE: 2097152,
					numTempVertexBuffersPerSize: 64,
					log2ceilLookup: (i) => 32 - Math.clz32(i ? i - 1 : 0),
					generateTempBuffers: (quads, context) => {
						var largestIndex = GL.log2ceilLookup(GL.MAX_TEMP_BUFFER_SIZE);
						context.tempVertexBufferCounters1 = [];
						context.tempVertexBufferCounters2 = [];
						context.tempVertexBufferCounters1.length = context.tempVertexBufferCounters2.length = largestIndex + 1;
						context.tempVertexBuffers1 = [];
						context.tempVertexBuffers2 = [];
						context.tempVertexBuffers1.length = context.tempVertexBuffers2.length = largestIndex + 1;
						context.tempIndexBuffers = [];
						context.tempIndexBuffers.length = largestIndex + 1;
						for (var i = 0; i <= largestIndex; ++i) {
							context.tempIndexBuffers[i] = null;
							context.tempVertexBufferCounters1[i] = context.tempVertexBufferCounters2[i] = 0;
							var ringbufferLength = GL.numTempVertexBuffersPerSize;
							context.tempVertexBuffers1[i] = [];
							context.tempVertexBuffers2[i] = [];
							var ringbuffer1 = context.tempVertexBuffers1[i];
							var ringbuffer2 = context.tempVertexBuffers2[i];
							ringbuffer1.length = ringbuffer2.length = ringbufferLength;
							for (var j = 0; j < ringbufferLength; ++j) ringbuffer1[j] = ringbuffer2[j] = null;
						}
						if (quads) {
							context.tempQuadIndexBuffer = GLctx.createBuffer();
							context.GLctx.bindBuffer(34963, context.tempQuadIndexBuffer);
							var numIndexes = GL.MAX_TEMP_BUFFER_SIZE >> 1;
							var quadIndexes = new Uint16Array(numIndexes);
							var i = 0, v = 0;
							while (1) {
								quadIndexes[i++] = v;
								if (i >= numIndexes) break;
								quadIndexes[i++] = v + 1;
								if (i >= numIndexes) break;
								quadIndexes[i++] = v + 2;
								if (i >= numIndexes) break;
								quadIndexes[i++] = v;
								if (i >= numIndexes) break;
								quadIndexes[i++] = v + 2;
								if (i >= numIndexes) break;
								quadIndexes[i++] = v + 3;
								if (i >= numIndexes) break;
								v += 4;
							}
							context.GLctx.bufferData(34963, quadIndexes, 35044);
							context.GLctx.bindBuffer(34963, null);
						}
					},
					getTempVertexBuffer: (sizeBytes) => {
						var idx = GL.log2ceilLookup(sizeBytes);
						var ringbuffer = GL.currentContext.tempVertexBuffers1[idx];
						var nextFreeBufferIndex = GL.currentContext.tempVertexBufferCounters1[idx];
						GL.currentContext.tempVertexBufferCounters1[idx] = GL.currentContext.tempVertexBufferCounters1[idx] + 1 & GL.numTempVertexBuffersPerSize - 1;
						var vbo = ringbuffer[nextFreeBufferIndex];
						if (vbo) return vbo;
						var prevVBO = GLctx.getParameter(34964);
						ringbuffer[nextFreeBufferIndex] = GLctx.createBuffer();
						GLctx.bindBuffer(34962, ringbuffer[nextFreeBufferIndex]);
						GLctx.bufferData(34962, 1 << idx, 35048);
						GLctx.bindBuffer(34962, prevVBO);
						return ringbuffer[nextFreeBufferIndex];
					},
					getTempIndexBuffer: (sizeBytes) => {
						var idx = GL.log2ceilLookup(sizeBytes);
						var ibo = GL.currentContext.tempIndexBuffers[idx];
						if (ibo) return ibo;
						var prevIBO = GLctx.getParameter(34965);
						GL.currentContext.tempIndexBuffers[idx] = GLctx.createBuffer();
						GLctx.bindBuffer(34963, GL.currentContext.tempIndexBuffers[idx]);
						GLctx.bufferData(34963, 1 << idx, 35048);
						GLctx.bindBuffer(34963, prevIBO);
						return GL.currentContext.tempIndexBuffers[idx];
					},
					newRenderingFrameStarted: () => {
						if (!GL.currentContext) return;
						var vb = GL.currentContext.tempVertexBuffers1;
						GL.currentContext.tempVertexBuffers1 = GL.currentContext.tempVertexBuffers2;
						GL.currentContext.tempVertexBuffers2 = vb;
						vb = GL.currentContext.tempVertexBufferCounters1;
						GL.currentContext.tempVertexBufferCounters1 = GL.currentContext.tempVertexBufferCounters2;
						GL.currentContext.tempVertexBufferCounters2 = vb;
						var largestIndex = GL.log2ceilLookup(GL.MAX_TEMP_BUFFER_SIZE);
						for (var i = 0; i <= largestIndex; ++i) GL.currentContext.tempVertexBufferCounters1[i] = 0;
					},
					getSource: (shader, count, string, length) => {
						var source = "";
						for (var i = 0; i < count; ++i) {
							var len = length ? HEAPU32[length + i * 4 >> 2] : void 0;
							source += UTF8ToString(HEAPU32[string + i * 4 >> 2], len);
						}
						return source;
					},
					calcBufLength: (size, type, stride, count) => {
						if (stride > 0) return count * stride;
						return size * GL.byteSizeByType[type - GL.byteSizeByTypeRoot] * count;
					},
					usedTempBuffers: [],
					preDrawHandleClientVertexAttribBindings: (count) => {
						GL.resetBufferBinding = false;
						for (var i = 0; i < GL.currentContext.maxVertexAttribs; ++i) {
							var cb = GL.currentContext.clientBuffers[i];
							if (!cb.clientside || !cb.enabled) continue;
							GL.resetBufferBinding = true;
							var size = GL.calcBufLength(cb.size, cb.type, cb.stride, count);
							var buf = GL.getTempVertexBuffer(size);
							GLctx.bindBuffer(34962, buf);
							webglBufferSubData(34962, 0, size, cb.ptr);
							cb.vertexAttribPointerAdaptor.call(GLctx, i, cb.size, cb.type, cb.normalized, cb.stride, 0);
						}
					},
					postDrawHandleClientVertexAttribBindings: () => {
						if (GL.resetBufferBinding) GLctx.bindBuffer(34962, GL.buffers[GLctx.currentArrayBufferBinding]);
					},
					createContext: (canvas, webGLContextAttributes) => {
						if (!canvas.getContextSafariWebGL2Fixed) {
							canvas.getContextSafariWebGL2Fixed = canvas.getContext;
							/** @type {function(this:HTMLCanvasElement, string, (Object|null)=): (RenderingContext|null)} */ function fixedGetContext(ver, attrs) {
								var gl = canvas.getContextSafariWebGL2Fixed(ver, attrs);
								return ver == "webgl" == gl instanceof WebGLRenderingContext ? gl : null;
							}
							canvas.getContext = fixedGetContext;
						}
						var ctx = webGLContextAttributes.majorVersion > 1 ? canvas.getContext("webgl2", webGLContextAttributes) : canvas.getContext("webgl", webGLContextAttributes);
						if (!ctx) return 0;
						return GL.registerContext(ctx, webGLContextAttributes);
					},
					registerContext: (ctx, webGLContextAttributes) => {
						var handle = GL.getNewId(GL.contexts);
						var context = {
							handle,
							attributes: webGLContextAttributes,
							version: webGLContextAttributes.majorVersion,
							GLctx: ctx
						};
						if (ctx.canvas) ctx.canvas.GLctxObject = context;
						GL.contexts[handle] = context;
						if (typeof webGLContextAttributes.enableExtensionsByDefault == "undefined" || webGLContextAttributes.enableExtensionsByDefault) GL.initExtensions(context);
						context.maxVertexAttribs = context.GLctx.getParameter(34921);
						context.clientBuffers = [];
						for (var i = 0; i < context.maxVertexAttribs; i++) context.clientBuffers[i] = {
							enabled: false,
							clientside: false,
							size: 0,
							type: 0,
							normalized: 0,
							stride: 0,
							ptr: 0,
							vertexAttribPointerAdaptor: null
						};
						GL.generateTempBuffers(false, context);
						return handle;
					},
					makeContextCurrent: (contextHandle) => {
						GL.currentContext = GL.contexts[contextHandle];
						Module["ctx"] = GLctx = GL.currentContext?.GLctx;
						return !(contextHandle && !GLctx);
					},
					getContext: (contextHandle) => GL.contexts[contextHandle],
					deleteContext: (contextHandle) => {
						if (GL.currentContext === GL.contexts[contextHandle]) GL.currentContext = null;
						if (typeof JSEvents == "object") JSEvents.removeAllHandlersOnTarget(GL.contexts[contextHandle].GLctx.canvas);
						if (GL.contexts[contextHandle]?.GLctx.canvas) GL.contexts[contextHandle].GLctx.canvas.GLctxObject = void 0;
						GL.contexts[contextHandle] = null;
					},
					initExtensions: (context) => {
						context ||= GL.currentContext;
						if (context.initExtensionsDone) return;
						context.initExtensionsDone = true;
						var GLctx = context.GLctx;
						webgl_enable_WEBGL_multi_draw(GLctx);
						webgl_enable_EXT_polygon_offset_clamp(GLctx);
						webgl_enable_EXT_clip_control(GLctx);
						webgl_enable_WEBGL_polygon_mode(GLctx);
						webgl_enable_ANGLE_instanced_arrays(GLctx);
						webgl_enable_OES_vertex_array_object(GLctx);
						webgl_enable_WEBGL_draw_buffers(GLctx);
						webgl_enable_WEBGL_draw_instanced_base_vertex_base_instance(GLctx);
						webgl_enable_WEBGL_multi_draw_instanced_base_vertex_base_instance(GLctx);
						if (context.version >= 2) GLctx.disjointTimerQueryExt = GLctx.getExtension("EXT_disjoint_timer_query_webgl2");
						if (context.version < 2 || !GLctx.disjointTimerQueryExt) GLctx.disjointTimerQueryExt = GLctx.getExtension("EXT_disjoint_timer_query");
						for (var ext of getEmscriptenSupportedExtensions(GLctx)) if (!ext.includes("lose_context") && !ext.includes("debug")) GLctx.getExtension(ext);
					}
				};
				var webglPowerPreferences = [
					"default",
					"low-power",
					"high-performance"
				];
				/** @type {Object} */ var specialHTMLTargets = [
					0,
					globalThis.document ?? 0,
					globalThis.window ?? 0
				];
				var findEventTarget = (target) => {
					if (!target) return window;
					if (typeof target == "number") target = specialHTMLTargets[target] || UTF8ToString(target);
					if (target === "#window") return window;
					else if (target === "#document") return document;
					else if (target === "#screen") return screen;
					else if (target === "#canvas") return Module["canvas"];
					else if (typeof target == "string") return globalThis.document?.getElementById(target);
					return target;
				};
				var findCanvasEventTarget = (target) => {
					if (typeof target == "number") target = UTF8ToString(target);
					if (!target || target === "#canvas") {
						if (typeof GL != "undefined" && GL.offscreenCanvases["canvas"]) return GL.offscreenCanvases["canvas"];
						return Module["canvas"];
					}
					if (typeof GL != "undefined" && GL.offscreenCanvases[target]) return GL.offscreenCanvases[target];
					return findEventTarget(target);
				};
				var _emscripten_webgl_do_create_context = (target, attributes) => {
					var attr32 = attributes >> 2;
					var powerPreference = HEAP32[attr32 + 2];
					var contextAttributes = {
						"alpha": !!HEAP8[attributes + 0],
						"depth": !!HEAP8[attributes + 1],
						"stencil": !!HEAP8[attributes + 2],
						"antialias": !!HEAP8[attributes + 3],
						"premultipliedAlpha": !!HEAP8[attributes + 4],
						"preserveDrawingBuffer": !!HEAP8[attributes + 5],
						"powerPreference": webglPowerPreferences[powerPreference],
						"failIfMajorPerformanceCaveat": !!HEAP8[attributes + 12],
						"desynchronized": !!HEAP8[attributes + 33],
						majorVersion: HEAP32[attr32 + 4],
						minorVersion: HEAP32[attr32 + 5],
						enableExtensionsByDefault: HEAP8[attributes + 24],
						explicitSwapControl: HEAP8[attributes + 25],
						proxyContextToMainThread: HEAP32[attr32 + 7],
						renderViaOffscreenBackBuffer: HEAP8[attributes + 32]
					};
					var canvas = findCanvasEventTarget(target);
					if (!canvas) return 0;
					if (contextAttributes.explicitSwapControl) return 0;
					return GL.createContext(canvas, contextAttributes);
				};
				var _emscripten_webgl_create_context = _emscripten_webgl_do_create_context;
				var _emscripten_webgl_destroy_context = (contextHandle) => {
					if (GL.currentContext == contextHandle) GL.currentContext = 0;
					GL.deleteContext(contextHandle);
				};
				var _emscripten_webgl_get_context_attributes = (c, a) => {
					if (!a) return -5;
					c = GL.contexts[c];
					if (!c) return -3;
					var t = c.GLctx?.getContextAttributes();
					if (!t) return -3;
					HEAP8[a] = t.alpha;
					HEAP8[a + 1] = t.depth;
					HEAP8[a + 2] = t.stencil;
					HEAP8[a + 3] = t.antialias;
					HEAP8[a + 4] = t.premultipliedAlpha;
					HEAP8[a + 5] = t.preserveDrawingBuffer;
					var power = t["powerPreference"] && webglPowerPreferences.indexOf(t["powerPreference"]);
					HEAP32[a + 8 >> 2] = power;
					HEAP8[a + 12] = t.failIfMajorPerformanceCaveat;
					HEAP8[a + 33] = t.desynchronized;
					HEAP32[a + 16 >> 2] = c.version;
					HEAP32[a + 20 >> 2] = 0;
					HEAP8[a + 24] = c.attributes.enableExtensionsByDefault;
					return 0;
				};
				var _emscripten_webgl_do_get_current_context = () => GL.currentContext ? GL.currentContext.handle : 0;
				var _emscripten_webgl_get_current_context = _emscripten_webgl_do_get_current_context;
				var _emscripten_webgl_make_context_current = (contextHandle) => {
					return GL.makeContextCurrent(contextHandle) ? 0 : -5;
				};
				var stackAlloc = (sz) => __emscripten_stack_alloc(sz);
				var stringToUTF8OnStack = (str) => {
					var size = lengthBytesUTF8(str) + 1;
					var ret = stackAlloc(size);
					stringToUTF8(str, ret, size);
					return ret;
				};
				var writeI53ToI64 = (ptr, num) => {
					HEAPU32[ptr >> 2] = num;
					var lower = HEAPU32[ptr >> 2];
					HEAPU32[ptr + 4 >> 2] = (num - lower) / 4294967296;
				};
				var wasmTableMirror = [];
				var getWasmTableEntry = (funcPtr) => {
					var func = wasmTableMirror[funcPtr];
					if (!func)
 /** @suppress {checkTypes} */ wasmTableMirror[funcPtr] = func = wasmTable.get(funcPtr);
					return func;
				};
				var WebGPU = {
					Internals: {
						jsObjects: [],
						jsObjectInsert: (ptr, jsObject) => {
							ptr >>>= 0;
							WebGPU.Internals.jsObjects[ptr] = jsObject;
						},
						bufferOnUnmaps: [],
						futures: [],
						futureInsert: (futureId, promise) => {}
					},
					getJsObject: (ptr) => {
						if (!ptr) return void 0;
						ptr >>>= 0;
						return WebGPU.Internals.jsObjects[ptr];
					},
					importJsAdapter: (obj, parentPtr = 0) => {
						var ptr = _emwgpuCreateAdapter(parentPtr);
						WebGPU.Internals.jsObjects[ptr] = obj;
						return ptr;
					},
					importJsBindGroup: (obj, parentPtr = 0) => {
						var ptr = _emwgpuCreateBindGroup(parentPtr);
						WebGPU.Internals.jsObjects[ptr] = obj;
						return ptr;
					},
					importJsBindGroupLayout: (obj, parentPtr = 0) => {
						var ptr = _emwgpuCreateBindGroupLayout(parentPtr);
						WebGPU.Internals.jsObjects[ptr] = obj;
						return ptr;
					},
					importJsBuffer: (buffer, parentPtr = 0) => {
						assert(buffer.mapState === "unmapped");
						var bufferPtr = _emwgpuImportBuffer(parentPtr);
						WebGPU.Internals.jsObjectInsert(bufferPtr, buffer);
						return bufferPtr;
					},
					importJsCommandBuffer: (obj, parentPtr = 0) => {
						var ptr = _emwgpuCreateCommandBuffer(parentPtr);
						WebGPU.Internals.jsObjects[ptr] = obj;
						return ptr;
					},
					importJsCommandEncoder: (obj, parentPtr = 0) => {
						var ptr = _emwgpuCreateCommandEncoder(parentPtr);
						WebGPU.Internals.jsObjects[ptr] = obj;
						return ptr;
					},
					importJsComputePassEncoder: (obj, parentPtr = 0) => {
						var ptr = _emwgpuCreateComputePassEncoder(parentPtr);
						WebGPU.Internals.jsObjects[ptr] = obj;
						return ptr;
					},
					importJsComputePipeline: (obj, parentPtr = 0) => {
						var ptr = _emwgpuCreateComputePipeline(parentPtr);
						WebGPU.Internals.jsObjects[ptr] = obj;
						return ptr;
					},
					importJsDevice: (device, parentPtr = 0) => {
						var queuePtr = _emwgpuCreateQueue(parentPtr);
						var devicePtr = _emwgpuCreateDevice(parentPtr, queuePtr);
						WebGPU.Internals.jsObjectInsert(queuePtr, device.queue);
						WebGPU.Internals.jsObjectInsert(devicePtr, device);
						return devicePtr;
					},
					importJsExternalTexture: (obj, parentPtr = 0) => {
						var ptr = _emwgpuCreateExternalTexture(parentPtr);
						WebGPU.Internals.jsObjects[ptr] = obj;
						return ptr;
					},
					importJsPipelineLayout: (obj, parentPtr = 0) => {
						var ptr = _emwgpuCreatePipelineLayout(parentPtr);
						WebGPU.Internals.jsObjects[ptr] = obj;
						return ptr;
					},
					importJsQuerySet: (obj, parentPtr = 0) => {
						var ptr = _emwgpuCreateQuerySet(parentPtr);
						WebGPU.Internals.jsObjects[ptr] = obj;
						return ptr;
					},
					importJsQueue: (obj, parentPtr = 0) => {
						var ptr = _emwgpuCreateQueue(parentPtr);
						WebGPU.Internals.jsObjects[ptr] = obj;
						return ptr;
					},
					importJsRenderBundle: (obj, parentPtr = 0) => {
						var ptr = _emwgpuCreateRenderBundle(parentPtr);
						WebGPU.Internals.jsObjects[ptr] = obj;
						return ptr;
					},
					importJsRenderBundleEncoder: (obj, parentPtr = 0) => {
						var ptr = _emwgpuCreateRenderBundleEncoder(parentPtr);
						WebGPU.Internals.jsObjects[ptr] = obj;
						return ptr;
					},
					importJsRenderPassEncoder: (obj, parentPtr = 0) => {
						var ptr = _emwgpuCreateRenderPassEncoder(parentPtr);
						WebGPU.Internals.jsObjects[ptr] = obj;
						return ptr;
					},
					importJsRenderPipeline: (obj, parentPtr = 0) => {
						var ptr = _emwgpuCreateRenderPipeline(parentPtr);
						WebGPU.Internals.jsObjects[ptr] = obj;
						return ptr;
					},
					importJsSampler: (obj, parentPtr = 0) => {
						var ptr = _emwgpuCreateSampler(parentPtr);
						WebGPU.Internals.jsObjects[ptr] = obj;
						return ptr;
					},
					importJsShaderModule: (obj, parentPtr = 0) => {
						var ptr = _emwgpuCreateShaderModule(parentPtr);
						WebGPU.Internals.jsObjects[ptr] = obj;
						return ptr;
					},
					importJsSurface: (obj, parentPtr = 0) => {
						var ptr = _emwgpuCreateSurface(parentPtr);
						WebGPU.Internals.jsObjects[ptr] = obj;
						return ptr;
					},
					importJsTexture: (obj, parentPtr = 0) => {
						var ptr = _emwgpuCreateTexture(parentPtr);
						WebGPU.Internals.jsObjects[ptr] = obj;
						return ptr;
					},
					importJsTextureView: (obj, parentPtr = 0) => {
						var ptr = _emwgpuCreateTextureView(parentPtr);
						WebGPU.Internals.jsObjects[ptr] = obj;
						return ptr;
					},
					errorCallback: (callback, type, message, userdata) => {
						var sp = stackSave();
						var messagePtr = stringToUTF8OnStack(message);
						getWasmTableEntry(callback)(type, messagePtr, userdata);
						stackRestore(sp);
					},
					iterateExtensions: (root, handlers) => {
						for (var ptr = HEAPU32[root >> 2]; ptr; ptr = HEAPU32[ptr >> 2]) handlers[HEAP32[ptr + 4 >> 2]](ptr);
					},
					setStringView: (ptr, data, length) => {
						HEAPU32[ptr >> 2] = data;
						HEAPU32[ptr + 4 >> 2] = length;
					},
					makeStringFromStringView: (stringViewPtr) => {
						return UTF8ToString(HEAPU32[stringViewPtr >> 2], HEAPU32[stringViewPtr + 4 >> 2]);
					},
					makeStringFromOptionalStringView: (stringViewPtr) => {
						var ptr = HEAPU32[stringViewPtr >> 2];
						var length = HEAPU32[stringViewPtr + 4 >> 2];
						if (!ptr) {
							if (length === 0) return "";
							return;
						}
						return UTF8ToString(ptr, length);
					},
					makeColor: (ptr) => ({
						"r": HEAPF64[ptr >> 3],
						"g": HEAPF64[ptr + 8 >> 3],
						"b": HEAPF64[ptr + 16 >> 3],
						"a": HEAPF64[ptr + 24 >> 3]
					}),
					makeExtent3D: (ptr) => ({
						"width": HEAPU32[ptr >> 2],
						"height": HEAPU32[ptr + 4 >> 2],
						"depthOrArrayLayers": HEAPU32[ptr + 8 >> 2]
					}),
					makeOrigin3D: (ptr) => ({
						"x": HEAPU32[ptr >> 2],
						"y": HEAPU32[ptr + 4 >> 2],
						"z": HEAPU32[ptr + 8 >> 2]
					}),
					makeTexelCopyTextureInfo: (ptr) => ({
						"texture": WebGPU.getJsObject(HEAPU32[ptr >> 2]),
						"mipLevel": HEAPU32[ptr + 4 >> 2],
						"origin": WebGPU.makeOrigin3D(ptr + 8),
						"aspect": WebGPU.TextureAspect[HEAP32[ptr + 20 >> 2]]
					}),
					makeTexelCopyBufferLayout: (ptr) => {
						var bytesPerRow = HEAPU32[ptr + 8 >> 2];
						var rowsPerImage = HEAPU32[ptr + 12 >> 2];
						return {
							"offset": readI53FromI64(ptr),
							"bytesPerRow": bytesPerRow === 0xffffffff ? void 0 : bytesPerRow,
							"rowsPerImage": rowsPerImage === 0xffffffff ? void 0 : rowsPerImage
						};
					},
					makeTexelCopyBufferInfo: (ptr) => {
						var layoutPtr = ptr + 0;
						var bufferCopyView = WebGPU.makeTexelCopyBufferLayout(layoutPtr);
						bufferCopyView["buffer"] = WebGPU.getJsObject(HEAPU32[ptr + 16 >> 2]);
						return bufferCopyView;
					},
					makePassTimestampWrites: (ptr) => {
						if (ptr === 0) return void 0;
						return {
							"querySet": WebGPU.getJsObject(HEAPU32[ptr + 4 >> 2]),
							"beginningOfPassWriteIndex": HEAPU32[ptr + 8 >> 2],
							"endOfPassWriteIndex": HEAPU32[ptr + 12 >> 2]
						};
					},
					makePipelineConstants: (constantCount, constantsPtr) => {
						if (!constantCount) return;
						var constants = {};
						for (var i = 0; i < constantCount; ++i) {
							var entryPtr = constantsPtr + 24 * i;
							var key = WebGPU.makeStringFromStringView(entryPtr + 4);
							constants[key] = HEAPF64[entryPtr + 16 >> 3];
						}
						return constants;
					},
					makePipelineLayout: (layoutPtr) => {
						if (!layoutPtr) return "auto";
						return WebGPU.getJsObject(layoutPtr);
					},
					makeComputeState: (ptr) => {
						if (!ptr) return void 0;
						return {
							"module": WebGPU.getJsObject(HEAPU32[ptr + 4 >> 2]),
							"constants": WebGPU.makePipelineConstants(HEAPU32[ptr + 16 >> 2], HEAPU32[ptr + 20 >> 2]),
							"entryPoint": WebGPU.makeStringFromOptionalStringView(ptr + 8)
						};
					},
					makeComputePipelineDesc: (descriptor) => {
						return {
							"label": WebGPU.makeStringFromOptionalStringView(descriptor + 4),
							"layout": WebGPU.makePipelineLayout(HEAPU32[descriptor + 12 >> 2]),
							"compute": WebGPU.makeComputeState(descriptor + 16)
						};
					},
					makeRenderPipelineDesc: (descriptor) => {
						function makePrimitiveState(psPtr) {
							if (!psPtr) return void 0;
							return {
								"topology": WebGPU.PrimitiveTopology[HEAP32[psPtr + 4 >> 2]],
								"stripIndexFormat": WebGPU.IndexFormat[HEAP32[psPtr + 8 >> 2]],
								"frontFace": WebGPU.FrontFace[HEAP32[psPtr + 12 >> 2]],
								"cullMode": WebGPU.CullMode[HEAP32[psPtr + 16 >> 2]],
								"unclippedDepth": !!HEAPU32[psPtr + 20 >> 2]
							};
						}
						function makeBlendComponent(bdPtr) {
							if (!bdPtr) return void 0;
							return {
								"operation": WebGPU.BlendOperation[HEAP32[bdPtr >> 2]],
								"srcFactor": WebGPU.BlendFactor[HEAP32[bdPtr + 4 >> 2]],
								"dstFactor": WebGPU.BlendFactor[HEAP32[bdPtr + 8 >> 2]]
							};
						}
						function makeBlendState(bsPtr) {
							if (!bsPtr) return void 0;
							return {
								"alpha": makeBlendComponent(bsPtr + 12),
								"color": makeBlendComponent(bsPtr + 0)
							};
						}
						function makeColorState(csPtr) {
							var format = WebGPU.TextureFormat[HEAP32[csPtr + 4 >> 2]];
							return format ? {
								"format": format,
								"blend": makeBlendState(HEAPU32[csPtr + 8 >> 2]),
								"writeMask": HEAPU32[csPtr + 16 >> 2]
							} : void 0;
						}
						function makeColorStates(count, csArrayPtr) {
							var states = [];
							for (var i = 0; i < count; ++i) states.push(makeColorState(csArrayPtr + 24 * i));
							return states;
						}
						function makeStencilStateFace(ssfPtr) {
							return {
								"compare": WebGPU.CompareFunction[HEAP32[ssfPtr >> 2]],
								"failOp": WebGPU.StencilOperation[HEAP32[ssfPtr + 4 >> 2]],
								"depthFailOp": WebGPU.StencilOperation[HEAP32[ssfPtr + 8 >> 2]],
								"passOp": WebGPU.StencilOperation[HEAP32[ssfPtr + 12 >> 2]]
							};
						}
						function makeDepthStencilState(dssPtr) {
							if (!dssPtr) return void 0;
							return {
								"format": WebGPU.TextureFormat[HEAP32[dssPtr + 4 >> 2]],
								"depthWriteEnabled": !!HEAPU32[dssPtr + 8 >> 2],
								"depthCompare": WebGPU.CompareFunction[HEAP32[dssPtr + 12 >> 2]],
								"stencilFront": makeStencilStateFace(dssPtr + 16),
								"stencilBack": makeStencilStateFace(dssPtr + 32),
								"stencilReadMask": HEAPU32[dssPtr + 48 >> 2],
								"stencilWriteMask": HEAPU32[dssPtr + 52 >> 2],
								"depthBias": HEAP32[dssPtr + 56 >> 2],
								"depthBiasSlopeScale": HEAPF32[dssPtr + 60 >> 2],
								"depthBiasClamp": HEAPF32[dssPtr + 64 >> 2]
							};
						}
						function makeVertexAttribute(vaPtr) {
							return {
								"format": WebGPU.VertexFormat[HEAP32[vaPtr + 4 >> 2]],
								"offset": readI53FromI64(vaPtr + 8),
								"shaderLocation": HEAPU32[vaPtr + 16 >> 2]
							};
						}
						function makeVertexAttributes(count, vaArrayPtr) {
							var vas = [];
							for (var i = 0; i < count; ++i) vas.push(makeVertexAttribute(vaArrayPtr + i * 24));
							return vas;
						}
						function makeVertexBuffer(vbPtr) {
							if (!vbPtr) return void 0;
							var stepMode = WebGPU.VertexStepMode[HEAP32[vbPtr + 4 >> 2]];
							var attributeCount = HEAPU32[vbPtr + 16 >> 2];
							if (!stepMode && !attributeCount) return null;
							return {
								"arrayStride": readI53FromI64(vbPtr + 8),
								"stepMode": stepMode,
								"attributes": makeVertexAttributes(attributeCount, HEAPU32[vbPtr + 20 >> 2])
							};
						}
						function makeVertexBuffers(count, vbArrayPtr) {
							if (!count) return void 0;
							var vbs = [];
							for (var i = 0; i < count; ++i) vbs.push(makeVertexBuffer(vbArrayPtr + i * 24));
							return vbs;
						}
						function makeVertexState(viPtr) {
							if (!viPtr) return void 0;
							return {
								"module": WebGPU.getJsObject(HEAPU32[viPtr + 4 >> 2]),
								"constants": WebGPU.makePipelineConstants(HEAPU32[viPtr + 16 >> 2], HEAPU32[viPtr + 20 >> 2]),
								"buffers": makeVertexBuffers(HEAPU32[viPtr + 24 >> 2], HEAPU32[viPtr + 28 >> 2]),
								"entryPoint": WebGPU.makeStringFromOptionalStringView(viPtr + 8)
							};
						}
						function makeMultisampleState(msPtr) {
							if (!msPtr) return void 0;
							return {
								"count": HEAPU32[msPtr + 4 >> 2],
								"mask": HEAPU32[msPtr + 8 >> 2],
								"alphaToCoverageEnabled": !!HEAPU32[msPtr + 12 >> 2]
							};
						}
						function makeFragmentState(fsPtr) {
							if (!fsPtr) return void 0;
							return {
								"module": WebGPU.getJsObject(HEAPU32[fsPtr + 4 >> 2]),
								"constants": WebGPU.makePipelineConstants(HEAPU32[fsPtr + 16 >> 2], HEAPU32[fsPtr + 20 >> 2]),
								"targets": makeColorStates(HEAPU32[fsPtr + 24 >> 2], HEAPU32[fsPtr + 28 >> 2]),
								"entryPoint": WebGPU.makeStringFromOptionalStringView(fsPtr + 8)
							};
						}
						return {
							"label": WebGPU.makeStringFromOptionalStringView(descriptor + 4),
							"layout": WebGPU.makePipelineLayout(HEAPU32[descriptor + 12 >> 2]),
							"vertex": makeVertexState(descriptor + 16),
							"primitive": makePrimitiveState(descriptor + 48),
							"depthStencil": makeDepthStencilState(HEAPU32[descriptor + 72 >> 2]),
							"multisample": makeMultisampleState(descriptor + 76),
							"fragment": makeFragmentState(HEAPU32[descriptor + 92 >> 2])
						};
					},
					fillLimitStruct: (limits, limitsOutPtr) => {
						var nextInChainPtr = HEAPU32[limitsOutPtr >> 2];
						function setLimitValueU32(name, basePtr, limitOffset, fallbackValue = 0) {
							var limitValue = limits[name] ?? fallbackValue;
							HEAPU32[basePtr + limitOffset >> 2] = limitValue;
						}
						function setLimitValueU64(name, basePtr, limitOffset, fallbackValue = 0) {
							var limitValue = limits[name] ?? fallbackValue;
							writeI53ToI64(basePtr + limitOffset, limitValue);
						}
						setLimitValueU32("maxTextureDimension1D", limitsOutPtr, 4);
						setLimitValueU32("maxTextureDimension2D", limitsOutPtr, 8);
						setLimitValueU32("maxTextureDimension3D", limitsOutPtr, 12);
						setLimitValueU32("maxTextureArrayLayers", limitsOutPtr, 16);
						setLimitValueU32("maxBindGroups", limitsOutPtr, 20);
						setLimitValueU32("maxBindGroupsPlusVertexBuffers", limitsOutPtr, 24);
						setLimitValueU32("maxBindingsPerBindGroup", limitsOutPtr, 28);
						setLimitValueU32("maxDynamicUniformBuffersPerPipelineLayout", limitsOutPtr, 32);
						setLimitValueU32("maxDynamicStorageBuffersPerPipelineLayout", limitsOutPtr, 36);
						setLimitValueU32("maxSampledTexturesPerShaderStage", limitsOutPtr, 40);
						setLimitValueU32("maxSamplersPerShaderStage", limitsOutPtr, 44);
						setLimitValueU32("maxStorageBuffersPerShaderStage", limitsOutPtr, 48);
						setLimitValueU32("maxStorageTexturesPerShaderStage", limitsOutPtr, 52);
						setLimitValueU32("maxUniformBuffersPerShaderStage", limitsOutPtr, 56);
						setLimitValueU32("minUniformBufferOffsetAlignment", limitsOutPtr, 80);
						setLimitValueU32("minStorageBufferOffsetAlignment", limitsOutPtr, 84);
						setLimitValueU64("maxUniformBufferBindingSize", limitsOutPtr, 64);
						setLimitValueU64("maxStorageBufferBindingSize", limitsOutPtr, 72);
						setLimitValueU32("maxVertexBuffers", limitsOutPtr, 88);
						setLimitValueU64("maxBufferSize", limitsOutPtr, 96);
						setLimitValueU32("maxVertexAttributes", limitsOutPtr, 104);
						setLimitValueU32("maxVertexBufferArrayStride", limitsOutPtr, 108);
						setLimitValueU32("maxInterStageShaderVariables", limitsOutPtr, 112);
						setLimitValueU32("maxColorAttachments", limitsOutPtr, 116);
						setLimitValueU32("maxColorAttachmentBytesPerSample", limitsOutPtr, 120);
						setLimitValueU32("maxComputeWorkgroupStorageSize", limitsOutPtr, 124);
						setLimitValueU32("maxComputeInvocationsPerWorkgroup", limitsOutPtr, 128);
						setLimitValueU32("maxComputeWorkgroupSizeX", limitsOutPtr, 132);
						setLimitValueU32("maxComputeWorkgroupSizeY", limitsOutPtr, 136);
						setLimitValueU32("maxComputeWorkgroupSizeZ", limitsOutPtr, 140);
						setLimitValueU32("maxComputeWorkgroupsPerDimension", limitsOutPtr, 144);
						setLimitValueU32("maxImmediateSize", limitsOutPtr, 148);
						if (nextInChainPtr !== 0) {
							HEAP32[nextInChainPtr + 4 >> 2];
							var compatibilityModeLimitsPtr = nextInChainPtr;
							setLimitValueU32("maxStorageBuffersInVertexStage", compatibilityModeLimitsPtr, 8, limits.maxStorageBuffersPerShaderStage);
							setLimitValueU32("maxStorageBuffersInFragmentStage", compatibilityModeLimitsPtr, 16, limits.maxStorageBuffersPerShaderStage);
							setLimitValueU32("maxStorageTexturesInVertexStage", compatibilityModeLimitsPtr, 12, limits.maxStorageTexturesPerShaderStage);
							setLimitValueU32("maxStorageTexturesInFragmentStage", compatibilityModeLimitsPtr, 20, limits.maxStorageTexturesPerShaderStage);
						}
					},
					fillAdapterInfoStruct: (info, infoStruct) => {
						HEAPU32[infoStruct + 52 >> 2] = info.subgroupMinSize;
						HEAPU32[infoStruct + 56 >> 2] = info.subgroupMaxSize;
						var strPtr = stringToNewUTF8(info.vendor + info.architecture + info.device + info.description);
						var vendorLen = lengthBytesUTF8(info.vendor);
						WebGPU.setStringView(infoStruct + 4, strPtr, vendorLen);
						strPtr += vendorLen;
						var architectureLen = lengthBytesUTF8(info.architecture);
						WebGPU.setStringView(infoStruct + 12, strPtr, architectureLen);
						strPtr += architectureLen;
						var deviceLen = lengthBytesUTF8(info.device);
						WebGPU.setStringView(infoStruct + 20, strPtr, deviceLen);
						strPtr += deviceLen;
						var descriptionLen = lengthBytesUTF8(info.description);
						WebGPU.setStringView(infoStruct + 28, strPtr, descriptionLen);
						strPtr += descriptionLen;
						HEAP32[infoStruct + 36 >> 2] = 2;
						var adapterType = info.isFallbackAdapter ? 3 : 4;
						HEAP32[infoStruct + 40 >> 2] = adapterType;
						HEAPU32[infoStruct + 44 >> 2] = 0;
						HEAPU32[infoStruct + 48 >> 2] = 0;
						WebGPU.iterateExtensions(infoStruct, { 327739: (ext) => {
							let configCount = 0;
							let configsPtr = 0;
							if (info.subgroupMatrixConfigs) {
								configCount = info.subgroupMatrixConfigs.length;
								configsPtr = _malloc(configCount * 28);
								for (const [i, cfg] of info.subgroupMatrixConfigs.entries()) {
									const ptr = configsPtr + i * 28;
									const componentType = WebGPU.SubgroupMatrixComponentType.indexOf(cfg.componentType);
									const resultComponentType = WebGPU.SubgroupMatrixComponentType.indexOf(cfg.resultComponentType);
									HEAP32[ptr >> 2] = componentType;
									HEAP32[ptr + 4 >> 2] = resultComponentType;
									HEAPU32[ptr + 8 >> 2] = cfg.M;
									HEAPU32[ptr + 12 >> 2] = cfg.N;
									HEAPU32[ptr + 16 >> 2] = cfg.K;
								}
							}
							HEAPU32[ext + 12 >> 2] = configsPtr;
							HEAPU32[ext + 8 >> 2] = configCount;
						} });
					},
					AddressMode: [
						,
						"clamp-to-edge",
						"repeat",
						"mirror-repeat"
					],
					BlendFactor: [
						,
						"zero",
						"one",
						"src",
						"one-minus-src",
						"src-alpha",
						"one-minus-src-alpha",
						"dst",
						"one-minus-dst",
						"dst-alpha",
						"one-minus-dst-alpha",
						"src-alpha-saturated",
						"constant",
						"one-minus-constant",
						"src1",
						"one-minus-src1",
						"src1-alpha",
						"one-minus-src1-alpha"
					],
					BlendOperation: [
						,
						"add",
						"subtract",
						"reverse-subtract",
						"min",
						"max"
					],
					BufferBindingType: [
						,
						,
						"uniform",
						"storage",
						"read-only-storage"
					],
					BufferMapState: [
						,
						"unmapped",
						"pending",
						"mapped"
					],
					CompareFunction: [
						,
						"never",
						"less",
						"equal",
						"less-equal",
						"greater",
						"not-equal",
						"greater-equal",
						"always"
					],
					CompilationInfoRequestStatus: [
						,
						"success",
						"callback-cancelled"
					],
					ComponentSwizzle: [
						,
						"0",
						"1",
						"r",
						"g",
						"b",
						"a"
					],
					CompositeAlphaMode: [
						,
						"opaque",
						"premultiplied",
						"unpremultiplied",
						"inherit"
					],
					CullMode: [
						,
						"none",
						"front",
						"back"
					],
					ErrorFilter: [
						,
						"validation",
						"out-of-memory",
						"internal"
					],
					FeatureLevel: [
						,
						"compatibility",
						"core"
					],
					FeatureName: {
						1: "core-features-and-limits",
						2: "depth-clip-control",
						3: "depth32float-stencil8",
						4: "texture-compression-bc",
						5: "texture-compression-bc-sliced-3d",
						6: "texture-compression-etc2",
						7: "texture-compression-astc",
						8: "texture-compression-astc-sliced-3d",
						9: "timestamp-query",
						10: "indirect-first-instance",
						11: "shader-f16",
						12: "rg11b10ufloat-renderable",
						13: "bgra8unorm-storage",
						14: "float32-filterable",
						15: "float32-blendable",
						16: "clip-distances",
						17: "dual-source-blending",
						18: "subgroups",
						19: "texture-formats-tier1",
						20: "texture-formats-tier2",
						21: "primitive-index",
						22: "texture-component-swizzle",
						23: "subgroup-size-control",
						24: "texture-compression-unaligned",
						25: "atomic-vec2u-min-max",
						327692: "chromium-experimental-unorm16-texture-formats",
						327729: "chromium-experimental-multi-draw-indirect",
						327732: "chromium-experimental-subgroup-matrix"
					},
					FilterMode: [
						,
						"nearest",
						"linear"
					],
					FrontFace: [
						,
						"ccw",
						"cw"
					],
					IndexFormat: [
						,
						"uint16",
						"uint32"
					],
					InstanceFeatureName: [
						,
						"timed-wait-any",
						"shader-source-spirv",
						"multiple-devices-per-adapter"
					],
					LoadOp: [
						,
						"load",
						"clear"
					],
					MipmapFilterMode: [
						,
						"nearest",
						"linear"
					],
					OptionalBool: ["false", "true"],
					PowerPreference: [
						,
						"low-power",
						"high-performance"
					],
					PredefinedColorSpace: [
						,
						"srgb",
						"display-p3"
					],
					PrimitiveTopology: [
						,
						"point-list",
						"line-list",
						"line-strip",
						"triangle-list",
						"triangle-strip"
					],
					QueryType: [
						,
						"occlusion",
						"timestamp"
					],
					SamplerBindingType: [
						,
						,
						"filtering",
						"non-filtering",
						"comparison"
					],
					Status: [
						,
						"success",
						"error"
					],
					StencilOperation: [
						,
						"keep",
						"zero",
						"replace",
						"invert",
						"increment-clamp",
						"decrement-clamp",
						"increment-wrap",
						"decrement-wrap"
					],
					StorageTextureAccess: [
						,
						,
						"write-only",
						"read-only",
						"read-write"
					],
					StoreOp: [
						,
						"store",
						"discard"
					],
					SubgroupMatrixComponentType: [
						,
						"f32",
						"f16",
						"u32",
						"i32",
						"u8",
						"i8",
						"bf16",
						"f8_e4m3",
						"f8_e5m2"
					],
					SurfaceGetCurrentTextureStatus: [
						,
						"success-optimal",
						"success-suboptimal",
						"timeout",
						"outdated",
						"lost",
						"error"
					],
					TextureAspect: [
						,
						"all",
						"stencil-only",
						"depth-only"
					],
					TextureDimension: [
						,
						"1d",
						"2d",
						"3d"
					],
					TextureFormat: [
						,
						"r8unorm",
						"r8snorm",
						"r8uint",
						"r8sint",
						"r16unorm",
						"r16snorm",
						"r16uint",
						"r16sint",
						"r16float",
						"rg8unorm",
						"rg8snorm",
						"rg8uint",
						"rg8sint",
						"r32float",
						"r32uint",
						"r32sint",
						"rg16unorm",
						"rg16snorm",
						"rg16uint",
						"rg16sint",
						"rg16float",
						"rgba8unorm",
						"rgba8unorm-srgb",
						"rgba8snorm",
						"rgba8uint",
						"rgba8sint",
						"bgra8unorm",
						"bgra8unorm-srgb",
						"rgb10a2uint",
						"rgb10a2unorm",
						"rg11b10ufloat",
						"rgb9e5ufloat",
						"rg32float",
						"rg32uint",
						"rg32sint",
						"rgba16unorm",
						"rgba16snorm",
						"rgba16uint",
						"rgba16sint",
						"rgba16float",
						"rgba32float",
						"rgba32uint",
						"rgba32sint",
						"stencil8",
						"depth16unorm",
						"depth24plus",
						"depth24plus-stencil8",
						"depth32float",
						"depth32float-stencil8",
						"bc1-rgba-unorm",
						"bc1-rgba-unorm-srgb",
						"bc2-rgba-unorm",
						"bc2-rgba-unorm-srgb",
						"bc3-rgba-unorm",
						"bc3-rgba-unorm-srgb",
						"bc4-r-unorm",
						"bc4-r-snorm",
						"bc5-rg-unorm",
						"bc5-rg-snorm",
						"bc6h-rgb-ufloat",
						"bc6h-rgb-float",
						"bc7-rgba-unorm",
						"bc7-rgba-unorm-srgb",
						"etc2-rgb8unorm",
						"etc2-rgb8unorm-srgb",
						"etc2-rgb8a1unorm",
						"etc2-rgb8a1unorm-srgb",
						"etc2-rgba8unorm",
						"etc2-rgba8unorm-srgb",
						"eac-r11unorm",
						"eac-r11snorm",
						"eac-rg11unorm",
						"eac-rg11snorm",
						"astc-4x4-unorm",
						"astc-4x4-unorm-srgb",
						"astc-5x4-unorm",
						"astc-5x4-unorm-srgb",
						"astc-5x5-unorm",
						"astc-5x5-unorm-srgb",
						"astc-6x5-unorm",
						"astc-6x5-unorm-srgb",
						"astc-6x6-unorm",
						"astc-6x6-unorm-srgb",
						"astc-8x5-unorm",
						"astc-8x5-unorm-srgb",
						"astc-8x6-unorm",
						"astc-8x6-unorm-srgb",
						"astc-8x8-unorm",
						"astc-8x8-unorm-srgb",
						"astc-10x5-unorm",
						"astc-10x5-unorm-srgb",
						"astc-10x6-unorm",
						"astc-10x6-unorm-srgb",
						"astc-10x8-unorm",
						"astc-10x8-unorm-srgb",
						"astc-10x10-unorm",
						"astc-10x10-unorm-srgb",
						"astc-12x10-unorm",
						"astc-12x10-unorm-srgb",
						"astc-12x12-unorm",
						"astc-12x12-unorm-srgb"
					],
					TextureSampleType: [
						,
						,
						"float",
						"unfilterable-float",
						"depth",
						"sint",
						"uint"
					],
					TextureViewDimension: [
						,
						"1d",
						"2d",
						"2d-array",
						"cube",
						"cube-array",
						"3d"
					],
					ToneMappingMode: [
						,
						"standard",
						"extended"
					],
					VertexFormat: [
						,
						"uint8",
						"uint8x2",
						"uint8x4",
						"sint8",
						"sint8x2",
						"sint8x4",
						"unorm8",
						"unorm8x2",
						"unorm8x4",
						"snorm8",
						"snorm8x2",
						"snorm8x4",
						"uint16",
						"uint16x2",
						"uint16x4",
						"sint16",
						"sint16x2",
						"sint16x4",
						"unorm16",
						"unorm16x2",
						"unorm16x4",
						"snorm16",
						"snorm16x2",
						"snorm16x4",
						"float16",
						"float16x2",
						"float16x4",
						"float32",
						"float32x2",
						"float32x3",
						"float32x4",
						"uint32",
						"uint32x2",
						"uint32x3",
						"uint32x4",
						"sint32",
						"sint32x2",
						"sint32x3",
						"sint32x4",
						"unorm10-10-10-2",
						"unorm8x4-bgra",
						"snorm10-10-10-2"
					],
					VertexStepMode: [
						,
						"vertex",
						"instance"
					],
					WGSLLanguageFeatureName: [
						,
						"readonly_and_readwrite_storage_textures",
						"packed_4x8_integer_dot_product",
						"unrestricted_pointer_parameters",
						"pointer_composite_access",
						"uniform_buffer_standard_layout",
						"subgroup_id",
						"texture_and_sampler_let",
						"subgroup_uniformity",
						"texture_formats_tier1",
						"linear_indexing",
						"immediate_address_space",
						"buffer_view",
						"swizzle_assignment",
						"fragment_depth"
					]
				};
				var _emscripten_webgpu_get_device = () => {
					if (WebGPU.preinitializedDeviceId === void 0) {
						WebGPU.preinitializedDeviceId = WebGPU.importJsDevice(Module["preinitializedWebGPUDevice"]);
						_wgpuDeviceAddRef(WebGPU.preinitializedDeviceId);
					}
					_wgpuDeviceAddRef(WebGPU.preinitializedDeviceId);
					return WebGPU.preinitializedDeviceId;
				};
				var _emwgpuBufferDestroy = (bufferPtr) => {
					var buffer = WebGPU.getJsObject(bufferPtr);
					var onUnmap = WebGPU.Internals.bufferOnUnmaps[bufferPtr];
					if (onUnmap) {
						for (var i = 0; i < onUnmap.length; ++i) onUnmap[i]();
						delete WebGPU.Internals.bufferOnUnmaps[bufferPtr];
					}
					buffer.destroy();
				};
				var _emwgpuBufferGetMappedRange = (bufferPtr, offset, size) => {
					var buffer = WebGPU.getJsObject(bufferPtr);
					if (size == -1) size = void 0;
					var mapped;
					try {
						mapped = buffer.getMappedRange(offset, size);
					} catch (ex) {
						return 0;
					}
					var data = _memalign(16, mapped.byteLength);
					HEAPU8.fill(0, data, mapped.byteLength);
					WebGPU.Internals.bufferOnUnmaps[bufferPtr].push(() => {
						new Uint8Array(mapped).set(HEAPU8.subarray(data, data + mapped.byteLength));
						_free(data);
					});
					return data;
				};
				var _emwgpuBufferUnmap = (bufferPtr) => {
					var buffer = WebGPU.getJsObject(bufferPtr);
					var onUnmap = WebGPU.Internals.bufferOnUnmaps[bufferPtr];
					if (!onUnmap) return;
					for (var i = 0; i < onUnmap.length; ++i) onUnmap[i]();
					delete WebGPU.Internals.bufferOnUnmaps[bufferPtr];
					buffer.unmap();
				};
				var _emwgpuDelete = (ptr) => {
					delete WebGPU.Internals.jsObjects[ptr];
				};
				var _emwgpuDeviceCreateBuffer = (devicePtr, descriptor, bufferPtr) => {
					var mappedAtCreation = !!HEAPU32[descriptor + 32 >> 2];
					var desc = {
						"label": WebGPU.makeStringFromOptionalStringView(descriptor + 4),
						"usage": HEAPU32[descriptor + 16 >> 2],
						"size": readI53FromI64(descriptor + 24),
						"mappedAtCreation": mappedAtCreation
					};
					var device = WebGPU.getJsObject(devicePtr);
					var buffer;
					try {
						buffer = device.createBuffer(desc);
					} catch (ex) {
						return false;
					}
					WebGPU.Internals.jsObjectInsert(bufferPtr, buffer);
					if (mappedAtCreation) WebGPU.Internals.bufferOnUnmaps[bufferPtr] = [];
					return true;
				};
				var _emwgpuDeviceCreateComputePipelineAsync = function(devicePtr, futureId_low, futureId_high, descriptor, pipelinePtr) {
					var futureId = convertI32PairToI53Checked(futureId_low, futureId_high);
					var desc = WebGPU.makeComputePipelineDesc(descriptor);
					var device = WebGPU.getJsObject(devicePtr);
					WebGPU.Internals.futureInsert(futureId, device.createComputePipelineAsync(desc).then((pipeline) => {
						callUserCallback(() => {
							WebGPU.Internals.jsObjectInsert(pipelinePtr, pipeline);
							_emwgpuOnCreateComputePipelineCompleted(futureId, 1, pipelinePtr, 0);
						});
					}, (pipelineError) => {
						callUserCallback(() => {
							var sp = stackSave();
							var messagePtr = stringToUTF8OnStack(pipelineError.message);
							var status = pipelineError.reason === "validation" ? 3 : pipelineError.reason === "internal" ? 4 : 0;
							_emwgpuOnCreateComputePipelineCompleted(futureId, status, pipelinePtr, messagePtr);
							stackRestore(sp);
						});
					}));
				};
				var _emwgpuDeviceCreateRenderPipelineAsync = function(devicePtr, futureId_low, futureId_high, descriptor, pipelinePtr) {
					var futureId = convertI32PairToI53Checked(futureId_low, futureId_high);
					var desc = WebGPU.makeRenderPipelineDesc(descriptor);
					var device = WebGPU.getJsObject(devicePtr);
					WebGPU.Internals.futureInsert(futureId, device.createRenderPipelineAsync(desc).then((pipeline) => {
						callUserCallback(() => {
							WebGPU.Internals.jsObjectInsert(pipelinePtr, pipeline);
							_emwgpuOnCreateRenderPipelineCompleted(futureId, 1, pipelinePtr, 0);
						});
					}, (pipelineError) => {
						callUserCallback(() => {
							var sp = stackSave();
							var messagePtr = stringToUTF8OnStack(pipelineError.message);
							var status = pipelineError.reason === "validation" ? 3 : pipelineError.reason === "internal" ? 4 : 0;
							_emwgpuOnCreateRenderPipelineCompleted(futureId, status, pipelinePtr, messagePtr);
							stackRestore(sp);
						});
					}));
				};
				var _emwgpuDeviceCreateShaderModule = (devicePtr, descriptor, shaderModulePtr) => {
					var nextInChainPtr = HEAPU32[descriptor >> 2];
					var sType = HEAP32[nextInChainPtr + 4 >> 2];
					var desc = {
						"label": WebGPU.makeStringFromOptionalStringView(descriptor + 4),
						"code": ""
					};
					switch (sType) {
						case 2: desc["code"] = WebGPU.makeStringFromStringView(nextInChainPtr + 8);
					}
					var device = WebGPU.getJsObject(devicePtr);
					WebGPU.Internals.jsObjectInsert(shaderModulePtr, device.createShaderModule(desc));
				};
				var _emwgpuDeviceDestroy = (devicePtr) => {
					const device = WebGPU.getJsObject(devicePtr);
					device.onuncapturederror = null;
					device.destroy();
				};
				var _emwgpuWaitAny = (futurePtr, futureCount, timeoutMSPtr) => {
					abort("TODO: Implement asyncify-free WaitAny for timeout=0");
				};
				var ENV = {};
				var getExecutableName = () => thisProgram;
				var getEnvStrings = () => {
					if (!getEnvStrings.strings) {
						var env = {
							"USER": "web_user",
							"LOGNAME": "web_user",
							"PATH": "/",
							"PWD": "/",
							"HOME": "/home/web_user",
							"LANG": (globalThis.navigator?.language ?? "C").replace("-", "_") + ".UTF-8",
							"_": getExecutableName()
						};
						for (var x in ENV) if (ENV[x] === void 0) delete env[x];
						else env[x] = ENV[x];
						var strings = [];
						for (var x in env) strings.push(`${x}=${env[x]}`);
						getEnvStrings.strings = strings;
					}
					return getEnvStrings.strings;
				};
				var _environ_get = (__environ, environ_buf) => {
					var bufSize = 0;
					var envp = 0;
					for (var string of getEnvStrings()) {
						var ptr = environ_buf + bufSize;
						HEAPU32[__environ + envp >> 2] = ptr;
						bufSize += stringToUTF8(string, ptr, 1e400) + 1;
						envp += 4;
					}
					return 0;
				};
				var _environ_sizes_get = (penviron_count, penviron_buf_size) => {
					var strings = getEnvStrings();
					HEAPU32[penviron_count >> 2] = strings.length;
					var bufSize = 0;
					for (var string of strings) bufSize += lengthBytesUTF8(string) + 1;
					HEAPU32[penviron_buf_size >> 2] = bufSize;
					return 0;
				};
				function _fd_close(fd) {
					try {
						var stream = SYSCALLS.getStreamFromFD(fd);
						FS.close(stream);
						return 0;
					} catch (e) {
						if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
						return e.errno;
					}
				}
				/** @param {number=} offset */ var doReadv = (stream, iov, iovcnt, offset) => {
					var ret = 0;
					for (var i = 0; i < iovcnt; i++) {
						var ptr = HEAPU32[iov >> 2];
						var len = HEAPU32[iov + 4 >> 2];
						iov += 8;
						try {
							var curr = FS.read(stream, HEAP8, ptr, len, offset);
						} catch (e) {
							if (ret > 0 && e instanceof FS.ErrnoError && (e.errno == 6 || e.errno == 6)) break;
							throw e;
						}
						if (curr < 0) return -1;
						ret += curr;
						if (curr < len) break;
						if (typeof offset != "undefined") offset += curr;
					}
					return ret;
				};
				function _fd_pread(fd, iov, iovcnt, offset_low, offset_high, pnum) {
					var offset = convertI32PairToI53Checked(offset_low, offset_high);
					try {
						if (isNaN(offset)) return 22;
						var num = doReadv(SYSCALLS.getStreamFromFD(fd), iov, iovcnt, offset);
						HEAPU32[pnum >> 2] = num;
						return 0;
					} catch (e) {
						if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
						return e.errno;
					}
				}
				function _fd_read(fd, iov, iovcnt, pnum) {
					try {
						var num = doReadv(SYSCALLS.getStreamFromFD(fd), iov, iovcnt);
						HEAPU32[pnum >> 2] = num;
						return 0;
					} catch (e) {
						if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
						return e.errno;
					}
				}
				function _fd_seek(fd, offset_low, offset_high, whence, newOffset) {
					var offset = convertI32PairToI53Checked(offset_low, offset_high);
					try {
						if (isNaN(offset)) return 22;
						var stream = SYSCALLS.getStreamFromFD(fd);
						FS.llseek(stream, offset, whence);
						tempI64 = [stream.position >>> 0, (tempDouble = stream.position, +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)], HEAP32[newOffset >> 2] = tempI64[0], HEAP32[newOffset + 4 >> 2] = tempI64[1];
						if (stream.getdents && !offset && whence === 0) stream.getdents = null;
						return 0;
					} catch (e) {
						if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
						return e.errno;
					}
				}
				/** @param {number=} offset */ var doWritev = (stream, iov, iovcnt, offset) => {
					if (iovcnt == 1) return FS.write(stream, HEAP8, HEAPU32[iov >> 2], HEAPU32[iov + 4 >> 2], offset);
					var total = 0;
					for (var i = 0, p = iov; i < iovcnt; i++, p += 8) total += HEAPU32[p + 4 >> 2];
					var view = new Uint8Array(total);
					var voff = 0;
					for (var i = 0; i < iovcnt; i++, iov += 8) {
						var ptr = HEAPU32[iov >> 2];
						var len = HEAPU32[iov + 4 >> 2];
						view.set(HEAPU8.subarray(ptr, ptr + len), voff);
						voff += len;
					}
					return FS.write(stream, view, 0, total, offset);
				};
				function _fd_write(fd, iov, iovcnt, pnum) {
					try {
						var num = doWritev(SYSCALLS.getStreamFromFD(fd), iov, iovcnt);
						HEAPU32[pnum >> 2] = num;
						return 0;
					} catch (e) {
						if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
						return e.errno;
					}
				}
				var _emscripten_glActiveTexture = (x0) => GLctx.activeTexture(x0);
				var _glActiveTexture = _emscripten_glActiveTexture;
				var _emscripten_glAttachShader = (program, shader) => {
					GLctx.attachShader(GL.programs[program], GL.shaders[shader]);
				};
				var _glAttachShader = _emscripten_glAttachShader;
				var _emscripten_glBindAttribLocation = (program, index, name) => {
					GLctx.bindAttribLocation(GL.programs[program], index, UTF8ToString(name));
				};
				var _glBindAttribLocation = _emscripten_glBindAttribLocation;
				var _emscripten_glBindBuffer = (target, buffer) => {
					if (buffer && !GL.buffers[buffer]) {
						var b = GLctx.createBuffer();
						b.name = buffer;
						GL.buffers[buffer] = b;
					}
					if (target == 34962) GLctx.currentArrayBufferBinding = buffer;
					else if (target == 34963) GLctx.currentElementArrayBufferBinding = buffer;
					if (target == 35051) GLctx.currentPixelPackBufferBinding = buffer;
					else if (target == 35052) GLctx.currentPixelUnpackBufferBinding = buffer;
					GLctx.bindBuffer(target, GL.buffers[buffer]);
				};
				var _glBindBuffer = _emscripten_glBindBuffer;
				var _emscripten_glBindBufferBase = (target, index, buffer) => {
					GLctx.bindBufferBase(target, index, GL.buffers[buffer]);
				};
				var _glBindBufferBase = _emscripten_glBindBufferBase;
				var _emscripten_glBindFramebuffer = (target, framebuffer) => {
					GLctx.bindFramebuffer(target, GL.framebuffers[framebuffer]);
				};
				var _glBindFramebuffer = _emscripten_glBindFramebuffer;
				var _emscripten_glBindTexture = (target, texture) => {
					GLctx.bindTexture(target, GL.textures[texture]);
				};
				var _glBindTexture = _emscripten_glBindTexture;
				var _emscripten_glBindVertexArray = (vao) => {
					GLctx.bindVertexArray(GL.vaos[vao]);
					var ibo = GLctx.getParameter(34965);
					GLctx.currentElementArrayBufferBinding = ibo ? ibo.name | 0 : 0;
				};
				var _glBindVertexArray = _emscripten_glBindVertexArray;
				var _emscripten_glBlendEquation = (x0) => GLctx.blendEquation(x0);
				var _glBlendEquation = _emscripten_glBlendEquation;
				var _emscripten_glBlendFunc = (x0, x1) => GLctx.blendFunc(x0, x1);
				var _glBlendFunc = _emscripten_glBlendFunc;
				var _emscripten_glBufferData = (target, size, data, usage) => {
					if (GL.currentContext.version >= 2) {
						if (data && size) GLctx.bufferData(target, HEAPU8, usage, data, size);
						else GLctx.bufferData(target, size, usage);
						return;
					}
					GLctx.bufferData(target, data ? HEAPU8.subarray(data, data + size) : size, usage);
				};
				var _glBufferData = _emscripten_glBufferData;
				var _emscripten_glClear = (x0) => GLctx.clear(x0);
				var _glClear = _emscripten_glClear;
				var _emscripten_glClearColor = (x0, x1, x2, x3) => GLctx.clearColor(x0, x1, x2, x3);
				var _glClearColor = _emscripten_glClearColor;
				var convertI32PairToI53 = (lo, hi) => (lo >>> 0) + hi * 4294967296;
				var _emscripten_glClientWaitSync = (sync, flags, timeout_low, timeout_high) => {
					var timeout = convertI32PairToI53(timeout_low, timeout_high);
					return GLctx.clientWaitSync(GL.syncs[sync], flags, timeout);
				};
				var _glClientWaitSync = _emscripten_glClientWaitSync;
				var _emscripten_glColorMask = (red, green, blue, alpha) => {
					GLctx.colorMask(!!red, !!green, !!blue, !!alpha);
				};
				var _glColorMask = _emscripten_glColorMask;
				var _emscripten_glCompileShader = (shader) => {
					GLctx.compileShader(GL.shaders[shader]);
				};
				var _glCompileShader = _emscripten_glCompileShader;
				var _emscripten_glCreateProgram = () => {
					var id = GL.getNewId(GL.programs);
					var program = GLctx.createProgram();
					program.name = id;
					program.maxUniformLength = program.maxAttributeLength = program.maxUniformBlockNameLength = 0;
					program.uniformIdCounter = 1;
					GL.programs[id] = program;
					return id;
				};
				var _glCreateProgram = _emscripten_glCreateProgram;
				var _emscripten_glCreateShader = (shaderType) => {
					var id = GL.getNewId(GL.shaders);
					GL.shaders[id] = GLctx.createShader(shaderType);
					return id;
				};
				var _glCreateShader = _emscripten_glCreateShader;
				var _emscripten_glDeleteBuffers = (n, buffers) => {
					for (var i = 0; i < n; i++) {
						var id = HEAP32[buffers + i * 4 >> 2];
						var buffer = GL.buffers[id];
						if (!buffer) continue;
						GLctx.deleteBuffer(buffer);
						buffer.name = 0;
						GL.buffers[id] = null;
						if (id == GLctx.currentArrayBufferBinding) GLctx.currentArrayBufferBinding = 0;
						if (id == GLctx.currentElementArrayBufferBinding) GLctx.currentElementArrayBufferBinding = 0;
						if (id == GLctx.currentPixelPackBufferBinding) GLctx.currentPixelPackBufferBinding = 0;
						if (id == GLctx.currentPixelUnpackBufferBinding) GLctx.currentPixelUnpackBufferBinding = 0;
					}
				};
				var _glDeleteBuffers = _emscripten_glDeleteBuffers;
				var _emscripten_glDeleteFramebuffers = (n, framebuffers) => {
					for (var i = 0; i < n; ++i) {
						var id = HEAP32[framebuffers + i * 4 >> 2];
						var framebuffer = GL.framebuffers[id];
						if (!framebuffer) continue;
						GLctx.deleteFramebuffer(framebuffer);
						framebuffer.name = 0;
						GL.framebuffers[id] = null;
					}
				};
				var _glDeleteFramebuffers = _emscripten_glDeleteFramebuffers;
				var _emscripten_glDeleteProgram = (id) => {
					if (!id) return;
					var program = GL.programs[id];
					if (!program) {
						GL.recordError(1281);
						return;
					}
					GLctx.deleteProgram(program);
					program.name = 0;
					GL.programs[id] = null;
				};
				var _glDeleteProgram = _emscripten_glDeleteProgram;
				var _emscripten_glDeleteShader = (id) => {
					if (!id) return;
					var shader = GL.shaders[id];
					if (!shader) {
						GL.recordError(1281);
						return;
					}
					GLctx.deleteShader(shader);
					GL.shaders[id] = null;
				};
				var _glDeleteShader = _emscripten_glDeleteShader;
				var _emscripten_glDeleteSync = (id) => {
					if (!id) return;
					var sync = GL.syncs[id];
					if (!sync) {
						GL.recordError(1281);
						return;
					}
					GLctx.deleteSync(sync);
					sync.name = 0;
					GL.syncs[id] = null;
				};
				var _glDeleteSync = _emscripten_glDeleteSync;
				var _emscripten_glDeleteTextures = (n, textures) => {
					for (var i = 0; i < n; i++) {
						var id = HEAP32[textures + i * 4 >> 2];
						var texture = GL.textures[id];
						if (!texture) continue;
						GLctx.deleteTexture(texture);
						texture.name = 0;
						GL.textures[id] = null;
					}
				};
				var _glDeleteTextures = _emscripten_glDeleteTextures;
				var _emscripten_glDeleteVertexArrays = (n, vaos) => {
					for (var i = 0; i < n; i++) {
						var id = HEAP32[vaos + i * 4 >> 2];
						GLctx.deleteVertexArray(GL.vaos[id]);
						GL.vaos[id] = null;
					}
				};
				var _glDeleteVertexArrays = _emscripten_glDeleteVertexArrays;
				var _emscripten_glDetachShader = (program, shader) => {
					GLctx.detachShader(GL.programs[program], GL.shaders[shader]);
				};
				var _glDetachShader = _emscripten_glDetachShader;
				var _emscripten_glDisable = (x0) => GLctx.disable(x0);
				var _glDisable = _emscripten_glDisable;
				var _emscripten_glDisableVertexAttribArray = (index) => {
					var cb = GL.currentContext.clientBuffers[index];
					cb.enabled = false;
					GLctx.disableVertexAttribArray(index);
				};
				var _glDisableVertexAttribArray = _emscripten_glDisableVertexAttribArray;
				var _emscripten_glDrawArrays = (mode, first, count) => {
					GL.preDrawHandleClientVertexAttribBindings(first + count);
					GLctx.drawArrays(mode, first, count);
					GL.postDrawHandleClientVertexAttribBindings();
				};
				var _glDrawArrays = _emscripten_glDrawArrays;
				var tempFixedLengthArray = [];
				var _emscripten_glDrawBuffers = (n, bufs) => {
					var bufArray = tempFixedLengthArray[n];
					for (var i = 0; i < n; i++) bufArray[i] = HEAP32[bufs + i * 4 >> 2];
					GLctx.drawBuffers(bufArray);
				};
				var _glDrawBuffers = _emscripten_glDrawBuffers;
				var _emscripten_glEnable = (x0) => GLctx.enable(x0);
				var _glEnable = _emscripten_glEnable;
				var _emscripten_glEnableVertexAttribArray = (index) => {
					var cb = GL.currentContext.clientBuffers[index];
					cb.enabled = true;
					GLctx.enableVertexAttribArray(index);
				};
				var _glEnableVertexAttribArray = _emscripten_glEnableVertexAttribArray;
				var _emscripten_glFenceSync = (condition, flags) => {
					var sync = GLctx.fenceSync(condition, flags);
					if (sync) {
						var id = GL.getNewId(GL.syncs);
						sync.name = id;
						GL.syncs[id] = sync;
						return id;
					}
					return 0;
				};
				var _glFenceSync = _emscripten_glFenceSync;
				var _emscripten_glFinish = () => GLctx.finish();
				var _glFinish = _emscripten_glFinish;
				var _emscripten_glFlush = () => GLctx.flush();
				var _glFlush = _emscripten_glFlush;
				var _emscripten_glFramebufferTexture2D = (target, attachment, textarget, texture, level) => {
					GLctx.framebufferTexture2D(target, attachment, textarget, GL.textures[texture], level);
				};
				var _glFramebufferTexture2D = _emscripten_glFramebufferTexture2D;
				var _emscripten_glFramebufferTextureLayer = (target, attachment, texture, level, layer) => {
					GLctx.framebufferTextureLayer(target, attachment, GL.textures[texture], level, layer);
				};
				var _glFramebufferTextureLayer = _emscripten_glFramebufferTextureLayer;
				var _emscripten_glGenBuffers = (n, buffers) => {
					GL.genObject(n, buffers, "createBuffer", GL.buffers);
				};
				var _glGenBuffers = _emscripten_glGenBuffers;
				var _emscripten_glGenFramebuffers = (n, ids) => {
					GL.genObject(n, ids, "createFramebuffer", GL.framebuffers);
				};
				var _glGenFramebuffers = _emscripten_glGenFramebuffers;
				var _emscripten_glGenTextures = (n, textures) => {
					GL.genObject(n, textures, "createTexture", GL.textures);
				};
				var _glGenTextures = _emscripten_glGenTextures;
				var _emscripten_glGenVertexArrays = (n, arrays) => {
					GL.genObject(n, arrays, "createVertexArray", GL.vaos);
				};
				var _glGenVertexArrays = _emscripten_glGenVertexArrays;
				var _emscripten_glGetAttribLocation = (program, name) => GLctx.getAttribLocation(GL.programs[program], UTF8ToString(name));
				var _glGetAttribLocation = _emscripten_glGetAttribLocation;
				var _emscripten_glGetError = () => {
					var error = GLctx.getError() || GL.lastError;
					GL.lastError = 0;
					return error;
				};
				var _glGetError = _emscripten_glGetError;
				var webglGetExtensions = () => {
					var exts = getEmscriptenSupportedExtensions(GLctx);
					exts = exts.concat(exts.map((e) => "GL_" + e));
					return exts;
				};
				var emscriptenWebGLGet = (name_, p, type) => {
					if (!p) {
						GL.recordError(1281);
						return;
					}
					var ret = void 0;
					switch (name_) {
						case 36346:
							ret = 1;
							break;
						case 36344:
							if (type != 0 && type != 1) GL.recordError(1280);
							return;
						case 34814:
						case 36345:
							ret = 0;
							break;
						case 34466:
							var formats = GLctx.getParameter(34467);
							ret = formats ? formats.length : 0;
							break;
						case 33309:
							if (GL.currentContext.version < 2) {
								GL.recordError(1282);
								return;
							}
							ret = webglGetExtensions().length;
							break;
						case 33307:
						case 33308:
							if (GL.currentContext.version < 2) {
								GL.recordError(1280);
								return;
							}
							ret = name_ == 33307 ? 3 : 0;
					}
					if (ret === void 0) {
						var result = GLctx.getParameter(name_);
						switch (typeof result) {
							case "number":
								ret = result;
								break;
							case "boolean":
								ret = result ? 1 : 0;
								break;
							case "string":
								GL.recordError(1280);
								return;
							case "object":
								if (result === null) switch (name_) {
									case 34964:
									case 35725:
									case 34965:
									case 36006:
									case 36007:
									case 32873:
									case 34229:
									case 36662:
									case 36663:
									case 35053:
									case 35055:
									case 36010:
									case 35097:
									case 35869:
									case 32874:
									case 36389:
									case 35983:
									case 35368:
									case 34068:
										ret = 0;
										break;
									default:
										GL.recordError(1280);
										return;
								}
								else if (result instanceof Float32Array || result instanceof Uint32Array || result instanceof Int32Array || result instanceof Array) {
									for (var i = 0; i < result.length; ++i) switch (type) {
										case 0:
											HEAP32[p + i * 4 >> 2] = result[i];
											break;
										case 2:
											HEAPF32[p + i * 4 >> 2] = result[i];
											break;
										case 4: HEAP8[p + i] = result[i] ? 1 : 0;
									}
									return;
								} else try {
									ret = result.name | 0;
								} catch (e) {
									GL.recordError(1280);
									err(`GL_INVALID_ENUM in glGet${type}v: Unknown object returned from WebGL getParameter(${name_})! (error: ${e})`);
									return;
								}
								break;
							default:
								GL.recordError(1280);
								err(`GL_INVALID_ENUM in glGet${type}v: Native code calling glGet${type}v(${name_}) and it returns ${result} of type ${typeof result}!`);
								return;
						}
					}
					switch (type) {
						case 1:
							writeI53ToI64(p, ret);
							break;
						case 0:
							HEAP32[p >> 2] = ret;
							break;
						case 2:
							HEAPF32[p >> 2] = ret;
							break;
						case 4: HEAP8[p] = ret ? 1 : 0;
					}
				};
				var _emscripten_glGetFloatv = (name_, p) => emscriptenWebGLGet(name_, p, 2);
				var _glGetFloatv = _emscripten_glGetFloatv;
				var _emscripten_glGetIntegerv = (name_, p) => emscriptenWebGLGet(name_, p, 0);
				var _glGetIntegerv = _emscripten_glGetIntegerv;
				var _emscripten_glGetProgramiv = (program, pname, p) => {
					if (!p) {
						GL.recordError(1281);
						return;
					}
					if (program >= GL.counter) {
						GL.recordError(1281);
						return;
					}
					program = GL.programs[program];
					if (pname == 35716) {
						var log = GLctx.getProgramInfoLog(program);
						if (log === null) log = "(unknown error)";
						HEAP32[p >> 2] = log.length + 1;
					} else if (pname == 35719) {
						if (!program.maxUniformLength) {
							var numActiveUniforms = GLctx.getProgramParameter(program, 35718);
							for (var i = 0; i < numActiveUniforms; ++i) program.maxUniformLength = Math.max(program.maxUniformLength, GLctx.getActiveUniform(program, i).name.length + 1);
						}
						HEAP32[p >> 2] = program.maxUniformLength;
					} else if (pname == 35722) {
						if (!program.maxAttributeLength) {
							var numActiveAttributes = GLctx.getProgramParameter(program, 35721);
							for (var i = 0; i < numActiveAttributes; ++i) program.maxAttributeLength = Math.max(program.maxAttributeLength, GLctx.getActiveAttrib(program, i).name.length + 1);
						}
						HEAP32[p >> 2] = program.maxAttributeLength;
					} else if (pname == 35381) {
						if (!program.maxUniformBlockNameLength) {
							var numActiveUniformBlocks = GLctx.getProgramParameter(program, 35382);
							for (var i = 0; i < numActiveUniformBlocks; ++i) program.maxUniformBlockNameLength = Math.max(program.maxUniformBlockNameLength, GLctx.getActiveUniformBlockName(program, i).length + 1);
						}
						HEAP32[p >> 2] = program.maxUniformBlockNameLength;
					} else HEAP32[p >> 2] = GLctx.getProgramParameter(program, pname);
				};
				var _glGetProgramiv = _emscripten_glGetProgramiv;
				var _emscripten_glGetShaderInfoLog = (shader, maxLength, length, infoLog) => {
					var log = GLctx.getShaderInfoLog(GL.shaders[shader]);
					if (log === null) log = "(unknown error)";
					var numBytesWrittenExclNull = maxLength > 0 && infoLog ? stringToUTF8(log, infoLog, maxLength) : 0;
					if (length) HEAP32[length >> 2] = numBytesWrittenExclNull;
				};
				var _glGetShaderInfoLog = _emscripten_glGetShaderInfoLog;
				var _emscripten_glGetShaderiv = (shader, pname, p) => {
					if (!p) {
						GL.recordError(1281);
						return;
					}
					if (pname == 35716) {
						var log = GLctx.getShaderInfoLog(GL.shaders[shader]);
						if (log === null) log = "(unknown error)";
						var logLength = log ? log.length + 1 : 0;
						HEAP32[p >> 2] = logLength;
					} else if (pname == 35720) {
						var source = GLctx.getShaderSource(GL.shaders[shader]);
						var sourceLength = source ? source.length + 1 : 0;
						HEAP32[p >> 2] = sourceLength;
					} else HEAP32[p >> 2] = GLctx.getShaderParameter(GL.shaders[shader], pname);
				};
				var _glGetShaderiv = _emscripten_glGetShaderiv;
				var _emscripten_glGetString = (name_) => {
					var ret = GL.stringCache[name_];
					if (!ret) {
						switch (name_) {
							case 7939:
								ret = stringToNewUTF8(webglGetExtensions().join(" "));
								break;
							case 7936:
							case 7937:
							case 37445:
							case 37446:
								var s = GLctx.getParameter(name_);
								if (!s) GL.recordError(1280);
								ret = s ? stringToNewUTF8(s) : 0;
								break;
							case 7938:
								var webGLVersion = GLctx.getParameter(7938);
								var glVersion = `OpenGL ES 2.0 (${webGLVersion})`;
								if (GL.currentContext.version >= 2) glVersion = `OpenGL ES 3.0 (${webGLVersion})`;
								ret = stringToNewUTF8(glVersion);
								break;
							case 35724:
								var glslVersion = GLctx.getParameter(35724);
								var ver_num = glslVersion.match(/^WebGL GLSL ES ([0-9]\.[0-9][0-9]?)(?:$| .*)/);
								if (ver_num !== null) {
									if (ver_num[1].length == 3) ver_num[1] = ver_num[1] + "0";
									glslVersion = `OpenGL ES GLSL ES ${ver_num[1]} (${glslVersion})`;
								}
								ret = stringToNewUTF8(glslVersion);
								break;
							default: GL.recordError(1280);
						}
						GL.stringCache[name_] = ret;
					}
					return ret;
				};
				var _glGetString = _emscripten_glGetString;
				var _emscripten_glGetUniformBlockIndex = (program, uniformBlockName) => GLctx.getUniformBlockIndex(GL.programs[program], UTF8ToString(uniformBlockName));
				var _glGetUniformBlockIndex = _emscripten_glGetUniformBlockIndex;
				/** @suppress {checkTypes} */ var jstoi_q = (str) => parseInt(str);
				/** @noinline */ var webglGetLeftBracePos = (name) => name.slice(-1) == "]" && name.lastIndexOf("[");
				var webglPrepareUniformLocationsBeforeFirstUse = (program) => {
					var uniformLocsById = program.uniformLocsById, uniformSizeAndIdsByName = program.uniformSizeAndIdsByName, i, j;
					if (!uniformLocsById) {
						program.uniformLocsById = uniformLocsById = {};
						program.uniformArrayNamesById = {};
						var numActiveUniforms = GLctx.getProgramParameter(program, 35718);
						for (i = 0; i < numActiveUniforms; ++i) {
							var u = GLctx.getActiveUniform(program, i);
							var nm = u.name;
							var sz = u.size;
							var lb = webglGetLeftBracePos(nm);
							var arrayName = lb > 0 ? nm.slice(0, lb) : nm;
							var id = program.uniformIdCounter;
							program.uniformIdCounter += sz;
							uniformSizeAndIdsByName[arrayName] = [sz, id];
							for (j = 0; j < sz; ++j) {
								uniformLocsById[id] = j;
								program.uniformArrayNamesById[id++] = arrayName;
							}
						}
					}
				};
				var _emscripten_glGetUniformLocation = (program, name) => {
					name = UTF8ToString(name);
					if (program = GL.programs[program]) {
						webglPrepareUniformLocationsBeforeFirstUse(program);
						var uniformLocsById = program.uniformLocsById;
						var arrayIndex = 0;
						var uniformBaseName = name;
						var leftBrace = webglGetLeftBracePos(name);
						if (leftBrace > 0) {
							arrayIndex = jstoi_q(name.slice(leftBrace + 1)) >>> 0;
							uniformBaseName = name.slice(0, leftBrace);
						}
						var sizeAndId = program.uniformSizeAndIdsByName[uniformBaseName];
						if (sizeAndId && arrayIndex < sizeAndId[0]) {
							arrayIndex += sizeAndId[1];
							if (uniformLocsById[arrayIndex] = uniformLocsById[arrayIndex] || GLctx.getUniformLocation(program, name)) return arrayIndex;
						}
					} else GL.recordError(1281);
					return -1;
				};
				var _glGetUniformLocation = _emscripten_glGetUniformLocation;
				var _emscripten_glLineWidth = (x0) => GLctx.lineWidth(x0);
				var _glLineWidth = _emscripten_glLineWidth;
				var _emscripten_glLinkProgram = (program) => {
					program = GL.programs[program];
					GLctx.linkProgram(program);
					program.uniformLocsById = 0;
					program.uniformSizeAndIdsByName = {};
				};
				var _glLinkProgram = _emscripten_glLinkProgram;
				var _emscripten_glPixelStorei = (pname, param) => {
					if (pname == 3317) GL.unpackAlignment = param;
					else if (pname == 3314) GL.unpackRowLength = param;
					GLctx.pixelStorei(pname, param);
				};
				var _glPixelStorei = _emscripten_glPixelStorei;
				var computeUnpackAlignedImageSize = (width, height, sizePerPixel) => {
					function roundedToNextMultipleOf(x, y) {
						return x + y - 1 & -y;
					}
					return height * roundedToNextMultipleOf((GL.unpackRowLength || width) * sizePerPixel, GL.unpackAlignment);
				};
				var colorChannelsInGlTextureFormat = (format) => {
					return {
						5: 3,
						6: 4,
						8: 2,
						29502: 3,
						29504: 4,
						26917: 2,
						26918: 2,
						29846: 3,
						29847: 4
					}[format - 6402] || 1;
				};
				var heapObjectForWebGLType = (type) => {
					type -= 5120;
					if (type == 0) return HEAP8;
					if (type == 1) return HEAPU8;
					if (type == 2) return HEAP16;
					if (type == 4) return HEAP32;
					if (type == 6) return HEAPF32;
					if (type == 5 || type == 28922 || type == 28520 || type == 30779 || type == 30782) return HEAPU32;
					return HEAPU16;
				};
				var toTypedArrayIndex = (pointer, heap) => pointer >>> 31 - Math.clz32(heap.BYTES_PER_ELEMENT);
				var emscriptenWebGLGetTexPixelData = (type, format, width, height, pixels) => {
					var heap = heapObjectForWebGLType(type);
					var bytes = computeUnpackAlignedImageSize(width, height, colorChannelsInGlTextureFormat(format) * heap.BYTES_PER_ELEMENT);
					return heap.subarray(toTypedArrayIndex(pixels, heap), toTypedArrayIndex(pixels + bytes, heap));
				};
				var _emscripten_glReadPixels = (x, y, width, height, format, type, pixels) => {
					if (GL.currentContext.version >= 2) {
						if (GLctx.currentPixelPackBufferBinding) {
							GLctx.readPixels(x, y, width, height, format, type, pixels);
							return;
						}
						var heap = heapObjectForWebGLType(type);
						var target = toTypedArrayIndex(pixels, heap);
						GLctx.readPixels(x, y, width, height, format, type, heap, target);
						return;
					}
					var pixelData = emscriptenWebGLGetTexPixelData(type, format, width, height, pixels);
					if (!pixelData) {
						GL.recordError(1280);
						return;
					}
					GLctx.readPixels(x, y, width, height, format, type, pixelData);
				};
				var _glReadPixels = _emscripten_glReadPixels;
				var _emscripten_glShaderSource = (shader, count, string, length) => {
					var source = GL.getSource(shader, count, string, length);
					GLctx.shaderSource(GL.shaders[shader], source);
				};
				var _glShaderSource = _emscripten_glShaderSource;
				var _emscripten_glTexImage2D = (target, level, internalFormat, width, height, border, format, type, pixels) => {
					if (GL.currentContext.version >= 2) {
						if (GLctx.currentPixelUnpackBufferBinding) {
							GLctx.texImage2D(target, level, internalFormat, width, height, border, format, type, pixels);
							return;
						}
						if (pixels) {
							var heap = heapObjectForWebGLType(type);
							var index = toTypedArrayIndex(pixels, heap);
							GLctx.texImage2D(target, level, internalFormat, width, height, border, format, type, heap, index);
							return;
						}
					}
					var pixelData = pixels ? emscriptenWebGLGetTexPixelData(type, format, width, height, pixels) : null;
					GLctx.texImage2D(target, level, internalFormat, width, height, border, format, type, pixelData);
				};
				var _glTexImage2D = _emscripten_glTexImage2D;
				var _emscripten_glTexParameterf = (x0, x1, x2) => GLctx.texParameterf(x0, x1, x2);
				var _glTexParameterf = _emscripten_glTexParameterf;
				var _emscripten_glTexParameterfv = (target, pname, params) => {
					var param = HEAPF32[params >> 2];
					GLctx.texParameterf(target, pname, param);
				};
				var _glTexParameterfv = _emscripten_glTexParameterfv;
				var _emscripten_glTexParameteri = (x0, x1, x2) => GLctx.texParameteri(x0, x1, x2);
				var _glTexParameteri = _emscripten_glTexParameteri;
				var _emscripten_glTexStorage2D = (x0, x1, x2, x3, x4) => GLctx.texStorage2D(x0, x1, x2, x3, x4);
				var _glTexStorage2D = _emscripten_glTexStorage2D;
				var _emscripten_glTexStorage3D = (x0, x1, x2, x3, x4, x5) => GLctx.texStorage3D(x0, x1, x2, x3, x4, x5);
				var _glTexStorage3D = _emscripten_glTexStorage3D;
				var _emscripten_glTexSubImage2D = (target, level, xoffset, yoffset, width, height, format, type, pixels) => {
					if (GL.currentContext.version >= 2) {
						if (GLctx.currentPixelUnpackBufferBinding) {
							GLctx.texSubImage2D(target, level, xoffset, yoffset, width, height, format, type, pixels);
							return;
						}
						if (pixels) {
							var heap = heapObjectForWebGLType(type);
							GLctx.texSubImage2D(target, level, xoffset, yoffset, width, height, format, type, heap, toTypedArrayIndex(pixels, heap));
							return;
						}
					}
					var pixelData = pixels ? emscriptenWebGLGetTexPixelData(type, format, width, height, pixels) : null;
					GLctx.texSubImage2D(target, level, xoffset, yoffset, width, height, format, type, pixelData);
				};
				var _glTexSubImage2D = _emscripten_glTexSubImage2D;
				var _emscripten_glTexSubImage3D = (target, level, xoffset, yoffset, zoffset, width, height, depth, format, type, pixels) => {
					if (GLctx.currentPixelUnpackBufferBinding) GLctx.texSubImage3D(target, level, xoffset, yoffset, zoffset, width, height, depth, format, type, pixels);
					else if (pixels) {
						var heap = heapObjectForWebGLType(type);
						GLctx.texSubImage3D(target, level, xoffset, yoffset, zoffset, width, height, depth, format, type, heap, toTypedArrayIndex(pixels, heap));
					} else GLctx.texSubImage3D(target, level, xoffset, yoffset, zoffset, width, height, depth, format, type, null);
				};
				var _glTexSubImage3D = _emscripten_glTexSubImage3D;
				var webglGetProgramUniformLocation = (program, location) => {
					if (program) {
						var webglLoc = program.uniformLocsById[location];
						if (typeof webglLoc == "number") program.uniformLocsById[location] = webglLoc = GLctx.getUniformLocation(program, program.uniformArrayNamesById[location] + (webglLoc > 0 ? `[${webglLoc}]` : ""));
						return webglLoc;
					} else GL.recordError(1282);
				};
				var webglGetUniformLocation = (location) => webglGetProgramUniformLocation(GLctx.currentProgram, location);
				var _emscripten_glUniform1f = (location, v0) => {
					GLctx.uniform1f(webglGetUniformLocation(location), v0);
				};
				var _glUniform1f = _emscripten_glUniform1f;
				var miniTempWebGLFloatBuffers = [];
				var _emscripten_glUniform1fv = (location, count, value) => {
					if (GL.currentContext.version >= 2) {
						count && GLctx.uniform1fv(webglGetUniformLocation(location), HEAPF32, value >> 2, count);
						return;
					}
					if (count <= 288) {
						var view = miniTempWebGLFloatBuffers[count];
						for (var i = 0; i < count; ++i) view[i] = HEAPF32[value + 4 * i >> 2];
					} else var view = HEAPF32.subarray(value >> 2, value + count * 4 >> 2);
					GLctx.uniform1fv(webglGetUniformLocation(location), view);
				};
				var _glUniform1fv = _emscripten_glUniform1fv;
				var _emscripten_glUniform1i = (location, v0) => {
					GLctx.uniform1i(webglGetUniformLocation(location), v0);
				};
				var _glUniform1i = _emscripten_glUniform1i;
				var _emscripten_glUniform2f = (location, v0, v1) => {
					GLctx.uniform2f(webglGetUniformLocation(location), v0, v1);
				};
				var _glUniform2f = _emscripten_glUniform2f;
				var _emscripten_glUniform2fv = (location, count, value) => {
					if (GL.currentContext.version >= 2) {
						count && GLctx.uniform2fv(webglGetUniformLocation(location), HEAPF32, value >> 2, count * 2);
						return;
					}
					if (count <= 144) {
						count *= 2;
						var view = miniTempWebGLFloatBuffers[count];
						for (var i = 0; i < count; i += 2) {
							view[i] = HEAPF32[value + 4 * i >> 2];
							view[i + 1] = HEAPF32[value + (4 * i + 4) >> 2];
						}
					} else var view = HEAPF32.subarray(value >> 2, value + count * 8 >> 2);
					GLctx.uniform2fv(webglGetUniformLocation(location), view);
				};
				var _glUniform2fv = _emscripten_glUniform2fv;
				var _emscripten_glUniform3f = (location, v0, v1, v2) => {
					GLctx.uniform3f(webglGetUniformLocation(location), v0, v1, v2);
				};
				var _glUniform3f = _emscripten_glUniform3f;
				var _emscripten_glUniform4f = (location, v0, v1, v2, v3) => {
					GLctx.uniform4f(webglGetUniformLocation(location), v0, v1, v2, v3);
				};
				var _glUniform4f = _emscripten_glUniform4f;
				var _emscripten_glUniform4fv = (location, count, value) => {
					if (GL.currentContext.version >= 2) {
						count && GLctx.uniform4fv(webglGetUniformLocation(location), HEAPF32, value >> 2, count * 4);
						return;
					}
					if (count <= 72) {
						var view = miniTempWebGLFloatBuffers[4 * count];
						var heap = HEAPF32;
						value = value >> 2;
						count *= 4;
						for (var i = 0; i < count; i += 4) {
							var dst = value + i;
							view[i] = heap[dst];
							view[i + 1] = heap[dst + 1];
							view[i + 2] = heap[dst + 2];
							view[i + 3] = heap[dst + 3];
						}
					} else var view = HEAPF32.subarray(value >> 2, value + count * 16 >> 2);
					GLctx.uniform4fv(webglGetUniformLocation(location), view);
				};
				var _glUniform4fv = _emscripten_glUniform4fv;
				var miniTempWebGLIntBuffers = [];
				var _emscripten_glUniform4iv = (location, count, value) => {
					if (GL.currentContext.version >= 2) {
						count && GLctx.uniform4iv(webglGetUniformLocation(location), HEAP32, value >> 2, count * 4);
						return;
					}
					if (count <= 72) {
						count *= 4;
						var view = miniTempWebGLIntBuffers[count];
						for (var i = 0; i < count; i += 4) {
							view[i] = HEAP32[value + 4 * i >> 2];
							view[i + 1] = HEAP32[value + (4 * i + 4) >> 2];
							view[i + 2] = HEAP32[value + (4 * i + 8) >> 2];
							view[i + 3] = HEAP32[value + (4 * i + 12) >> 2];
						}
					} else var view = HEAP32.subarray(value >> 2, value + count * 16 >> 2);
					GLctx.uniform4iv(webglGetUniformLocation(location), view);
				};
				var _glUniform4iv = _emscripten_glUniform4iv;
				var _emscripten_glUniformBlockBinding = (program, uniformBlockIndex, uniformBlockBinding) => {
					program = GL.programs[program];
					GLctx.uniformBlockBinding(program, uniformBlockIndex, uniformBlockBinding);
				};
				var _glUniformBlockBinding = _emscripten_glUniformBlockBinding;
				var _emscripten_glUniformMatrix2fv = (location, count, transpose, value) => {
					if (GL.currentContext.version >= 2) {
						count && GLctx.uniformMatrix2fv(webglGetUniformLocation(location), !!transpose, HEAPF32, value >> 2, count * 4);
						return;
					}
					if (count <= 72) {
						count *= 4;
						var view = miniTempWebGLFloatBuffers[count];
						for (var i = 0; i < count; i += 4) {
							view[i] = HEAPF32[value + 4 * i >> 2];
							view[i + 1] = HEAPF32[value + (4 * i + 4) >> 2];
							view[i + 2] = HEAPF32[value + (4 * i + 8) >> 2];
							view[i + 3] = HEAPF32[value + (4 * i + 12) >> 2];
						}
					} else var view = HEAPF32.subarray(value >> 2, value + count * 16 >> 2);
					GLctx.uniformMatrix2fv(webglGetUniformLocation(location), !!transpose, view);
				};
				var _glUniformMatrix2fv = _emscripten_glUniformMatrix2fv;
				var _emscripten_glUniformMatrix3fv = (location, count, transpose, value) => {
					if (GL.currentContext.version >= 2) {
						count && GLctx.uniformMatrix3fv(webglGetUniformLocation(location), !!transpose, HEAPF32, value >> 2, count * 9);
						return;
					}
					if (count <= 32) {
						count *= 9;
						var view = miniTempWebGLFloatBuffers[count];
						for (var i = 0; i < count; i += 9) {
							view[i] = HEAPF32[value + 4 * i >> 2];
							view[i + 1] = HEAPF32[value + (4 * i + 4) >> 2];
							view[i + 2] = HEAPF32[value + (4 * i + 8) >> 2];
							view[i + 3] = HEAPF32[value + (4 * i + 12) >> 2];
							view[i + 4] = HEAPF32[value + (4 * i + 16) >> 2];
							view[i + 5] = HEAPF32[value + (4 * i + 20) >> 2];
							view[i + 6] = HEAPF32[value + (4 * i + 24) >> 2];
							view[i + 7] = HEAPF32[value + (4 * i + 28) >> 2];
							view[i + 8] = HEAPF32[value + (4 * i + 32) >> 2];
						}
					} else var view = HEAPF32.subarray(value >> 2, value + count * 36 >> 2);
					GLctx.uniformMatrix3fv(webglGetUniformLocation(location), !!transpose, view);
				};
				var _glUniformMatrix3fv = _emscripten_glUniformMatrix3fv;
				var _emscripten_glUniformMatrix4fv = (location, count, transpose, value) => {
					if (GL.currentContext.version >= 2) {
						count && GLctx.uniformMatrix4fv(webglGetUniformLocation(location), !!transpose, HEAPF32, value >> 2, count * 16);
						return;
					}
					if (count <= 18) {
						var view = miniTempWebGLFloatBuffers[16 * count];
						var heap = HEAPF32;
						value = value >> 2;
						count *= 16;
						for (var i = 0; i < count; i += 16) {
							var dst = value + i;
							view[i] = heap[dst];
							view[i + 1] = heap[dst + 1];
							view[i + 2] = heap[dst + 2];
							view[i + 3] = heap[dst + 3];
							view[i + 4] = heap[dst + 4];
							view[i + 5] = heap[dst + 5];
							view[i + 6] = heap[dst + 6];
							view[i + 7] = heap[dst + 7];
							view[i + 8] = heap[dst + 8];
							view[i + 9] = heap[dst + 9];
							view[i + 10] = heap[dst + 10];
							view[i + 11] = heap[dst + 11];
							view[i + 12] = heap[dst + 12];
							view[i + 13] = heap[dst + 13];
							view[i + 14] = heap[dst + 14];
							view[i + 15] = heap[dst + 15];
						}
					} else var view = HEAPF32.subarray(value >> 2, value + count * 64 >> 2);
					GLctx.uniformMatrix4fv(webglGetUniformLocation(location), !!transpose, view);
				};
				var _glUniformMatrix4fv = _emscripten_glUniformMatrix4fv;
				var _emscripten_glUseProgram = (program) => {
					program = GL.programs[program];
					GLctx.useProgram(program);
					GLctx.currentProgram = program;
				};
				var _glUseProgram = _emscripten_glUseProgram;
				var _emscripten_glVertexAttribPointer = (index, size, type, normalized, stride, ptr) => {
					var cb = GL.currentContext.clientBuffers[index];
					if (!GLctx.currentArrayBufferBinding) {
						cb.size = size;
						cb.type = type;
						cb.normalized = normalized;
						cb.stride = stride;
						cb.ptr = ptr;
						cb.clientside = true;
						cb.vertexAttribPointerAdaptor = function(index, size, type, normalized, stride, ptr) {
							this.vertexAttribPointer(index, size, type, normalized, stride, ptr);
						};
						return;
					}
					cb.clientside = false;
					GLctx.vertexAttribPointer(index, size, type, !!normalized, stride, ptr);
				};
				var _glVertexAttribPointer = _emscripten_glVertexAttribPointer;
				var _emscripten_glViewport = (x0, x1, x2, x3) => GLctx.viewport(x0, x1, x2, x3);
				var _glViewport = _emscripten_glViewport;
				function _mediapipe_find_canvas_event_target(canvasSelector) {
					let target = findCanvasEventTarget(canvasSelector);
					if (Module && !target) target = Module.canvasWebGpu;
					return Emval.toHandle(target);
				}
				function _mediapipe_webgl_tex_image_drawable(drawableHandle) {
					const drawable = Emval.toValue(drawableHandle);
					GLctx.texImage2D(GLctx.TEXTURE_2D, 0, GLctx.RGBA, GLctx.RGBA, GLctx.UNSIGNED_BYTE, drawable);
				}
				var _random_get = (buffer, size) => randomFill(HEAPU8.subarray(buffer, buffer + size));
				var _wgpuCommandEncoderBeginComputePass = (encoderPtr, descriptor) => {
					var desc;
					if (descriptor) desc = {
						"label": WebGPU.makeStringFromOptionalStringView(descriptor + 4),
						"timestampWrites": WebGPU.makePassTimestampWrites(HEAPU32[descriptor + 12 >> 2])
					};
					var commandEncoder = WebGPU.getJsObject(encoderPtr);
					var ptr = _emwgpuCreateComputePassEncoder(0);
					WebGPU.Internals.jsObjectInsert(ptr, commandEncoder.beginComputePass(desc));
					return ptr;
				};
				var _wgpuCommandEncoderBeginRenderPass = (encoderPtr, descriptor) => {
					function makeColorAttachment(caPtr) {
						var viewPtr = HEAPU32[caPtr + 4 >> 2];
						if (viewPtr === 0) return;
						var depthSlice = HEAPU32[caPtr + 8 >> 2];
						if (depthSlice == 0xffffffff) depthSlice = void 0;
						return {
							"view": WebGPU.getJsObject(viewPtr),
							"depthSlice": depthSlice,
							"resolveTarget": WebGPU.getJsObject(HEAPU32[caPtr + 12 >> 2]),
							"clearValue": WebGPU.makeColor(caPtr + 24),
							"loadOp": WebGPU.LoadOp[HEAP32[caPtr + 16 >> 2]],
							"storeOp": WebGPU.StoreOp[HEAP32[caPtr + 20 >> 2]]
						};
					}
					function makeColorAttachments(count, caPtr) {
						var attachments = [];
						for (var i = 0; i < count; ++i) attachments.push(makeColorAttachment(caPtr + 56 * i));
						return attachments;
					}
					function makeDepthStencilAttachment(dsaPtr) {
						if (dsaPtr === 0) return void 0;
						return {
							"view": WebGPU.getJsObject(HEAPU32[dsaPtr + 4 >> 2]),
							"depthClearValue": HEAPF32[dsaPtr + 16 >> 2],
							"depthLoadOp": WebGPU.LoadOp[HEAP32[dsaPtr + 8 >> 2]],
							"depthStoreOp": WebGPU.StoreOp[HEAP32[dsaPtr + 12 >> 2]],
							"depthReadOnly": !!HEAPU32[dsaPtr + 20 >> 2],
							"stencilClearValue": HEAPU32[dsaPtr + 32 >> 2],
							"stencilLoadOp": WebGPU.LoadOp[HEAP32[dsaPtr + 24 >> 2]],
							"stencilStoreOp": WebGPU.StoreOp[HEAP32[dsaPtr + 28 >> 2]],
							"stencilReadOnly": !!HEAPU32[dsaPtr + 36 >> 2]
						};
					}
					function makeRenderPassDescriptor(descriptor) {
						var nextInChainPtr = HEAPU32[descriptor >> 2];
						var maxDrawCount = void 0;
						if (nextInChainPtr !== 0) {
							HEAP32[nextInChainPtr + 4 >> 2];
							maxDrawCount = readI53FromI64(nextInChainPtr + 8);
						}
						return {
							"label": WebGPU.makeStringFromOptionalStringView(descriptor + 4),
							"colorAttachments": makeColorAttachments(HEAPU32[descriptor + 12 >> 2], HEAPU32[descriptor + 16 >> 2]),
							"depthStencilAttachment": makeDepthStencilAttachment(HEAPU32[descriptor + 20 >> 2]),
							"occlusionQuerySet": WebGPU.getJsObject(HEAPU32[descriptor + 24 >> 2]),
							"timestampWrites": WebGPU.makePassTimestampWrites(HEAPU32[descriptor + 28 >> 2]),
							"maxDrawCount": maxDrawCount
						};
					}
					var desc = makeRenderPassDescriptor(descriptor);
					var commandEncoder = WebGPU.getJsObject(encoderPtr);
					var ptr = _emwgpuCreateRenderPassEncoder(0);
					WebGPU.Internals.jsObjectInsert(ptr, commandEncoder.beginRenderPass(desc));
					return ptr;
				};
				var _wgpuCommandEncoderCopyBufferToTexture = (encoderPtr, srcPtr, dstPtr, copySizePtr) => {
					var commandEncoder = WebGPU.getJsObject(encoderPtr);
					var copySize = WebGPU.makeExtent3D(copySizePtr);
					commandEncoder.copyBufferToTexture(WebGPU.makeTexelCopyBufferInfo(srcPtr), WebGPU.makeTexelCopyTextureInfo(dstPtr), copySize);
				};
				var _wgpuCommandEncoderCopyTextureToBuffer = (encoderPtr, srcPtr, dstPtr, copySizePtr) => {
					var commandEncoder = WebGPU.getJsObject(encoderPtr);
					var copySize = WebGPU.makeExtent3D(copySizePtr);
					commandEncoder.copyTextureToBuffer(WebGPU.makeTexelCopyTextureInfo(srcPtr), WebGPU.makeTexelCopyBufferInfo(dstPtr), copySize);
				};
				var _wgpuCommandEncoderCopyTextureToTexture = (encoderPtr, srcPtr, dstPtr, copySizePtr) => {
					var commandEncoder = WebGPU.getJsObject(encoderPtr);
					var copySize = WebGPU.makeExtent3D(copySizePtr);
					commandEncoder.copyTextureToTexture(WebGPU.makeTexelCopyTextureInfo(srcPtr), WebGPU.makeTexelCopyTextureInfo(dstPtr), copySize);
				};
				var _wgpuCommandEncoderFinish = (encoderPtr, descriptor) => {
					var commandEncoder = WebGPU.getJsObject(encoderPtr);
					var ptr = _emwgpuCreateCommandBuffer(0);
					WebGPU.Internals.jsObjectInsert(ptr, commandEncoder.finish());
					return ptr;
				};
				var _wgpuComputePassEncoderDispatchWorkgroups = (passPtr, x, y, z) => {
					WebGPU.getJsObject(passPtr).dispatchWorkgroups(x, y, z);
				};
				var _wgpuComputePassEncoderEnd = (passPtr) => {
					WebGPU.getJsObject(passPtr).end();
				};
				var _wgpuComputePassEncoderSetBindGroup = (passPtr, groupIndex, groupPtr, dynamicOffsetCount, dynamicOffsetsPtr) => {
					var pass = WebGPU.getJsObject(passPtr);
					var group = WebGPU.getJsObject(groupPtr);
					if (dynamicOffsetCount == 0) pass.setBindGroup(groupIndex, group);
					else pass.setBindGroup(groupIndex, group, HEAPU32, dynamicOffsetsPtr >> 2, dynamicOffsetCount);
				};
				var _wgpuComputePassEncoderSetPipeline = (passPtr, pipelinePtr) => {
					var pass = WebGPU.getJsObject(passPtr);
					var pipeline = WebGPU.getJsObject(pipelinePtr);
					pass.setPipeline(pipeline);
				};
				var _wgpuComputePipelineGetBindGroupLayout = (pipelinePtr, groupIndex) => {
					var pipeline = WebGPU.getJsObject(pipelinePtr);
					var ptr = _emwgpuCreateBindGroupLayout(0);
					WebGPU.Internals.jsObjectInsert(ptr, pipeline.getBindGroupLayout(groupIndex));
					return ptr;
				};
				var _wgpuDeviceCreateBindGroup = (devicePtr, descriptor) => {
					function makeEntry(entryPtr) {
						var bufferPtr = HEAPU32[entryPtr + 8 >> 2];
						var samplerPtr = HEAPU32[entryPtr + 32 >> 2];
						var textureViewPtr = HEAPU32[entryPtr + 36 >> 2];
						var externalTexturePtr = 0;
						WebGPU.iterateExtensions(entryPtr, { 14: (ptr) => {
							externalTexturePtr = HEAPU32[ptr + 8 >> 2];
						} });
						var resource;
						if (bufferPtr) {
							var size = readI53FromI64(entryPtr + 24);
							if (size == -1) size = void 0;
							resource = {
								"buffer": WebGPU.getJsObject(bufferPtr),
								"offset": readI53FromI64(entryPtr + 16),
								"size": size
							};
						} else resource = WebGPU.getJsObject(samplerPtr || textureViewPtr || externalTexturePtr);
						return {
							"binding": HEAPU32[entryPtr + 4 >> 2],
							"resource": resource
						};
					}
					function makeEntries(count, entriesPtrs) {
						var entries = [];
						for (var i = 0; i < count; ++i) entries.push(makeEntry(entriesPtrs + 40 * i));
						return entries;
					}
					var desc = {
						"label": WebGPU.makeStringFromOptionalStringView(descriptor + 4),
						"layout": WebGPU.getJsObject(HEAPU32[descriptor + 12 >> 2]),
						"entries": makeEntries(HEAPU32[descriptor + 16 >> 2], HEAPU32[descriptor + 20 >> 2])
					};
					var device = WebGPU.getJsObject(devicePtr);
					var ptr = _emwgpuCreateBindGroup(0);
					WebGPU.Internals.jsObjectInsert(ptr, device.createBindGroup(desc));
					return ptr;
				};
				var _wgpuDeviceCreateBindGroupLayout = (devicePtr, descriptor) => {
					function makeBufferEntry(substructPtr) {
						var typeInt = HEAPU32[substructPtr + 4 >> 2];
						if (!typeInt) return void 0;
						return {
							"type": WebGPU.BufferBindingType[typeInt],
							"hasDynamicOffset": !!HEAPU32[substructPtr + 8 >> 2],
							"minBindingSize": readI53FromI64(substructPtr + 16)
						};
					}
					function makeSamplerEntry(substructPtr) {
						var typeInt = HEAPU32[substructPtr + 4 >> 2];
						if (!typeInt) return void 0;
						return { "type": WebGPU.SamplerBindingType[typeInt] };
					}
					function makeTextureEntry(substructPtr) {
						var sampleTypeInt = HEAPU32[substructPtr + 4 >> 2];
						if (!sampleTypeInt) return void 0;
						return {
							"sampleType": WebGPU.TextureSampleType[sampleTypeInt],
							"viewDimension": WebGPU.TextureViewDimension[HEAP32[substructPtr + 8 >> 2]],
							"multisampled": !!HEAPU32[substructPtr + 12 >> 2]
						};
					}
					function makeStorageTextureEntry(substructPtr) {
						var accessInt = HEAPU32[substructPtr + 4 >> 2];
						if (!accessInt) return void 0;
						return {
							"access": WebGPU.StorageTextureAccess[accessInt],
							"format": WebGPU.TextureFormat[HEAP32[substructPtr + 8 >> 2]],
							"viewDimension": WebGPU.TextureViewDimension[HEAP32[substructPtr + 12 >> 2]]
						};
					}
					function makeEntry(entryPtr) {
						var entry = {
							"binding": HEAPU32[entryPtr + 4 >> 2],
							"visibility": HEAPU32[entryPtr + 8 >> 2],
							"buffer": makeBufferEntry(entryPtr + 24),
							"sampler": makeSamplerEntry(entryPtr + 48),
							"texture": makeTextureEntry(entryPtr + 56),
							"storageTexture": makeStorageTextureEntry(entryPtr + 72)
						};
						WebGPU.iterateExtensions(entryPtr, { 13: (ptr) => {
							entry["externalTexture"] = {};
						} });
						return entry;
					}
					function makeEntries(count, entriesPtrs) {
						var entries = [];
						for (var i = 0; i < count; ++i) entries.push(makeEntry(entriesPtrs + 88 * i));
						return entries;
					}
					var desc = {
						"label": WebGPU.makeStringFromOptionalStringView(descriptor + 4),
						"entries": makeEntries(HEAPU32[descriptor + 12 >> 2], HEAPU32[descriptor + 16 >> 2])
					};
					var device = WebGPU.getJsObject(devicePtr);
					var ptr = _emwgpuCreateBindGroupLayout(0);
					WebGPU.Internals.jsObjectInsert(ptr, device.createBindGroupLayout(desc));
					return ptr;
				};
				var _wgpuDeviceCreateCommandEncoder = (devicePtr, descriptor) => {
					var desc;
					if (descriptor) desc = { "label": WebGPU.makeStringFromOptionalStringView(descriptor + 4) };
					var device = WebGPU.getJsObject(devicePtr);
					var ptr = _emwgpuCreateCommandEncoder(0);
					WebGPU.Internals.jsObjectInsert(ptr, device.createCommandEncoder(desc));
					return ptr;
				};
				var _wgpuDeviceCreateComputePipeline = (devicePtr, descriptor) => {
					var desc = WebGPU.makeComputePipelineDesc(descriptor);
					var device = WebGPU.getJsObject(devicePtr);
					var ptr = _emwgpuCreateComputePipeline(0);
					WebGPU.Internals.jsObjectInsert(ptr, device.createComputePipeline(desc));
					return ptr;
				};
				var _wgpuDeviceCreatePipelineLayout = (devicePtr, descriptor) => {
					var bglCount = HEAPU32[descriptor + 12 >> 2];
					var bglPtr = HEAPU32[descriptor + 16 >> 2];
					var bgls = [];
					for (var i = 0; i < bglCount; ++i) bgls.push(WebGPU.getJsObject(HEAPU32[bglPtr + 4 * i >> 2]));
					var desc = {
						"label": WebGPU.makeStringFromOptionalStringView(descriptor + 4),
						"bindGroupLayouts": bgls,
						"immediateSize": HEAPU32[descriptor + 20 >> 2]
					};
					var device = WebGPU.getJsObject(devicePtr);
					var ptr = _emwgpuCreatePipelineLayout(0);
					WebGPU.Internals.jsObjectInsert(ptr, device.createPipelineLayout(desc));
					return ptr;
				};
				var _wgpuDeviceCreateRenderPipeline = (devicePtr, descriptor) => {
					var desc = WebGPU.makeRenderPipelineDesc(descriptor);
					var device = WebGPU.getJsObject(devicePtr);
					var ptr = _emwgpuCreateRenderPipeline(0);
					WebGPU.Internals.jsObjectInsert(ptr, device.createRenderPipeline(desc));
					return ptr;
				};
				var _wgpuDeviceCreateSampler = (devicePtr, descriptor) => {
					var desc;
					if (descriptor) desc = {
						"label": WebGPU.makeStringFromOptionalStringView(descriptor + 4),
						"addressModeU": WebGPU.AddressMode[HEAP32[descriptor + 12 >> 2]],
						"addressModeV": WebGPU.AddressMode[HEAP32[descriptor + 16 >> 2]],
						"addressModeW": WebGPU.AddressMode[HEAP32[descriptor + 20 >> 2]],
						"magFilter": WebGPU.FilterMode[HEAP32[descriptor + 24 >> 2]],
						"minFilter": WebGPU.FilterMode[HEAP32[descriptor + 28 >> 2]],
						"mipmapFilter": WebGPU.MipmapFilterMode[HEAP32[descriptor + 32 >> 2]],
						"lodMinClamp": HEAPF32[descriptor + 36 >> 2],
						"lodMaxClamp": HEAPF32[descriptor + 40 >> 2],
						"compare": WebGPU.CompareFunction[HEAP32[descriptor + 44 >> 2]],
						"maxAnisotropy": HEAPU16[descriptor + 48 >> 1]
					};
					var device = WebGPU.getJsObject(devicePtr);
					var ptr = _emwgpuCreateSampler(0);
					WebGPU.Internals.jsObjectInsert(ptr, device.createSampler(desc));
					return ptr;
				};
				var _wgpuDeviceCreateTexture = (devicePtr, descriptor) => {
					var nextInChainPtr = HEAPU32[descriptor >> 2];
					var textureBindingViewDimension;
					if (nextInChainPtr !== 0) {
						HEAP32[nextInChainPtr + 4 >> 2];
						var textureBindingViewDimensionDescriptor = nextInChainPtr;
						textureBindingViewDimension = WebGPU.TextureViewDimension[HEAP32[textureBindingViewDimensionDescriptor + 8 >> 2]];
					}
					var desc = {
						"label": WebGPU.makeStringFromOptionalStringView(descriptor + 4),
						"size": WebGPU.makeExtent3D(descriptor + 28),
						"mipLevelCount": HEAPU32[descriptor + 44 >> 2],
						"sampleCount": HEAPU32[descriptor + 48 >> 2],
						"dimension": WebGPU.TextureDimension[HEAP32[descriptor + 24 >> 2]],
						"format": WebGPU.TextureFormat[HEAP32[descriptor + 40 >> 2]],
						"usage": HEAPU32[descriptor + 16 >> 2],
						"textureBindingViewDimension": textureBindingViewDimension
					};
					var viewFormatCount = HEAPU32[descriptor + 52 >> 2];
					if (viewFormatCount) {
						var viewFormatsPtr = HEAPU32[descriptor + 56 >> 2];
						desc["viewFormats"] = Array.from(HEAP32.subarray(viewFormatsPtr >> 2, viewFormatsPtr + viewFormatCount * 4 >> 2), (format) => WebGPU.TextureFormat[format]);
					}
					var device = WebGPU.getJsObject(devicePtr);
					var ptr = _emwgpuCreateTexture(0);
					WebGPU.Internals.jsObjectInsert(ptr, device.createTexture(desc));
					return ptr;
				};
				var _wgpuQueueSubmit = (queuePtr, commandCount, commands) => {
					var queue = WebGPU.getJsObject(queuePtr);
					var cmds = Array.from(HEAP32.subarray(commands >> 2, commands + commandCount * 4 >> 2), (id) => WebGPU.getJsObject(id));
					queue.submit(cmds);
				};
				function _wgpuQueueWriteBuffer(queuePtr, bufferPtr, bufferOffset_low, bufferOffset_high, data, size) {
					var bufferOffset = convertI32PairToI53Checked(bufferOffset_low, bufferOffset_high);
					var queue = WebGPU.getJsObject(queuePtr);
					var buffer = WebGPU.getJsObject(bufferPtr);
					var subarray = HEAPU8.subarray(data, data + size);
					queue.writeBuffer(buffer, bufferOffset, subarray, 0, size);
				}
				var _wgpuQueueWriteTexture = (queuePtr, destinationPtr, data, dataSize, dataLayoutPtr, writeSizePtr) => {
					var queue = WebGPU.getJsObject(queuePtr);
					var destination = WebGPU.makeTexelCopyTextureInfo(destinationPtr);
					var dataLayout = WebGPU.makeTexelCopyBufferLayout(dataLayoutPtr);
					var writeSize = WebGPU.makeExtent3D(writeSizePtr);
					var subarray = HEAPU8.subarray(data, data + dataSize);
					queue.writeTexture(destination, subarray, dataLayout, writeSize);
				};
				var _wgpuRenderPassEncoderDraw = (passPtr, vertexCount, instanceCount, firstVertex, firstInstance) => {
					firstVertex >>>= 0;
					firstInstance >>>= 0;
					WebGPU.getJsObject(passPtr).draw(vertexCount, instanceCount, firstVertex, firstInstance);
				};
				var _wgpuRenderPassEncoderEnd = (encoderPtr) => {
					WebGPU.getJsObject(encoderPtr).end();
				};
				var _wgpuRenderPassEncoderSetBindGroup = (passPtr, groupIndex, groupPtr, dynamicOffsetCount, dynamicOffsetsPtr) => {
					var pass = WebGPU.getJsObject(passPtr);
					var group = WebGPU.getJsObject(groupPtr);
					if (dynamicOffsetCount == 0) pass.setBindGroup(groupIndex, group);
					else pass.setBindGroup(groupIndex, group, HEAPU32, dynamicOffsetsPtr >> 2, dynamicOffsetCount);
				};
				var _wgpuRenderPassEncoderSetPipeline = (passPtr, pipelinePtr) => {
					var pass = WebGPU.getJsObject(passPtr);
					var pipeline = WebGPU.getJsObject(pipelinePtr);
					pass.setPipeline(pipeline);
				};
				var _wgpuRenderPipelineGetBindGroupLayout = (pipelinePtr, groupIndex) => {
					var pipeline = WebGPU.getJsObject(pipelinePtr);
					var ptr = _emwgpuCreateBindGroupLayout(0);
					WebGPU.Internals.jsObjectInsert(ptr, pipeline.getBindGroupLayout(groupIndex));
					return ptr;
				};
				var _wgpuTextureCreateView = (texturePtr, descriptor) => {
					var desc;
					if (descriptor) {
						var swizzle;
						var nextInChainPtr = HEAPU32[descriptor >> 2];
						if (nextInChainPtr !== 0) {
							HEAP32[nextInChainPtr + 4 >> 2];
							var swizzlePtr = nextInChainPtr + 8;
							swizzle = `${WebGPU.ComponentSwizzle[HEAP32[swizzlePtr >> 2]] || "r"}${WebGPU.ComponentSwizzle[HEAP32[swizzlePtr + 4 >> 2]] || "g"}${WebGPU.ComponentSwizzle[HEAP32[swizzlePtr + 8 >> 2]] || "b"}${WebGPU.ComponentSwizzle[HEAP32[swizzlePtr + 12 >> 2]] || "a"}`;
						}
						var mipLevelCount = HEAPU32[descriptor + 24 >> 2];
						var arrayLayerCount = HEAPU32[descriptor + 32 >> 2];
						desc = {
							"label": WebGPU.makeStringFromOptionalStringView(descriptor + 4),
							"format": WebGPU.TextureFormat[HEAP32[descriptor + 12 >> 2]],
							"dimension": WebGPU.TextureViewDimension[HEAP32[descriptor + 16 >> 2]],
							"baseMipLevel": HEAPU32[descriptor + 20 >> 2],
							"mipLevelCount": mipLevelCount === 0xffffffff ? void 0 : mipLevelCount,
							"baseArrayLayer": HEAPU32[descriptor + 28 >> 2],
							"arrayLayerCount": arrayLayerCount === 0xffffffff ? void 0 : arrayLayerCount,
							"aspect": WebGPU.TextureAspect[HEAP32[descriptor + 36 >> 2]],
							"usage": HEAPU32[descriptor + 40 >> 2],
							"swizzle": swizzle
						};
					}
					var texture = WebGPU.getJsObject(texturePtr);
					var ptr = _emwgpuCreateTextureView(0);
					WebGPU.Internals.jsObjectInsert(ptr, texture.createView(desc));
					return ptr;
				};
				var _wgpuTextureDestroy = (texturePtr) => {
					WebGPU.getJsObject(texturePtr).destroy();
				};
				var _wgpuTextureGetFormat = (texturePtr) => {
					var texture = WebGPU.getJsObject(texturePtr);
					return WebGPU.TextureFormat.indexOf(texture.format);
				};
				var getCFunc = (ident) => {
					return Module["_" + ident];
				};
				var writeArrayToMemory = (array, buffer) => {
					HEAP8.set(array, buffer);
				};
				/**
				* @param {string|null=} returnType
				* @param {Array=} argTypes
				* @param {Array=} args
				* @param {Object=} opts
				*/ var ccall = (ident, returnType, argTypes, args, opts) => {
					var toC = {
						"string": (str) => {
							var ret = 0;
							if (str !== null && str !== void 0 && str !== 0) ret = stringToUTF8OnStack(str);
							return ret;
						},
						"array": (arr) => {
							var ret = stackAlloc(arr.length);
							writeArrayToMemory(arr, ret);
							return ret;
						}
					};
					function convertReturnValue(ret) {
						if (returnType === "string") return UTF8ToString(ret);
						if (returnType === "boolean") return Boolean(ret);
						return ret;
					}
					var func = getCFunc(ident);
					var cArgs = [];
					var stack = 0;
					if (args) for (var i = 0; i < args.length; i++) {
						var converter = toC[argTypes[i]];
						if (converter) {
							if (!stack) stack = stackSave();
							cArgs[i] = converter(args[i]);
						} else cArgs[i] = args[i];
					}
					var ret = func(...cArgs);
					function onDone(ret) {
						if (stack) stackRestore(stack);
						return convertReturnValue(ret);
					}
					ret = onDone(ret);
					return ret;
				};
				var FS_createPath = (...args) => FS.createPath(...args);
				var FS_unlink = (...args) => FS.unlink(...args);
				var FS_createLazyFile = (...args) => FS.createLazyFile(...args);
				var FS_createDevice = (...args) => FS.createDevice(...args);
				safeSetTimeout.pending = /* @__PURE__ */ new Map();
				safeSetTimeout.nextId = 1;
				FS.createPreloadedFile = FS_createPreloadedFile;
				FS.preloadFile = FS_preloadFile;
				FS.staticInit();
				registerPreMainLoop(() => GL.newRenderingFrameStarted());
				for (let i = 0; i < 32; ++i) tempFixedLengthArray.push(new Array(i));
				var miniTempWebGLFloatBuffersStorage = /* @__PURE__ */ new Float32Array(288);
				for (var i = 0; i <= 288; ++i) miniTempWebGLFloatBuffers[i] = miniTempWebGLFloatBuffersStorage.subarray(0, i);
				var miniTempWebGLIntBuffersStorage = /* @__PURE__ */ new Int32Array(288);
				for (var i = 0; i <= 288; ++i) miniTempWebGLIntBuffers[i] = miniTempWebGLIntBuffersStorage.subarray(0, i);
				if (Module["noExitRuntime"]) noExitRuntime = Module["noExitRuntime"];
				if (Module["print"]) out = Module["print"];
				if (Module["printErr"]) err = Module["printErr"];
				if (Module["arguments"]) Module["arguments"];
				if (Module["thisProgram"]) thisProgram = Module["thisProgram"];
				var preInit = Module["preInit"];
				if (preInit) {
					if (typeof preInit == "function") Module["preInit"] = preInit = [preInit];
					while (preInit.length > 0) preInit.shift()();
				}
				Module["addRunDependency"] = addRunDependency;
				Module["removeRunDependency"] = removeRunDependency;
				Module["ccall"] = ccall;
				Module["stringToNewUTF8"] = stringToNewUTF8;
				Module["FS_preloadFile"] = FS_preloadFile;
				Module["FS_unlink"] = FS_unlink;
				Module["FS_createPath"] = FS_createPath;
				Module["FS_createDevice"] = FS_createDevice;
				Module["FS_createDataFile"] = FS_createDataFile;
				Module["FS_createLazyFile"] = FS_createLazyFile;
				var ASM_CONSTS = {
					1747444: ($0) => {
						const context = Emval.toValue($0).getContext("webgpu");
						return WebGPU.importJsTexture(context.getCurrentTexture());
					},
					1747587: ($0, $1, $2, $3, $4) => {
						const drawable = Emval.toValue($0);
						const device = WebGPU.getJsObject($1);
						const texture = WebGPU.getJsObject($2);
						const width = $3;
						const height = $4;
						device.queue.copyExternalImageToTexture({ source: drawable }, { texture }, [width, height]);
					},
					1747846: ($0, $1, $2, $3) => {
						const sourceExtTex = Emval.toValue($0);
						const device = WebGPU.getJsObject($1);
						const sampler = WebGPU.getJsObject($2);
						const bgLayout = WebGPU.getJsObject($3);
						const bindGroup = device.createBindGroup({
							layout: bgLayout,
							entries: [{
								binding: 0,
								resource: sampler
							}, {
								binding: 1,
								resource: sourceExtTex
							}]
						});
						return WebGPU.importJsBindGroup(bindGroup);
					},
					1748216: ($0, $1) => {
						const input = Emval.toValue($0);
						const output = Emval.toValue($1);
						output.getContext("2d").drawImage(input, 0, 0, output.width, output.height);
					},
					1748381: ($0, $1) => {
						const inputArray = Emval.toValue($0);
						const output = Emval.toValue($1);
						const ctx = output.getContext("2d");
						const image_data = new ImageData(inputArray, output.width, output.height);
						ctx.putImageData(image_data, 0, 0);
					},
					1748605: ($0, $1) => {
						const input = Emval.toValue($0);
						const outputArray = Emval.toValue($1);
						const data = input.getContext("2d").getImageData(0, 0, input.width, input.height);
						outputArray.set(data.data);
					},
					1748809: () => typeof HTMLCanvasElement !== "undefined",
					1748864: () => !!Module["preinitializedWebGPUDevice"],
					1748915: () => {
						specialHTMLTargets["#canvas"] = Module.canvas;
					}
				};
				function BeginGlQueryTiming(calc_name, num_repetitions) {
					const gl = Module.canvas.getContext("webgl2");
					const query = gl.createQuery();
					Module.WEBGL_SHADER_CALC_METRICS = Module.WEBGL_SHADER_CALC_METRICS || {};
					Module.WEBGL_SHADER_CALC_METRICS[UTF8ToString(calc_name)] = {
						query,
						repetitions: num_repetitions
					};
					Module.WEBGL_QUERY_TIMER_EXT = Module.WEBGL_QUERY_TIMER_EXT || gl.getExtension("EXT_disjoint_timer_query_webgl2");
					gl.beginQuery(Module.WEBGL_QUERY_TIMER_EXT.TIME_ELAPSED_EXT, query);
				}
				function EndGlQueryTiming(calc_name) {
					Module.canvas.getContext("webgl2").endQuery(Module.WEBGL_QUERY_TIMER_EXT.TIME_ELAPSED_EXT, Module.WEBGL_SHADER_CALC_METRICS[UTF8ToString(calc_name)].query);
				}
				function JsWrapImageConverter() {
					if (!Module._imageConverter) Module._imageConverter = (binaryPtr, binarySize, width, height, numChannels, makeDeepCopy, outputType) => {
						return {
							data: new outputType(makeDeepCopy ? Module.HEAPU8.slice(binaryPtr, binaryPtr + binarySize).buffer : Module.HEAPU8.buffer, binaryPtr, width * height * numChannels),
							width,
							height
						};
					};
				}
				function JsOnUint8ArrayImageListener(output_stream_name, binary_ptr, binary_size, width, height, num_channels, make_deep_copy, timestamp_ms) {
					const image = Module._imageConverter(binary_ptr, binary_size, width, height, num_channels, make_deep_copy, Uint8Array);
					Module._wrapSimpleListenerOutput(output_stream_name, image, timestamp_ms);
				}
				function JsOnFloat32ArrayImageListener(output_stream_name, binary_ptr, binary_size, width, height, num_channels, make_deep_copy, timestamp_ms) {
					const image = Module._imageConverter(binary_ptr, binary_size, width, height, num_channels, make_deep_copy, Float32Array);
					Module._wrapSimpleListenerOutput(output_stream_name, image, timestamp_ms);
				}
				function JsOnWebGLTextureListener(output_stream_name, name, width, height, timestamp_ms) {
					Module._wrapSimpleListenerOutput(output_stream_name, {
						data: GL.textures[name],
						width,
						height
					}, timestamp_ms);
				}
				function JsOnUint8ArrayImageVectorListener(output_stream_name, binary_ptr, binary_size, width, height, num_channels, make_deep_copy, timestamp_ms) {
					const image = Module._imageConverter(binary_ptr, binary_size, width, height, num_channels, make_deep_copy, Uint8Array);
					Module._wrapSimpleListenerOutput(output_stream_name, image, false, timestamp_ms);
				}
				function JsOnFloat32ArrayImageVectorListener(output_stream_name, binary_ptr, binary_size, width, height, num_channels, make_deep_copy, timestamp_ms) {
					const image = Module._imageConverter(binary_ptr, binary_size, width, height, num_channels, make_deep_copy, Float32Array);
					Module._wrapSimpleListenerOutput(output_stream_name, image, false, timestamp_ms);
				}
				function JsOnWebGLTextureVectorListener(output_stream_name, name, width, height, timestamp_ms) {
					Module._wrapSimpleListenerOutput(output_stream_name, {
						data: GL.textures[name],
						width,
						height
					}, false, timestamp_ms);
				}
				function JsWrapLoggingHelpers() {
					if (!Module["_decodeBase64"]) Module["_decodeBase64"] = function(encoded_key_ptr) {
						const encodedStr = UTF8ToString(encoded_key_ptr);
						return atob(encodedStr);
					};
				}
				function JsOnEmptyPacketListener(output_stream_name, timestamp) {
					Module._wrapEmptyPacketListenerOutput(output_stream_name, timestamp);
				}
				function JsOnVectorFinishedListener(output_stream_name, timestamp) {
					Module._wrapSimpleListenerOutput(output_stream_name, void 0, true, timestamp);
				}
				function JsOnSimpleListenerBool(output_stream_name, out_data, timestamp) {
					Module._wrapSimpleListenerOutput(output_stream_name, out_data, timestamp);
				}
				function JsOnVectorListenerBool(output_stream_name, out_data, timestamp) {
					Module._wrapSimpleListenerOutput(output_stream_name, out_data, false, timestamp);
				}
				function JsOnSimpleListenerInt(output_stream_name, out_data, timestamp) {
					Module._wrapSimpleListenerOutput(output_stream_name, out_data, timestamp);
				}
				function JsOnVectorListenerInt(output_stream_name, out_data, timestamp) {
					Module._wrapSimpleListenerOutput(output_stream_name, out_data, false, timestamp);
				}
				function JsOnSimpleListenerUint(output_stream_name, out_data, timestamp) {
					Module._wrapSimpleListenerOutput(output_stream_name, out_data, timestamp);
				}
				function JsOnVectorListenerUint(output_stream_name, out_data, timestamp) {
					Module._wrapSimpleListenerOutput(output_stream_name, out_data, false, timestamp);
				}
				function JsOnSimpleListenerDouble(output_stream_name, out_data, timestamp) {
					Module._wrapSimpleListenerOutput(output_stream_name, out_data, timestamp);
				}
				function JsOnVectorListenerDouble(output_stream_name, out_data, timestamp) {
					Module._wrapSimpleListenerOutput(output_stream_name, out_data, false, timestamp);
				}
				function JsOnSimpleListenerFloat(output_stream_name, out_data, timestamp) {
					Module._wrapSimpleListenerOutput(output_stream_name, out_data, timestamp);
				}
				function JsOnVectorListenerFloat(output_stream_name, out_data, timestamp) {
					Module._wrapSimpleListenerOutput(output_stream_name, out_data, false, timestamp);
				}
				function JsOnSimpleListenerString(output_stream_name, out_data, timestamp) {
					Module._wrapSimpleListenerOutput(output_stream_name, UTF8ToString(out_data), timestamp);
				}
				function JsOnVectorListenerString(output_stream_name, out_data, timestamp) {
					Module._wrapSimpleListenerOutput(output_stream_name, UTF8ToString(out_data), false, timestamp);
				}
				function JsOnVectorListenerProto(output_stream_name, proto_ptr, proto_size, make_deep_copy, timestamp) {
					const newProtoArray = make_deep_copy ? Module.HEAPU8.slice(proto_ptr, proto_ptr + proto_size) : new Uint8Array(Module.HEAPU8.buffer, proto_ptr, proto_size);
					Module._wrapSimpleListenerOutput(output_stream_name, newProtoArray, false, timestamp);
				}
				function JsWrapSimpleListeners() {
					if (!Module._wrapSimpleListenerOutput) Module._wrapSimpleListenerOutput = (outputStreamName, ...args) => {
						if (Module.simpleListeners) {
							const streamName = UTF8ToString(outputStreamName);
							if (Module.simpleListeners[streamName]) Module.simpleListeners[streamName](...args);
						}
					};
					if (!Module._wrapEmptyPacketListenerOutput) Module._wrapEmptyPacketListenerOutput = (outputStreamName, timestamp) => {
						if (Module.emptyPacketListeners) {
							const streamName = UTF8ToString(outputStreamName);
							if (Module.emptyPacketListeners[streamName]) Module.emptyPacketListeners[streamName](timestamp);
						}
					};
				}
				function JsOnSimpleListenerBinaryArray(output_stream_name, binary_ptr, binary_size, make_deep_copy, timestamp) {
					const newProtoArray = make_deep_copy ? Module.HEAPU8.slice(binary_ptr, binary_ptr + binary_size) : new Uint8Array(Module.HEAPU8.buffer, binary_ptr, binary_size);
					Module._wrapSimpleListenerOutput(output_stream_name, newProtoArray, timestamp);
				}
				function mediapipe_import_external_texture(device_handle, source_handle) {
					const device = WebGPU.getJsObject(device_handle);
					const source = Emval.toValue(source_handle);
					const externalTexture = device.importExternalTexture({ source });
					return Emval.toHandle(externalTexture);
				}
				function mediapipe_create_utility_canvas2d() {
					let canvas;
					if (typeof HTMLCanvasElement !== "undefined") {
						canvas = document.createElement("canvas");
						canvas.style.display = "none";
					} else canvas = new OffscreenCanvas(0, 0);
					return Emval.toHandle(canvas);
				}
				function GetAdapterArchitecture() {
					const device = Module["preinitializedWebGPUDevice"];
					return stringToNewUTF8(device.adapterInfo ? device.adapterInfo.architecture : "Unknown");
				}
				function GetAdapterDescription() {
					const device = Module["preinitializedWebGPUDevice"];
					return stringToNewUTF8(device.adapterInfo ? device.adapterInfo.description : "Unknown");
				}
				function GetAdapterDeviceName() {
					const device = Module["preinitializedWebGPUDevice"];
					return stringToNewUTF8(device.adapterInfo ? device.adapterInfo.device : "Unknown");
				}
				function GetAdapterVendor() {
					const device = Module["preinitializedWebGPUDevice"];
					return stringToNewUTF8(device.adapterInfo ? device.adapterInfo.vendor : "Unknown");
				}
				function __asyncjs__mediapipe_map_buffer_jspi(buffer_handle, data) {
					return Asyncify.handleAsync(async () => {
						const buffer = WebGPU.getJsObject(buffer_handle);
						if ("mapSync" in buffer) buffer.mapSync(GPUMapMode.READ);
						else await buffer.mapAsync(GPUMapMode.READ);
						const mapped = buffer.getMappedRange();
						HEAPU8.set(new Uint8Array(mapped), data);
						buffer.unmap();
					});
				}
				function hardware_concurrency() {
					var concurrency = 1;
					try {
						concurrency = self.navigator.hardwareConcurrency;
					} catch (e) {}
					return concurrency;
				}
				function UseBottomLeftGpuOrigin() {
					return Module && Module.gpuOriginForWebTexturesIsBottomLeft;
				}
				function custom_emscripten_dbgn(str, len) {
					if (typeof dbg !== "undefined") dbg(UTF8ToString(str, len));
					else {
						if (typeof custom_dbg === "undefined") {}
						(self.custom_dbg ?? console.warn)(UTF8ToString(str, len));
					}
				}
				function JsWrapErrorListenerInternal(code, message) {
					if (Module.errorListener) {
						const stringMessage = UTF8ToString(message);
						Module.errorListener(code, stringMessage);
					}
				}
				var _free, _malloc, _wgpuDeviceAddRef, ___getTypeName, _emwgpuCreateBindGroup, _emwgpuCreateBindGroupLayout, _emwgpuCreateCommandBuffer, _emwgpuCreateCommandEncoder, _emwgpuCreateComputePassEncoder, _emwgpuCreateComputePipeline, _emwgpuCreateExternalTexture, _emwgpuCreatePipelineLayout, _emwgpuCreateQuerySet, _emwgpuCreateRenderBundle, _emwgpuCreateRenderBundleEncoder, _emwgpuCreateRenderPassEncoder, _emwgpuCreateRenderPipeline, _emwgpuCreateSampler, _emwgpuCreateSurface, _emwgpuCreateTexture, _emwgpuCreateTextureView, _emwgpuCreateAdapter, _emwgpuImportBuffer, _emwgpuCreateDevice, _emwgpuCreateQueue, _emwgpuCreateShaderModule, _emwgpuOnCreateComputePipelineCompleted, _emwgpuOnCreateRenderPipelineCompleted, _emscripten_builtin_memalign, _memalign, __emscripten_tempret_set, __emscripten_stack_restore, __emscripten_stack_alloc, _emscripten_stack_get_current, wasmMemory, wasmTable;
				function assignWasmExports(wasmExports) {
					_free = Module["_free"] = wasmExports["ee"];
					_malloc = Module["_malloc"] = wasmExports["fe"];
					Module["_interactive_segmenter_create"] = wasmExports["ge"];
					Module["_interactive_segmenter_set_image"] = wasmExports["he"];
					Module["_interactive_segmenter_segment"] = wasmExports["ie"];
					Module["_interactive_segmenter_close"] = wasmExports["je"];
					_wgpuDeviceAddRef = wasmExports["ke"];
					Module["_addBoundTextureAsImageToStream"] = wasmExports["le"];
					Module["_attachImageListener"] = wasmExports["me"];
					Module["_attachImageVectorListener"] = wasmExports["ne"];
					Module["_mediapipeLoggerGetEncodedApiKey"] = wasmExports["oe"];
					Module["_registerModelResourcesGraphService"] = wasmExports["pe"];
					Module["_bindTextureToStream"] = wasmExports["qe"];
					Module["_addBoundTextureToStream"] = wasmExports["re"];
					Module["_addDoubleToInputStream"] = wasmExports["se"];
					Module["_addFloatToInputStream"] = wasmExports["te"];
					Module["_addBoolToInputStream"] = wasmExports["ue"];
					Module["_addIntToInputStream"] = wasmExports["ve"];
					Module["_addUintToInputStream"] = wasmExports["we"];
					Module["_addStringToInputStream"] = wasmExports["xe"];
					Module["_addRawDataSpanToInputStream"] = wasmExports["ye"];
					Module["_allocateBoolVector"] = wasmExports["ze"];
					Module["_allocateFloatVector"] = wasmExports["Ae"];
					Module["_allocateDoubleVector"] = wasmExports["Be"];
					Module["_allocateIntVector"] = wasmExports["Ce"];
					Module["_allocateUintVector"] = wasmExports["De"];
					Module["_allocateStringVector"] = wasmExports["Ee"];
					Module["_addBoolVectorEntry"] = wasmExports["Fe"];
					Module["_addFloatVectorEntry"] = wasmExports["Ge"];
					Module["_addDoubleVectorEntry"] = wasmExports["He"];
					Module["_addIntVectorEntry"] = wasmExports["Ie"];
					Module["_addUintVectorEntry"] = wasmExports["Je"];
					Module["_addStringVectorEntry"] = wasmExports["Ke"];
					Module["_addBoolVectorToInputStream"] = wasmExports["Le"];
					Module["_addFloatVectorToInputStream"] = wasmExports["Me"];
					Module["_addDoubleVectorToInputStream"] = wasmExports["Ne"];
					Module["_addIntVectorToInputStream"] = wasmExports["Oe"];
					Module["_addUintVectorToInputStream"] = wasmExports["Pe"];
					Module["_addStringVectorToInputStream"] = wasmExports["Qe"];
					Module["_addFlatHashMapToInputStream"] = wasmExports["Re"];
					Module["_addProtoToInputStream"] = wasmExports["Se"];
					Module["_addEmptyPacketToInputStream"] = wasmExports["Te"];
					Module["_addBoolToInputSidePacket"] = wasmExports["Ue"];
					Module["_addDoubleToInputSidePacket"] = wasmExports["Ve"];
					Module["_addFloatToInputSidePacket"] = wasmExports["We"];
					Module["_addIntToInputSidePacket"] = wasmExports["Xe"];
					Module["_addUintToInputSidePacket"] = wasmExports["Ye"];
					Module["_addStringToInputSidePacket"] = wasmExports["Ze"];
					Module["_addRawDataSpanToInputSidePacket"] = wasmExports["_e"];
					Module["_addProtoToInputSidePacket"] = wasmExports["$e"];
					Module["_addBoolVectorToInputSidePacket"] = wasmExports["af"];
					Module["_addDoubleVectorToInputSidePacket"] = wasmExports["bf"];
					Module["_addFloatVectorToInputSidePacket"] = wasmExports["cf"];
					Module["_addIntVectorToInputSidePacket"] = wasmExports["df"];
					Module["_addUintVectorToInputSidePacket"] = wasmExports["ef"];
					Module["_addStringVectorToInputSidePacket"] = wasmExports["ff"];
					Module["_attachBoolListener"] = wasmExports["gf"];
					Module["_attachBoolVectorListener"] = wasmExports["hf"];
					Module["_attachDoubleListener"] = wasmExports["jf"];
					Module["_attachDoubleVectorListener"] = wasmExports["kf"];
					Module["_attachFloatListener"] = wasmExports["lf"];
					Module["_attachFloatVectorListener"] = wasmExports["mf"];
					Module["_attachIntListener"] = wasmExports["nf"];
					Module["_attachIntVectorListener"] = wasmExports["of"];
					Module["_attachUintListener"] = wasmExports["pf"];
					Module["_attachUintVectorListener"] = wasmExports["qf"];
					Module["_attachStringListener"] = wasmExports["rf"];
					Module["_attachStringVectorListener"] = wasmExports["sf"];
					Module["_attachProtoListener"] = wasmExports["tf"];
					Module["_attachProtoVectorListener"] = wasmExports["uf"];
					Module["_getGraphConfig"] = wasmExports["vf"];
					___getTypeName = wasmExports["wf"];
					_emwgpuCreateBindGroup = wasmExports["xf"];
					_emwgpuCreateBindGroupLayout = wasmExports["yf"];
					_emwgpuCreateCommandBuffer = wasmExports["zf"];
					_emwgpuCreateCommandEncoder = wasmExports["Af"];
					_emwgpuCreateComputePassEncoder = wasmExports["Bf"];
					_emwgpuCreateComputePipeline = wasmExports["Cf"];
					_emwgpuCreateExternalTexture = wasmExports["Df"];
					_emwgpuCreatePipelineLayout = wasmExports["Ef"];
					_emwgpuCreateQuerySet = wasmExports["Ff"];
					_emwgpuCreateRenderBundle = wasmExports["Gf"];
					_emwgpuCreateRenderBundleEncoder = wasmExports["Hf"];
					_emwgpuCreateRenderPassEncoder = wasmExports["If"];
					_emwgpuCreateRenderPipeline = wasmExports["Jf"];
					_emwgpuCreateSampler = wasmExports["Kf"];
					_emwgpuCreateSurface = wasmExports["Lf"];
					_emwgpuCreateTexture = wasmExports["Mf"];
					_emwgpuCreateTextureView = wasmExports["Nf"];
					_emwgpuCreateAdapter = wasmExports["Of"];
					_emwgpuImportBuffer = wasmExports["Pf"];
					_emwgpuCreateDevice = wasmExports["Qf"];
					_emwgpuCreateQueue = wasmExports["Rf"];
					_emwgpuCreateShaderModule = wasmExports["Sf"];
					_emwgpuOnCreateComputePipelineCompleted = wasmExports["Tf"];
					_emwgpuOnCreateRenderPipelineCompleted = wasmExports["Uf"];
					Module["_clearSubgraphs"] = wasmExports["Vf"];
					Module["_pushBinarySubgraph"] = wasmExports["Wf"];
					Module["_pushTextSubgraph"] = wasmExports["Xf"];
					Module["_changeBinaryGraph"] = wasmExports["Yf"];
					Module["_changeTextGraph"] = wasmExports["Zf"];
					Module["_processGl"] = wasmExports["_f"];
					Module["_process"] = wasmExports["$f"];
					Module["_bindTextureToCanvas"] = wasmExports["ag"];
					Module["_requestShaderRefreshOnGraphChange"] = wasmExports["bg"];
					Module["_waitUntilIdle"] = wasmExports["cg"];
					Module["_closeGraph"] = wasmExports["dg"];
					Module["_setAutoRenderToScreen"] = wasmExports["eg"];
					_emscripten_builtin_memalign = wasmExports["vg"];
					_memalign = wasmExports["wg"];
					__emscripten_tempret_set = wasmExports["xg"];
					__emscripten_stack_restore = wasmExports["yg"];
					__emscripten_stack_alloc = wasmExports["zg"];
					_emscripten_stack_get_current = wasmExports["Ag"];
					wasmExports["dynCall_ji"];
					wasmExports["dynCall_jii"];
					wasmExports["dynCall_iiiijij"];
					wasmExports["dynCall_vij"];
					wasmExports["dynCall_viiji"];
					wasmExports["dynCall_viji"];
					wasmExports["dynCall_iij"];
					wasmExports["dynCall_iiiijj"];
					wasmExports["dynCall_viijj"];
					wasmExports["dynCall_viiijjj"];
					wasmExports["dynCall_iiiji"];
					wasmExports["dynCall_jjj"];
					wasmExports["dynCall_jiii"];
					wasmExports["dynCall_viijii"];
					wasmExports["dynCall_vijjj"];
					wasmExports["dynCall_vj"];
					wasmExports["dynCall_viij"];
					wasmExports["dynCall_jiji"];
					wasmExports["dynCall_iiiiij"];
					wasmExports["dynCall_iiiiijj"];
					wasmExports["dynCall_iiiiiijj"];
					wasmMemory = wasmExports["td"];
					Module["_kVersionStampBuildChangelistStr"] = wasmExports["vd"].value;
					Module["_kVersionStampCitcSnapshotStr"] = wasmExports["wd"].value;
					Module["_kVersionStampCitcWorkspaceIdStr"] = wasmExports["xd"].value;
					Module["_kVersionStampSourceUriStr"] = wasmExports["yd"].value;
					Module["_kVersionStampBuildClientStr"] = wasmExports["zd"].value;
					Module["_kVersionStampBuildClientMintStatusStr"] = wasmExports["Ad"].value;
					Module["_kVersionStampBuildCompilerStr"] = wasmExports["Bd"].value;
					Module["_kVersionStampBuildDateTimePstStr"] = wasmExports["Cd"].value;
					Module["_kVersionStampBuildDepotPathStr"] = wasmExports["Dd"].value;
					Module["_kVersionStampBuildIdStr"] = wasmExports["Ed"].value;
					Module["_kVersionStampBuildInfoStr"] = wasmExports["Fd"].value;
					Module["_kVersionStampBuildLabelStr"] = wasmExports["Gd"].value;
					Module["_kVersionStampBuildTargetStr"] = wasmExports["Hd"].value;
					Module["_kVersionStampBuildTimestampStr"] = wasmExports["Id"].value;
					Module["_kVersionStampBuildToolStr"] = wasmExports["Jd"].value;
					Module["_kVersionStampG3BuildTargetStr"] = wasmExports["Kd"].value;
					Module["_kVersionStampVerifiableStr"] = wasmExports["Ld"].value;
					Module["_kVersionStampBuildFdoTypeStr"] = wasmExports["Md"].value;
					Module["_kVersionStampBuildBaselineChangelistStr"] = wasmExports["Nd"].value;
					Module["_kVersionStampBuildLtoTypeStr"] = wasmExports["Od"].value;
					Module["_kVersionStampBuildPropellerTypeStr"] = wasmExports["Pd"].value;
					Module["_kVersionStampBuildPghoTypeStr"] = wasmExports["Qd"].value;
					Module["_kVersionStampBuildFdoProfileChangelistStr"] = wasmExports["Rd"].value;
					Module["_kVersionStampBuildMemprofProfileChangelistStr"] = wasmExports["Sd"].value;
					Module["_kVersionStampBuildUsernameStr"] = wasmExports["Td"].value;
					Module["_kVersionStampBuildHostnameStr"] = wasmExports["Ud"].value;
					Module["_kVersionStampBuildDirectoryStr"] = wasmExports["Vd"].value;
					Module["_kVersionStampBuildChangelistInt"] = wasmExports["Wd"].value;
					Module["_kVersionStampCitcSnapshotInt"] = wasmExports["Xd"].value;
					Module["_kVersionStampBuildClientMintStatusInt"] = wasmExports["Yd"].value;
					Module["_kVersionStampBuildTimestampInt"] = wasmExports["Zd"].value;
					Module["_kVersionStampVerifiableInt"] = wasmExports["_d"].value;
					Module["_kVersionStampBuildCoverageEnabledInt"] = wasmExports["$d"].value;
					Module["_kVersionStampBuildBaselineChangelistInt"] = wasmExports["ae"].value;
					Module["_kVersionStampPrecookedTimestampStr"] = wasmExports["be"].value;
					Module["_kVersionStampPrecookedClientInfoStr"] = wasmExports["ce"].value;
					wasmTable = wasmExports["de"];
					Module["_kVersionStampBuildHasHardeningAbsl"] = wasmExports["fg"].value;
					Module["_kVersionStampBuildHasHardeningCfi"] = wasmExports["gg"].value;
					Module["_kVersionStampBuildHasHardeningCfiRecover"] = wasmExports["hg"].value;
					Module["_kVersionStampBuildHasHardeningLibcxx"] = wasmExports["ig"].value;
					Module["_kVersionStampBuildHasHardeningLibcxxBoundedIterators"] = wasmExports["jg"].value;
					Module["_kVersionStampBuildHasHardeningPie"] = wasmExports["kg"].value;
					Module["_kVersionStampBuildHasHardeningSafeStack"] = wasmExports["lg"].value;
					Module["_kVersionStampBuildHasHardeningSanitizeArrayBounds"] = wasmExports["mg"].value;
					Module["_kVersionStampBuildHasHardeningStackAutoInit"] = wasmExports["ng"].value;
					Module["_kVersionStampBuildHasHardeningStackProtectors"] = wasmExports["og"].value;
					Module["_kVersionStampBuildHasHardeningUcl"] = wasmExports["pg"].value;
					Module["_kVersionStampBuildHasHardeningHeapAutoInit"] = wasmExports["qg"].value;
					Module["_kVersionStampBuildHasHardeningProtobuf"] = wasmExports["rg"].value;
					Module["_kVersionStampBuildHasHardeningScudoAlloc"] = wasmExports["sg"].value;
					Module["_kVersionStampBuildHasHardeningWx"] = wasmExports["tg"].value;
					Module["_kVersionStampBuildHasHardeningWxPropagate"] = wasmExports["ug"].value;
				}
				var wasmImports = {
					/** @export */ sd: BeginGlQueryTiming,
					/** @export */ rd: EndGlQueryTiming,
					/** @export */ qd: GetAdapterArchitecture,
					/** @export */ pd: GetAdapterDescription,
					/** @export */ od: GetAdapterDeviceName,
					/** @export */ nd: GetAdapterVendor,
					/** @export */ md: JsOnEmptyPacketListener,
					/** @export */ ld: JsOnFloat32ArrayImageListener,
					/** @export */ kd: JsOnFloat32ArrayImageVectorListener,
					/** @export */ ob: JsOnSimpleListenerBinaryArray,
					/** @export */ jd: JsOnSimpleListenerBool,
					/** @export */ id: JsOnSimpleListenerDouble,
					/** @export */ hd: JsOnSimpleListenerFloat,
					/** @export */ gd: JsOnSimpleListenerInt,
					/** @export */ fd: JsOnSimpleListenerString,
					/** @export */ ed: JsOnSimpleListenerUint,
					/** @export */ dd: JsOnUint8ArrayImageListener,
					/** @export */ cd: JsOnUint8ArrayImageVectorListener,
					/** @export */ S: JsOnVectorFinishedListener,
					/** @export */ bd: JsOnVectorListenerBool,
					/** @export */ ad: JsOnVectorListenerDouble,
					/** @export */ $c: JsOnVectorListenerFloat,
					/** @export */ _c: JsOnVectorListenerInt,
					/** @export */ Zc: JsOnVectorListenerProto,
					/** @export */ Yc: JsOnVectorListenerString,
					/** @export */ Xc: JsOnVectorListenerUint,
					/** @export */ Wc: JsOnWebGLTextureListener,
					/** @export */ Vc: JsOnWebGLTextureVectorListener,
					/** @export */ Uc: JsWrapErrorListenerInternal,
					/** @export */ nb: JsWrapImageConverter,
					/** @export */ Tc: JsWrapLoggingHelpers,
					/** @export */ v: JsWrapSimpleListeners,
					/** @export */ mb: UseBottomLeftGpuOrigin,
					/** @export */ xb: __asyncjs__mediapipe_map_buffer_jspi,
					/** @export */ n: ___cxa_throw,
					/** @export */ Sc: ___syscall_dup,
					/** @export */ Rc: ___syscall_faccessat,
					/** @export */ F: ___syscall_fcntl64,
					/** @export */ Qc: ___syscall_fstat64,
					/** @export */ Nb: ___syscall_ftruncate64,
					/** @export */ Pc: ___syscall_getcwd,
					/** @export */ Oc: ___syscall_getdents64,
					/** @export */ Nc: ___syscall_getuid32,
					/** @export */ Mc: ___syscall_ioctl,
					/** @export */ Lc: ___syscall_lstat64,
					/** @export */ Kc: ___syscall_mkdirat,
					/** @export */ Jc: ___syscall_newfstatat,
					/** @export */ Ra: ___syscall_openat,
					/** @export */ Ic: ___syscall_readlinkat,
					/** @export */ Hc: ___syscall_rmdir,
					/** @export */ Gc: ___syscall_stat64,
					/** @export */ lb: ___syscall_unlinkat,
					/** @export */ Fc: ___syscall_utimensat,
					/** @export */ Ac: __abort_js,
					/** @export */ Jb: __embind_register_bigint,
					/** @export */ zc: __embind_register_bool,
					/** @export */ yc: __embind_register_emval,
					/** @export */ jb: __embind_register_float,
					/** @export */ J: __embind_register_integer,
					/** @export */ r: __embind_register_memory_view,
					/** @export */ xc: __embind_register_std_string,
					/** @export */ Pa: __embind_register_std_wstring,
					/** @export */ wc: __embind_register_void,
					/** @export */ ba: __emval_create_invoker,
					/** @export */ q: __emval_decref,
					/** @export */ Oa: __emval_get_global,
					/** @export */ ib: __emval_get_property,
					/** @export */ ka: __emval_incref,
					/** @export */ Na: __emval_instanceof,
					/** @export */ aa: __emval_invoke,
					/** @export */ ua: __emval_new_cstring,
					/** @export */ $: __emval_run_destructors,
					/** @export */ hb: __emval_set_property,
					/** @export */ vc: __emval_typeof,
					/** @export */ Ib: __gmtime_js,
					/** @export */ Hb: __localtime_js,
					/** @export */ Gb: __mktime_js,
					/** @export */ Fb: __mmap_js,
					/** @export */ Eb: __munmap_js,
					/** @export */ uc: __tzset_js,
					/** @export */ Mb: _clock_time_get,
					/** @export */ tc: custom_emscripten_dbgn,
					/** @export */ _: _emscripten_asm_const_int,
					/** @export */ gb: _emscripten_asm_const_ptr,
					/** @export */ Ma: _emscripten_errn,
					/** @export */ sc: _emscripten_get_heap_max,
					/** @export */ y: _emscripten_get_now,
					/** @export */ R: _emscripten_has_asyncify,
					/** @export */ rc: _emscripten_outn,
					/** @export */ qc: _emscripten_pc_get_function,
					/** @export */ pc: _emscripten_resize_heap,
					/** @export */ fb: _emscripten_return_address,
					/** @export */ eb: _emscripten_stack_snapshot,
					/** @export */ oc: _emscripten_stack_unwind_buffer,
					/** @export */ nc: _emscripten_webgl_create_context,
					/** @export */ mc: _emscripten_webgl_destroy_context,
					/** @export */ lc: _emscripten_webgl_get_context_attributes,
					/** @export */ ja: _emscripten_webgl_get_current_context,
					/** @export */ kc: _emscripten_webgl_make_context_current,
					/** @export */ Q: _emscripten_webgpu_get_device,
					/** @export */ jc: _emwgpuBufferDestroy,
					/** @export */ ic: _emwgpuBufferGetMappedRange,
					/** @export */ hc: _emwgpuBufferUnmap,
					/** @export */ u: _emwgpuDelete,
					/** @export */ gc: _emwgpuDeviceCreateBuffer,
					/** @export */ Db: _emwgpuDeviceCreateComputePipelineAsync,
					/** @export */ Cb: _emwgpuDeviceCreateRenderPipelineAsync,
					/** @export */ fc: _emwgpuDeviceCreateShaderModule,
					/** @export */ ec: _emwgpuDeviceDestroy,
					/** @export */ dc: _emwgpuWaitAny,
					/** @export */ Ec: _environ_get,
					/** @export */ Dc: _environ_sizes_get,
					/** @export */ cc: _exit,
					/** @export */ la: _fd_close,
					/** @export */ Lb: _fd_pread,
					/** @export */ kb: _fd_read,
					/** @export */ Kb: _fd_seek,
					/** @export */ Qa: _fd_write,
					/** @export */ b: _glActiveTexture,
					/** @export */ ta: _glAttachShader,
					/** @export */ bc: _glBindAttribLocation,
					/** @export */ c: _glBindBuffer,
					/** @export */ db: _glBindBufferBase,
					/** @export */ t: _glBindFramebuffer,
					/** @export */ a: _glBindTexture,
					/** @export */ m: _glBindVertexArray,
					/** @export */ cb: _glBlendEquation,
					/** @export */ ac: _glBlendFunc,
					/** @export */ k: _glBufferData,
					/** @export */ P: _glClear,
					/** @export */ O: _glClearColor,
					/** @export */ ea: _glClientWaitSync,
					/** @export */ ia: _glColorMask,
					/** @export */ bb: _glCompileShader,
					/** @export */ ab: _glCreateProgram,
					/** @export */ La: _glCreateShader,
					/** @export */ p: _glDeleteBuffers,
					/** @export */ U: _glDeleteFramebuffers,
					/** @export */ h: _glDeleteProgram,
					/** @export */ ha: _glDeleteShader,
					/** @export */ sa: _glDeleteSync,
					/** @export */ E: _glDeleteTextures,
					/** @export */ A: _glDeleteVertexArrays,
					/** @export */ $a: _glDetachShader,
					/** @export */ D: _glDisable,
					/** @export */ o: _glDisableVertexAttribArray,
					/** @export */ i: _glDrawArrays,
					/** @export */ ga: _glDrawBuffers,
					/** @export */ $b: _glEnable,
					/** @export */ l: _glEnableVertexAttribArray,
					/** @export */ _a: _glFenceSync,
					/** @export */ ra: _glFinish,
					/** @export */ x: _glFlush,
					/** @export */ C: _glFramebufferTexture2D,
					/** @export */ Za: _glFramebufferTextureLayer,
					/** @export */ s: _glGenBuffers,
					/** @export */ Z: _glGenFramebuffers,
					/** @export */ I: _glGenTextures,
					/** @export */ B: _glGenVertexArrays,
					/** @export */ Ya: _glGetAttribLocation,
					/** @export */ fa: _glGetError,
					/** @export */ _b: _glGetFloatv,
					/** @export */ w: _glGetIntegerv,
					/** @export */ Zb: _glGetProgramiv,
					/** @export */ Yb: _glGetShaderInfoLog,
					/** @export */ Xb: _glGetShaderiv,
					/** @export */ H: _glGetString,
					/** @export */ Wb: _glGetUniformBlockIndex,
					/** @export */ d: _glGetUniformLocation,
					/** @export */ Vb: _glLineWidth,
					/** @export */ Xa: _glLinkProgram,
					/** @export */ qa: _glPixelStorei,
					/** @export */ pa: _glReadPixels,
					/** @export */ Ka: _glShaderSource,
					/** @export */ G: _glTexImage2D,
					/** @export */ oa: _glTexParameterf,
					/** @export */ Wa: _glTexParameterfv,
					/** @export */ f: _glTexParameteri,
					/** @export */ na: _glTexStorage2D,
					/** @export */ Ub: _glTexStorage3D,
					/** @export */ T: _glTexSubImage2D,
					/** @export */ Tb: _glTexSubImage3D,
					/** @export */ N: _glUniform1f,
					/** @export */ ma: _glUniform1fv,
					/** @export */ e: _glUniform1i,
					/** @export */ Y: _glUniform2f,
					/** @export */ Sb: _glUniform2fv,
					/** @export */ Ja: _glUniform3f,
					/** @export */ Va: _glUniform4f,
					/** @export */ X: _glUniform4fv,
					/** @export */ Rb: _glUniform4iv,
					/** @export */ Qb: _glUniformBlockBinding,
					/** @export */ Pb: _glUniformMatrix2fv,
					/** @export */ Ob: _glUniformMatrix3fv,
					/** @export */ Ia: _glUniformMatrix4fv,
					/** @export */ g: _glUseProgram,
					/** @export */ j: _glVertexAttribPointer,
					/** @export */ W: _glViewport,
					/** @export */ Ha: hardware_concurrency,
					/** @export */ Ab: mediapipe_create_utility_canvas2d,
					/** @export */ zb: _mediapipe_find_canvas_event_target,
					/** @export */ yb: mediapipe_import_external_texture,
					/** @export */ wb: _mediapipe_webgl_tex_image_drawable,
					/** @export */ Cc: _proc_exit,
					/** @export */ Bc: _random_get,
					/** @export */ Ga: _wgpuCommandEncoderBeginComputePass,
					/** @export */ Fa: _wgpuCommandEncoderBeginRenderPass,
					/** @export */ vb: _wgpuCommandEncoderCopyBufferToTexture,
					/** @export */ ub: _wgpuCommandEncoderCopyTextureToBuffer,
					/** @export */ tb: _wgpuCommandEncoderCopyTextureToTexture,
					/** @export */ M: _wgpuCommandEncoderFinish,
					/** @export */ Ea: _wgpuComputePassEncoderDispatchWorkgroups,
					/** @export */ Da: _wgpuComputePassEncoderEnd,
					/** @export */ Ca: _wgpuComputePassEncoderSetBindGroup,
					/** @export */ Ba: _wgpuComputePassEncoderSetPipeline,
					/** @export */ Aa: _wgpuComputePipelineGetBindGroupLayout,
					/** @export */ da: _wgpuDeviceCreateBindGroup,
					/** @export */ sb: _wgpuDeviceCreateBindGroupLayout,
					/** @export */ L: _wgpuDeviceCreateCommandEncoder,
					/** @export */ rb: _wgpuDeviceCreateComputePipeline,
					/** @export */ qb: _wgpuDeviceCreatePipelineLayout,
					/** @export */ Ua: _wgpuDeviceCreateRenderPipeline,
					/** @export */ V: _wgpuDeviceCreateSampler,
					/** @export */ za: _wgpuDeviceCreateTexture,
					/** @export */ K: _wgpuQueueSubmit,
					/** @export */ Bb: _wgpuQueueWriteBuffer,
					/** @export */ pb: _wgpuQueueWriteTexture,
					/** @export */ ya: _wgpuRenderPassEncoderDraw,
					/** @export */ xa: _wgpuRenderPassEncoderEnd,
					/** @export */ wa: _wgpuRenderPassEncoderSetBindGroup,
					/** @export */ va: _wgpuRenderPassEncoderSetPipeline,
					/** @export */ Ta: _wgpuRenderPipelineGetBindGroupLayout,
					/** @export */ z: _wgpuTextureCreateView,
					/** @export */ Sa: _wgpuTextureDestroy,
					/** @export */ ca: _wgpuTextureGetFormat
				};
				async function run() {
					preRun();
					if (runDependencies) await resolveRunDependencies();
					var setStatus = Module["setStatus"];
					if (setStatus) {
						setStatus("Running...");
						await new Promise((resolve) => setTimeout(resolve, 1));
						setTimeout(setStatus, 1, "");
					}
					if (ABORT) return;
					initRuntime();
					Module["onRuntimeInitialized"]?.();
					postRun();
				}
				var wasmExports = await createWasm();
				await run();
				return Module;
			};
		})();
		if (typeof exports === "object" && typeof module === "object") {
			module.exports = ModuleFactory;
			module.exports.default = ModuleFactory;
		} else if (typeof define === "function" && define["amd"]) define([], () => ModuleFactory);
		return ModuleFactory;
	})();
	// src/env.ts
	var log = {
		verbose: false,
		debug(...a) {
			if (this.verbose) console.debug("[shutit]", ...a);
		},
		info(...a) {
			if (this.verbose) console.info("[shutit]", ...a);
		},
		warn: (...a) => console.warn("[shutit]", ...a),
		error: (...a) => console.error("[shutit]", ...a)
	};
	function fetchBytes(url) {
		if (typeof GM_xmlhttpRequest !== "function") return fetch(url).then(async (r) => {
			if (!r.ok) throw new Error(`HTTP ${r.status} ${url}`);
			return new Uint8Array(await r.arrayBuffer());
		});
		const { promise, resolve, reject } = Promise.withResolvers();
		GM_xmlhttpRequest({
			method: "GET",
			url,
			responseType: "arraybuffer",
			timeout: 12e4,
			onload: (r) => r.status >= 200 && r.status < 300 ? resolve(new Uint8Array(r.response)) : reject(/* @__PURE__ */ new Error(`HTTP ${r.status} ${url}`)),
			onerror: () => reject(/* @__PURE__ */ new Error(`network error ${url}`)),
			ontimeout: () => reject(/* @__PURE__ */ new Error(`timeout ${url}`))
		});
		return promise;
	}
	function idbReq(r) {
		const { promise, resolve, reject } = Promise.withResolvers();
		r.onsuccess = () => resolve(r.result);
		r.onerror = () => reject(r.error);
		return promise;
	}
	var idb = (() => {
		const req = indexedDB.open("shutit-cache", 1);
		req.onupgradeneeded = () => req.result.createObjectStore("blobs");
		return idbReq(req);
	})();
	async function cachedBytes(url) {
		try {
			const hit = await idbReq((await idb).transaction("blobs").objectStore("blobs").get(url));
			if (hit) {
				log.debug("cache hit", url);
				return new Uint8Array(hit);
			}
		} catch (e) {
			log.warn("idb read failed (continuing without cache)", e);
		}
		const t0 = performance.now();
		const bytes = await fetchBytes(url);
		log.info(`downloaded ${(bytes.byteLength / 1e6).toFixed(1)} MB in ${Math.round(performance.now() - t0)} ms`, url);
		try {
			await idbReq((await idb).transaction("blobs", "readwrite").objectStore("blobs").put(bytes.slice().buffer, url));
		} catch (e) {
			log.warn("idb write failed", e);
		}
		return bytes;
	}
	function loadValue(key, def) {
		if (typeof GM_getValue === "function") return GM_getValue(key, def);
		const raw = localStorage.getItem("shutit:" + key);
		return raw == null ? def : JSON.parse(raw);
	}
	function saveValue(key, value) {
		if (typeof GM_setValue === "function") GM_setValue(key, value);
		else localStorage.setItem("shutit:" + key, JSON.stringify(value));
	}
	function menuCommand(name, fn) {
		if (typeof GM_registerMenuCommand === "function") GM_registerMenuCommand(name, fn);
	}
	async function copyText(text) {
		if (typeof GM_setClipboard === "function") GM_setClipboard(text, "text");
		else await navigator.clipboard.writeText(text);
	}
	// src/detector.ts
	var WASM_URL = `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.3.0/wasm/vision_wasm_internal.wasm`;
	var MODEL_URL = "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task";
	var LIPS_OUTER = [
		61,
		146,
		91,
		181,
		84,
		17,
		314,
		405,
		321,
		375,
		291,
		409,
		270,
		269,
		267,
		0,
		37,
		39,
		40,
		185
	];
	var LIPS_INNER = [
		78,
		95,
		88,
		178,
		87,
		14,
		317,
		402,
		318,
		324,
		308,
		415,
		310,
		311,
		312,
		13,
		82,
		81,
		80,
		191
	];
	/**
	* Two rows of face-mesh points across the lower face, cheek to cheek: one between nose and upper lip, one
	* below the lower lip (it rides the jaw when the mouth opens). Picked by measuring three closed-mouth
	* frontal sample faces. The tape is stretched between them, so it follows the face surface and pose.
	*/
	var BAND_TOP = [
		207,
		216,
		165,
		167,
		164,
		393,
		391,
		436,
		427
	];
	var BAND_BOTTOM = [
		135,
		210,
		204,
		182,
		18,
		406,
		424,
		430,
		364
	];
	/** Mesh triangles as landmark index triples: the tesselation lists each triangle as edges a→b, b→c, c→a. */
	var FACE_TRIS = Uint16Array.from(dc.FACE_LANDMARKS_TESSELATION, (e) => e.start);
	var pending = null;
	var pendingDelegate = null;
	var modelState = "idle";
	async function create(delegate) {
		const [wasm, model] = await Promise.all([cachedBytes(WASM_URL), cachedBytes(MODEL_URL)]);
		const wasmModule = await WebAssembly.compile(wasm);
		const make = (d) => {
			const g = self;
			g.ModuleFactory = _virtual_mp_loader_default;
			const wasmLog = (text) => (/^(E\d|F\d|ERROR)/.test(text) ? log.warn : log.debug).call(log, "[wasm]", text);
			g.custom_dbg = wasmLog;
			const failed = Promise.withResolvers();
			g.Module = {
				print: wasmLog,
				printErr: wasmLog,
				instantiateWasm(imports, done) {
					WebAssembly.instantiate(wasmModule, imports).then(done, failed.reject);
					return {};
				}
			};
			return Promise.race([dc.createFromOptions({
				wasmLoaderPath: "",
				wasmBinaryPath: WASM_URL
			}, {
				baseOptions: {
					modelAssetBuffer: model,
					delegate: d
				},
				runningMode: "IMAGE",
				numFaces: 6,
				minFaceDetectionConfidence: .5,
				minFacePresenceConfidence: .5,
				outputFaceBlendshapes: true
			}), failed.promise]);
		};
		try {
			return await make(delegate);
		} catch (e) {
			if (delegate === "CPU") throw e;
			log.warn("GPU delegate failed, falling back to CPU", e);
			return make("CPU");
		}
	}
	/** Drops the current (possibly failed) landmarker so the next call reloads it. */
	function resetLandmarker() {
		pending?.then((l) => l.close(), () => {});
		pending = null;
		modelState = "idle";
	}
	function getLandmarker(delegate) {
		if (pending && pendingDelegate === delegate) return pending;
		resetLandmarker();
		pendingDelegate = delegate;
		modelState = "loading";
		const t0 = performance.now();
		pending = create(delegate).then((l) => {
			modelState = "ready";
			log.info(`face landmarker ready (${delegate}) in ${Math.round(performance.now() - t0)} ms`);
			return l;
		}, (e) => {
			modelState = "error";
			log.error("face landmarker failed to load; use Rescan to retry", e);
			throw e;
		});
		return pending;
	}
	/**
	* Thumbnails are wide, and the face detector sees the frame shrunk to a small square, so a turned or
	* edge-cut face at the side can be missed. Wide images therefore also get a left and a right crop, each
	* 60% of the width; their faces are merged with the full-frame ones.
	*/
	var CROP = .6;
	/** Largest head roll accepted (35°). The misfits seen came out at 44-60°; the steepest real tilt in the samples is 20°. */
	var MAX_ROLL = 35 * Math.PI / 180;
	/** Whether an image is wide enough for the side-crop pass (4:3 and wider). */
	var hasSides = (w, h) => w > h * 1.2;
	/**
	* Runs the landmarker on the part of `bmp` inside `crop` (the whole bitmap when omitted) and appends the faces
	* not already in `faces`. `fullBoxes` are the full-frame faces, for the crop sanity check.
	*/
	function scan(lm, bmp, faces, fullBoxes = [], crop) {
		const { width: w, height: h } = bmp;
		const ox = crop?.x0 ?? 0, oy = crop?.y0 ?? 0;
		const cw = crop ? crop.x1 - crop.x0 : w, ch = crop ? crop.y1 - crop.y0 : h;
		let src = bmp;
		if (crop) {
			src = new OffscreenCanvas(cw, ch);
			src.getContext("2d").drawImage(bmp, ox, oy, cw, ch, 0, 0, cw, ch);
		}
		const res = lm.detect(src);
		res.faceLandmarks.forEach((pts, i) => {
			const px = (idx) => ({
				x: ox + pts[idx].x * cw,
				y: oy + pts[idx].y * ch
			});
			let x0 = 1e400, y0 = 1e400, x1 = -1e400, y1 = -1e400;
			for (const p of pts) {
				x0 = Math.min(x0, ox + p.x * cw);
				y0 = Math.min(y0, oy + p.y * ch);
				x1 = Math.max(x1, ox + p.x * cw);
				y1 = Math.max(y1, oy + p.y * ch);
			}
			const roll = Math.atan2((pts[263].y - pts[33].y) * ch, (pts[263].x - pts[33].x) * cw);
			if (Math.abs(roll) > MAX_ROLL) return;
			const box = {
				x0,
				y0,
				x1,
				y1
			};
			if (crop) {
				const mx = cw * .02, my = ch * .02;
				if (ox > 0 && x0 < ox + mx || ox + cw < w && x1 > ox + cw - mx) return;
				if (oy > 0 && y0 < oy + my || oy + ch < h && y1 > oy + ch - my) return;
				const kx = cw / w, ky = ch / h;
				const copy = (b) => ({
					x0: ox + b.x0 * kx,
					y0: oy + b.y0 * ky,
					x1: ox + b.x1 * kx,
					y1: oy + b.y1 * ky
				});
				if (fullBoxes.some((b) => overlap(copy(b), box) > .6)) return;
			}
			if (faces.some((f) => overlap(f.box, box) > .3)) return;
			const cats = res.faceBlendshapes[i]?.categories ?? [];
			const score = (name) => cats.find((c) => c.categoryName === name)?.score ?? 0;
			const both = (name) => (score(name + "Left") + score(name + "Right")) / 2;
			const outer = LIPS_OUTER.map(px);
			const inner = LIPS_INNER.map(px);
			const gap = Math.hypot(inner[15].x - inner[5].x, inner[15].y - inner[5].y) / Math.max(1e-6, Math.hypot(inner[10].x - inner[0].x, inner[10].y - inner[0].y));
			const mesh = new Float32Array(pts.length * 3);
			pts.forEach((p, k) => mesh.set([
				ox + p.x * cw,
				oy + p.y * ch,
				p.z * cw
			], k * 3));
			faces.push({
				jaw: score("jawOpen"),
				smile: both("mouthSmile"),
				frown: both("mouthFrown"),
				blink: both("eyeBlink"),
				brows: (score("browInnerUp") + both("browOuterUp")) / 2,
				gap,
				outer,
				inner,
				top: BAND_TOP.map(px),
				bottom: BAND_BOTTOM.map(px),
				mesh,
				...cheeks(bmp, box),
				box
			});
		});
	}
	/** Quick pass: the faces the full frame shows. */
	async function detectFaces(bmp, delegate) {
		const lm = await getLandmarker(delegate);
		const faces = [];
		scan(lm, bmp, faces);
		const cast = backdrop(bmp, faces.map((f) => f.box));
		return faces.map((f) => ({
			...f,
			cast
		}));
	}
	/** A face shorter than this (× image height) is small: where there is one, more may be hiding at that size. */
	var SMALL_FACE = .22;
	/** Side of the square tiles used to look for small faces (× image height). */
	var TILE = .7;
	/**
	* Slower second pass over a wide image: the two side crops, and, when some face is small (a panel or a crowd),
	* a row of overlapping square tiles at that height. Returns `known` itself when it finds nothing new, otherwise
	* `known` (same objects) followed by the extra faces.
	*/
	async function detectSideFaces(bmp, delegate, known) {
		const { width: w, height: h } = bmp;
		if (!hasSides(w, h)) return known;
		const lm = await getLandmarker(delegate);
		const faces = [...known];
		const fullBoxes = known.map((f) => f.box);
		const cw = Math.round(w * CROP);
		for (const x0 of [0, w - cw]) scan(lm, bmp, faces, fullBoxes, {
			x0,
			y0: 0,
			x1: x0 + cw,
			y1: h
		});
		const small = faces.filter((f) => f.box.y1 - f.box.y0 < h * SMALL_FACE);
		if (small.length) {
			const side = Math.round(h * TILE);
			const mid = small.reduce((s, f) => s + (f.box.y0 + f.box.y1) / 2, 0) / small.length;
			const y0 = Math.round(Math.min(h - side, Math.max(0, mid - side / 2)));
			const steps = Math.ceil((w - side) / (side / 2));
			for (let i = 0; i <= steps; i++) {
				const x0 = Math.round((w - side) * i / steps);
				scan(lm, bmp, faces, fullBoxes, {
					x0,
					y0,
					x1: x0 + side,
					y1: y0 + side
				});
			}
		}
		if (faces.length === known.length) return known;
		const cast = known[0]?.cast ?? backdrop(bmp, faces.map((f) => f.box));
		return faces.map((f) => "cast" in f ? f : {
			...f,
			cast
		});
	}
	/** Intersection over the smaller box's area. */
	function overlap(a, b) {
		const ix = Math.max(0, Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0));
		const iy = Math.max(0, Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0));
		const area = (r) => (r.x1 - r.x0) * (r.y1 - r.y0);
		return ix * iy / Math.max(1e-6, Math.min(area(a), area(b)));
	}
	/** Cheek brightness 0..1, and the light's side from comparing the two cheeks: -1 left … 1 right. */
	function cheeks(bmp, b) {
		const g = new OffscreenCanvas(12, 4).getContext("2d", { willReadFrequently: true });
		const bh = b.y1 - b.y0;
		g.drawImage(bmp, b.x0, b.y0 + bh * .45, b.x1 - b.x0, bh * .35, 0, 0, 12, 4);
		const d = g.getImageData(0, 0, 12, 4).data;
		let l = 0, r = 0;
		for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
			const li = (y * 12 + x) * 4, ri = (y * 12 + 11 - x) * 4;
			l += d[li] * .3 + d[li + 1] * .59 + d[li + 2] * .11;
			r += d[ri] * .3 + d[ri + 1] * .59 + d[ri + 2] * .11;
		}
		return {
			light: Math.max(-1, Math.min(1, (r - l) / Math.max(1, r + l) * 4)),
			tone: (l + r) / 8160
		};
	}
	/** Mean colour of the image outside the faces, so skin never tints the tape; mid grey if faces fill the frame. */
	function backdrop(bmp, boxes) {
		const W = 16, H = 9;
		const g = new OffscreenCanvas(W, H).getContext("2d", { willReadFrequently: true });
		g.drawImage(bmp, 0, 0, W, H);
		const d = g.getImageData(0, 0, W, H).data;
		const sum = [
			0,
			0,
			0
		];
		let n = 0;
		for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
			const px = (x + .5) / W * bmp.width, py = (y + .5) / H * bmp.height;
			if (boxes.some((b) => px > b.x0 && px < b.x1 && py > b.y0 && py < b.y1)) continue;
			const i = (y * W + x) * 4;
			for (let k = 0; k < 3; k++) sum[k] += d[i + k];
			n++;
		}
		return n ? [
			sum[0] / n,
			sum[1] / n,
			sum[2] / n
		] : [
			128,
			128,
			128
		];
	}
	// src/settings.ts
	var defaults = {
		enabled: true,
		threshold: .2,
		minGap: .2,
		minSize: 100,
		delegate: "GPU",
		showPanel: true,
		panelCollapsed: true,
		debugOverlay: false,
		debugOutline: false,
		hideTape: false,
		logging: false
	};
	var settings = {
		...defaults,
		...loadValue("settings", {})
	};
	log.verbose = settings.logging;
	function saveSettings() {
		log.verbose = settings.logging;
		saveValue("settings", Object.fromEntries(Object.entries(settings).filter(([k, v]) => defaults[k] !== v)));
	}
	function resetSettings() {
		Object.assign(settings, defaults, {
			showPanel: true,
			panelCollapsed: false
		});
		saveSettings();
	}
	/**
	* How much a face looks like it is yelling at the viewer:
	* - the larger of jawOpen and a scaled lip gap; the gap catches grimaces that bare apart teeth with little jaw drop
	*   (jaw 0.15, gap 0.41);
	* - plus a frown bonus for the crying "waah" mouth, corners pulled down (jaw 0.14, gap 0.27, frown 0.45);
	* - minus a smile penalty that keeps ordinary grins out (jaw ~0.2, gap ~0.3, smile ~0.9). It fades as the lips
	*   part, because a yell stretches the mouth corners and also reads as smile (jaw 0.35, gap 0.48, smile 0.59);
	* - plus a bonus for a grin under raised eyebrows, the "YouTube face" (gap ~0.3, smile ~0.9, brows ~0.5), which
	*   the smile penalty would otherwise let off.
	* Measured on about 270 faces with `npm run scan:list` and /dev/scan.html.
	*/
	var openness = (f) => Math.max(f.jaw, .6 * f.gap) + .2 * f.frown + .25 * f.smile * (f.brows - Math.max(0, 1 - f.gap / .4));
	/** Eyes this far shut with the mouth open reads as crying or wailing rather than yelling at the viewer: no tape. */
	var EYES_SHUT = .3;
	var isOpen = (f) => openness(f) >= settings.threshold && f.gap >= settings.minGap && f.blink < EYES_SHUT;
	// src/tape.ts
	function mulberry32(seed) {
		return () => {
			seed = seed + 0x6d2b79f5 | 0;
			let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
			t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
			return ((t ^ t >>> 14) >>> 0) / 4294967296;
		};
	}
	function hashSeed(s) {
		let h = 0x811c9dc5;
		for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
		return h >>> 0;
	}
	/**
	* Torn end, like the reference photos: many small irregular nicks rather than big teeth, and the
	* whole tear slightly slanted. Runs top→bottom when `down`, else bottom→top.
	*/
	function tornEnd(ctx, x, half, down, slant, rnd) {
		const steps = Math.max(6, Math.round(2 * half / Math.max(1.2, half * .09)));
		const depth = half * .11;
		for (let i = 1; i <= steps; i++) {
			const f = (down ? i : steps - i) / steps;
			const jag = i === steps ? 0 : (rnd() - .5) * 2 * depth * (rnd() < .15 ? 2 : 1);
			ctx.lineTo(x + slant * (f - .5) + jag, -half + 2 * half * f);
		}
	}
	/** Long edge with a faint wobble. */
	function edge(ctx, x0, x1, y, half, rnd) {
		const n = 6;
		for (let i = 1; i <= n; i++) ctx.lineTo(x0 + (x1 - x0) * i / n, y + (i === n ? 0 : (rnd() - .5) * half * .04));
	}
	/** Draws the strip flat, centred on the origin, along +x. */
	function drawFlat(ctx, t, seed) {
		const { left, right, half } = t;
		const rnd = mulberry32(seed);
		const slantL = (rnd() - .5) * half * .5;
		const slantR = (rnd() - .5) * half * .5;
		const p = new Path2D();
		{
			const shim = p;
			p.moveTo(-left - slantL / 2, -half);
			edge(shim, -left - slantL / 2, right - slantR / 2, -half, half, rnd);
			tornEnd(shim, right, half, true, slantR, rnd);
			edge(shim, right + slantR / 2, -left + slantL / 2, half, half, rnd);
			tornEnd(shim, -left, half, false, slantL, rnd);
			p.closePath();
		}
		ctx.save();
		const base = ctx.createLinearGradient(0, -half, 0, half);
		base.addColorStop(0, "#9c9fa2");
		base.addColorStop(.3, "#c4c6c8");
		base.addColorStop(.55, "#b4b6b9");
		base.addColorStop(1, "#8f9295");
		ctx.shadowColor = "rgba(0,0,0,0.35)";
		ctx.shadowBlur = half * .12;
		ctx.shadowOffsetY = half * .04;
		ctx.fillStyle = base;
		ctx.fill(p);
		ctx.shadowColor = "transparent";
		ctx.save();
		ctx.clip(p);
		const x0 = -left - half, x1 = right + half;
		const step = Math.max(1.1, half * .075);
		ctx.lineWidth = Math.max(.4, step * .35);
		ctx.strokeStyle = "rgba(60,62,66,0.16)";
		ctx.beginPath();
		for (let y = -half; y < half; y += step) {
			ctx.moveTo(x0, y);
			ctx.lineTo(x1, y);
		}
		ctx.stroke();
		ctx.strokeStyle = "rgba(255,255,255,0.07)";
		ctx.beginPath();
		for (let x = x0; x < x1; x += step * 1.4) {
			ctx.moveTo(x, -half);
			ctx.lineTo(x, half);
		}
		ctx.stroke();
		for (let i = 0; i < 3; i++) {
			const atRight = rnd() < .5, fromTop = rnd() < .5;
			const sx = atRight ? right - half * (.3 + rnd() * 1.4) : -left + half * (.3 + rnd() * 1.4);
			const sy = fromTop ? -half : half;
			const len = half * (.6 + rnd() * .7), lean = .3 + rnd() * .6;
			const ex = sx + (atRight ? 1 : -1) * Math.sin(lean) * len, ey = sy + (fromTop ? 1 : -1) * Math.cos(lean) * len;
			const bx = (sx + ex) / 2 + (rnd() - .5) * half * .2, by = (sy + ey) / 2;
			ctx.lineWidth = Math.max(.6, half * .05);
			for (const [style, off] of [["rgba(255,255,255,0.3)", 0], ["rgba(40,42,46,0.22)", ctx.lineWidth]]) {
				ctx.strokeStyle = style;
				ctx.beginPath();
				ctx.moveTo(sx + off, sy);
				ctx.quadraticCurveTo(bx + off, by, ex + off, ey);
				ctx.stroke();
			}
		}
		ctx.restore();
		ctx.lineWidth = .8;
		ctx.strokeStyle = "rgba(235,236,238,0.55)";
		ctx.stroke(p);
		ctx.restore();
	}
	/** Height margin over the band, so lips poking past the mesh rows stay covered. */
	var GROW = 1.1;
	/**
	* Reads the strip off the face-mesh band (top/bottom rows, cheek to cheek; index 4 is the centre column):
	* its ends and centre give the length on each side (shorter on the far side of a turned head), how far the
	* ends sit above the centre (the face's own curve and pitch), and how much the band thins toward the cheeks.
	*/
	function fitTape(top, bottom, outer) {
		const mid = (i) => ({
			x: (top[i].x + bottom[i].x) / 2,
			y: (top[i].y + bottom[i].y) / 2
		});
		const height = (i) => Math.hypot(bottom[i].x - top[i].x, bottom[i].y - top[i].y);
		const last = top.length - 1;
		const l = mid(0), r = mid(last), c = mid(4);
		const angle = Math.atan2(r.y - l.y, r.x - l.x);
		const ux = Math.cos(angle), uy = Math.sin(angle);
		const along = (c.x - l.x) * ux + (c.y - l.y) * uy;
		const bow = (c.y - l.y) * ux - (c.x - l.x) * uy;
		const hc = height(4);
		let lip = 0;
		for (const p of outer) lip = Math.max(lip, Math.abs((p.y - c.y) * ux - (p.x - c.x) * uy));
		const taper = (i) => Math.min(1, Math.max(.8, height(i) / hc));
		return {
			cx: c.x,
			cy: c.y,
			angle,
			left: along,
			right: Math.hypot(r.x - l.x, r.y - l.y) - along,
			half: Math.max(hc / 2 * GROW, lip * 1.15),
			bow,
			taperL: taper(0),
			taperR: taper(last)
		};
	}
	/** How dark a mesh triangle facing fully away from the light makes the tape (multiply). */
	var SHADE = .6;
	/** How much of that an open mouth darkens the tape stretched over it. */
	var DIP = .3;
	/** Margin around the strip (× half height) for its shadow and torn nicks. */
	var PAD = .6;
	/** How the strip bends at `x` along its axis: the ends lift by the measured bow and thin slightly. */
	function bend(t, x) {
		const k = Math.min(1.3, Math.abs(x / (x < 0 ? t.left : t.right))) ** 2;
		return {
			lift: -t.bow * k,
			s: 1 - (1 - (x < 0 ? t.taperL : t.taperR)) * k
		};
	}
	/** An end of the tape closer than this (× half height) to the edge of the face is run on to the edge. */
	var SLIVER = .35;
	/** Convex hull (monotone chain) of the mesh's x, y points: the face's visible silhouette. */
	function hull(mesh) {
		const pts = [];
		for (let i = 0; i < mesh.length; i += 3) pts.push({
			x: mesh[i],
			y: mesh[i + 1]
		});
		pts.sort((a, b) => a.x - b.x || a.y - b.y);
		const turn = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
		const half = (list) => {
			const out = [];
			for (const p of list) {
				while (out.length > 1 && turn(out[out.length - 2], out[out.length - 1], p) <= 0) out.pop();
				out.push(p);
			}
			out.pop();
			return out;
		};
		return [...half(pts), ...half(pts.reverse())];
	}
	/** Distance from (px, py) along the unit direction (dx, dy) to the polygon's boundary; Infinity if it misses. */
	function rayHit(poly, px, py, dx, dy) {
		let best = 1e400;
		for (let i = 0; i < poly.length; i++) {
			const a = poly[i], b = poly[(i + 1) % poly.length];
			const ex = b.x - a.x, ey = b.y - a.y;
			const den = dx * ey - dy * ex;
			if (Math.abs(den) < 1e-9) continue;
			const along = ((a.x - px) * ey - (a.y - py) * ex) / den;
			const onEdge = ((a.x - px) * dy - (a.y - py) * dx) / den;
			if (along > 0 && onEdge >= 0 && onEdge <= 1) best = Math.min(best, along);
		}
		return best;
	}
	/**
	* Builds the tape for one face, in a canvas just big enough to hold it:
	* 1. the strip, bent along the band and clipped to the face silhouette so it never sticks out flat past a cheek;
	* 2. a multiply pass from the face mesh itself: each triangle darkens the tape by how far its surface turns away
	*    from the light (photo-side light plus a little from above), blurred by rendering at low resolution, then the
	*    photo's brightness and backdrop colour. Only shading reaches the tape, never skin colour.
	*/
	function composeTape(face, seed, scale) {
		const t = fitTape(face.top, face.bottom, face.outer);
		if (t.left < 1 || t.right < 1 || t.half < 1) return null;
		const outline = hull(face.mesh);
		for (const side of [-1, 1]) {
			const len = side < 0 ? t.left : t.right;
			const edge = rayHit(outline, t.cx, t.cy, side * Math.cos(t.angle), side * Math.sin(t.angle));
			if (edge < len || edge - len > SLIVER * t.half) continue;
			if (side < 0) t.left = edge + t.half * .5;
			else t.right = edge + t.half * .5;
		}
		const pad = t.half * PAD;
		const reach = t.half + pad + Math.abs(t.bow) * 1.7;
		const cos = Math.cos(t.angle), sin = Math.sin(t.angle);
		const xs = [], ys = [];
		for (const u of [-t.left - pad, t.right + pad]) for (const v of [-reach, reach]) {
			xs.push(t.cx + u * cos - v * sin);
			ys.push(t.cy + u * sin + v * cos);
		}
		const x = Math.floor(Math.min(...xs) * scale) - 2, y = Math.floor(Math.min(...ys) * scale) - 2;
		const W = Math.ceil(Math.max(...xs) * scale) + 2 - x, H = Math.ceil(Math.max(...ys) * scale) + 2 - y;
		/** css px → this canvas, optionally shrunk by k */
		const view = (c, k = 1) => c.setTransform(scale / k, 0, 0, scale / k, -x / k, -y / k);
		const layer = new OffscreenCanvas(W, H);
		const lc = layer.getContext("2d");
		view(lc);
		paintStrip(lc, t, seed, scale);
		const m = face.mesh;
		const bx0 = x / scale, bx1 = (x + W) / scale, by0 = y / scale, by1 = (y + H) / scale;
		const mask = new OffscreenCanvas(W, H);
		const mc = mask.getContext("2d");
		view(mc);
		mc.lineWidth = 1 / scale;
		for (let i = 0; i < face.tris.length; i += 3) {
			const a = face.tris[i] * 3, b = face.tris[i + 1] * 3, c = face.tris[i + 2] * 3;
			if (Math.max(m[a], m[b], m[c]) < bx0 || Math.min(m[a], m[b], m[c]) > bx1) continue;
			if (Math.max(m[a + 1], m[b + 1], m[c + 1]) < by0 || Math.min(m[a + 1], m[b + 1], m[c + 1]) > by1) continue;
			mc.beginPath();
			mc.moveTo(m[a], m[a + 1]);
			mc.lineTo(m[b], m[b + 1]);
			mc.lineTo(m[c], m[c + 1]);
			mc.closePath();
			mc.fill();
			mc.stroke();
		}
		mc.beginPath();
		face.outer.forEach((p, i) => mc[i ? "lineTo" : "moveTo"](p.x, p.y));
		mc.fill();
		lc.setTransform(1, 0, 0, 1, 0, 0);
		lc.globalCompositeOperation = "destination-in";
		lc.drawImage(mask, 0, 0);
		const mouth = Math.hypot(m[873] - m[183], m[874] - m[184]) / 2 || 1;
		const k = Math.max(2, Math.round(mouth * scale / 8));
		const lo = new OffscreenCanvas(Math.ceil(W / k), Math.ceil(H / k));
		const sc = lo.getContext("2d");
		sc.fillStyle = "#fff";
		sc.fillRect(0, 0, lo.width, lo.height);
		view(sc, k);
		sc.lineWidth = k * 1.2 / scale;
		const len = Math.hypot(face.light * .8, .5, 1);
		const lx = face.light * .8 / len, ly = -.5 / len, lz = -1 / len;
		for (let i = 0; i < face.tris.length; i += 3) {
			const a = face.tris[i] * 3, b = face.tris[i + 1] * 3, c = face.tris[i + 2] * 3;
			const cx = (m[a] + m[b] + m[c]) / 3, cy = (m[a + 1] + m[b + 1] + m[c + 1]) / 3;
			if (cx < bx0 || cx > bx1 || cy < by0 || cy > by1) continue;
			const ux = m[b] - m[a], uy = m[b + 1] - m[a + 1], uz = m[b + 2] - m[a + 2];
			const vx = m[c] - m[a], vy = m[c + 1] - m[a + 1], vz = m[c + 2] - m[a + 2];
			let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
			const nl = Math.hypot(nx, ny, nz) || 1;
			if (nz > 0) nx = -nx, ny = -ny, nz = -nz;
			const lit = Math.min(1, Math.max(0, (nx * lx + ny * ly + nz * lz) / nl) / -lz);
			const g = Math.round(255 * (1 - SHADE * (1 - lit)));
			sc.fillStyle = sc.strokeStyle = `rgb(${g},${g},${g})`;
			sc.beginPath();
			sc.moveTo(m[a], m[a + 1]);
			sc.lineTo(m[b], m[b + 1]);
			sc.lineTo(m[c], m[c + 1]);
			sc.closePath();
			sc.fill();
			sc.stroke();
		}
		const dip = Math.round(255 * (1 - SHADE * DIP));
		sc.fillStyle = `rgb(${dip},${dip},${dip})`;
		sc.beginPath();
		face.inner.forEach((p, i) => sc[i ? "lineTo" : "moveTo"](p.x, p.y));
		sc.fill();
		const shade = new OffscreenCanvas(W, H);
		const hc = shade.getContext("2d");
		hc.imageSmoothingQuality = "high";
		hc.drawImage(lo, 0, 0, lo.width * k, lo.height * k);
		const b = Math.min(1, Math.max(.6, .55 + .6 * face.tone));
		const peak = Math.max(1, ...face.cast);
		const tint = face.cast.map((c) => Math.round(255 * b * (.85 + .15 * c / peak)));
		hc.globalCompositeOperation = "multiply";
		hc.fillStyle = `rgb(${tint.join(",")})`;
		hc.fillRect(0, 0, W, H);
		hc.globalCompositeOperation = "destination-in";
		hc.drawImage(layer, 0, 0);
		lc.setTransform(1, 0, 0, 1, 0, 0);
		lc.globalCompositeOperation = "multiply";
		lc.drawImage(shade, 0, 0);
		return {
			layer,
			x,
			y,
			scale,
			t
		};
	}
	/**
	* Puts a composed tape on the overlay, a hair blurred so it is no crisper than the compressed thumbnail around it.
	* With `progress` < 1 only the first part is revealed, with the roll still being unwound at its leading edge.
	*/
	function drawTape(ctx, tape, progress = 1) {
		const { t, scale } = tape;
		const pad = t.half * PAD;
		const start = -t.left - pad;
		const end = start + progress * (t.left + t.right + 2 * pad);
		const axis = () => {
			ctx.setTransform(scale, 0, 0, scale, 0, 0);
			ctx.translate(t.cx, t.cy);
			ctx.rotate(t.angle);
		};
		ctx.save();
		if (progress < 1) {
			axis();
			ctx.beginPath();
			ctx.rect(start - 2, -1e4, end - start + 2, 2e4);
			ctx.clip();
		}
		ctx.setTransform(1, 0, 0, 1, 0, 0);
		ctx.filter = "blur(0.5px)";
		ctx.drawImage(tape.layer, tape.x, tape.y);
		ctx.restore();
		if (progress >= 1) return;
		const { lift, s } = bend(t, end);
		const rw = t.half * .45, rh = t.half * s * 1.15;
		ctx.save();
		axis();
		ctx.globalAlpha = Math.min(1, (1 - progress) * 5);
		const g = ctx.createLinearGradient(end - rw / 2, 0, end + rw / 2, 0);
		g.addColorStop(0, "#6f7276");
		g.addColorStop(.45, "#d9dbdd");
		g.addColorStop(1, "#5d6064");
		ctx.fillStyle = g;
		ctx.shadowColor = "rgba(0,0,0,0.4)";
		ctx.shadowBlur = t.half * .2 * scale;
		ctx.beginPath();
		ctx.roundRect(end - rw / 2, lift - rh, rw, rh * 2, rw / 2);
		ctx.fill();
		ctx.restore();
	}
	/**
	* Renders the strip flat offscreen, then copies it in thin vertical slices that follow the band's curve,
	* so tape, weave and creases bend together.
	*/
	function paintStrip(ctx, t, seed, scale) {
		const { left, right, half } = t;
		const pad = half * PAD;
		const w = left + right + 2 * pad, h = 2 * half + 2 * pad;
		const flat = new OffscreenCanvas(Math.ceil(w * scale), Math.ceil(h * scale));
		const f = flat.getContext("2d");
		f.setTransform(scale, 0, 0, scale, (left + pad) * scale, (half + pad) * scale);
		drawFlat(f, t, seed);
		ctx.save();
		ctx.translate(t.cx, t.cy);
		ctx.rotate(t.angle);
		const step = 2 / scale;
		for (let x = -left - pad; x < right + pad; x += step) {
			const { lift, s } = bend(t, x + step / 2);
			ctx.drawImage(flat, (x + left + pad) * scale, 0, step * scale, flat.height, x, lift - h / 2 * s, step + .5 / scale, h * s);
		}
		ctx.restore();
	}
	// src/overlay.ts
	var overlays = /* @__PURE__ */ new WeakMap();
	/** Composed tape per face, valid for one overlay size. */
	var tapes = /* @__PURE__ */ new WeakMap();
	function clearOverlay(img) {
		overlays.get(img)?.remove();
		overlays.delete(img);
	}
	/** Maps analysed-bitmap pixels to the img element's box, honouring object-fit / object-position. */
	function mapper(img, w, h) {
		const cs = getComputedStyle(img);
		const bw = img.clientWidth, bh = img.clientHeight;
		let sx = bw / w, sy = bh / h;
		switch (cs.objectFit) {
			case "cover":
				sx = sy = Math.max(sx, sy);
				break;
			case "contain":
				sx = sy = Math.min(sx, sy);
				break;
			case "none":
				sx = sy = img.naturalWidth / w || 1;
				break;
			case "scale-down": sx = sy = Math.min(img.naturalWidth / w || 1, sx, sy);
		}
		const [px, py] = cs.objectPosition.split(" ").map((v) => v.endsWith("%") ? parseFloat(v) / 100 : .5);
		const ox = img.clientLeft + (bw - w * sx) * (px ?? .5);
		const oy = img.clientTop + (bh - h * sy) * (py ?? .5);
		return (p) => ({
			x: ox + p.x * sx,
			y: oy + p.y * sy
		});
	}
	var OUTLINE = {
		taped: "#3f3",
		face: "#fd0",
		none: "#888",
		error: "#f33",
		pending: "#39f"
	};
	/** One tape takes this long to roll on; several starting together each begin this much after the one to their left. */
	var ROLL_MS = 200;
	var STAGGER_MS = 70;
	/** When each face's tape starts rolling on; faces without an entry are drawn finished. */
	var rollAt = /* @__PURE__ */ new WeakMap();
	/** Schedules the roll-on for the tapes of `faces`, left to right. */
	function rollOn(faces, now) {
		faces.filter(isOpen).sort((a, b) => a.box.x0 - b.box.x0).forEach((f, i) => rollAt.set(f, now + i * STAGGER_MS));
	}
	/** Draws the overlay as it should look at time `now`. Returns whether a roll-on still needs more frames. */
	function renderOverlay(img, st, now = performance.now()) {
		const res = st?.result;
		const taped = !!res && res.faces.some(isOpen);
		if (!(settings.enabled && !!st && (settings.debugOutline || res?.faces.length && settings.debugOverlay || taped && !settings.hideTape)) || !img.isConnected || !img.offsetParent || !img.parentNode) {
			clearOverlay(img);
			return false;
		}
		let rolling = false;
		let c = overlays.get(img);
		if (!c || c.previousSibling !== img) {
			c?.remove();
			c = document.createElement("canvas");
			c.className = "shutit-overlay";
			c.style.position = "absolute";
			c.style.pointerEvents = "none";
			c.style.zIndex = "1";
			img.after(c);
			overlays.set(img, c);
		}
		const w = img.offsetWidth, h = img.offsetHeight;
		const dpr = devicePixelRatio || 1;
		c.style.left = img.offsetLeft + "px";
		c.style.top = img.offsetTop + "px";
		c.style.width = w + "px";
		c.style.height = h + "px";
		const cw = Math.round(w * dpr), ch = Math.round(h * dpr);
		if (c.width !== cw || c.height !== ch) c.width = cw, c.height = ch;
		const ctx = c.getContext("2d");
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		ctx.clearRect(0, 0, w, h);
		if (res && !res.error) {
			const map = mapper(img, res.w, res.h);
			const o = map({
				x: 0,
				y: 0
			});
			const zScale = map({
				x: 1,
				y: 0
			}).x - o.x;
			const seed = hashSeed(res.url);
			res.faces.forEach((f, i) => {
				const open = isOpen(f);
				const outer = f.outer.map(map);
				const top = f.top.map(map), bottom = f.bottom.map(map);
				if (open && !settings.hideTape) {
					const key = `${cw}x${ch}@${dpr}:${seed + i}`;
					let made = tapes.get(f);
					if (made?.key !== key) {
						const mesh = new Float32Array(f.mesh.length);
						for (let k = 0; k < mesh.length; k += 3) {
							const p = map({
								x: f.mesh[k],
								y: f.mesh[k + 1]
							});
							mesh[k] = p.x;
							mesh[k + 1] = p.y;
							mesh[k + 2] = f.mesh[k + 2] * zScale;
						}
						made = {
							key,
							tape: composeTape({
								top,
								bottom,
								outer,
								inner: f.inner.map(map),
								mesh,
								tris: FACE_TRIS,
								light: f.light,
								tone: f.tone,
								cast: f.cast
							}, seed + i, dpr)
						};
						tapes.set(f, made);
					}
					const t0 = rollAt.get(f);
					const p = t0 === void 0 ? 1 : Math.min(1, Math.max(0, (now - t0) / ROLL_MS));
					if (p < 1) rolling = true;
					else rollAt.delete(f);
					if (made.tape && p > 0) drawTape(ctx, made.tape, 1 - (1 - p) ** 2);
				}
				if (settings.debugOverlay) drawDebugFace(ctx, f, outer, f.inner.map(map), top.concat([...bottom].reverse()), map, open);
			});
		}
		if (settings.debugOutline) {
			const kind = st.status === "pending" ? "pending" : st.status === "error" ? "error" : taped ? "taped" : res?.faces.length ? "face" : "none";
			ctx.lineWidth = 3;
			ctx.strokeStyle = OUTLINE[kind];
			ctx.setLineDash(kind === "pending" ? [6, 4] : []);
			ctx.strokeRect(1.5, 1.5, w - 3, h - 3);
			ctx.setLineDash([]);
			if (settings.debugOverlay && kind !== "taped") label(ctx, 4, 4, kind === "error" ? `error: ${res?.error ?? "?"}` : kind === "none" ? "no face" : kind, OUTLINE[kind]);
		}
		return rolling;
	}
	function polyline(ctx, pts, color) {
		ctx.beginPath();
		pts.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y));
		ctx.closePath();
		ctx.strokeStyle = color;
		ctx.stroke();
	}
	function label(ctx, x, y, text, color) {
		ctx.font = "11px monospace";
		ctx.textBaseline = "top";
		const tw = ctx.measureText(text).width;
		ctx.fillStyle = "rgba(0,0,0,0.75)";
		ctx.fillRect(x, y, tw + 6, 15);
		ctx.fillStyle = color;
		ctx.fillText(text, x + 3, y + 2);
	}
	function drawDebugFace(ctx, f, outer, inner, band, map, open) {
		const a = map({
			x: f.box.x0,
			y: f.box.y0
		});
		const b = map({
			x: f.box.x1,
			y: f.box.y1
		});
		ctx.lineWidth = 1.5;
		ctx.strokeStyle = "#0ff";
		ctx.strokeRect(a.x, a.y, b.x - a.x, b.y - a.y);
		ctx.lineWidth = 1;
		polyline(ctx, outer, open ? "#3f3" : "#f80");
		polyline(ctx, inner, "#f0f");
		polyline(ctx, band, "#ff0");
		const fmt = (n) => n.toFixed(2).replace(/^0/, "");
		label(ctx, a.x, Math.max(0, a.y - 16), `open ${fmt(openness(f))} (jaw ${fmt(f.jaw)} smile ${fmt(f.smile)}) gap ${fmt(f.gap)} ${open ? "TAPE" : "shut"}`, open ? "#3f3" : "#fd0");
	}
	// src/panel.ts
	var CSS = `
:host { all: initial; position: fixed; right: 12px; bottom: 12px; z-index: 2147483647; font: 12px/1.35 system-ui, sans-serif; color: #eee; }
.box { background: rgba(20,20,24,.92); border: 1px solid #555; border-radius: 8px; padding: 6px 8px; min-width: 230px; box-shadow: 0 4px 16px rgba(0,0,0,.5); }
.head { display: flex; align-items: center; gap: 6px; cursor: pointer; user-select: none; }
.head b { font-size: 13px; }
.stats { flex: 1; color: #aaa; font-size: 11px; white-space: nowrap; }
.head button { background: none; border: 0; color: #ccc; cursor: pointer; font-size: 14px; padding: 0 2px; }
.body { margin-top: 6px; display: grid; gap: 4px; }
.collapsed .body { display: none; }
label { display: flex; align-items: center; gap: 6px; cursor: pointer; }
.slider { display: grid; grid-template-columns: 1fr auto; }
.slider input { grid-column: 1 / 3; width: 100%; }
.slider span { color: #8cf; font-family: monospace; }
.hint { color: #888; font-size: 11px; }
.row { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 2px; }
.row button, select { background: #333; color: #eee; border: 1px solid #555; border-radius: 4px; padding: 2px 6px; cursor: pointer; font: inherit; }
hr { border: 0; border-top: 1px solid #444; margin: 3px 0; width: 100%; }
`;
	function el(tag, props = {}, ...kids) {
		const e = Object.assign(document.createElement(tag), props);
		e.append(...kids);
		return e;
	}
	function createPanel(hooks) {
		const host = el("div", { id: "shutit-panel" });
		const root = host.attachShadow({ mode: "open" });
		const sheet = new CSSStyleSheet();
		sheet.replaceSync(CSS);
		root.adoptedStyleSheets = [sheet];
		const set = (k, v, final = true) => {
			settings[k] = v;
			if (final) saveSettings();
			hooks.onChange(k, final);
		};
		const inputs = [];
		const check = (k, text) => {
			const i = el("input", { type: "checkbox" });
			i.onchange = () => set(k, i.checked);
			inputs.push(() => i.checked = settings[k]);
			return el("label", {}, i, text);
		};
		const slider = (k, text, max, hint) => {
			const out = el("span");
			const i = el("input", {
				type: "range",
				min: "0",
				max: String(max),
				step: "0.01"
			});
			const show = () => out.textContent = Number(i.value).toFixed(2);
			i.oninput = () => (show(), set(k, Number(i.value), false));
			i.onchange = () => set(k, Number(i.value));
			inputs.push(() => (i.value = String(settings[k]), show()));
			return el("label", {
				className: "slider",
				title: hint
			}, text, out, i);
		};
		const delegate = el("select", {}, el("option", { value: "GPU" }, "GPU"), el("option", { value: "CPU" }, "CPU"));
		delegate.onchange = () => set("delegate", delegate.value);
		inputs.push(() => delegate.value = settings.delegate);
		const button = (text, fn, title = "") => {
			const b = el("button", {
				textContent: text,
				title
			});
			b.onclick = fn;
			return b;
		};
		const stats = el("span", { className: "stats" });
		const toggle = el("button", { title: "collapse / expand" });
		const close = el("button", {
			textContent: "×",
			title: "hide panel (reopen from the Tampermonkey menu)"
		});
		const head = el("div", { className: "head" }, el("b", {}, "🤐 shutit"), stats, toggle, close);
		const box = el("div", { className: "box" }, head, el("div", { className: "body" }, check("enabled", "Enabled"), slider("threshold", "Openness threshold", .9, "openness = max(jawOpen, 0.6 x lip gap) + frown bonus - smile penalty (waived for a raised-brow grin); lower = more tape"), slider("minGap", "Min lip gap (inner aspect)", .6, "gap between the middles of the two lips / mouth width; the lips must be parted at least this much"), el("div", { className: "hint" }, "Lower = more tape. Changes apply instantly."), el("hr"), check("debugOverlay", "Debug: landmarks + scores"), check("debugOutline", "Debug: outline processed images"), check("hideTape", "Hide tape (see what is under it)"), check("logging", "Verbose console logging"), el("label", {}, "Delegate", delegate), el("div", { className: "row" }, button("Rescan", hooks.rescan, "drop cached results and re-run detection"), button("Copy samples", hooks.copySamples, "copy recent detections as JSON"), button("Log samples", hooks.logSamples, "console.table of recent detections"), button("Reset", () => {
			resetSettings();
			sync();
			hooks.onChange("enabled", true);
		}))));
		root.append(box);
		const sync = () => {
			inputs.forEach((f) => f());
			box.classList.toggle("collapsed", settings.panelCollapsed);
			toggle.textContent = settings.panelCollapsed ? "▸" : "▾";
			host.style.display = settings.showPanel ? "" : "none";
		};
		head.addEventListener("click", (e) => {
			if (e.target === close) return;
			settings.panelCollapsed = !settings.panelCollapsed;
			saveSettings();
			sync();
		});
		close.onclick = () => {
			settings.showPanel = false;
			saveSettings();
			sync();
		};
		sync();
		document.body.append(host);
		return {
			setStats: (text) => stats.textContent = text,
			show() {
				settings.showPanel = true;
				settings.panelCollapsed = false;
				saveSettings();
				sync();
			}
		};
	}
	// src/main.ts
	var CACHE_MAX = 400;
	var SAMPLES_MAX = 100;
	var MAX_ANALYSE_WIDTH = 1280;
	var states = /* @__PURE__ */ new WeakMap();
	var watched = /* @__PURE__ */ new WeakSet();
	/** In or near the viewport (within the look-ahead margin). */
	var near = /* @__PURE__ */ new WeakSet();
	var waitingLoad = /* @__PURE__ */ new WeakSet();
	/** Images waiting for their quick pass, and images whose result still needs its side-crop pass. */
	var queue = /* @__PURE__ */ new Set();
	var refine = /* @__PURE__ */ new Set();
	var cache = /* @__PURE__ */ new Map();
	var samples = [];
	var stats = {
		analysed: 0,
		errors: 0
	};
	var srcOf = (img) => {
		const s = img.src;
		return /^https?:/.test(s) && !s.includes("/an_webp/") ? s : "";
	};
	function updateStats() {
		let taped = 0;
		for (const r of cache.values()) if (r.faces.some(isOpen)) taped++;
		panel.setStats(`model ${modelState} · ${stats.analysed} imgs · ${taped} taped${stats.errors ? ` · ${stats.errors} err` : ""}`);
	}
	/** Bumped whenever settings change the drawing, so images scrolled back into view redraw once. */
	var gen = 0;
	var drawnGen = /* @__PURE__ */ new WeakMap();
	function draw(img, st) {
		drawnGen.set(img, gen);
		renderOverlay(img, st);
	}
	var reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
	/** How far `img` is outside the viewport, in px (0 = on screen). */
	function offscreen(img) {
		const r = img.getBoundingClientRect();
		return r.bottom < 0 ? -r.bottom : r.top > innerHeight ? r.top - innerHeight : 0;
	}
	/** Queues the side-crop pass for an image whose result is still quick-pass only. */
	function needSides(img) {
		if (!settings.enabled || !near.has(img) || !states.get(img)?.result?.partial) return;
		refine.add(img);
		pump();
	}
	/** Stores and draws a result; tapes for `fresh` faces roll on if the image is on screen, instead of popping in. */
	function show(img, result, fresh = []) {
		let st = states.get(img);
		if (st?.result !== result) {
			st = {
				src: result.url,
				status: result.error ? "error" : "done",
				result
			};
			states.set(img, st);
		}
		needSides(img);
		const shown = st;
		if (!fresh.some(isOpen) || reducedMotion.matches || offscreen(img) > 0) return draw(img, shown);
		rollOn(fresh, performance.now());
		const frame = () => {
			if (states.get(img) !== shown) return;
			drawnGen.set(img, gen);
			if (renderOverlay(img, shown)) requestAnimationFrame(frame);
		};
		frame();
	}
	/** Already analysed (or in flight) for this src; errored images stay eligible so they retry on their next appearance. */
	function settled(img, src) {
		const st = states.get(img);
		return st?.src === src && st.status !== "error";
	}
	function consider(img) {
		if (!settings.enabled || !near.has(img)) return;
		const src = srcOf(img);
		if (!src) return;
		if (settled(img, src)) return needSides(img);
		if (!img.complete || !img.naturalWidth) {
			if (!waitingLoad.has(img)) {
				waitingLoad.add(img);
				img.addEventListener("load", () => (waitingLoad.delete(img), consider(img)), { once: true });
			}
			return;
		}
		if (img.offsetWidth < settings.minSize) return;
		clearOverlay(img);
		const hit = cache.get(src);
		if (hit) return show(img, hit);
		queue.add(img);
		pump();
	}
	function dropQueue() {
		queue.clear();
		refine.clear();
	}
	/**
	* Removes and returns the image in `pool` nearest the viewport (on-screen ones first). Images that scrolled out
	* of range or fail `wanted` are dropped; they are queued again when they come back.
	*/
	function takeNearest(pool, wanted) {
		let best;
		let bestDist = 1e400;
		for (const img of pool) {
			if (!img.isConnected || !near.has(img) || !wanted(img)) {
				pool.delete(img);
				continue;
			}
			const d = offscreen(img);
			if (d < bestDist) best = img, bestDist = d;
		}
		if (best) pool.delete(best);
		return best;
	}
	var pumping = false;
	async function pump() {
		if (pumping) return;
		pumping = true;
		getLandmarker(settings.delegate).catch(() => {});
		try {
			while (queue.size || refine.size) {
				if (modelState === "error") return dropQueue();
				const img = takeNearest(queue, () => true);
				if (img) {
					const src = srcOf(img);
					if (!settings.enabled || !src || settled(img, src)) continue;
					const hit = cache.get(src);
					if (hit) {
						show(img, hit);
						continue;
					}
					await analyse(img, src);
				} else {
					const next = takeNearest(refine, (i) => !!states.get(i)?.result?.partial);
					if (!next) continue;
					await sidePass(states.get(next).result);
				}
				const { promise, resolve } = Promise.withResolvers();
				if (typeof requestIdleCallback === "function") requestIdleCallback(() => resolve(), { timeout: 40 });
				else setTimeout(resolve, 0);
				await promise;
			}
		} finally {
			pumping = false;
		}
	}
	async function decode(bytes) {
		const bmp = await createImageBitmap(new Blob([bytes]));
		if (bmp.width <= MAX_ANALYSE_WIDTH) return bmp;
		const small = await createImageBitmap(bmp, {
			resizeWidth: MAX_ANALYSE_WIDTH,
			resizeQuality: "high"
		});
		bmp.close();
		return small;
	}
	var describe = (faces) => faces.map((f) => `open=${openness(f).toFixed(2)} jaw=${f.jaw.toFixed(2)} gap=${f.gap.toFixed(2)} smile=${f.smile.toFixed(2)} frown=${f.frown.toFixed(2)} brows=${f.brows.toFixed(2)} blink=${f.blink.toFixed(2)} tape=${isOpen(f)}`);
	/** Quick pass: the full frame only, so tape appears as soon as possible. */
	async function analyse(img, src) {
		const st = {
			src,
			status: "pending"
		};
		states.set(img, st);
		draw(img, st);
		updateStats();
		const t0 = performance.now();
		let result;
		try {
			const bmp = await decode(await fetchBytes(src));
			const { width: w, height: h } = bmp;
			try {
				result = {
					url: src,
					w,
					h,
					faces: await detectFaces(bmp, settings.delegate),
					ms: 0,
					partial: hasSides(w, h)
				};
			} finally {
				bmp.close();
			}
			result.ms = Math.round(performance.now() - t0);
			cache.set(src, result);
			if (cache.size > CACHE_MAX) cache.delete(cache.keys().next().value);
			stats.analysed++;
			log.debug(`${result.faces.length} face(s) in ${result.ms} ms`, describe(result.faces), src);
		} catch (e) {
			result = {
				url: src,
				w: 0,
				h: 0,
				faces: [],
				ms: Math.round(performance.now() - t0),
				error: String(e)
			};
			stats.errors++;
			log.error("analysis failed", src, e);
		}
		samples.push(result);
		if (samples.length > SAMPLES_MAX) samples.shift();
		updateStats();
		if (states.get(img) === st && srcOf(img) === src) show(img, result, result.faces);
	}
	/**
	* Second pass: side crops, for faces the full frame missed. Adds them to the result already on screen.
	* The thumbnail is fetched again (from the browser's cache) rather than held in memory since the quick pass.
	*/
	async function sidePass(result) {
		const t0 = performance.now();
		try {
			const bmp = await decode(await fetchBytes(result.url));
			let faces;
			try {
				faces = await detectSideFaces(bmp, settings.delegate, result.faces);
			} finally {
				bmp.close();
			}
			result.ms += Math.round(performance.now() - t0);
			if (faces === result.faces) return;
			const extra = faces.slice(result.faces.length);
			result.faces = faces;
			log.debug(`+${extra.length} face(s) from side crops`, describe(extra), result.url);
			updateStats();
			for (const img of document.images) if (states.get(img)?.result === result) show(img, result, extra);
		} catch (e) {
			log.error("side pass failed", result.url, e);
		} finally {
			result.partial = false;
		}
	}
	function track(img) {
		if (watched.has(img)) return;
		watched.add(img);
		io.observe(img);
		ro.observe(img);
	}
	var io = new IntersectionObserver((entries) => {
		for (const e of entries) {
			const img = e.target;
			if (e.isIntersecting) {
				near.add(img);
				const st = states.get(img);
				if (st && drawnGen.get(img) !== gen) draw(img, st);
				consider(img);
			} else near.delete(img);
		}
	}, { rootMargin: "100% 0px" });
	var ro = new ResizeObserver((entries) => {
		for (const e of entries) {
			const img = e.target;
			const st = states.get(img);
			if (st) draw(img, st);
			else consider(img);
		}
	});
	var dirty = /* @__PURE__ */ new Set();
	var flushQueued = false;
	var addImgs = (n) => {
		if (n.nodeName === "IMG") dirty.add(n);
		else if (n.nodeType === 1) n.querySelectorAll("img").forEach((i) => dirty.add(i));
	};
	var mo = new MutationObserver((records) => {
		for (const r of records) if (r.type === "attributes") {
			if (r.target.nodeName === "IMG") dirty.add(r.target);
		} else {
			r.addedNodes.forEach(addImgs);
			r.removedNodes.forEach((n) => n.nodeName === "IMG" && clearOverlay(n));
		}
		if (dirty.size && !flushQueued) {
			flushQueued = true;
			requestAnimationFrame(() => {
				flushQueued = false;
				for (const img of dirty) {
					track(img);
					const st = states.get(img);
					if (st && st.src !== srcOf(img)) {
						states.delete(img);
						clearOverlay(img);
					}
					consider(img);
				}
				dirty.clear();
			});
		}
	});
	/** Redraws on-screen overlays once per frame however many settings events arrive (slider drags). */
	var redrawQueued = false;
	function redrawAll() {
		gen++;
		if (redrawQueued) return;
		redrawQueued = true;
		requestAnimationFrame(() => {
			redrawQueued = false;
			for (const img of document.images) {
				const st = states.get(img);
				if (st && near.has(img)) draw(img, st);
			}
		});
	}
	function rescan() {
		if (modelState === "error") resetLandmarker();
		cache.clear();
		dropQueue();
		states = /* @__PURE__ */ new WeakMap();
		stats.analysed = stats.errors = 0;
		for (const img of document.images) {
			clearOverlay(img);
			consider(img);
		}
		updateStats();
	}
	function sampleReport() {
		return samples.map((s) => ({
			url: s.url,
			ms: s.ms,
			size: `${s.w}x${s.h}`,
			error: s.error,
			faces: s.faces.map((f) => ({
				openness: +openness(f).toFixed(3),
				jaw: +f.jaw.toFixed(3),
				gap: +f.gap.toFixed(3),
				smile: +f.smile.toFixed(3),
				frown: +f.frown.toFixed(3),
				brows: +f.brows.toFixed(3),
				blink: +f.blink.toFixed(3),
				open: isOpen(f),
				box: [
					f.box.x0,
					f.box.y0,
					f.box.x1,
					f.box.y1
				].map(Math.round)
			}))
		}));
	}
	var panel = createPanel({
		onChange(key) {
			if (key === "logging") return;
			if (key === "delegate") return rescan();
			if (key === "enabled" && !settings.enabled) {
				dropQueue();
				for (const img of document.images) clearOverlay(img);
				return;
			}
			if (key === "enabled") for (const img of document.images) consider(img);
			redrawAll();
			updateStats();
		},
		rescan,
		copySamples() {
			const text = JSON.stringify({
				settings,
				userAgent: navigator.userAgent,
				samples: sampleReport()
			}, null, 2);
			copyText(text).then(() => log.warn(`copied ${samples.length} samples to clipboard`), (e) => log.error("clipboard failed; samples follow", e, text));
		},
		logSamples() {
			console.table(sampleReport().flatMap((s) => s.faces.length ? s.faces.map((f, i) => ({
				url: s.url,
				face: i,
				...f,
				box: f.box.join(","),
				ms: s.ms
			})) : [{
				url: s.url,
				face: -1,
				ms: s.ms,
				error: s.error ?? "no face"
			}]));
		}
	});
	menuCommand("Show shutit panel", () => panel.show());
	menuCommand("Rescan thumbnails", rescan);
	mo.observe(document.documentElement, {
		subtree: true,
		childList: true,
		attributes: true,
		attributeFilter: ["src"]
	});
	for (const img of document.images) track(img);
	updateStats();
	log.info("started", {
		mediapipe: "1.3.0",
		settings: { ...settings }
	});
})();
