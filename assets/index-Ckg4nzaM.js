(function () {
  let e = document.createElement(`link`).relList;
  if (e && e.supports && e.supports(`modulepreload`)) return;
  for (let e of document.querySelectorAll(`link[rel="modulepreload"]`)) n(e);
  new MutationObserver((e) => {
    for (let t of e)
      if (t.type === `childList`)
        for (let e of t.addedNodes)
          e.tagName === `LINK` && e.rel === `modulepreload` && n(e);
  }).observe(document, { childList: !0, subtree: !0 });
  function t(e) {
    let t = {};
    return (
      e.integrity && (t.integrity = e.integrity),
      e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy),
      (t.credentials =
        e.crossOrigin === `use-credentials`
          ? `include`
          : e.crossOrigin === `anonymous`
            ? `omit`
            : `same-origin`),
      t
    );
  }
  function n(e) {
    if (e.ep) return;
    e.ep = !0;
    let n = t(e);
    fetch(e.href, n);
  }
})();
function e(e) {
  let t = Object.create(null);
  for (let n of e.split(`,`)) t[n] = 1;
  return (e) => e in t;
}
var t = {},
  n = [],
  r = () => {},
  i = () => !1,
  a = (e) =>
    e.charCodeAt(0) === 111 &&
    e.charCodeAt(1) === 110 &&
    (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97),
  o = (e) => e.startsWith(`onUpdate:`),
  s = Object.assign,
  c = (e, t) => {
    let n = e.indexOf(t);
    n > -1 && e.splice(n, 1);
  },
  l = Object.prototype.hasOwnProperty,
  u = (e, t) => l.call(e, t),
  d = Array.isArray,
  f = (e) => x(e) === `[object Map]`,
  p = (e) => x(e) === `[object Set]`,
  m = (e) => x(e) === `[object Date]`,
  h = (e) => typeof e == `function`,
  g = (e) => typeof e == `string`,
  _ = (e) => typeof e == `symbol`,
  v = (e) => typeof e == `object` && !!e,
  y = (e) => (v(e) || h(e)) && h(e.then) && h(e.catch),
  b = Object.prototype.toString,
  x = (e) => b.call(e),
  S = (e) => x(e).slice(8, -1),
  C = (e) => x(e) === `[object Object]`,
  w = (e) => g(e) && e !== `NaN` && e[0] !== `-` && `` + parseInt(e, 10) === e,
  ee = e(
    `,key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted`,
  ),
  te = 1e4,
  ne = (e) => {
    let t = Object.create(null),
      n = 0;
    return (r) => {
      let i = t[r];
      return i === void 0
        ? (++n > te && ((t = Object.create(null)), (n = 1)), (t[r] = e(r)))
        : i;
    };
  },
  re = /-\w/g,
  T = ne((e) => e.replace(re, (e) => e.slice(1).toUpperCase())),
  ie = /\B([A-Z])/g,
  E = ne((e) => e.replace(ie, `-$1`).toLowerCase()),
  ae = ne((e) => e.charAt(0).toUpperCase() + e.slice(1)),
  oe = ne((e) => (e ? `on${ae(e)}` : ``)),
  D = (e, t) => !Object.is(e, t),
  O = (e, ...t) => {
    for (let n = 0; n < e.length; n++) e[n](...t);
  },
  se = (e, t, n, r = !1) => {
    Object.defineProperty(e, t, {
      configurable: !0,
      enumerable: !1,
      writable: r,
      value: n,
    });
  },
  ce = (e) => {
    let t = parseFloat(e);
    return isNaN(t) ? e : t;
  },
  le,
  ue = () =>
    (le ||=
      typeof globalThis < `u`
        ? globalThis
        : typeof self < `u`
          ? self
          : typeof window < `u`
            ? window
            : typeof global < `u`
              ? global
              : {});
function k(e) {
  if (d(e)) {
    let t = {};
    for (let n = 0; n < e.length; n++) {
      let r = e[n],
        i = g(r) ? me(r) : k(r);
      if (i) for (let e in i) t[e] = i[e];
    }
    return t;
  }
  if (g(e) || v(e)) return e;
}
var de = /;(?![^(]*\))/g,
  fe = /:([^]+)/,
  pe = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function me(e) {
  let t = {};
  return (
    e
      .replace(pe, (e) => (e.startsWith(`/*`) ? `` : e))
      .split(de)
      .forEach((e) => {
        if (e) {
          let n = e.split(fe);
          n.length > 1 && (t[n[0].trim()] = n[1].trim());
        }
      }),
    t
  );
}
function A(e) {
  let t = ``;
  if (g(e)) t = e;
  else if (d(e))
    for (let n = 0; n < e.length; n++) {
      let r = A(e[n]);
      r && (t += r + ` `);
    }
  else if (v(e)) for (let n in e) e[n] && (t += n + ` `);
  return t.trim();
}
var he = e(
  `itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly`,
);
function ge(e) {
  return !!e || e === ``;
}
function _e(e, t, n) {
  if (e.length !== t.length) return !1;
  let r = !0;
  for (let i = 0; r && i < e.length; i++) r = xe(e[i], t[i], n);
  return r;
}
function ve(e, t, n) {
  if (e.size !== t.size) return !1;
  let r = Array.from(t),
    i = new Uint8Array(r.length);
  for (let t of e) {
    let e = -1;
    for (let a = 0; a < r.length; a++)
      if (!i[a] && xe(t, r[a], n)) {
        e = a;
        break;
      }
    if (e < 0) return !1;
    i[e] = 1;
  }
  return !0;
}
function ye(e, t, n) {
  let r = f(e),
    i = f(t);
  if (r || i || ((r = p(e)), (i = p(t)), r || i))
    return r && i ? ve(e, t, n) : !1;
  if (Object.keys(e).length !== Object.keys(t).length) return !1;
  for (let r in e) {
    let i = u(e, r),
      a = u(t, r);
    if ((i && !a) || (!i && a) || !xe(e[r], t[r], n)) return !1;
  }
  return Se(e) === Se(t);
}
function be(e, t, n, r) {
  n ||= [new Map(), new Map()];
  let [i, a] = n;
  if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
  (i.set(e, t), a.set(t, e));
  let o = r(e, t, n);
  return (i.delete(e), a.delete(t), o);
}
function xe(e, t, n) {
  if (e === t) return !0;
  let r = m(e),
    i = m(t);
  return r || i
    ? r && i
      ? e.getTime() === t.getTime()
      : !1
    : ((r = _(e)),
      (i = _(t)),
      r || i
        ? e === t
        : ((r = d(e)),
          (i = d(t)),
          r || i
            ? r && i
              ? be(e, t, n, _e)
              : !1
            : ((r = v(e)),
              (i = v(t)),
              r || i
                ? !r || !i
                  ? !1
                  : be(e, t, n, ye)
                : String(e) === String(t))));
}
function Se(e) {
  return Object.getPrototypeOf(e) === null &&
    e[Symbol.toPrimitive] == null &&
    typeof e.toString != `function` &&
    typeof e.valueOf != `function`
    ? x(e)
    : String(e);
}
var Ce = (e) => !!(e && e.__v_isRef === !0),
  we = (e) =>
    g(e)
      ? e
      : e == null
        ? ``
        : d(e) || (v(e) && (e.toString === b || !h(e.toString)))
          ? Ce(e)
            ? we(e.value)
            : JSON.stringify(e, Te, 2)
          : String(e),
  Te = (e, t) =>
    Ce(t)
      ? Te(e, t.value)
      : f(t)
        ? {
            [`Map(${t.size})`]: [...t.entries()].reduce(
              (e, [t, n], r) => ((e[Ee(t, r) + ` =>`] = n), e),
              {},
            ),
          }
        : p(t)
          ? { [`Set(${t.size})`]: [...t.values()].map((e) => Ee(e)) }
          : _(t)
            ? Ee(t)
            : v(t) && !d(t) && !C(t)
              ? String(t)
              : t,
  Ee = (e, t = ``) => (_(e) ? `Symbol(${e.description ?? t})` : e),
  j,
  De = class {
    constructor(e = !1) {
      ((this.detached = e),
        (this._active = !0),
        (this._on = 0),
        (this.effects = []),
        (this.cleanups = []),
        (this._isPaused = !1),
        (this._warnOnRun = !0),
        (this.__v_skip = !0),
        !e &&
          j &&
          (j.active
            ? ((this.parent = j),
              (this.index = (j.scopes || (j.scopes = [])).push(this) - 1))
            : ((this._active = !1), (this._warnOnRun = !1))));
    }
    get active() {
      return this._active;
    }
    pause() {
      if (this._active) {
        this._isPaused = !0;
        let e, t;
        if (this.scopes) {
          let n = this.scopes.slice();
          for (e = 0, t = n.length; e < t; e++) n[e].pause();
        }
        for (e = 0, t = this.effects.length; e < t; e++)
          this.effects[e].pause();
      }
    }
    resume() {
      if (this._active && this._isPaused) {
        this._isPaused = !1;
        let e, t;
        if (this.scopes) {
          let n = this.scopes.slice();
          for (e = 0, t = n.length; e < t; e++) n[e].resume();
        }
        let n = this.effects.slice();
        for (e = 0, t = n.length; e < t; e++) n[e].resume();
      }
    }
    run(e) {
      if (this._active) {
        let t = j;
        try {
          return ((j = this), e());
        } finally {
          j = t;
        }
      }
    }
    on() {
      ++this._on === 1 && ((this.prevScope = j), (j = this));
    }
    off() {
      if (this._on > 0 && --this._on === 0) {
        if (j === this) j = this.prevScope;
        else {
          let e = j;
          for (; e;) {
            if (e.prevScope === this) {
              e.prevScope = this.prevScope;
              break;
            }
            e = e.prevScope;
          }
        }
        this.prevScope = void 0;
      }
    }
    stop(e) {
      if (this._active) {
        this._active = !1;
        let t, n;
        for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].stop();
        for (
          this.effects.length = 0, t = 0, n = this.cleanups.length;
          t < n;
          t++
        )
          this.cleanups[t]();
        if (((this.cleanups.length = 0), this.scopes)) {
          let e = this.scopes.slice();
          for (t = 0, n = e.length; t < n; t++) e[t].stop(!0);
          this.scopes.length = 0;
        }
        if (!this.detached && this.parent && !e) {
          let e = this.parent.scopes.pop();
          e &&
            e !== this &&
            ((this.parent.scopes[this.index] = e), (e.index = this.index));
        }
        this.parent = void 0;
      }
    }
  };
function Oe() {
  return j;
}
var M,
  ke = new WeakSet(),
  Ae = class {
    constructor(e) {
      ((this.fn = e),
        (this.deps = void 0),
        (this.depsTail = void 0),
        (this.flags = 5),
        (this.next = void 0),
        (this.cleanup = void 0),
        (this.scheduler = void 0),
        j && (j.active ? j.effects.push(this) : (this.flags &= -2)));
    }
    pause() {
      this.flags |= 64;
    }
    resume() {
      this.flags & 64 &&
        ((this.flags &= -65),
        ke.has(this) && (ke.delete(this), this.trigger()));
    }
    notify() {
      (this.flags & 2 && !(this.flags & 32)) || this.flags & 8 || Pe(this);
    }
    run() {
      if (!(this.flags & 1)) return this.fn();
      ((this.flags |= 2), qe(this), Le(this));
      let e = M,
        t = Ue;
      ((M = this), (Ue = !0));
      try {
        return this.fn();
      } finally {
        (Re(this), (M = e), (Ue = t), (this.flags &= -3));
      }
    }
    stop() {
      if (this.flags & 1) {
        for (let e = this.deps; e; e = e.nextDep) Ve(e);
        ((this.deps = this.depsTail = void 0),
          qe(this),
          this.onStop && this.onStop(),
          (this.flags &= -2));
      }
    }
    trigger() {
      this.flags & 64
        ? ke.add(this)
        : this.scheduler
          ? this.scheduler()
          : this.runIfDirty();
    }
    runIfDirty() {
      ze(this) && this.run();
    }
    get dirty() {
      return ze(this);
    }
  },
  je = 0,
  Me,
  Ne;
function Pe(e, t = !1) {
  ((e.flags |= 8), t ? ((e.next = Ne), (Ne = e)) : ((e.next = Me), (Me = e)));
}
function Fe() {
  je++;
}
function Ie() {
  if (--je > 0) return;
  if (Ne) {
    let e = Ne;
    for (Ne = void 0; e;) {
      let t = e.next;
      ((e.next = void 0), (e.flags &= -9), (e = t));
    }
  }
  let e;
  for (; Me;) {
    let t = Me;
    for (Me = void 0; t;) {
      let n = t.next;
      if (((t.next = void 0), (t.flags &= -9), t.flags & 1))
        try {
          t.trigger();
        } catch (t) {
          e ||= t;
        }
      t = n;
    }
  }
  if (e) throw e;
}
function Le(e) {
  for (let t = e.deps; t; t = t.nextDep)
    ((t.version = -1),
      (t.prevActiveLink = t.dep.activeLink),
      (t.dep.activeLink = t));
}
function Re(e) {
  let t,
    n = e.depsTail,
    r = n;
  for (; r;) {
    let e = r.prevDep;
    (r.version === -1 ? (r === n && (n = e), Ve(r), He(r)) : (t = r),
      (r.dep.activeLink = r.prevActiveLink),
      (r.prevActiveLink = void 0),
      (r = e));
  }
  ((e.deps = t), (e.depsTail = n));
}
function ze(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (
      t.dep.version !== t.version ||
      (t.dep.computed && (Be(t.dep.computed) || t.dep.version !== t.version))
    )
      return !0;
  return !!e._dirty;
}
function Be(e) {
  if (
    (e.flags & 4 && !(e.flags & 16)) ||
    ((e.flags &= -17), e.globalVersion === Je) ||
    ((e.globalVersion = Je),
    !e.isSSR && e.flags & 128 && ((!e.deps && !e._dirty) || !ze(e)))
  )
    return;
  e.flags |= 2;
  let t = e.dep,
    n = M,
    r = Ue;
  ((M = e), (Ue = !0));
  try {
    Le(e);
    let n = e.fn(e._value);
    (t.version === 0 || D(n, e._value)) &&
      ((e.flags |= 128), (e._value = n), t.version++);
  } catch (e) {
    throw (t.version++, e);
  } finally {
    ((M = n), (Ue = r), Re(e), (e.flags &= -3));
  }
}
function Ve(e, t = !1) {
  let { dep: n, prevSub: r, nextSub: i } = e;
  if (
    (r && ((r.nextSub = i), (e.prevSub = void 0)),
    i && ((i.prevSub = r), (e.nextSub = void 0)),
    n.subs === e && ((n.subs = r), !r && n.computed))
  ) {
    n.computed.flags &= -5;
    for (let e = n.computed.deps; e; e = e.nextDep) Ve(e, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function He(e) {
  let { prevDep: t, nextDep: n } = e;
  (t && ((t.nextDep = n), (e.prevDep = void 0)),
    n && ((n.prevDep = t), (e.nextDep = void 0)));
}
var Ue = !0,
  We = [];
function Ge() {
  (We.push(Ue), (Ue = !1));
}
function Ke() {
  let e = We.pop();
  Ue = e === void 0 || e;
}
function qe(e) {
  let { cleanup: t } = e;
  if (((e.cleanup = void 0), t)) {
    let e = M;
    M = void 0;
    try {
      t();
    } finally {
      M = e;
    }
  }
}
var Je = 0,
  Ye = class {
    constructor(e, t) {
      ((this.sub = e),
        (this.dep = t),
        (this.version = t.version),
        (this.nextDep =
          this.prevDep =
          this.nextSub =
          this.prevSub =
          this.prevActiveLink =
            void 0));
    }
  },
  Xe = class {
    constructor(e) {
      ((this.computed = e),
        (this.version = 0),
        (this.activeLink = void 0),
        (this.subs = void 0),
        (this.map = void 0),
        (this.key = void 0),
        (this.sc = 0),
        (this.__v_skip = !0));
    }
    track(e) {
      if (!M || !Ue || M === this.computed) return;
      let t = this.activeLink;
      if (t === void 0 || t.sub !== M)
        ((t = this.activeLink = new Ye(M, this)),
          M.deps
            ? ((t.prevDep = M.depsTail),
              (M.depsTail.nextDep = t),
              (M.depsTail = t))
            : (M.deps = M.depsTail = t),
          Ze(t));
      else if (t.version === -1 && ((t.version = this.version), t.nextDep)) {
        let e = t.nextDep;
        ((e.prevDep = t.prevDep),
          t.prevDep && (t.prevDep.nextDep = e),
          (t.prevDep = M.depsTail),
          (t.nextDep = void 0),
          (M.depsTail.nextDep = t),
          (M.depsTail = t),
          M.deps === t && (M.deps = e));
      }
      return t;
    }
    trigger(e) {
      (this.version++, Je++, this.notify(e));
    }
    notify(e) {
      Fe();
      try {
        for (let e = this.subs; e; e = e.prevSub)
          e.sub.notify() && e.sub.dep.notify();
      } finally {
        Ie();
      }
    }
  };
function Ze(e) {
  if ((e.dep.sc++, e.sub.flags & 4)) {
    let t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let e = t.deps; e; e = e.nextDep) Ze(e);
    }
    let n = e.dep.subs;
    (n !== e && ((e.prevSub = n), n && (n.nextSub = e)), (e.dep.subs = e));
  }
}
var Qe = new WeakMap(),
  $e = Symbol(``),
  et = Symbol(``),
  tt = Symbol(``);
function N(e, t, n) {
  if (Ue && M) {
    let t = Qe.get(e);
    t || Qe.set(e, (t = new Map()));
    let r = t.get(n);
    (r || (t.set(n, (r = new Xe())), (r.map = t), (r.key = n)), r.track());
  }
}
function nt(e, t, n, r, i, a) {
  let o = Qe.get(e);
  if (!o) {
    Je++;
    return;
  }
  let s = (e) => {
    e && e.trigger();
  };
  if ((Fe(), t === `clear`)) o.forEach(s);
  else {
    let i = d(e),
      a = i && w(n);
    if (i && n === `length`) {
      let e = Number(r);
      o.forEach((t, n) => {
        (n === `length` || n === tt || (!_(n) && n >= e)) && s(t);
      });
    } else
      switch (
        ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(tt)), t)
      ) {
        case `add`:
          i ? a && s(o.get(`length`)) : (s(o.get($e)), f(e) && s(o.get(et)));
          break;
        case `delete`:
          i || (s(o.get($e)), f(e) && s(o.get(et)));
          break;
        case `set`:
          f(e) && s(o.get($e));
      }
  }
  Ie();
}
function rt(e) {
  let t = F(e);
  return t === e || (N(t, `iterate`, tt), P(e))
    ? t
    : Ht(e)
      ? Vt(e)
        ? t.map((e) => Gt(I(e)))
        : t.map(Gt)
      : t.map(I);
}
function it(e) {
  return (N((e = F(e)), `iterate`, tt), e);
}
function at(e, t) {
  return Ht(e) ? Gt(Vt(e) ? I(t) : t) : I(t);
}
var ot = {
  __proto__: null,
  [Symbol.iterator]() {
    return st(this, Symbol.iterator, (e) => at(this, e));
  },
  concat(...e) {
    return rt(this).concat(...e.map((e) => (d(e) ? rt(e) : e)));
  },
  entries() {
    return st(this, `entries`, (e) => ((e[1] = at(this, e[1])), e));
  },
  every(e, t) {
    return ut(this, `every`, e, t, void 0, arguments);
  },
  filter(e, t) {
    return ut(
      this,
      `filter`,
      e,
      t,
      (e) => e.map((e) => at(this, e)),
      arguments,
    );
  },
  find(e, t) {
    return ut(this, `find`, e, t, (e) => at(this, e), arguments);
  },
  findIndex(e, t) {
    return ut(this, `findIndex`, e, t, void 0, arguments);
  },
  findLast(e, t) {
    return ut(this, `findLast`, e, t, (e) => at(this, e), arguments);
  },
  findLastIndex(e, t) {
    return ut(this, `findLastIndex`, e, t, void 0, arguments);
  },
  forEach(e, t) {
    return ut(this, `forEach`, e, t, void 0, arguments);
  },
  includes(...e) {
    return ft(this, `includes`, e);
  },
  indexOf(...e) {
    return ft(this, `indexOf`, e);
  },
  join(e) {
    return rt(this).join(e);
  },
  lastIndexOf(...e) {
    return ft(this, `lastIndexOf`, e);
  },
  map(e, t) {
    return ut(this, `map`, e, t, void 0, arguments);
  },
  pop() {
    return pt(this, `pop`);
  },
  push(...e) {
    return pt(this, `push`, e);
  },
  reduce(e, ...t) {
    return dt(this, `reduce`, e, t);
  },
  reduceRight(e, ...t) {
    return dt(this, `reduceRight`, e, t);
  },
  shift() {
    return pt(this, `shift`);
  },
  some(e, t) {
    return ut(this, `some`, e, t, void 0, arguments);
  },
  splice(...e) {
    return pt(this, `splice`, e);
  },
  toReversed() {
    return rt(this).toReversed();
  },
  toSorted(e) {
    return rt(this).toSorted(e);
  },
  toSpliced(...e) {
    return rt(this).toSpliced(...e);
  },
  unshift(...e) {
    return pt(this, `unshift`, e);
  },
  values() {
    return st(this, `values`, (e) => at(this, e));
  },
};
function st(e, t, n) {
  let r = it(e),
    i = r[t],
    a = i.call(r);
  if (r !== e && !P(e)) {
    if (a[Symbol.toStringTag] === `Array Iterator`) {
      let e = Object.create(Object.getPrototypeOf(a));
      return (
        (e.next = () => ct(a.next(), n)),
        i !== lt[t] &&
          Object.defineProperties(e, {
            return: {
              get() {
                let e = a.return;
                return typeof e == `function` ? e.bind(a) : e;
              },
            },
            throw: {
              get() {
                let e = a.throw;
                return typeof e == `function` ? e.bind(a) : e;
              },
            },
          }),
        e
      );
    }
    ((a._next = a.next), (a.next = () => ct(a._next(), n)));
  }
  return a;
}
function ct(e, t) {
  return (e.done || (e.value = t(e.value)), e);
}
var lt = Array.prototype;
function ut(e, t, n, r, i, a) {
  let o = it(e),
    s = o !== e && !P(e),
    c = o[t];
  if (c !== lt[t]) {
    let t = c.apply(e, a);
    return s ? I(t) : t;
  }
  let l = n;
  o !== e &&
    (s
      ? (l = function (t, r) {
          return n.call(this, at(e, t), r, e);
        })
      : n.length > 2 &&
        (l = function (t, r) {
          return n.call(this, t, r, e);
        }));
  let u = c.call(o, l, r);
  return s && i ? i(u) : u;
}
function dt(e, t, n, r) {
  let i = it(e),
    a = i !== e && !P(e),
    o = n,
    s = !1;
  i !== e &&
    (a
      ? ((s = r.length === 0),
        (o = function (t, r, i) {
          return (
            s && ((s = !1), (t = at(e, t))),
            n.call(this, t, at(e, r), i, e)
          );
        }))
      : n.length > 3 &&
        (o = function (t, r, i) {
          return n.call(this, t, r, i, e);
        }));
  let c = i[t](o, ...r);
  return s ? at(e, c) : c;
}
function ft(e, t, n) {
  let r = F(e);
  N(r, `iterate`, tt);
  let i = r[t](...n);
  return (i === -1 || i === !1) && Ut(n[0])
    ? ((n[0] = F(n[0])), r[t](...n))
    : i;
}
function pt(e, t, n = []) {
  (Ge(), Fe());
  let r = F(e)[t].apply(e, n);
  return (Ie(), Ke(), r);
}
var mt = e(`__proto__,__v_isRef,__isVue`),
  ht = new Set(
    Object.getOwnPropertyNames(Symbol)
      .filter((e) => e !== `arguments` && e !== `caller`)
      .map((e) => Symbol[e])
      .filter(_),
  );
function gt(e) {
  _(e) || (e = String(e));
  let t = F(this);
  return (N(t, `has`, e), t.hasOwnProperty(e));
}
var _t = class {
    constructor(e = !1, t = !1) {
      ((this._isReadonly = e), (this._isShallow = t));
    }
    get(e, t, n) {
      if (t === `__v_skip`) return e.__v_skip;
      let r = this._isReadonly,
        i = this._isShallow;
      if (t === `__v_isReactive`) return !r;
      if (t === `__v_isReadonly`) return r;
      if (t === `__v_isShallow`) return i;
      if (t === `__v_raw`)
        return n === (r ? (i ? Ft : Pt) : i ? Nt : Mt).get(e) ||
          Object.getPrototypeOf(e) === Object.getPrototypeOf(n)
          ? e
          : void 0;
      let a = d(e);
      if (!r) {
        let e;
        if (a && (e = ot[t])) return e;
        if (t === `hasOwnProperty`) return gt;
      }
      let o = Reflect.get(e, t, L(e) ? e : n);
      if ((_(t) ? ht.has(t) : mt(t)) || (r || N(e, `get`, t), i)) return o;
      if (L(o)) {
        let e = a && w(t) ? o : o.value;
        return r && v(e) ? zt(e) : e;
      }
      return v(o) ? (r ? zt(o) : Lt(o)) : o;
    }
  },
  vt = class extends _t {
    constructor(e = !1) {
      super(!1, e);
    }
    set(e, t, n, r) {
      let i = e[t],
        a = d(e) && w(t);
      if (!this._isShallow) {
        let e = Ht(i);
        if ((!P(n) && !Ht(n) && ((i = F(i)), (n = F(n))), !a && L(i) && !L(n)))
          return (e || (i.value = n), !0);
      }
      let o = a ? Number(t) < e.length : u(e, t),
        s = Reflect.set(e, t, n, L(e) ? e : r);
      return (
        e === F(r) &&
          s &&
          (o ? D(n, i) && nt(e, `set`, t, n, i) : nt(e, `add`, t, n)),
        s
      );
    }
    deleteProperty(e, t) {
      let n = u(e, t),
        r = e[t],
        i = Reflect.deleteProperty(e, t);
      return (i && n && nt(e, `delete`, t, void 0, r), i);
    }
    has(e, t) {
      let n = Reflect.has(e, t);
      return ((_(t) && ht.has(t)) || N(e, `has`, t), n);
    }
    ownKeys(e) {
      return (N(e, `iterate`, d(e) ? `length` : $e), Reflect.ownKeys(e));
    }
  },
  yt = class extends _t {
    constructor(e = !1) {
      super(!0, e);
    }
    set(e, t) {
      return !0;
    }
    deleteProperty(e, t) {
      return !0;
    }
  },
  bt = new vt(),
  xt = new yt(),
  St = new vt(!0),
  Ct = (e) => e,
  wt = (e) => Reflect.getPrototypeOf(e);
function Tt(e, t, n) {
  return function (...r) {
    let i = this.__v_raw,
      a = F(i),
      o = f(a),
      c = e === `entries` || (e === Symbol.iterator && o),
      l = e === `keys` && o,
      u = i[e](...r),
      d = n ? Ct : t ? Gt : I;
    return (
      !t && N(a, `iterate`, l ? et : $e),
      s(Object.create(u), {
        next() {
          let { value: e, done: t } = u.next();
          return t
            ? { value: e, done: t }
            : { value: c ? [d(e[0]), d(e[1])] : d(e), done: t };
        },
      })
    );
  };
}
function Et(e) {
  return function (...t) {
    return e === `delete` ? !1 : e === `clear` ? void 0 : this;
  };
}
function Dt(e, t) {
  let n = {
    get(n) {
      let r = this.__v_raw,
        i = F(r),
        a = F(n);
      e || (D(n, a) && N(i, `get`, n), N(i, `get`, a));
      let { has: o } = wt(i),
        s = t ? Ct : e ? Gt : I;
      if (o.call(i, n)) return s(r.get(n));
      if (o.call(i, a)) return s(r.get(a));
      r !== i && r.get(n);
    },
    get size() {
      let t = this.__v_raw;
      return (!e && N(F(t), `iterate`, $e), t.size);
    },
    has(t) {
      let n = this.__v_raw,
        r = F(n),
        i = F(t);
      return (
        e || (D(t, i) && N(r, `has`, t), N(r, `has`, i)),
        t === i ? n.has(t) : n.has(t) || n.has(i)
      );
    },
    forEach(n, r) {
      let i = this,
        a = i.__v_raw,
        o = F(a),
        s = t ? Ct : e ? Gt : I;
      return (
        !e && N(o, `iterate`, $e),
        a.forEach((e, t) => n.call(r, s(e), s(t), i))
      );
    },
  };
  return (
    s(
      n,
      e
        ? {
            add: Et(`add`),
            set: Et(`set`),
            delete: Et(`delete`),
            clear: Et(`clear`),
          }
        : {
            add(e) {
              let n = F(this),
                r = wt(n),
                i = F(e),
                a = !t && !P(e) && !Ht(e) ? i : e;
              return (
                r.has.call(n, a) ||
                  (D(e, a) && r.has.call(n, e)) ||
                  (D(i, a) && r.has.call(n, i)) ||
                  (n.add(a), nt(n, `add`, a, a)),
                this
              );
            },
            set(e, n) {
              t || P(n) || Ht(n) || (n = F(n));
              let r = F(this),
                { has: i, get: a } = wt(r),
                o = i.call(r, e);
              o ||= ((e = F(e)), i.call(r, e));
              let s = a.call(r, e);
              return (
                r.set(e, n),
                o ? D(n, s) && nt(r, `set`, e, n, s) : nt(r, `add`, e, n),
                this
              );
            },
            delete(e) {
              let t = F(this),
                { has: n, get: r } = wt(t),
                i = n.call(t, e);
              i ||= ((e = F(e)), n.call(t, e));
              let a = r ? r.call(t, e) : void 0,
                o = t.delete(e);
              return (i && nt(t, `delete`, e, void 0, a), o);
            },
            clear() {
              let e = F(this),
                t = e.size !== 0,
                n = e.clear();
              return (t && nt(e, `clear`, void 0, void 0, void 0), n);
            },
          },
    ),
    [`keys`, `values`, `entries`, Symbol.iterator].forEach((r) => {
      n[r] = Tt(r, e, t);
    }),
    n
  );
}
function Ot(e, t) {
  let n = Dt(e, t);
  return (r, i, a) =>
    i === `__v_isReactive`
      ? !e
      : i === `__v_isReadonly`
        ? e
        : i === `__v_isShallow`
          ? t
          : i === `__v_raw`
            ? r
            : Reflect.get(u(n, i) && i in r ? n : r, i, a);
}
var kt = { get: Ot(!1, !1) },
  At = { get: Ot(!1, !0) },
  jt = { get: Ot(!0, !1) },
  Mt = new WeakMap(),
  Nt = new WeakMap(),
  Pt = new WeakMap(),
  Ft = new WeakMap();
function It(e) {
  switch (e) {
    case `Object`:
    case `Array`:
      return 1;
    case `Map`:
    case `Set`:
    case `WeakMap`:
    case `WeakSet`:
      return 2;
    default:
      return 0;
  }
}
function Lt(e) {
  return Ht(e) ? e : Bt(e, !1, bt, kt, Mt);
}
function Rt(e) {
  return Bt(e, !1, St, At, Nt);
}
function zt(e) {
  return Bt(e, !0, xt, jt, Pt);
}
function Bt(e, t, n, r, i) {
  if (
    !v(e) ||
    (e.__v_raw && !(t && e.__v_isReactive)) ||
    e.__v_skip ||
    !Object.isExtensible(e)
  )
    return e;
  let a = i.get(e);
  if (a) return a;
  let o = It(S(e));
  if (o === 0) return e;
  let s = new Proxy(e, o === 2 ? r : n);
  return (i.set(e, s), s);
}
function Vt(e) {
  return Ht(e) ? Vt(e.__v_raw) : !!(e && e.__v_isReactive);
}
function Ht(e) {
  return !!(e && e.__v_isReadonly);
}
function P(e) {
  return !!(e && e.__v_isShallow);
}
function Ut(e) {
  return e ? !!e.__v_raw : !1;
}
function F(e) {
  let t = e && e.__v_raw;
  return t ? F(t) : e;
}
function Wt(e) {
  return (
    !u(e, `__v_skip`) && Object.isExtensible(e) && se(e, `__v_skip`, !0),
    e
  );
}
var I = (e) => (v(e) ? Lt(e) : e),
  Gt = (e) => (v(e) ? zt(e) : e);
function L(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function R(e) {
  return Kt(e, !1);
}
function Kt(e, t) {
  return L(e) ? e : new qt(e, t);
}
var qt = class {
  constructor(e, t) {
    ((this.dep = new Xe()),
      (this.__v_isRef = !0),
      (this.__v_isShallow = !1),
      (this._rawValue = t ? e : F(e)),
      (this._value = t ? e : I(e)),
      (this.__v_isShallow = t));
  }
  get value() {
    return (this.dep.track(), this._value);
  }
  set value(e) {
    let t = this._rawValue,
      n = this.__v_isShallow || P(e) || Ht(e);
    ((e = n ? e : F(e)),
      D(e, t) &&
        ((this._rawValue = e),
        (this._value = n ? e : I(e)),
        this.dep.trigger()));
  }
};
function z(e) {
  return L(e) ? e.value : e;
}
var Jt = {
  get: (e, t, n) => (t === `__v_raw` ? e : z(Reflect.get(e, t, n))),
  set: (e, t, n, r) => {
    let i = e[t];
    return L(i) && !L(n) ? ((i.value = n), !0) : Reflect.set(e, t, n, r);
  },
};
function Yt(e) {
  return Vt(e) ? e : new Proxy(e, Jt);
}
var Xt = class {
  constructor(e, t, n) {
    ((this.fn = e),
      (this.setter = t),
      (this._value = void 0),
      (this.dep = new Xe(this)),
      (this.__v_isRef = !0),
      (this.deps = void 0),
      (this.depsTail = void 0),
      (this.flags = 16),
      (this.globalVersion = Je - 1),
      (this.next = void 0),
      (this.effect = this),
      (this.__v_isReadonly = !t),
      (this.isSSR = n));
  }
  notify() {
    if (((this.flags |= 16), !(this.flags & 8) && M !== this))
      return (Pe(this, !0), !0);
  }
  get value() {
    let e = this.dep.track();
    return (Be(this), e && (e.version = this.dep.version), this._value);
  }
  set value(e) {
    this.setter && this.setter(e);
  }
};
function Zt(e, t, n = !1) {
  let r, i;
  return (h(e) ? (r = e) : ((r = e.get), (i = e.set)), new Xt(r, i, n));
}
var Qt = {},
  $t = new WeakMap(),
  en = void 0;
function tn(e, t = !1, n = en) {
  if (n) {
    let t = $t.get(n);
    (t || $t.set(n, (t = [])), t.push(e));
  }
}
function nn(e, n, i = t) {
  let {
      immediate: a,
      deep: o,
      once: s,
      scheduler: l,
      augmentJob: u,
      call: f,
    } = i,
    p = (e) => (o ? e : P(e) || o === !1 || o === 0 ? rn(e, 1) : rn(e)),
    m,
    g,
    _,
    v,
    y = !1,
    b = !1;
  if (
    (L(e)
      ? ((g = () => e.value), (y = P(e)))
      : Vt(e)
        ? ((g = () => p(e)), (y = !0))
        : d(e)
          ? ((b = !0),
            (y = e.some((e) => Vt(e) || P(e))),
            (g = () =>
              e.map((e) => {
                if (L(e)) return e.value;
                if (Vt(e)) return p(e);
                if (h(e)) return f ? f(e, 2) : e();
              })))
          : (g = h(e)
              ? n
                ? f
                  ? () => f(e, 2)
                  : e
                : () => {
                    if (_) {
                      Ge();
                      try {
                        _();
                      } finally {
                        Ke();
                      }
                    }
                    let t = en;
                    en = m;
                    try {
                      return f ? f(e, 3, [v]) : e(v);
                    } finally {
                      en = t;
                    }
                  }
              : r),
    n && o)
  ) {
    let e = g,
      t = o === !0 ? 1 / 0 : o;
    g = () => rn(e(), t);
  }
  let x = Oe(),
    S = () => {
      (m.stop(), x && x.active && c(x.effects, m));
    };
  if (s && n) {
    let e = n;
    n = (...t) => {
      try {
        return e(...t);
      } finally {
        S();
      }
    };
  }
  let C = b ? Array(e.length).fill(Qt) : Qt,
    w = (e) => {
      if (m.flags & 1 && (m.dirty || e)) {
        if (n) {
          let t = m.run();
          if (e || o || y || (b ? t.some((e, t) => D(e, C[t])) : D(t, C))) {
            let e = en;
            Ge();
            try {
              (_ && _(), (en = m));
              let e = [t, C === Qt ? void 0 : b && C[0] === Qt ? [] : C, v];
              ((C = t), f ? f(n, 3, e) : n(...e));
            } finally {
              ((en = e), Ke());
            }
          }
        } else m.run();
      }
    };
  return (
    u && u(w),
    (m = new Ae(g)),
    (m.scheduler = l ? () => l(w, !1) : w),
    (v = (e) => tn(e, !1, m)),
    (_ = m.onStop =
      () => {
        let e = $t.get(m);
        if (e) {
          if (f) f(e, 4);
          else for (let t of e) t();
          $t.delete(m);
        }
      }),
    n ? (a ? w(!0) : (C = m.run())) : l ? l(w.bind(null, !0), !0) : m.run(),
    (S.pause = m.pause.bind(m)),
    (S.resume = m.resume.bind(m)),
    (S.stop = S),
    S
  );
}
function rn(e, t = 1 / 0, n) {
  if (
    t <= 0 ||
    !v(e) ||
    e.__v_skip ||
    ((n ||= new Map()), (n.get(e) || 0) >= t)
  )
    return e;
  if ((n.set(e, t), t--, L(e))) rn(e.value, t, n);
  else if (d(e)) for (let r = 0; r < e.length; r++) rn(e[r], t, n);
  else if (p(e) || f(e))
    e.forEach((e) => {
      rn(e, t, n);
    });
  else if (C(e)) {
    for (let r in e) rn(e[r], t, n);
    for (let r of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, r) && rn(e[r], t, n);
  }
  return e;
}
function an(e, t, n, r) {
  try {
    return r ? e(...r) : e();
  } catch (e) {
    on(e, t, n);
  }
}
function B(e, t, n, r) {
  if (h(e)) {
    let i = an(e, t, n, r);
    return (
      i &&
        y(i) &&
        i.catch((e) => {
          on(e, t, n, void 0, !0);
        }),
      i
    );
  }
  if (d(e)) {
    let i = [];
    for (let a = 0; a < e.length; a++) i.push(B(e[a], t, n, r));
    return i;
  }
}
function on(e, n, r, i = !0, a = !1) {
  let o = n ? n.vnode : null,
    { errorHandler: s, throwUnhandledErrorInProduction: c } =
      (n && n.appContext.config) || t;
  if (n) {
    let t = n.parent,
      i = n.proxy,
      o = `https://vuejs.org/error-reference/#runtime-${r}`;
    for (; t;) {
      let n = t.ec;
      if (n && !t.isUnmounted && (!a || t.scope.active)) {
        for (let t = 0; t < n.length; t++) if (n[t](e, i, o) === !1) return;
      }
      t = t.parent;
    }
    if (s) {
      (Ge(), an(s, null, 10, [e, i, o]), Ke());
      return;
    }
  }
  sn(e, r, o, i, c);
}
function sn(e, t, n, r = !0, i = !1) {
  if (i) throw e;
  console.error(e);
}
var V = [],
  cn = -1,
  ln = [],
  un = null,
  dn = 0,
  fn = Promise.resolve(),
  pn = null;
function mn(e) {
  let t = pn || fn;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function hn(e) {
  let t = cn + 1,
    n = V.length;
  for (; t < n;) {
    let r = (t + n) >>> 1,
      i = V[r],
      a = Cn(i);
    a < e || (a === e && i.flags & 2) ? (t = r + 1) : (n = r);
  }
  return t;
}
function gn(e) {
  if (!(e.flags & 1)) {
    let t = Cn(e),
      n = V[V.length - 1];
    (!n || (!(e.flags & 2) && t >= Cn(n)) ? V.push(e) : V.splice(hn(t), 0, e),
      (e.flags |= 1),
      _n());
  }
}
function _n() {
  pn ||= fn.then(wn);
}
function vn(e) {
  if (!d(e))
    un && e.id === -1
      ? un.splice(dn + 1, 0, e)
      : e.flags & 1 || (ln.push(e), (e.flags |= 1));
  else for (let t = 0; t < e.length; t++) ln.push(e[t]);
  _n();
}
function yn(e, t, n, r = cn + 1) {
  for (; r < V.length; r++) {
    let n = V[r];
    if (n && n.flags & 2) {
      if ((e && n.id !== e.uid) || (t !== void 0 && !(n.id >= t))) continue;
      (V.splice(r, 1),
        (r = e ? r - 1 : cn),
        n.flags & 4 && (n.flags &= -2),
        n(),
        n.flags & 4 || (n.flags &= -2));
    }
  }
}
function bn(e, t, n = 0) {
  if (ln.length) {
    let e = ln,
      r = 0;
    if (t) {
      e = [];
      for (let i = 0; i < ln.length; i++) {
        let a = ln[i];
        (a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n)
          ? (ln[r++] = a)
          : e.push(a);
      }
    }
    let i = [...new Set(e)].sort((e, t) => Cn(e) - Cn(t));
    if (((ln.length = r), un)) {
      for (let e = 0; e < i.length; e++) un.push(i[e]);
      return;
    }
    for (un = i, dn = 0; dn < un.length; dn++) {
      let e = un[dn];
      (e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), (e.flags &= -2));
    }
    ((un = null), (dn = 0));
  }
}
var xn = !1;
function Sn(e, t) {
  if (xn) {
    e();
    return;
  }
  let n = t === void 0 ? void 0 : new Set(ln);
  (e(), (xn = !0));
  try {
    (yn(void 0, t), bn(void 0, n, t));
  } finally {
    xn = !1;
  }
}
var Cn = (e) => (e.id == null ? (e.flags & 2 ? -1 : 1 / 0) : e.id);
function wn(e) {
  try {
    for (cn = 0; cn < V.length; cn++) {
      let e = V[cn];
      e &&
        !(e.flags & 8) &&
        (e.flags & 4 && (e.flags &= -2),
        an(e, e.i, e.i ? 15 : 14),
        e.flags & 4 || (e.flags &= -2));
    }
  } finally {
    for (; cn < V.length; cn++) {
      let e = V[cn];
      e && (e.flags &= -2);
    }
    ((cn = -1),
      (V.length = 0),
      bn(e),
      (pn = null),
      (V.length || ln.length) && wn(e));
  }
}
var H = null,
  Tn = null;
function En(e) {
  let t = H;
  return ((H = e), (Tn = (e && e.type.__scopeId) || null), t);
}
function Dn(e, t = H, n) {
  if (!t || e._n) return e;
  let r = (...n) => {
    r._d && Zi(-1);
    let i = En(t),
      a = Ji.length,
      o;
    try {
      o = e(...n);
    } finally {
      for (let e = Ji.length; e > a; e--) Yi();
      (En(i), r._d && Zi(1));
    }
    return o;
  };
  return ((r._n = !0), (r._c = !0), (r._d = !0), r);
}
function On(e, t, n, r) {
  let i = e;
  if (r === `beforeMount`) e._mount = e;
  else if (r === `beforeUpdate`) {
    let n = t && t._mount;
    n && ((n._latest = e), (e._mount = n));
  } else if (r === `mounted`) {
    let t = e._latest;
    ((e._mount = e._latest = void 0), t && ((i = t), (t._mount = void 0)));
  }
  let a = i.dirs,
    o = t && t.dirs;
  for (let c = 0; c < a.length; c++) {
    let l = a[c];
    o
      ? (l.oldValue = o[c].value)
      : r === `mounted` &&
        l.oldValue !== void 0 &&
        (l = s({}, l, { oldValue: void 0 }));
    let u = l.dir[r];
    u && (Ge(), B(u, n, 8, [e.el, l, i, t]), Ke());
  }
}
function kn(e, t) {
  if (Q) {
    let n = Q.provides,
      r = Q.parent && Q.parent.provides;
    (r === n && (n = Q.provides = Object.create(r)), (n[e] = t));
  }
}
function An(e, t, n = !1) {
  let r = va();
  if (r || ti) {
    let i = ti
      ? ti._context.provides
      : r
        ? r.parent == null || r.ce
          ? r.vnode.appContext && r.vnode.appContext.provides
          : r.parent.provides
        : void 0;
    if (i && e in i) return i[e];
    if (arguments.length > 1) return n && h(t) ? t.call(r && r.proxy) : t;
  }
}
var jn = Symbol.for(`v-scx`),
  Mn = () => An(jn);
function Nn(e, t, n) {
  return Pn(e, t, n);
}
function Pn(e, n, i = t) {
  let { immediate: a, deep: o, flush: c, once: l } = i,
    u = s({}, i),
    d = (n && a) || (!n && c !== `post`),
    f;
  if (wa) {
    if (c === `sync`) {
      let e = Mn();
      f = e.__watcherHandles ||= [];
    } else if (!d) {
      let e = () => {};
      return ((e.stop = r), (e.resume = r), (e.pause = r), e);
    }
  }
  let p = Q;
  u.call = (e, t, n) => B(e, p, t, n);
  let m = !1;
  (c === `post`
    ? (u.scheduler = (e) => {
        ((e.i = p), W(e, p && p.suspense));
      })
    : c !== `sync` &&
      ((m = !0),
      (u.scheduler = (e, t) => {
        t ? e() : gn(e);
      })),
    (u.augmentJob = (e) => {
      (n && (e.flags |= 4),
        m && ((e.flags |= 2), p && ((e.id = p.uid), (e.i = p))));
    }));
  let h = nn(e, n, u);
  return (wa && (f ? f.push(h) : d && h()), h);
}
function Fn(e, t, n) {
  let r = this.proxy,
    i = g(e) ? (e.includes(`.`) ? In(r, e) : () => r[e]) : e.bind(r, r),
    a;
  h(t) ? (a = t) : ((a = t.handler), (n = t));
  let o = xa(this),
    s = Pn(i, a.bind(r), n);
  return (o(), s);
}
function In(e, t) {
  let n = t.split(`.`);
  return () => {
    let t = e;
    for (let e = 0; e < n.length && t; e++) t = t[n[e]];
    return t;
  };
}
var Ln = new WeakMap(),
  Rn = Symbol(`_vte`),
  zn = (e) => e.__isTeleport,
  Bn = (e) => e && (e.disabled || e.disabled === ``),
  Vn = (e) => e && (e.defer || e.defer === ``),
  Hn = (e) => typeof SVGElement < `u` && e instanceof SVGElement,
  Un = (e) => typeof MathMLElement == `function` && e instanceof MathMLElement,
  Wn = (e, t) => {
    let n = e && e.to;
    return g(n) ? (t ? t(n) : null) : n;
  },
  Gn = {
    name: `Teleport`,
    __isTeleport: !0,
    process(e, t, n, r, i, a, o, s, c, l) {
      let {
          mc: u,
          pc: d,
          pbc: f,
          o: {
            insert: p,
            querySelector: m,
            createText: h,
            createComment: g,
            parentNode: _,
          },
        } = l,
        v = Bn(t.props),
        { dynamicChildren: y } = t,
        b = (e, t, n) => {
          e.shapeFlag & 16 && u(e.children, t, n, i, a, o, s, c);
        },
        x = (e = t) => {
          let n = Bn(e.props),
            r = (e.target = Wn(e.props, m)),
            a = Xn(r, e, h, p);
          r &&
            (o !== `svg` && Hn(r)
              ? (o = `svg`)
              : o !== `mathml` && Un(r) && (o = `mathml`),
            i &&
              i.isCE &&
              (
                i.ce._teleportTargets || (i.ce._teleportTargets = new Set())
              ).add(r),
            n || (b(e, r, a), Yn(e, !1)));
        },
        S = (e) => {
          let t = () => {
            if (Ln.get(e) === t) {
              if ((Ln.delete(e), Bn(e.props))) {
                let t = _(e.el) || n;
                (b(e, t, e.anchor), Yn(e, !0));
              }
              x(e);
            }
          };
          (Ln.set(e, t), W(t, a));
        };
      if (e == null) {
        let e = (t.el = h(``)),
          i = (t.anchor = h(``));
        if ((p(e, n, r), p(i, n, r), Vn(t.props) || (a && a.pendingBranch))) {
          S(t);
          return;
        }
        (v && (b(t, n, i), Yn(t, !0)), x());
      } else {
        t.el = e.el;
        let r = (t.anchor = e.anchor),
          u = Ln.get(e);
        if (u) {
          ((u.flags |= 8), Ln.delete(e), S(t));
          return;
        }
        t.targetStart = e.targetStart;
        let p = (t.target = e.target),
          h = (t.targetAnchor = e.targetAnchor),
          g = Bn(e.props),
          _ = g ? n : p,
          b = g ? r : h;
        if (
          (o === `svg` || Hn(p)
            ? (o = `svg`)
            : (o === `mathml` || Un(p)) && (o = `mathml`),
          y
            ? (f(e.dynamicChildren, y, _, i, a, o, s), Ri(e, t, !0))
            : c || d(e, t, _, b, i, a, o, s, !1),
          v)
        )
          g
            ? t.props &&
              e.props &&
              t.props.to !== e.props.to &&
              (t.props.to = e.props.to)
            : Kn(t, n, r, l, 1);
        else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
          let e = Wn(t.props, m);
          e && ((t.target = e), Kn(t, e, null, l, 0));
        } else g && Kn(t, p, h, l, 1);
        Yn(t, v);
      }
    },
    remove(e, t, n, { um: r, o: { remove: i } }, a) {
      let {
          shapeFlag: o,
          children: s,
          anchor: c,
          targetStart: l,
          targetAnchor: u,
          target: d,
          props: f,
        } = e,
        p = Bn(f),
        m = a || !p,
        h = Ln.get(e);
      if (
        (h && ((h.flags |= 8), Ln.delete(e)),
        d && (i(l), i(u)),
        a && i(c),
        !h && (p || d) && o & 16)
      )
        for (let e = 0; e < s.length; e++) {
          let i = s[e];
          r(i, t, n, m, !!i.dynamicChildren);
        }
    },
    move: Kn,
    hydrate: qn,
  };
function Kn(e, t, n, { o: { insert: r }, m: i }, a = 2) {
  a === 0 &&
    (e.targetStart && r(e.targetStart, t, n),
    r(e.targetAnchor, t, n),
    (n = e.targetAnchor));
  let { el: o, anchor: s, shapeFlag: c, children: l, props: u } = e,
    d = a === 2;
  if ((d && r(o, t, n), !Ln.has(e) && (!d || Bn(u)) && c & 16))
    for (let e = 0; e < l.length; e++) i(l[e], t, n, 2);
  d && r(s, t, n);
}
function qn(
  e,
  t,
  n,
  r,
  i,
  a,
  {
    o: {
      nextSibling: o,
      parentNode: s,
      querySelector: c,
      insert: l,
      createText: u,
    },
  },
  d,
) {
  function f(e, n) {
    let r = n;
    for (; r;) {
      if (r && r.nodeType === 8) {
        if (r.data === `teleport start anchor`) t.targetStart = r;
        else if (r.data === `teleport anchor`) {
          ((t.targetAnchor = r),
            (e._lpa = t.targetAnchor && o(t.targetAnchor)));
          break;
        }
      }
      r = o(r);
    }
  }
  function p(e, t) {
    t.anchor = d(o(e), t, s(e), n, r, i, a);
  }
  let m = (t.target = Wn(t.props, c)),
    h = Bn(t.props);
  if (m) {
    let c = m._lpa || m.firstChild;
    (t.shapeFlag & 16 &&
      (h
        ? (f(m, c),
          p(e, t),
          t.targetAnchor || Xn(m, t, u, l, s(e) === m ? e : null))
        : ((t.anchor = o(e)),
          f(m, c),
          t.targetAnchor || Xn(m, t, u, l),
          d(c && o(c), t, m, n, r, i, a))),
      Yn(t, h));
  } else
    h &&
      t.shapeFlag & 16 &&
      (p(e, t), (t.targetStart = e), (t.targetAnchor = o(e)));
  return t.anchor && o(t.anchor);
}
var Jn = Gn;
function Yn(e, t) {
  let n = e.ctx;
  n && n.ut && (t ? n.ut(e.el, e.anchor) : n.ut(e.targetStart, e.targetAnchor));
}
function Xn(e, t, n, r, i = null) {
  let a = (t.targetStart = n(``)),
    o = (t.targetAnchor = n(``));
  return ((a[Rn] = o), e && (r(a, e, i), r(o, e, i)), o);
}
var Zn = Symbol(`_leaveCb`);
function Qn(e) {
  let t = e[0];
  if (e.length > 1) {
    for (let n of e)
      if (n.type !== K) {
        t = n;
        break;
      }
  }
  return t;
}
function $n(e) {
  if (!cr(e)) return zn(e.type) && e.children ? Qn(e.children) : e;
  if (e.component) return e.component.subTree;
  let { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16) return n[0];
    if (t & 32 && h(n.default)) return n.default();
  }
}
function er(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    let n = e.component.subTree;
    er((zn(n.type) && $n(n)) || n, t);
  } else if (e.shapeFlag & 128) {
    let n = e.suspense;
    if (n) {
      let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
      e && er(e, t.clone(e));
    } else
      ((e.ssContent.transition = t.clone(e.ssContent)),
        (e.ssFallback.transition = t.clone(e.ssFallback)));
  } else if (((e.transition = t), e.type === G && d(e.children))) {
    let n = ci(e.children, !1);
    n && er(n, t);
  }
}
function tr(e) {
  if (e.component) return tr(e.component.subTree);
  if (e.type === G) {
    let t = d(e.children) && ci(e.children, !1);
    return t ? tr(t) : void 0;
  }
  if (e.type !== K) return e;
}
function nr(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + `-`, 0, 0];
}
function rr(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var ir = new WeakMap();
function ar(e, n, r, a, o = !1) {
  if (d(e)) {
    e.forEach((e, t) => ar(e, n && (d(n) ? n[t] : n), r, a, o));
    return;
  }
  if (sr(a) && !o) {
    a.shapeFlag & 512 &&
      a.type.__asyncResolved &&
      a.component.subTree.component &&
      ar(e, n, r, a.component.subTree);
    return;
  }
  let s = a.shapeFlag & 4 ? Ma(a.component) : a.el,
    l = o ? null : s,
    { i: f, r: p } = e,
    m = n && n.r,
    _ = f.refs === t ? (f.refs = {}) : f.refs,
    v = f.setupState,
    y = F(v),
    b = v === t ? i : (e) => !rr(_, e) && u(y, e),
    x = (e, t) => !(t && rr(_, t));
  if (m != null && m !== p) {
    if ((or(n), g(m))) ((_[m] = null), b(m) && (v[m] = null));
    else if (L(m)) {
      let e = n;
      (x(m, e.k) && (m.value = null), e.k && (_[e.k] = null));
    }
  }
  if (h(p)) an(p, f, 12, [l, _]);
  else {
    let t = g(p),
      n = L(p);
    if (t || n) {
      let i = () => {
        if (e.f) {
          let n = t ? (b(p) ? v[p] : _[p]) : x(p) || !e.k ? p.value : _[e.k];
          if (o) d(n) && c(n, s);
          else if (d(n)) n.includes(s) || n.push(s);
          else if (t) ((_[p] = [s]), b(p) && (v[p] = _[p]));
          else {
            let t = [s];
            (x(p, e.k) && (p.value = t), e.k && (_[e.k] = t));
          }
        } else
          t
            ? ((_[p] = l), b(p) && (v[p] = l))
            : n && (x(p, e.k) && (p.value = l), e.k && (_[e.k] = l));
      };
      if (l) {
        let t = () => {
          (i(), ir.delete(e));
        };
        ((t.id = -1), ir.set(e, t), W(t, r));
      } else (or(e), i());
    }
  }
}
function or(e) {
  let t = ir.get(e);
  t && ((t.flags |= 8), ir.delete(e));
}
(ue().requestIdleCallback, ue().cancelIdleCallback);
var sr = (e) => !!e.type.__asyncLoader,
  cr = (e) => e.type.__isKeepAlive;
function lr(e, t) {
  dr(e, `a`, t);
}
function ur(e, t) {
  dr(e, `da`, t);
}
function dr(e, t, n = Q) {
  let r = (e.__wdc ||= () => {
    let t = n;
    for (; t;) {
      if (t.isDeactivated) return;
      t = t.parent;
    }
    return e();
  });
  if ((pr(t, r, n), n)) {
    let e = n.parent;
    for (; e && e.parent;)
      (cr(e.parent.vnode) && fr(r, t, n, e), (e = e.parent));
  }
}
function fr(e, t, n, r) {
  let i = pr(t, e, r, !0),
    a = pr(`um`, () => c(r[t], i), n);
  a.flags = 16;
}
function pr(e, t, n = Q, r = !1) {
  if (n) {
    let i = n[e] || (n[e] = []),
      a = (t.__weh ||= (...r) => {
        Ge();
        let i = xa(n),
          a = B(t, n, e, r);
        return (i(), Ke(), a);
      });
    return (r ? i.unshift(a) : i.push(a), a);
  }
}
var mr =
    (e) =>
    (t, n = Q) => {
      (wa && e !== `sp`) || pr(e, (...e) => t(...e), n);
    },
  hr = mr(`bm`),
  gr = mr(`m`),
  _r = mr(`bu`),
  vr = mr(`u`),
  yr = mr(`bum`),
  br = mr(`um`),
  xr = mr(`sp`),
  Sr = mr(`rtg`),
  Cr = mr(`rtc`);
function wr(e, t = Q) {
  pr(`ec`, e, t);
}
var Tr = `components`,
  Er = Symbol.for(`v-ndc`);
function Dr(e) {
  return g(e) ? Or(Tr, e, !1) || e : e || Er;
}
function Or(e, t, n = !0, r = !1) {
  let i = H || Q;
  if (i) {
    let n = i.type;
    if (e === Tr) {
      let e = Na(n, !1);
      if (e && (e === t || e === T(t) || e === ae(T(t)))) return n;
    }
    let a = kr(i[e] || n[e], t) || kr(i.appContext[e], t);
    return !a && r ? n : a;
  }
}
function kr(e, t) {
  return e && (e[t] || e[T(t)] || e[ae(T(t))]);
}
function Ar(e, t, n, r) {
  let i,
    a = n && n[r],
    o = d(e);
  if (o || g(e)) {
    let n = o && Vt(e),
      r = !1,
      s = !1;
    (n && ((r = !P(e)), (s = Ht(e)), (e = it(e))), (i = Array(e.length)));
    for (let n = 0, o = e.length; n < o; n++)
      i[n] = t(r ? (s ? Gt(I(e[n])) : I(e[n])) : e[n], n, void 0, a && a[n]);
  } else if (typeof e == `number`) {
    if (!Number.isInteger(e) || e < 0) i = [];
    else {
      i = Array(e);
      for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
    }
  } else if (v(e)) {
    if (e[Symbol.iterator])
      i = Array.from(e, (e, n) => t(e, n, void 0, a && a[n]));
    else {
      let n = Object.keys(e);
      i = Array(n.length);
      for (let r = 0, o = n.length; r < o; r++) {
        let o = n[r];
        i[r] = t(e[o], o, r, a && a[r]);
      }
    }
  } else i = [];
  return (n && (n[r] = i), i);
}
function jr(e, t, n, r, i, a) {
  if (((n ??= {}), H.ce || (H.parent && sr(H.parent) && H.parent.ce))) {
    let e = a != null && n.key == null ? s({}, n, { key: a }) : n,
      i = Object.keys(e).length > 0;
    return (
      t !== "default" && (e.name = t),
      J(),
      $i(G, null, [Z(`slot`, e, r && r())], i ? -2 : 64)
    );
  }
  let o = e[t];
  o && o._c && (o._d = !1);
  let c = Ji.length;
  J();
  let l;
  try {
    let i = o && Mr(o(n)),
      s = n.key || a || (i && i.key);
    l = $i(
      G,
      { key: (s && !_(s) ? s : `_${t}`) + (!i && r ? `_fb` : ``) },
      i || (r ? r() : []),
      i && e._ === 1 ? 64 : -2,
    );
  } catch (e) {
    for (let e = Ji.length; e > c; e--) Yi();
    throw e;
  } finally {
    o && o._c && (o._d = !0);
  }
  return (!i && l.scopeId && (l.slotScopeIds = [l.scopeId + `-s`]), l);
}
function Mr(e) {
  return e.some(
    (e) => !ea(e) || !(e.type === K || (e.type === G && !Mr(e.children))),
  )
    ? e
    : null;
}
var Nr = (e) => (e ? (Ca(e) ? Ma(e) : Nr(e.parent)) : null),
  Pr = s(Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Nr(e.parent),
    $root: (e) => Nr(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Ur(e),
    $forceUpdate: (e) =>
      (e.f ||= () => {
        gn(e.update);
      }),
    $nextTick: (e) => (e.n ||= mn.bind(e.proxy)),
    $watch: (e) => Fn.bind(e),
  }),
  Fr = (e, n) => e !== t && !e.__isScriptSetup && u(e, n),
  Ir = {
    get({ _: e }, n) {
      if (n === `__v_skip`) return !0;
      let {
        ctx: r,
        setupState: i,
        data: a,
        props: o,
        accessCache: s,
        type: c,
        appContext: l,
      } = e;
      if (n[0] !== `$`) {
        let e = s[n];
        if (e !== void 0)
          switch (e) {
            case 1:
              return i[n];
            case 2:
              return a[n];
            case 4:
              return r[n];
            case 3:
              return o[n];
          }
        else if (Fr(i, n)) return ((s[n] = 1), i[n]);
        else if (a !== t && u(a, n)) return ((s[n] = 2), a[n]);
        else if (u(o, n)) return ((s[n] = 3), o[n]);
        else if (r !== t && u(r, n)) return ((s[n] = 4), r[n]);
        else Rr && (s[n] = 0);
      }
      let d = Pr[n],
        f,
        p;
      if (d) return (n === `$attrs` && N(e.attrs, `get`, ``), d(e));
      if ((f = c.__cssModules) && (f = f[n])) return f;
      if (r !== t && u(r, n)) return ((s[n] = 4), r[n]);
      if (((p = l.config.globalProperties), u(p, n))) return p[n];
    },
    set({ _: e }, n, r) {
      let { data: i, setupState: a, ctx: o } = e;
      return Fr(a, n)
        ? ((a[n] = r), !0)
        : i !== t && u(i, n)
          ? ((i[n] = r), !0)
          : u(e.props, n) || (n[0] === `$` && n.slice(1) in e)
            ? !1
            : ((o[n] = r), !0);
    },
    has(
      {
        _: {
          data: e,
          setupState: n,
          accessCache: r,
          ctx: i,
          appContext: a,
          props: o,
          type: s,
        },
      },
      c,
    ) {
      let l;
      return !!(
        r[c] ||
        (e !== t && c[0] !== `$` && u(e, c)) ||
        Fr(n, c) ||
        u(o, c) ||
        u(i, c) ||
        u(Pr, c) ||
        u(a.config.globalProperties, c) ||
        ((l = s.__cssModules) && l[c])
      );
    },
    defineProperty(e, t, n) {
      return (
        n.get == null
          ? u(n, `value`) && this.set(e, t, n.value, null)
          : (e._.accessCache[t] = 0),
        Reflect.defineProperty(e, t, n)
      );
    },
  };
function Lr(e) {
  return d(e) ? e.reduce((e, t) => ((e[t] = null), e), {}) : e;
}
var Rr = !0;
function zr(e) {
  let t = Ur(e),
    n = e.proxy,
    i = e.ctx;
  ((Rr = !1), t.beforeCreate && Vr(t.beforeCreate, e, `bc`));
  let {
    data: a,
    computed: o,
    methods: s,
    watch: c,
    provide: l,
    inject: u,
    created: f,
    beforeMount: p,
    mounted: m,
    beforeUpdate: g,
    updated: _,
    activated: y,
    deactivated: b,
    beforeDestroy: x,
    beforeUnmount: S,
    destroyed: C,
    unmounted: w,
    render: ee,
    renderTracked: te,
    renderTriggered: ne,
    errorCaptured: re,
    serverPrefetch: T,
    expose: ie,
    inheritAttrs: E,
    components: ae,
    directives: oe,
    filters: D,
  } = t;
  if ((u && Br(u, i, null), s))
    for (let e in s) {
      let t = s[e];
      h(t) && (i[e] = t.bind(n));
    }
  if (a) {
    let t = a.call(n, n);
    v(t) && (e.data = Lt(t));
  }
  if (((Rr = !0), o))
    for (let e in o) {
      let t = o[e],
        a = $({
          get: h(t) ? t.bind(n, n) : h(t.get) ? t.get.bind(n, n) : r,
          set: !h(t) && h(t.set) ? t.set.bind(n) : r,
        });
      Object.defineProperty(i, e, {
        enumerable: !0,
        configurable: !0,
        get: () => a.value,
        set: (e) => (a.value = e),
      });
    }
  if (c) for (let e in c) Hr(c[e], i, n, e);
  if (l) {
    let e = h(l) ? l.call(n) : l;
    Reflect.ownKeys(e).forEach((t) => {
      kn(t, e[t]);
    });
  }
  f && Vr(f, e, `c`);
  function O(e, t) {
    d(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
  }
  if (
    (O(hr, p),
    O(gr, m),
    O(_r, g),
    O(vr, _),
    O(lr, y),
    O(ur, b),
    O(wr, re),
    O(Cr, te),
    O(Sr, ne),
    O(yr, S),
    O(br, w),
    O(xr, T),
    d(ie))
  ) {
    if (ie.length) {
      let t = (e.exposed ||= {});
      ie.forEach((e) => {
        Object.defineProperty(t, e, {
          get: () => n[e],
          set: (t) => (n[e] = t),
          enumerable: !0,
        });
      });
    } else e.exposed ||= {};
  }
  (ee && e.render === r && (e.render = ee),
    E != null && (e.inheritAttrs = E),
    ae && (e.components = ae),
    oe && (e.directives = oe),
    T && nr(e));
}
function Br(e, t, n = r) {
  d(e) && (e = Jr(e));
  for (let n in e) {
    let r = e[n],
      i;
    ((i = v(r)
      ? `default` in r
        ? An(r.from || n, r.default, !0)
        : An(r.from || n)
      : An(r)),
      L(i)
        ? Object.defineProperty(t, n, {
            enumerable: !0,
            configurable: !0,
            get: () => i.value,
            set: (e) => (i.value = e),
          })
        : (t[n] = i));
  }
}
function Vr(e, t, n) {
  B(d(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function Hr(e, t, n, r) {
  let i = r.includes(`.`) ? In(n, r) : () => n[r];
  if (g(e)) {
    let n = t[e];
    h(n) && Nn(i, n);
  } else if (h(e)) Nn(i, e.bind(n));
  else if (v(e)) {
    if (d(e)) e.forEach((e) => Hr(e, t, n, r));
    else {
      let r = h(e.handler) ? e.handler.bind(n) : t[e.handler];
      h(r) && Nn(i, r, e);
    }
  }
}
function Ur(e) {
  let t = e.type,
    { mixins: n, extends: r } = t,
    {
      mixins: i,
      optionsCache: a,
      config: { optionMergeStrategies: o },
    } = e.appContext,
    s = a.get(t),
    c;
  return (
    s
      ? (c = s)
      : !i.length && !n && !r
        ? (c = t)
        : ((c = {}),
          i.length && i.forEach((e) => Wr(c, e, o, !0)),
          Wr(c, t, o)),
    v(t) && a.set(t, c),
    c
  );
}
function Wr(e, t, n, r = !1) {
  let { mixins: i, extends: a } = t;
  (a && Wr(e, a, n, !0), i && i.forEach((t) => Wr(e, t, n, !0)));
  for (let i in t)
    if (!(r && i === `expose`)) {
      let r = Gr[i] || (n && n[i]);
      e[i] = r ? r(e[i], t[i]) : t[i];
    }
  return e;
}
var Gr = {
  data: Kr,
  props: Xr,
  emits: Xr,
  methods: Yr,
  computed: Yr,
  beforeCreate: U,
  created: U,
  beforeMount: U,
  mounted: U,
  beforeUpdate: U,
  updated: U,
  beforeDestroy: U,
  beforeUnmount: U,
  destroyed: U,
  unmounted: U,
  activated: U,
  deactivated: U,
  errorCaptured: U,
  serverPrefetch: U,
  components: Yr,
  directives: Yr,
  watch: Zr,
  provide: Kr,
  inject: qr,
};
function Kr(e, t) {
  return t
    ? e
      ? function () {
          return s(
            h(e) ? e.call(this, this) : e,
            h(t) ? t.call(this, this) : t,
          );
        }
      : t
    : e;
}
function qr(e, t) {
  return Yr(Jr(e), Jr(t));
}
function Jr(e) {
  if (d(e)) {
    let t = {};
    for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
    return t;
  }
  return e;
}
function U(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Yr(e, t) {
  return e ? s(Object.create(null), e, t) : t;
}
function Xr(e, t) {
  return e
    ? d(e) && d(t)
      ? [...new Set([...e, ...t])]
      : s(Object.create(null), Lr(e), Lr(t ?? {}))
    : t;
}
function Zr(e, t) {
  if (!e) return t;
  if (!t) return e;
  let n = s(Object.create(null), e);
  for (let r in t) n[r] = U(e[r], t[r]);
  return n;
}
function Qr() {
  return {
    app: null,
    config: {
      isNativeTag: i,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {},
    },
    mixins: [],
    components: {},
    directives: {},
    provides: Object.create(null),
    optionsCache: new WeakMap(),
    propsCache: new WeakMap(),
    emitsCache: new WeakMap(),
  };
}
var $r = 0;
function ei(e, t) {
  return function (n, r = null) {
    (h(n) || (n = s({}, n)), r != null && !v(r) && (r = null));
    let i = Qr(),
      a = new WeakSet(),
      o = [],
      c = !1,
      l = (i.app = {
        _uid: $r++,
        _component: n,
        _props: r,
        _container: null,
        _context: i,
        _instance: null,
        version: Fa,
        get config() {
          return i.config;
        },
        set config(e) {},
        use(e, ...t) {
          return (
            a.has(e) ||
              (e && h(e.install)
                ? (a.add(e), e.install(l, ...t))
                : h(e) && (a.add(e), e(l, ...t))),
            l
          );
        },
        mixin(e) {
          return (i.mixins.includes(e) || i.mixins.push(e), l);
        },
        component(e, t) {
          return t ? ((i.components[e] = t), l) : i.components[e];
        },
        directive(e, t) {
          return t ? ((i.directives[e] = t), l) : i.directives[e];
        },
        mount(a, o, s) {
          if (!c) {
            let u = l._ceVNode || Z(n, r);
            return (
              (u.appContext = i),
              s === !0 ? (s = `svg`) : s === !1 && (s = void 0),
              o && t ? t(u, a) : e(u, a, s),
              (c = !0),
              (l._container = a),
              (a.__vue_app__ = l),
              Ma(u.component)
            );
          }
        },
        onUnmount(e) {
          o.push(e);
        },
        unmount() {
          c &&
            (B(o, l._instance, 16),
            e(null, l._container),
            delete l._container.__vue_app__);
        },
        provide(e, t) {
          return ((i.provides[e] = t), l);
        },
        runWithContext(e) {
          let t = ti;
          ti = l;
          try {
            return e();
          } finally {
            ti = t;
          }
        },
      });
    return l;
  };
}
var ti = null,
  ni = (e, t) =>
    t === `modelValue` || t === `model-value`
      ? e.modelModifiers
      : e[`${t}Modifiers`] || e[`${T(t)}Modifiers`] || e[`${E(t)}Modifiers`];
function ri(e, n, ...r) {
  if (e.isUnmounted) return;
  let i = e.vnode.props || t,
    a = r,
    o = n.startsWith(`update:`),
    s = o && ni(i, n.slice(7));
  s &&
    (s.trim && (a = r.map((e) => (g(e) ? e.trim() : e))),
    s.number && (a = a.map(ce)));
  let c,
    l = i[(c = oe(n))] || i[(c = oe(T(n)))];
  (!l && o && (l = i[(c = oe(E(n)))]), l && B(l, e, 6, a));
  let u = i[c + `Once`];
  if (u) {
    if (!e.emitted) e.emitted = {};
    else if (e.emitted[c]) return;
    ((e.emitted[c] = !0), B(u, e, 6, a));
  }
}
var ii = new WeakMap();
function ai(e, t, n = !1) {
  let r = n ? ii : t.emitsCache,
    i = r.get(e);
  if (i !== void 0) return i;
  let a = e.emits,
    o = {},
    c = !1;
  if (!h(e)) {
    let r = (e) => {
      let n = ai(e, t, !0);
      n && ((c = !0), s(o, n));
    };
    (!n && t.mixins.length && t.mixins.forEach(r),
      e.extends && r(e.extends),
      e.mixins && e.mixins.forEach(r));
  }
  return !a && !c
    ? (v(e) && r.set(e, null), null)
    : (d(a) ? a.forEach((e) => (o[e] = null)) : s(o, a),
      v(e) && r.set(e, o),
      o);
}
function oi(e, t) {
  return !e || !a(t)
    ? !1
    : ((t = t.slice(2)),
      (t = t === `Once` ? t : t.replace(/Once$/, ``)),
      u(e, t[0].toLowerCase() + t.slice(1)) || u(e, E(t)) || u(e, t));
}
function si(e) {
  let {
      type: t,
      vnode: n,
      proxy: r,
      withProxy: i,
      propsOptions: [a],
      slots: s,
      attrs: c,
      emit: l,
      render: u,
      renderCache: d,
      props: f,
      data: p,
      setupState: m,
      ctx: h,
      inheritAttrs: g,
    } = e,
    _ = En(e),
    v,
    y;
  try {
    if (n.shapeFlag & 4) {
      let e = i || r,
        t = e;
      ((v = la(u.call(t, e, d, f, m, p, h))), (y = c));
    } else {
      let e = t;
      ((v = la(
        e.length > 1 ? e(f, { attrs: c, slots: s, emit: l }) : e(f, null),
      )),
        (y = t.props ? c : li(c)));
    }
  } catch (t) {
    ((Ji.length = 0), on(t, e, 1), (v = Z(K)));
  }
  let b = v;
  if (y && g !== !1) {
    let e = Object.keys(y),
      { shapeFlag: t } = b;
    e.length &&
      t & 7 &&
      (a && e.some(o) && (y = ui(y, a)), (b = oa(b, y, !1, !0)));
  }
  return (
    n.dirs &&
      ((b = oa(b, null, !1, !0)),
      (b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs)),
    n.transition && er((zn(b.type) && $n(b)) || b, n.transition),
    (v = b),
    En(_),
    v
  );
}
function ci(e, t = !0) {
  let n;
  for (let t = 0; t < e.length; t++) {
    let r = e[t];
    if (ea(r)) {
      if (r.type !== K || r.children === `v-if`) {
        if (n) return;
        n = r;
      }
    } else return;
  }
  return n;
}
var li = (e) => {
    let t;
    for (let n in e)
      (n === `class` || n === `style` || a(n)) && ((t ||= {})[n] = e[n]);
    return t;
  },
  ui = (e, t) => {
    let n = {};
    for (let r in e) (o(r) && r.slice(9) in t) || (n[r] = e[r]);
    return n;
  };
function di(e, t, n) {
  let { props: r, children: i, component: a } = e,
    { props: o, children: s, patchFlag: c } = t,
    l = a.emitsOptions;
  if (t.dirs || t.transition) return !0;
  if (n && c >= 0) {
    if (c & 1024) return !0;
    if (c & 16) return r ? fi(r, o, l) : !!o;
    if (c & 8) {
      let e = t.dynamicProps;
      for (let t = 0; t < e.length; t++) {
        let n = e[t];
        if (pi(o, r, n) && !oi(l, n)) return !0;
      }
    }
  } else
    return (i || s) && (!s || !s.$stable)
      ? !0
      : r === o
        ? !1
        : r
          ? !o || fi(r, o, l)
          : !!o;
  return !1;
}
function fi(e, t, n) {
  let r = Object.keys(t);
  if (r.length !== Object.keys(e).length) return !0;
  for (let i = 0; i < r.length; i++) {
    let a = r[i];
    if (!u(e, a) || (pi(t, e, a) && !oi(n, a))) return !0;
  }
  return !1;
}
function pi(e, t, n) {
  let r = e[n],
    i = t[n];
  return n === `style` && v(r) && v(i) ? !xe(r, i) : r !== i;
}
function mi({ vnode: e, parent: t, suspense: n }, r) {
  for (; t;) {
    let n = t.subTree;
    if (
      (n.suspense &&
        n.suspense.activeBranch === e &&
        ((n.suspense.vnode.el = n.el = r), (e = n)),
      n === e)
    )
      (((e = t.vnode).el = r), (t = t.parent));
    else break;
  }
  n && n.activeBranch === e && (n.vnode.el = r);
}
var hi = {},
  gi = () => Object.create(hi),
  _i = (e) => Object.getPrototypeOf(e) === hi;
function vi(e, t, n, r = !1) {
  let i = {},
    a = gi();
  ((e.propsDefaults = Object.create(null)), bi(e, t, i, a));
  for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
  ((e.props = n ? (r ? i : Rt(i)) : e.type.props ? i : a), (e.attrs = a));
}
function yi(e, t, n, r) {
  let {
      props: i,
      attrs: a,
      vnode: { patchFlag: o },
    } = e,
    s = F(i),
    [c] = e.propsOptions,
    l = !1;
  if ((r || o > 0) && !(o & 16)) {
    if (o & 8) {
      let n = e.vnode.dynamicProps;
      for (let r = 0; r < n.length; r++) {
        let o = n[r];
        if (oi(e.emitsOptions, o)) continue;
        let d = t[o];
        if (c) {
          if (u(a, o)) d !== a[o] && ((a[o] = d), (l = !0));
          else {
            let t = T(o);
            i[t] = xi(c, s, t, d, e, !1);
          }
        } else d !== a[o] && ((a[o] = d), (l = !0));
      }
    }
  } else {
    bi(e, t, i, a) && (l = !0);
    let r;
    for (let a in s)
      (t && (u(t, a) || ((r = E(a)) !== a && u(t, r)))) ||
        (c
          ? n &&
            (n[a] !== void 0 || n[r] !== void 0) &&
            (i[a] = xi(c, s, a, void 0, e, !0))
          : delete i[a]);
    if (a !== s) for (let e in a) (t && u(t, e)) || (delete a[e], (l = !0));
  }
  l && nt(e.attrs, `set`, ``);
}
function bi(e, n, r, i) {
  let [a, o] = e.propsOptions,
    s = !1,
    c;
  if (n)
    for (let t in n) {
      if (ee(t)) continue;
      let l = n[t],
        d;
      a && u(a, (d = T(t)))
        ? !o || !o.includes(d)
          ? (r[d] = l)
          : ((c ||= {})[d] = l)
        : oi(e.emitsOptions, t) ||
          (t in i && l === i[t]) ||
          ((i[t] = l), (s = !0));
    }
  if (o) {
    let n = F(r),
      i = c || t;
    for (let t = 0; t < o.length; t++) {
      let s = o[t];
      r[s] = xi(a, n, s, i[s], e, !u(i, s));
    }
  }
  return s;
}
function xi(e, t, n, r, i, a) {
  let o = e[n];
  if (o != null) {
    let e = u(o, `default`);
    if (e && r === void 0) {
      let e = o.default;
      if (o.type !== Function && !o.skipFactory && h(e)) {
        let { propsDefaults: a } = i;
        if (n in a) r = a[n];
        else {
          let o = xa(i);
          ((r = a[n] = e.call(null, t)), o());
        }
      } else r = e;
      i.ce && i.ce._setProp(n, r);
    }
    o[0] && (a && !e ? (r = !1) : o[1] && (r === `` || r === E(n)) && (r = !0));
  }
  return r;
}
var Si = new WeakMap();
function Ci(e, r, i = !1) {
  let a = i ? Si : r.propsCache,
    o = a.get(e);
  if (o) return o;
  let c = e.props,
    l = {},
    f = [],
    p = !1;
  if (!h(e)) {
    let t = (e) => {
      p = !0;
      let [t, n] = Ci(e, r, !0);
      (s(l, t), n && f.push(...n));
    };
    (!i && r.mixins.length && r.mixins.forEach(t),
      e.extends && t(e.extends),
      e.mixins && e.mixins.forEach(t));
  }
  if (!c && !p) return (v(e) && a.set(e, n), n);
  if (d(c))
    for (let e = 0; e < c.length; e++) {
      let n = T(c[e]);
      wi(n) && (l[n] = t);
    }
  else if (c)
    for (let e in c) {
      let t = T(e);
      if (wi(t)) {
        let n = c[e],
          r = (l[t] = d(n) || h(n) ? { type: n } : s({}, n)),
          i = r.type,
          a = !1,
          o = !0;
        if (d(i))
          for (let e = 0; e < i.length; ++e) {
            let t = i[e],
              n = h(t) && t.name;
            if (n === `Boolean`) {
              a = !0;
              break;
            }
            n === `String` && (o = !1);
          }
        else a = h(i) && i.name === `Boolean`;
        ((r[0] = a), (r[1] = o), (a || u(r, `default`)) && f.push(t));
      }
    }
  let m = [l, f];
  return (v(e) && a.set(e, m), m);
}
function wi(e) {
  return e[0] !== `$` && !ee(e);
}
var Ti = (e) => e === `_` || e === `_ctx` || e === `$stable`,
  Ei = (e) => (d(e) ? e.map(la) : [la(e)]),
  Di = (e, t, n) => {
    if (t._n) return t;
    let r = Dn((...e) => Ei(t(...e)), n);
    return ((r._c = !1), r);
  },
  Oi = (e, t, n) => {
    let r = e._ctx;
    for (let n in e) {
      if (Ti(n)) continue;
      let i = e[n];
      if (h(i)) t[n] = Di(n, i, r);
      else if (i != null) {
        let e = Ei(i);
        t[n] = () => e;
      }
    }
  },
  ki = (e, t) => {
    let n = Ei(t);
    e.slots.default = () => n;
  },
  Ai = (e, t, n) => {
    for (let r in t) (n || !Ti(r)) && (e[r] = t[r]);
  },
  ji = (e, t, n) => {
    let r = (e.slots = gi());
    if (e.vnode.shapeFlag & 32) {
      let e = t._;
      e ? (Ai(r, t, n), n && se(r, `_`, e, !0)) : Oi(t, r);
    } else t && ki(e, t);
  },
  Mi = (e, n, r) => {
    let { vnode: i, slots: a } = e,
      o = !0,
      s = t;
    if (i.shapeFlag & 32) {
      let e = n._;
      (e
        ? r && e === 1
          ? (o = !1)
          : Ai(a, n, r)
        : ((o = !n.$stable), Oi(n, a)),
        (s = n));
    } else n && (ki(e, n), (s = { default: 1 }));
    if (o) for (let e in a) !Ti(e) && s[e] == null && delete a[e];
  },
  W = Gi;
function Ni(e) {
  return Pi(e);
}
function Pi(e, i) {
  let a = ue();
  a.__VUE__ = !0;
  let {
      insert: o,
      remove: s,
      patchProp: c,
      createElement: l,
      createText: u,
      createComment: d,
      setText: f,
      setElementText: p,
      parentNode: m,
      nextSibling: h,
      setScopeId: g = r,
      insertStaticContent: _,
    } = e,
    v = (
      e,
      t,
      r,
      i = null,
      a = null,
      o = null,
      s = void 0,
      c = null,
      l = !!t.dynamicChildren,
    ) => {
      if (e === t) return;
      (e && !ta(e, t) && ((i = ve(e)), me(e, a, o, !0), (e = null)),
        t.patchFlag === -2 && ((l = !1), (t.dynamicChildren = null)),
        t.dynamicChildren &&
          e &&
          e.dynamicChildren &&
          e.dynamicChildren.hasOnce &&
          (t.dynamicChildren === n && (t.dynamicChildren = []),
          (t.dynamicChildren.hasOnce = !0)));
      let { type: u, ref: d, shapeFlag: f } = t;
      switch (u) {
        case Ki:
          y(e, t, r, i);
          break;
        case K:
          b(e, t, r, i);
          break;
        case qi:
          e ?? x(t, r, i, s);
          break;
        case G:
          ae(e, t, r, i, a, o, s, c, l);
          break;
        default:
          f & 1
            ? w(e, t, r, i, a, o, s, c, l)
            : f & 6
              ? oe(e, t, r, i, a, o, s, c, l)
              : (f & 64 || f & 128) && u.process(e, t, r, i, a, o, s, c, l, be);
      }
      d != null && a
        ? ar(d, e && e.ref, o, t || e, !t)
        : d == null && e && e.ref != null && ar(e.ref, null, o, e, !0);
    },
    y = (e, t, n, r) => {
      if (e == null) o((t.el = u(t.children)), n, r);
      else {
        let n = (t.el = e.el);
        t.children !== e.children && f(n, t.children);
      }
    },
    b = (e, t, n, r) => {
      e == null ? o((t.el = d(t.children || ``)), n, r) : (t.el = e.el);
    },
    x = (e, t, n, r) => {
      [e.el, e.anchor] = _(e.children, t, n, r, e.el, e.anchor);
    },
    S = ({ el: e, anchor: t }, n, r) => {
      let i;
      for (; e && e !== t;) ((i = h(e)), o(e, n, r), (e = i));
      o(t, n, r);
    },
    C = ({ el: e, anchor: t }) => {
      let n;
      for (; e && e !== t;) ((n = h(e)), s(e), (e = n));
      s(t);
    },
    w = (e, t, n, r, i, a, o, s, c) => {
      if (
        (t.type === `svg` ? (o = `svg`) : t.type === `math` && (o = `mathml`),
        e == null)
      )
        te(t, n, r, i, a, o, s, c);
      else {
        let n = e.el && e.el._isVueCE ? e.el : null;
        try {
          (n && n._beginPatch(), T(e, t, i, a, o, s, c));
        } finally {
          n && n._endPatch();
        }
      }
    },
    te = (e, t, n, r, i, a, s, u) => {
      let d,
        f,
        { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
      if (
        ((d = e.el = l(e.type, a, m && m.is, m)),
        h & 8
          ? p(d, e.children)
          : h & 16 && re(e.children, d, null, r, i, Fi(e, a), s, u),
        _ && On(e, null, r, `created`),
        ne(d, e, e.scopeId, s, r),
        m)
      ) {
        for (let e in m) e !== `value` && !ee(e) && c(d, e, null, m[e], a, r);
        (`value` in m && c(d, `value`, null, m.value, a),
          (f = m.onVnodeBeforeMount) && pa(f, r, e));
      }
      _ && On(e, null, r, `beforeMount`);
      let v = Li(i, g);
      (v ? g.beforeEnter(d) : g && !g.persisted && (d[Wi] = !0),
        o(d, t, n),
        ((f = m && m.onVnodeMounted) || v || _) &&
          W(() => {
            try {
              (f && pa(f, r, e),
                v && g.enter(d),
                _ && On(e, null, r, `mounted`));
            } finally {
            }
          }, i));
    },
    ne = (e, t, n, r, i) => {
      if ((n && g(e, n), r)) for (let t = 0; t < r.length; t++) g(e, r[t]);
      if (i) {
        let n = i.subTree;
        if (
          t === n ||
          (Ui(n.type) && (n.ssContent === t || n.ssFallback === t))
        ) {
          let t = i.vnode;
          ne(e, t, t.scopeId, t.slotScopeIds, i.parent);
        }
      }
    },
    re = (e, t, n, r, i, a, o, s, c = 0) => {
      for (let l = c; l < e.length; l++) {
        let c = (e[l] = s ? ua(e[l]) : la(e[l]));
        v(null, c, t, n, r, i, a, o, s);
      }
    },
    T = (e, n, r, i, a, o, s) => {
      let l = (n.el = e.el),
        { patchFlag: u, dynamicChildren: d, dirs: f } = n;
      u |= e.patchFlag & 16;
      let m = e.props || t,
        h = n.props || t,
        g;
      if (
        (r && Ii(r, !1),
        (g = h.onVnodeBeforeUpdate) && pa(g, r, n, e),
        f && On(n, e, r, `beforeUpdate`),
        r && Ii(r, !0),
        d &&
          (!e.dynamicChildren || e.dynamicChildren.length !== d.length) &&
          ((u = 0), (s = !1), (d = null)),
        ((m.innerHTML && h.innerHTML == null) ||
          (m.textContent && h.textContent == null)) &&
          p(l, ``),
        d
          ? ie(e.dynamicChildren, d, l, r, i, Fi(n, a), o)
          : s || k(e, n, l, null, r, i, Fi(n, a), o, !1),
        u > 0)
      ) {
        if (u & 16) E(l, m, h, r, a);
        else if (
          (u & 2 && m.class !== h.class && c(l, `class`, null, h.class, a),
          u & 4 && c(l, `style`, m.style, h.style, a),
          u & 8)
        ) {
          let e = n.dynamicProps;
          for (let t = 0; t < e.length; t++) {
            let n = e[t],
              i = m[n],
              o = h[n];
            (o !== i || n === `value`) && c(l, n, i, o, a, r);
          }
        }
        u & 1 && e.children !== n.children && p(l, n.children);
      } else !s && d == null && E(l, m, h, r, a);
      ((g = h.onVnodeUpdated) || f) &&
        W(() => {
          (g && pa(g, r, n, e), f && On(n, e, r, `updated`));
        }, i);
    },
    ie = (e, t, n, r, i, a, o) => {
      for (let s = 0; s < t.length; s++) {
        let c = e[s],
          l = t[s],
          u = c.el || Hi(c),
          d = u && (c.type === G || !ta(c, l) || c.shapeFlag & 198) ? m(u) : n;
        v(c, l, d, null, r, i, a, o, !0);
      }
    },
    E = (e, n, r, i, a) => {
      if (n !== r) {
        if (n !== t)
          for (let t in n) !ee(t) && !(t in r) && c(e, t, n[t], null, a, i);
        for (let t in r) {
          if (ee(t)) continue;
          let o = r[t],
            s = n[t];
          o !== s && t !== `value` && c(e, t, s, o, a, i);
        }
        `value` in r && c(e, `value`, n.value, r.value, a);
      }
    },
    ae = (e, t, n, r, i, a, s, c, l) => {
      let d = (t.el = e ? e.el : u(``)),
        f = (t.anchor = e ? e.anchor : u(``)),
        { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
      (h && (c = c ? c.concat(h) : h),
        e == null
          ? (o(d, n, r), o(f, n, r), re(t.children || [], n, f, i, a, s, c, l))
          : p > 0 &&
              p & 64 &&
              m &&
              e.dynamicChildren &&
              e.dynamicChildren.length === m.length
            ? (ie(e.dynamicChildren, m, n, i, a, s, c),
              (t.key != null || (i && t === i.subTree)) && Ri(e, t, !0))
            : k(e, t, n, f, i, a, s, c, l));
    },
    oe = (e, t, n, r, i, a, o, s, c) => {
      ((t.slotScopeIds = s),
        e == null
          ? t.shapeFlag & 512
            ? i.ctx.activate(t, n, r, o, c)
            : D(t, n, r, i, a, o, c)
          : se(e, t, c));
    },
    D = (e, t, n, r, i, a, o) => {
      let s = (e.component = _a(e, r, i));
      if ((cr(e) && (s.ctx.renderer = be), Ta(s, !1, o), s.asyncDep)) {
        if ((i && i.registerDep(s, ce, o, a), !e.el)) {
          let r = (s.subTree = Z(K));
          (b(null, r, t, n), (e.placeholder = r.el));
        }
      } else ce(s, e, t, n, i, a, o);
    },
    se = (e, t, n) => {
      let r = (t.component = e.component);
      if (di(e, t, n)) {
        if (r.asyncDep && !r.asyncResolved) {
          ((t.el = e.el), (t.placeholder = e.placeholder), le(r, t, n));
          return;
        }
        ((r.next = t), r.update());
      } else ((t.el = e.el), (t.placeholder = e.placeholder), (r.vnode = t));
    },
    ce = (e, t, n, r, i, a, o) => {
      let s = () => {
        if (e.isMounted) {
          let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
          {
            let n = Bi(e);
            if (n) {
              (t && ((t.el = c.el), le(e, t, o)),
                n.asyncDep.then(() => {
                  let t = () => {
                    e.job.flags & 8 || (i && i.pendingBranch ? W(t, i) : l());
                  };
                  ((t.flags = 48), W(t, i));
                }));
              return;
            }
          }
          let u = t,
            d;
          (Ii(e, !1),
            t ? ((t.el = c.el), le(e, t, o)) : (t = c),
            n && O(n),
            (d = t.props && t.props.onVnodeBeforeUpdate) && pa(d, s, t, c),
            Ii(e, !0));
          let f = si(e),
            p = e.subTree;
          ((e.subTree = f),
            v(p, f, m(p.el || Hi(p)), ve(p), e, i, a),
            (t.el = f.el),
            u === null && mi(e, f.el),
            r && W(r, i),
            (d = t.props && t.props.onVnodeUpdated) &&
              W(() => pa(d, s, t, c), i));
        } else {
          let o,
            { el: s, props: c } = t,
            { bm: l, m: u, parent: d, root: f, type: p } = e,
            m = sr(t);
          if (
            (Ii(e, !1),
            l && O(l),
            !m && (o = c && c.onVnodeBeforeMount) && pa(o, d, t),
            Ii(e, !0),
            s && Se)
          ) {
            let t = () => {
              ((e.subTree = si(e)), Se(s, e.subTree, e, i, null));
            };
            m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
          } else {
            f.ce &&
              f.ce._hasShadowRoot() &&
              f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
            let o = (e.subTree = si(e));
            (v(null, o, n, r, e, i, a), (t.el = o.el));
          }
          if ((u && W(u, i), !m && (o = c && c.onVnodeMounted))) {
            let e = t;
            W(() => pa(o, d, e), i);
          }
          ((t.shapeFlag & 256 ||
            (d && sr(d.vnode) && d.vnode.shapeFlag & 256)) &&
            e.a &&
            W(e.a, i),
            (e.isMounted = !0),
            (t = n = r = null));
        }
      };
      e.scope.on();
      let c = (e.effect = new Ae(s));
      e.scope.off();
      let l = (e.update = c.run.bind(c)),
        u = (e.job = c.runIfDirty.bind(c));
      ((u.i = e), (u.id = e.uid), (c.scheduler = () => gn(u)), Ii(e, !0), l());
    },
    le = (e, t, n) => {
      t.component = e;
      let r = e.vnode.props;
      ((e.vnode = t),
        (e.next = null),
        yi(e, t.props, r, n),
        Mi(e, t.children, n),
        Ge(),
        yn(e),
        Ke());
    },
    k = (e, t, n, r, i, a, o, s, c = !1) => {
      let l = e && e.children,
        u = e ? e.shapeFlag : 0,
        d = t.children,
        { patchFlag: f, shapeFlag: m } = t;
      if (f > 0) {
        if (f & 128) {
          fe(l, d, n, r, i, a, o, s, c);
          return;
        }
        if (f & 256) {
          de(l, d, n, r, i, a, o, s, c);
          return;
        }
      }
      m & 8
        ? (u & 16 && _e(l, i, a), d !== l && p(n, d))
        : u & 16
          ? m & 16
            ? fe(l, d, n, r, i, a, o, s, c)
            : _e(l, i, a, !0)
          : (u & 8 && p(n, ``), m & 16 && re(d, n, r, i, a, o, s, c));
    },
    de = (e, t, r, i, a, o, s, c, l) => {
      ((e ||= n), (t ||= n));
      let u = e.length,
        d = t.length,
        f = Math.min(u, d),
        p = 0;
      for (; p < f; p++) {
        let n = (t[p] = l ? ua(t[p]) : la(t[p]));
        v(e[p], n, r, null, a, o, s, c, l);
      }
      u > d ? _e(e, a, o, !0, !1, f) : re(t, r, i, a, o, s, c, l, f);
    },
    fe = (e, t, r, i, a, o, s, c, l) => {
      let u = 0,
        d = t.length,
        f = e.length - 1,
        p = d - 1;
      for (; u <= f && u <= p;) {
        let n = e[u],
          i = (t[u] = l ? ua(t[u]) : la(t[u]));
        if (ta(n, i)) v(n, i, r, null, a, o, s, c, l);
        else break;
        u++;
      }
      for (; u <= f && u <= p;) {
        let n = e[f],
          i = (t[p] = l ? ua(t[p]) : la(t[p]));
        if (ta(n, i)) v(n, i, r, null, a, o, s, c, l);
        else break;
        (f--, p--);
      }
      if (u > f) {
        if (u <= p) {
          let e = p + 1,
            n = e < d ? t[e].el : i;
          for (; u <= p;)
            (v(null, (t[u] = l ? ua(t[u]) : la(t[u])), r, n, a, o, s, c, l),
              u++);
        }
      } else if (u > p) for (; u <= f;) (me(e[u], a, o, !0), u++);
      else {
        let m = u,
          h = u,
          g = new Map();
        for (u = h; u <= p; u++) {
          let e = (t[u] = l ? ua(t[u]) : la(t[u]));
          e.key != null && g.set(e.key, u);
        }
        let _,
          y = 0,
          b = p - h + 1,
          x = !1,
          S = 0,
          C = Array(b);
        for (u = 0; u < b; u++) C[u] = 0;
        for (u = m; u <= f; u++) {
          let n = e[u];
          if (y >= b) {
            me(n, a, o, !0);
            continue;
          }
          let i;
          if (n.key != null) i = g.get(n.key);
          else
            for (_ = h; _ <= p; _++)
              if (C[_ - h] === 0 && ta(n, t[_])) {
                i = _;
                break;
              }
          i === void 0
            ? me(n, a, o, !0)
            : ((C[i - h] = u + 1),
              i >= S ? (S = i) : (x = !0),
              v(n, t[i], r, null, a, o, s, c, l),
              y++);
        }
        let w = x ? zi(C) : n;
        for (_ = w.length - 1, u = b - 1; u >= 0; u--) {
          let e = h + u,
            n = t[e],
            f = t[e + 1],
            p = e + 1 < d ? f.el || Hi(f) : i;
          C[u] === 0
            ? v(null, n, r, p, a, o, s, c, l)
            : x && (_ < 0 || u !== w[_] ? pe(n, r, p, 2) : _--);
        }
      }
    },
    pe = (e, t, n, r, i = null) => {
      let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
      if (d & 6) pe(e.component.subTree, t, n, r);
      else if (d & 128) e.suspense.move(t, n, r);
      else if (d & 64) c.move(e, t, n, be);
      else if (c === G) {
        o(a, t, n);
        for (let e = 0; e < u.length; e++) pe(u[e], t, n, r);
        o(e.anchor, t, n);
      } else if (c === qi) S(e, t, n);
      else if (r !== 2 && d & 1 && l) {
        if (r === 0)
          l.persisted && !a[Zn]
            ? o(a, t, n)
            : (l.beforeEnter(a), o(a, t, n), W(() => l.enter(a), i));
        else {
          let { leave: r, delayLeave: i, afterLeave: c } = l,
            u = () => {
              e.ctx.isUnmounted ? s(a) : o(a, t, n);
            },
            d = () => {
              let e = a._isLeaving || !!a[Zn];
              (a._isLeaving && a[Zn](!0),
                l.persisted && !e
                  ? u()
                  : r(a, () => {
                      (u(), c && c());
                    }));
            };
          i ? i(a, u, d) : d();
        }
      } else o(a, t, n);
    },
    me = (e, t, n, r = !1, i = !1) => {
      let {
        type: a,
        props: o,
        ref: s,
        children: c,
        dynamicChildren: l,
        shapeFlag: u,
        patchFlag: d,
        dirs: f,
        cacheIndex: p,
        memo: m,
      } = e;
      if (
        ((d === -2 || (l && l.hasOnce)) && (i = !1),
        s != null && (Ge(), ar(s, null, n, e, !0), Ke()),
        p == null || (e.ctx && e.ctx !== t) || (t.renderCache[p] = void 0),
        u & 256 && t.ctx.deactivate(e))
      )
        return;
      let h = u & 1 && f,
        g = !sr(e),
        _;
      if ((g && (_ = o && o.onVnodeBeforeUnmount) && pa(_, t, e), u & 6))
        ge(e.component, n, r);
      else {
        if (u & 128) {
          e.suspense.unmount(n, r);
          return;
        }
        (h && On(e, null, t, `beforeUnmount`),
          u & 64
            ? e.type.remove(e, t, n, be, r)
            : l && !l.hasOnce && (a !== G || (d > 0 && d & 64))
              ? _e(l, t, n, !1, !0)
              : ((a === G && d & 384) || (!i && u & 16)) && _e(c, t, n),
          r && A(e));
      }
      let v = m != null && p == null;
      ((g && (_ = o && o.onVnodeUnmounted)) || h || v) &&
        W(() => {
          (_ && pa(_, t, e),
            h && On(e, null, t, `unmounted`),
            v && (e.el = null));
        }, n);
    },
    A = (e) => {
      let { type: t, el: n, anchor: r, transition: i } = e,
        a = t === G;
      if (a && !i) {
        he(n, r);
        return;
      }
      if (t === qi) {
        (C(e), i && !i.persisted && i.afterLeave && i.afterLeave());
        return;
      }
      let o = a ? tr(e) : e,
        c = () => {
          (a ? m(n) && he(n, r) : s(n),
            i && !i.persisted && i.afterLeave && i.afterLeave());
        };
      if (o && o.shapeFlag & 1 && i && !i.persisted) {
        let { leave: e, delayLeave: t } = i,
          n = o.el,
          r = () => e(n, c);
        t ? t(n, c, r) : r();
      } else c();
    },
    he = (e, t) => {
      let n;
      for (; e !== t;) ((n = h(e)), s(e), (e = n));
      s(t);
    },
    ge = (e, t, n) => {
      let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
      (Vi(c),
        Vi(l),
        r && O(r),
        i.stop(),
        a
          ? ((a.flags |= 8), me(o, e, t, n))
          : o && ((o.transition = e.vnode.transition), me(o, e, t, n)),
        s && W(s, t));
      let u = () => {
        e.isUnmounted = !0;
      };
      ((u.flags = 16), W(u, t));
    },
    _e = (e, t, n, r = !1, i = !1, a = 0) => {
      for (let o = a; o < e.length; o++) me(e[o], t, n, r, i);
    },
    ve = (e) => {
      if (e.shapeFlag & 6) return ve(e.component.subTree);
      if (e.shapeFlag & 128) return e.suspense.next();
      let t = h(e.anchor || e.el),
        n = t && t[Rn];
      return n ? h(n) : t;
    },
    ye = (e, t, n) => {
      Sn(
        () => {
          (e == null
            ? t._vnode && me(t._vnode, null, null, !0)
            : v(t._vnode || null, e, t, null, null, null, n),
            (t._vnode = e));
        },
        e && t._vnode ? void 0 : e && e.component ? e.component.uid : ga(),
      );
    },
    be = {
      p: v,
      um: me,
      m: pe,
      r: A,
      mt: D,
      mc: re,
      pc: k,
      pbc: ie,
      n: ve,
      o: e,
    },
    xe,
    Se;
  return (
    i && ([xe, Se] = i(be)),
    { render: ye, hydrate: xe, createApp: ei(ye, xe) }
  );
}
function Fi({ type: e, props: t }, n) {
  return (n === `svg` && e === `foreignObject`) ||
    (n === `mathml` &&
      e === `annotation-xml` &&
      t &&
      t.encoding &&
      t.encoding.includes(`html`))
    ? void 0
    : n;
}
function Ii({ effect: e, job: t }, n) {
  n ? ((e.flags |= 32), (t.flags |= 4)) : ((e.flags &= -33), (t.flags &= -5));
}
function Li(e, t) {
  return (!e || (e && !e.pendingBranch)) && t && !t.persisted;
}
function Ri(e, t, n = !1) {
  let r = e.children,
    i = t.children;
  if (d(r) && d(i))
    for (let e = 0; e < r.length; e++) {
      let t = r[e],
        a = i[e];
      (a.shapeFlag & 1 &&
        !a.dynamicChildren &&
        ((a.patchFlag <= 0 || a.patchFlag === 32) &&
          ((a = i[e] = ua(i[e])), (a.el = t.el)),
        !n && a.patchFlag !== -2 && Ri(t, a)),
        a.type === Ki &&
          (a.patchFlag === -1 && (a = i[e] = ua(a)), (a.el = t.el)),
        a.type === K && !a.el && (a.el = t.el));
    }
}
function zi(e) {
  let t = e.slice(),
    n = [0],
    r,
    i,
    a,
    o,
    s,
    c = e.length;
  for (r = 0; r < c; r++) {
    let c = e[r];
    if (c !== 0) {
      if (((i = n[n.length - 1]), e[i] < c)) {
        ((t[r] = i), n.push(r));
        continue;
      }
      for (a = 0, o = n.length - 1; a < o;)
        ((s = (a + o) >> 1), e[n[s]] < c ? (a = s + 1) : (o = s));
      c < e[n[a]] && (a > 0 && (t[r] = n[a - 1]), (n[a] = r));
    }
  }
  for (a = n.length, o = n[a - 1]; a-- > 0;) ((n[a] = o), (o = t[o]));
  return n;
}
function Bi(e) {
  let t = e.subTree.component;
  if (t) return t.asyncDep && !t.asyncResolved ? t : Bi(t);
}
function Vi(e) {
  if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function Hi(e) {
  if (e.placeholder) return e.placeholder;
  let t = e.component;
  if (t) return Hi(t.subTree);
  let n = e.suspense;
  return n && n.activeBranch ? Hi(n.activeBranch) : null;
}
var Ui = (e) => e.__isSuspense,
  Wi = Symbol(`_deferredEnter`);
function Gi(e, t) {
  t && t.pendingBranch
    ? d(e)
      ? t.effects.push(...e)
      : t.effects.push(e)
    : vn(e);
}
var G = Symbol.for(`v-fgt`),
  Ki = Symbol.for(`v-txt`),
  K = Symbol.for(`v-cmt`),
  qi = Symbol.for(`v-stc`),
  Ji = [],
  q = null;
function J(e = !1) {
  Ji.push((q = e ? null : []));
}
function Yi() {
  (Ji.pop(), (q = Ji[Ji.length - 1] || null));
}
var Xi = 1;
function Zi(e, t = !1) {
  ((Xi += e), e < 0 && q && t && (q.hasOnce = !0));
}
function Qi(e) {
  return (
    (e.dynamicChildren = Xi > 0 ? q || n : null),
    Yi(),
    Xi > 0 && q && q.push(e),
    e
  );
}
function Y(e, t, n, r, i, a) {
  return Qi(X(e, t, n, r, i, a, !0));
}
function $i(e, t, n, r, i) {
  return Qi(Z(e, t, n, r, i, !0));
}
function ea(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function ta(e, t) {
  return e.type === t.type && e.key === t.key;
}
var na = ({ key: e }) => e ?? null,
  ra = ({ ref: e, ref_key: t, ref_for: n }) => (
    typeof e == `number` && (e = `` + e),
    e == null ? null : g(e) || L(e) || h(e) ? { i: H, r: e, k: t, f: !!n } : e
  );
function X(
  e,
  t = null,
  n = null,
  r = 0,
  i = null,
  a = e === G ? 0 : 1,
  o = !1,
  s = !1,
) {
  let c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && na(t),
    ref: t && ra(t),
    scopeId: Tn,
    slotScopeIds: null,
    children: n,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: a,
    patchFlag: r,
    dynamicProps: i,
    dynamicChildren: null,
    appContext: null,
    ctx: H,
  };
  return (
    s
      ? (da(c, n), a & 128 && e.normalize(c))
      : n && (c.shapeFlag |= g(n) ? 8 : 16),
    Xi > 0 &&
      !o &&
      q &&
      (c.patchFlag > 0 || a & 6) &&
      c.patchFlag !== 32 &&
      q.push(c),
    c
  );
}
var Z = ia;
function ia(e, t = null, n = null, r = 0, i = null, a = !1) {
  if (((e && e !== Er) || (e = K), ea(e))) {
    let r = oa(e, t, !0);
    return (
      n && da(r, n),
      Xi > 0 &&
        !a &&
        q &&
        (r.shapeFlag & 6 ? (q[q.indexOf(e)] = r) : q.push(r)),
      (r.patchFlag = -2),
      r
    );
  }
  if ((Pa(e) && (e = e.__vccOpts), t)) {
    t = aa(t);
    let { class: e, style: n } = t;
    (e && !g(e) && (t.class = A(e)),
      v(n) && (Ut(n) && !d(n) && (n = s({}, n)), (t.style = k(n))));
  }
  let o = g(e) ? 1 : Ui(e) ? 128 : zn(e) ? 64 : v(e) ? 4 : h(e) ? 2 : 0;
  return X(e, t, n, r, i, o, a, !0);
}
function aa(e) {
  return e ? (Ut(e) ? s({}, e) : _i(e) ? s({}, e[ka] || e) : e) : null;
}
function oa(e, t, n = !1, r = !1) {
  let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e,
    l = t ? fa(i || {}, t) : i,
    u = {
      __v_isVNode: !0,
      __v_skip: !0,
      type: e.type,
      props: l,
      key: l && na(l),
      ref:
        t && t.ref
          ? n && a
            ? d(a)
              ? a.concat(ra(t))
              : [a, ra(t)]
            : ra(t)
          : a,
      scopeId: e.scopeId,
      slotScopeIds: e.slotScopeIds,
      children: s,
      target: e.target,
      targetStart: e.targetStart,
      targetAnchor: e.targetAnchor,
      staticCount: e.staticCount,
      shapeFlag: e.shapeFlag,
      patchFlag: t && e.type !== G ? (o === -1 ? 16 : o | 16) : o,
      dynamicProps: e.dynamicProps,
      dynamicChildren: e.dynamicChildren,
      appContext: e.appContext,
      dirs: e.dirs,
      transition: c,
      component: e.component,
      suspense: e.suspense,
      ssContent: e.ssContent && oa(e.ssContent),
      ssFallback: e.ssFallback && oa(e.ssFallback),
      placeholder: e.placeholder,
      el: e.el,
      anchor: e.anchor,
      ctx: e.ctx,
      ce: e.ce,
      cacheIndex: e.cacheIndex,
    };
  return (c && r && er(u, c.clone(u)), u);
}
function sa(e = ` `, t = 0) {
  return Z(Ki, null, e, t);
}
function ca(e = ``, t = !1) {
  return t ? (J(), $i(K, null, e)) : Z(K, null, e);
}
function la(e) {
  return e == null || typeof e == `boolean`
    ? Z(K)
    : d(e)
      ? Z(G, null, e.slice())
      : ea(e)
        ? ua(e)
        : Z(Ki, null, String(e));
}
function ua(e) {
  return (e.el === null && e.patchFlag !== -1) || e.memo ? e : oa(e);
}
function da(e, t) {
  let n = 0,
    { shapeFlag: r } = e;
  if (t == null) t = null;
  else if (d(t)) n = 16;
  else if (typeof t == `object`) {
    if (r & 65) {
      let n = t.default;
      n && (n._c && (n._d = !1), da(e, n()), n._c && (n._d = !0));
      return;
    }
    {
      n = 32;
      let r = t._;
      !r && !_i(t)
        ? (t._ctx = H)
        : r === 3 &&
          H &&
          (H.slots._ === 1 ? (t._ = 1) : ((t._ = 2), (e.patchFlag |= 1024)));
    }
  } else if (h(t)) {
    if (r & 65) {
      da(e, { default: t });
      return;
    }
    ((t = { default: t, _ctx: H }), (n = 32));
  } else ((t = String(t)), r & 64 ? ((n = 16), (t = [sa(t)])) : (n = 8));
  ((e.children = t), (e.shapeFlag |= n));
}
function fa(...e) {
  let t = {};
  for (let n = 0; n < e.length; n++) {
    let r = e[n];
    for (let e in r)
      if (e === `class`)
        t.class !== r.class && (t.class = A([t.class, r.class]));
      else if (e === `style`) t.style = k([t.style, r.style]);
      else if (a(e)) {
        let n = t[e],
          i = r[e];
        i && n !== i && !(d(n) && n.includes(i))
          ? (t[e] = n ? [].concat(n, i) : i)
          : i == null && n == null && !o(e) && (t[e] = i);
      } else e !== `` && (t[e] = r[e]);
  }
  return t;
}
function pa(e, t, n, r = null) {
  B(e, t, 7, [n, r]);
}
var ma = Qr(),
  ha = 0;
function ga() {
  return ha;
}
function _a(e, n, r) {
  let i = e.type,
    a = (n ? n.appContext : e.appContext) || ma,
    o = {
      uid: ha++,
      vnode: e,
      type: i,
      parent: n,
      appContext: a,
      root: null,
      next: null,
      subTree: null,
      effect: null,
      update: null,
      job: null,
      scope: new De(!0),
      render: null,
      proxy: null,
      exposed: null,
      exposeProxy: null,
      withProxy: null,
      provides: n ? n.provides : Object.create(a.provides),
      ids: n ? n.ids : [``, 0, 0],
      accessCache: null,
      renderCache: [],
      components: null,
      directives: null,
      propsOptions: Ci(i, a),
      emitsOptions: ai(i, a),
      emit: null,
      emitted: null,
      propsDefaults: t,
      inheritAttrs: i.inheritAttrs,
      ctx: t,
      data: t,
      props: t,
      attrs: t,
      slots: t,
      refs: t,
      setupState: t,
      setupContext: null,
      suspense: r,
      suspenseId: r ? r.pendingId : 0,
      asyncDep: null,
      asyncResolved: !1,
      isMounted: !1,
      isUnmounted: !1,
      isDeactivated: !1,
      bc: null,
      c: null,
      bm: null,
      m: null,
      bu: null,
      u: null,
      um: null,
      bum: null,
      da: null,
      a: null,
      rtg: null,
      rtc: null,
      ec: null,
      sp: null,
    };
  return (
    (o.ctx = { _: o }),
    (o.root = n ? n.root : o),
    (o.emit = ri.bind(null, o)),
    e.ce && e.ce(o),
    o
  );
}
var Q = null,
  va = () => Q || H,
  ya,
  ba;
{
  let e = ue(),
    t = (t, n) => {
      let r;
      return (
        (r = e[t]) || (r = e[t] = []),
        r.push(n),
        (e) => {
          r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
        }
      );
    };
  ((ya = t(`__VUE_INSTANCE_SETTERS__`, (e) => (Q = e))),
    (ba = t(`__VUE_SSR_SETTERS__`, (e) => (wa = e))));
}
var xa = (e) => {
    let t = Q;
    return (
      ya(e),
      e.scope.on(),
      () => {
        (e.scope.off(), ya(t));
      }
    );
  },
  Sa = () => {
    (Q && Q.scope.off(), ya(null));
  };
function Ca(e) {
  return e.vnode.shapeFlag & 4;
}
var wa = !1;
function Ta(e, t = !1, n = !1) {
  t && ba(t);
  let { props: r, children: i } = e.vnode,
    a = Ca(e);
  (vi(e, r, a, t), ji(e, i, n || t));
  let o = a ? Ea(e, t) : void 0;
  return (t && ba(!1), o);
}
function Ea(e, t) {
  let n = e.type;
  ((e.accessCache = Object.create(null)), (e.proxy = new Proxy(e.ctx, Ir)));
  let { setup: r } = n;
  if (r) {
    Ge();
    let n = (e.setupContext = r.length > 1 ? ja(e) : null),
      i = xa(e),
      a = an(r, e, 0, [e.props, n]),
      o = y(a);
    if ((Ke(), i(), (o || e.sp) && !sr(e) && nr(e), o)) {
      if ((a.then(Sa, Sa), t))
        return a
          .then((n) => {
            ba(!0);
            try {
              Da(e, n, t);
            } finally {
              ba(!1);
            }
          })
          .catch((t) => {
            (on(t, e, 0, void 0, !0), (e.ssrRender = (e, t) => t(`<!---->`)));
          });
      e.asyncDep = a;
    } else Da(e, a, t);
  } else Oa(e, t);
}
function Da(e, t, n) {
  (h(t)
    ? e.type.__ssrInlineRender
      ? (e.ssrRender = t)
      : (e.render = t)
    : v(t) && (e.setupState = Yt(t)),
    Oa(e, n));
}
function Oa(e, t, n) {
  let i = e.type;
  e.render ||= i.render || r;
  {
    let t = xa(e);
    Ge();
    try {
      zr(e);
    } finally {
      (Ke(), t());
    }
  }
}
var ka = Symbol(),
  Aa = {
    get(e, t) {
      return (N(e, `get`, ``), t === ka ? e : e[t]);
    },
  };
function ja(e) {
  return {
    attrs: new Proxy(e.attrs, Aa),
    slots: e.slots,
    emit: e.emit,
    expose: (t) => {
      e.exposed = t || {};
    },
  };
}
function Ma(e) {
  return e.exposed
    ? (e.exposeProxy ||= new Proxy(Yt(Wt(e.exposed)), {
        get(t, n) {
          if (n in t) return t[n];
          if (n in Pr) return Pr[n](e);
        },
        has(e, t) {
          return t in e || t in Pr;
        },
      }))
    : e.proxy;
}
function Na(e, t = !0) {
  return h(e) ? e.displayName || e.name : e.name || (t && e.__name);
}
function Pa(e) {
  return h(e) && `__vccOpts` in e;
}
var $ = (e, t) => Zt(e, t, wa),
  Fa = `3.5.46`,
  Ia = void 0,
  La = typeof window < `u` && window.trustedTypes;
if (La)
  try {
    Ia = La.createPolicy(`vue`, { createHTML: (e) => e });
  } catch {}
var Ra = Ia ? (e) => Ia.createHTML(e) : (e) => e,
  za = `http://www.w3.org/2000/svg`,
  Ba = `http://www.w3.org/1998/Math/MathML`,
  Va = typeof document < `u` ? document : null,
  Ha = Va && Va.createElement(`template`),
  Ua = {
    insert: (e, t, n) => {
      t.insertBefore(e, n || null);
    },
    remove: (e) => {
      let t = e.parentNode;
      t && t.removeChild(e);
    },
    createElement: (e, t, n, r) => {
      let i =
        t === `svg`
          ? Va.createElementNS(za, e)
          : t === `mathml`
            ? Va.createElementNS(Ba, e)
            : n
              ? Va.createElement(e, { is: n })
              : Va.createElement(e);
      return (
        e === `select` &&
          r &&
          r.multiple != null &&
          i.setAttribute(`multiple`, r.multiple),
        i
      );
    },
    createText: (e) => Va.createTextNode(e),
    createComment: (e) => Va.createComment(e),
    setText: (e, t) => {
      e.nodeValue = t;
    },
    setElementText: (e, t) => {
      e.textContent = t;
    },
    parentNode: (e) => e.parentNode,
    nextSibling: (e) => e.nextSibling,
    querySelector: (e) => Va.querySelector(e),
    setScopeId(e, t) {
      e.setAttribute(t, ``);
    },
    insertStaticContent(e, t, n, r, i, a) {
      let o = n ? n.previousSibling : t.lastChild;
      if (i && (i === a || i.nextSibling))
        for (
          ;
          t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling);
        );
      else {
        Ha.innerHTML = Ra(
          r === `svg`
            ? `<svg>${e}</svg>`
            : r === `mathml`
              ? `<math>${e}</math>`
              : e,
        );
        let i = Ha.content;
        if (r === `svg` || r === `mathml`) {
          let e = i.firstChild;
          for (; e.firstChild;) i.appendChild(e.firstChild);
          i.removeChild(e);
        }
        t.insertBefore(i, n);
      }
      return [
        o ? o.nextSibling : t.firstChild,
        n ? n.previousSibling : t.lastChild,
      ];
    },
  },
  Wa = Symbol(`_vtc`);
function Ga(e, t, n) {
  let r = e[Wa];
  (r && (t = (t ? [t, ...r] : [...r]).join(` `)),
    t == null
      ? e.removeAttribute(`class`)
      : n
        ? e.setAttribute(`class`, t)
        : (e.className = t));
}
var Ka = Symbol(`_vod`),
  qa = Symbol(`_vsh`),
  Ja = Symbol(``),
  Ya = /(?:^|;)\s*display\s*:/;
function Xa(e, t, n) {
  let r = e.style,
    i = g(n),
    a = !1;
  if (n && !i) {
    if (t) {
      if (g(t))
        for (let e of t.split(`;`)) {
          let t = e.slice(0, e.indexOf(`:`)).trim();
          n[t] ?? Qa(r, t, ``);
        }
      else for (let e in t) n[e] ?? Qa(r, e, ``);
    }
    for (let i in n) {
      i === `display` && (a = !0);
      let o = n[i];
      o == null
        ? Qa(r, i, ``)
        : no(e, i, !g(t) && t ? t[i] : void 0, o) || Qa(r, i, o);
    }
  } else if (i) {
    if (t !== n) {
      let e = r[Ja];
      (e && (n += `;` + e), (r.cssText = n), (a = Ya.test(n)));
    }
  } else t && e.removeAttribute(`style`);
  Ka in e &&
    ((i && t === n) || (e[Ka] = a ? r.display : ``),
    e[qa] && (r.display = `none`));
}
var Za = /\s*!important$/;
function Qa(e, t, n) {
  if (d(n)) n.forEach((n) => Qa(e, t, n));
  else if (((n ??= ``), t.startsWith(`--`)))
    Za.test(n)
      ? e.setProperty(t, n.replace(Za, ``), `important`)
      : e.setProperty(t, n);
  else {
    let r = to(e, t);
    Za.test(n)
      ? e.setProperty(E(r), n.replace(Za, ``), `important`)
      : (e[r] = n);
  }
}
var $a = [`Webkit`, `Moz`, `ms`],
  eo = {};
function to(e, t) {
  let n = eo[t];
  if (n) return n;
  let r = T(t);
  if (r !== `filter` && r in e) return (eo[t] = r);
  r = ae(r);
  for (let n = 0; n < $a.length; n++) {
    let i = $a[n] + r;
    if (i in e) return (eo[t] = i);
  }
  return t;
}
function no(e, t, n, r) {
  return (
    e.tagName === `TEXTAREA` &&
    (t === `width` || t === `height`) &&
    g(r) &&
    n === r
  );
}
var ro = `http://www.w3.org/1999/xlink`;
function io(e, t, n, r, i, a = he(t)) {
  r && t.startsWith(`xlink:`)
    ? n == null
      ? e.removeAttributeNS(ro, t.slice(6, t.length))
      : e.setAttributeNS(ro, t, n)
    : n == null || (a && !ge(n))
      ? e.removeAttribute(t)
      : e.setAttribute(t, a ? `` : _(n) ? String(n) : n);
}
function ao(e, t, n, r, i) {
  if (t === `innerHTML` || t === `textContent`) {
    n != null && (e[t] = t === `innerHTML` ? Ra(n) : n);
    return;
  }
  let a = e.tagName;
  if (t === `value` && a !== `PROGRESS` && !a.includes(`-`)) {
    let r = a === `OPTION` ? e.getAttribute(`value`) || `` : e.value,
      i = n == null ? (e.type === `checkbox` ? `on` : ``) : String(n);
    ((r === i && `_value` in e) || (e.value = i),
      n ?? e.removeAttribute(t),
      (e._value = n));
    return;
  }
  let o = !1;
  if (n === `` || n == null) {
    let r = typeof e[t];
    r === `boolean`
      ? (n = ge(n))
      : n == null && r === `string`
        ? ((n = ``), (o = !0))
        : r === `number` && ((n = 0), (o = !0));
  }
  try {
    e[t] = n;
  } catch {}
  o && e.removeAttribute(i || t);
}
function oo(e, t, n, r) {
  e.addEventListener(t, n, r);
}
function so(e, t, n, r) {
  e.removeEventListener(t, n, r);
}
var co = Symbol(`_vei`);
function lo(e, t, n, r, i = null) {
  let a = e[co] || (e[co] = {}),
    o = a[t];
  if (r && o) o.value = r;
  else {
    let [n, s] = po(t);
    r ? oo(e, n, (a[t] = _o(r, i)), s) : o && (so(e, n, o, s), (a[t] = void 0));
  }
}
var uo = /(Once|Passive|Capture)$/,
  fo = /^on:?(?:Once|Passive|Capture)$/;
function po(e) {
  let t, n;
  for (; (n = e.match(uo)) && !fo.test(e);)
    ((t ||= {}),
      (e = e.slice(0, e.length - n[1].length)),
      (t[n[1].toLowerCase()] = !0));
  return [e[2] === `:` ? e.slice(3) : E(e.slice(2)), t];
}
var mo = 0,
  ho = Promise.resolve(),
  go = () => (mo ||= (ho.then(() => (mo = 0)), Date.now()));
function _o(e, t) {
  let n = (e) => {
    if (!e._vts) e._vts = Date.now();
    else if (e._vts <= n.attached) return;
    let r = n.value;
    if (d(r)) {
      let n = e.stopImmediatePropagation;
      e.stopImmediatePropagation = () => {
        (n.call(e), (e._stopped = !0));
      };
      let i = r.slice(),
        a = [e];
      for (let n = 0; n < i.length && !e._stopped; n++) {
        let e = i[n];
        e && B(e, t, 5, a);
      }
    } else B(r, t, 5, [e]);
  };
  return ((n.value = e), (n.attached = go()), n);
}
var vo = (e) =>
    e.charCodeAt(0) === 111 &&
    e.charCodeAt(1) === 110 &&
    e.charCodeAt(2) > 96 &&
    e.charCodeAt(2) < 123,
  yo = (e, t, n, r, i, s) => {
    let c = i === `svg`;
    t === `class`
      ? Ga(e, r, c)
      : t === `style`
        ? Xa(e, n, r)
        : a(t)
          ? o(t) || lo(e, t, n, r, s)
          : (
                t[0] === `.`
                  ? ((t = t.slice(1)), 1)
                  : t[0] === `^`
                    ? ((t = t.slice(1)), 0)
                    : bo(e, t, r, c)
              )
            ? (ao(e, t, r),
              e.tagName.includes(`-`) ||
                (t !== `value` && t !== `checked` && t !== `selected`) ||
                io(e, t, r, c, s, t !== `value`))
            : e._isVueCE &&
                (xo(e, t) ||
                  (e._def.__asyncLoader && (/[A-Z]/.test(t) || !g(r))))
              ? ao(e, T(t), r, s, t)
              : (t === `true-value`
                  ? (e._trueValue = r)
                  : t === `false-value` && (e._falseValue = r),
                io(e, t, r, c));
  };
function bo(e, t, n, r) {
  if (r)
    return !!(
      t === `innerHTML` ||
      t === `textContent` ||
      (t in e && vo(t) && h(n))
    );
  if (
    t === `spellcheck` ||
    t === `draggable` ||
    t === `translate` ||
    t === `autocorrect` ||
    (t === `sandbox` && e.tagName === `IFRAME`) ||
    t === `form` ||
    (t === `list` && e.tagName === `INPUT`) ||
    (t === `type` && e.tagName === `TEXTAREA`)
  )
    return !1;
  if (t === `width` || t === `height`) {
    let t = e.tagName;
    if (t === `IMG` || t === `VIDEO` || t === `CANVAS` || t === `SOURCE`)
      return !1;
  }
  return vo(t) && g(n) ? !1 : t in e;
}
function xo(e, t) {
  let n = e._def.props;
  if (!n) return !1;
  let r = T(t);
  return Array.isArray(n)
    ? n.some((e) => T(e) === r)
    : Object.keys(n).some((e) => T(e) === r);
}
var So = s({ patchProp: yo }, Ua),
  Co;
function wo() {
  return (Co ||= Ni(So));
}
var To = (...e) => {
  let t = wo().createApp(...e),
    { mount: n } = t;
  return (
    (t.mount = (e) => {
      let r = Do(e);
      if (!r) return;
      let i = t._component;
      (h(i) || i.render || i.template || (i.template = r.innerHTML),
        r.nodeType === 1 && (r.textContent = ``));
      let a = n(r, !1, Eo(r));
      return (
        r instanceof Element &&
          (r.removeAttribute(`v-cloak`), r.setAttribute(`data-v-app`, ``)),
        a
      );
    }),
    t
  );
};
function Eo(e) {
  if (e instanceof SVGElement) return `svg`;
  if (typeof MathMLElement == `function` && e instanceof MathMLElement)
    return `mathml`;
}
function Do(e) {
  return g(e) ? document.querySelector(e) : e;
}
var Oo = {
    __name: `BaseButton`,
    props: {
      href: { type: String, default: `` },
      variant: { type: String, default: `primary` },
      size: { type: String, default: `md` },
      external: { type: Boolean, default: !1 },
    },
    setup(e) {
      let t = e,
        n = {
          primary: `border-ink bg-hc-red text-white hover:bg-[#d92c46]`,
          secondary: `border-ink bg-paper text-ink hover:bg-paper-hover`,
        },
        r = {
          sm: `px-4 py-2 text-sm`,
          md: `px-5 py-2.5 text-sm`,
          lg: `px-6 py-3 text-base sm:px-7`,
        },
        i = $(() => [
          `inline-flex items-center justify-center gap-2 rounded-full border-2 font-bold transition-colors duration-200`,
          n[t.variant] ?? n.primary,
          r[t.size] ?? r.md,
        ]);
      return (t, n) => (
        J(),
        $i(
          Dr(e.href ? `a` : `button`),
          {
            href: e.href || void 0,
            type: e.href ? void 0 : `button`,
            target: e.external ? `_blank` : void 0,
            rel: e.external ? `noopener noreferrer` : void 0,
            class: A(i.value),
          },
          { default: Dn(() => [jr(t.$slots, `default`)]), _: 3 },
          8,
          [`href`, `type`, `target`, `rel`, `class`],
        )
      );
    },
  },
  ko = (e, t) => {
    let n = e.__vccOpts || e;
    for (let [e, r] of t) n[e] = r;
    return n;
  },
  Ao = {},
  jo = {
    class: `contain-paint pointer-events-none absolute inset-x-0 bottom-0 z-0 h-28 overflow-hidden sm:h-36 lg:h-44`,
    "aria-hidden": `true`,
  },
  Mo = {
    class: `hero-cloud absolute -bottom-3 right-[-5%] h-20 w-[44%] animate-cloud blur-[1px] text-cloud opacity-90 sm:h-24 lg:h-28`,
    style: { "animation-delay": `-7s`, "animation-duration": `22s` },
    viewBox: `0 0 400 180`,
    preserveAspectRatio: `none`,
    fill: `currentColor`,
  },
  No = {
    class: `hero-cloud absolute -bottom-4 left-[calc(50%_-_5.5rem)] h-14 w-44 animate-cloud blur-[1px] text-cloud opacity-80 sm:h-16 sm:w-52 sm:left-[calc(50%_-_6.5rem)]`,
    style: { "animation-delay": `-3s`, "animation-duration": `26s` },
    viewBox: `0 0 400 180`,
    preserveAspectRatio: `none`,
    fill: `currentColor`,
  },
  Po = {
    class: `hero-cloud absolute -bottom-6 left-[16%] h-16 w-48 animate-cloud blur-[1px] text-cloud opacity-70 sm:h-20 lg:h-24`,
    style: { "animation-delay": `-11s`, "animation-duration": `30s` },
    viewBox: `0 0 400 180`,
    preserveAspectRatio: `none`,
    fill: `currentColor`,
  },
  Fo = {
    class: `hero-cloud absolute -bottom-5 right-[18%] h-14 w-40 animate-cloud blur-[1px] text-cloud opacity-75 sm:h-16 lg:h-20`,
    style: { "animation-delay": `-5s`, "animation-duration": `24s` },
    viewBox: `0 0 400 180`,
    preserveAspectRatio: `none`,
    fill: `currentColor`,
  },
  Io = {
    class: `hero-cloud absolute -bottom-8 left-[38%] h-20 w-56 animate-cloud blur-[1px] text-cloud opacity-60 sm:h-24 lg:h-28`,
    style: { "animation-delay": `-14s`, "animation-duration": `34s` },
    viewBox: `0 0 400 180`,
    preserveAspectRatio: `none`,
    fill: `currentColor`,
  },
  Lo = {
    class: `hero-cloud absolute -bottom-3 right-[6%] h-12 w-36 animate-cloud blur-[1px] text-cloud opacity-80 sm:h-14 lg:h-16`,
    style: { "animation-delay": `-8s`, "animation-duration": `21s` },
    viewBox: `0 0 400 180`,
    preserveAspectRatio: `none`,
    fill: `currentColor`,
  };
function Ro(e, t) {
  return (
    J(),
    Y(`div`, jo, [
      (t[6] ||= X(
        `svg`,
        {
          class: `hero-cloud absolute -bottom-2 left-[-4%] h-24 w-[52%] animate-cloud blur-[1px] text-cloud sm:h-28 lg:h-32`,
          viewBox: `0 0 400 180`,
          preserveAspectRatio: `none`,
          fill: `currentColor`,
        },
        [
          X(`path`, {
            d: `M20 180C20 150 42 132 72 134C82 96 124 78 158 100C180 62 238 58 268 94C306 72 356 88 370 128C390 128 400 146 400 164V180H20Z`,
          }),
        ],
        -1,
      )),
      (J(),
      Y(`svg`, Mo, [
        ...(t[0] ||= [
          X(
            `path`,
            {
              d: `M20 180C20 150 42 132 72 134C82 96 124 78 158 100C180 62 238 58 268 94C306 72 356 88 370 128C390 128 400 146 400 164V180H20Z`,
            },
            null,
            -1,
          ),
        ]),
      ])),
      (J(),
      Y(`svg`, No, [
        ...(t[1] ||= [
          X(
            `path`,
            {
              d: `M20 180C20 150 42 132 72 134C82 96 124 78 158 100C180 62 238 58 268 94C306 72 356 88 370 128C390 128 400 146 400 164V180H20Z`,
            },
            null,
            -1,
          ),
        ]),
      ])),
      (J(),
      Y(`svg`, Po, [
        ...(t[2] ||= [
          X(
            `path`,
            {
              d: `M20 180C20 150 42 132 72 134C82 96 124 78 158 100C180 62 238 58 268 94C306 72 356 88 370 128C390 128 400 146 400 164V180H20Z`,
            },
            null,
            -1,
          ),
        ]),
      ])),
      (J(),
      Y(`svg`, Fo, [
        ...(t[3] ||= [
          X(
            `path`,
            {
              d: `M20 180C20 150 42 132 72 134C82 96 124 78 158 100C180 62 238 58 268 94C306 72 356 88 370 128C390 128 400 146 400 164V180H20Z`,
            },
            null,
            -1,
          ),
        ]),
      ])),
      (J(),
      Y(`svg`, Io, [
        ...(t[4] ||= [
          X(
            `path`,
            {
              d: `M20 180C20 150 42 132 72 134C82 96 124 78 158 100C180 62 238 58 268 94C306 72 356 88 370 128C390 128 400 146 400 164V180H20Z`,
            },
            null,
            -1,
          ),
        ]),
      ])),
      (J(),
      Y(`svg`, Lo, [
        ...(t[5] ||= [
          X(
            `path`,
            {
              d: `M20 180C20 150 42 132 72 134C82 96 124 78 158 100C180 62 238 58 268 94C306 72 356 88 370 128C390 128 400 146 400 164V180H20Z`,
            },
            null,
            -1,
          ),
        ]),
      ])),
    ])
  );
}
var zo = ko(Ao, [[`render`, Ro]]),
  Bo = () =>
    typeof window < `u` &&
    window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,
  Vo = (e, t = 0, n = 1) => Math.min(n, Math.max(t, e)),
  Ho = (e) => Math.max(480, e * 0.65),
  Uo = (e) => Ho(e) / 2;
function Wo(e, { start: t = 0.92, end: n = 0.3 } = {}) {
  let r = R(0),
    i = 0,
    a = null,
    o = !1,
    s = () => {
      i = 0;
      let a = e.value;
      if (!a || !o) return;
      if (Bo()) {
        r.value = 0;
        return;
      }
      let s = a.getBoundingClientRect(),
        c = window.innerHeight || 1,
        l = c * t,
        u = c * n;
      r.value = Vo((l - s.top) / Math.max(1, l - u));
    },
    c = () => {
      i ||= window.requestAnimationFrame(s);
    };
  return (
    gr(() => {
      let t = e.value;
      t &&
        (Bo() || !(`IntersectionObserver` in window)
          ? (r.value = 1)
          : ((a = new IntersectionObserver(
              ([e]) => {
                ((o = e.isIntersecting), o && c());
              },
              { rootMargin: `160px 0px` },
            )),
            a.observe(t),
            window.addEventListener(`scroll`, c, { passive: !0 }),
            window.addEventListener(`resize`, c)));
    }),
    yr(() => {
      (a?.disconnect(),
        window.removeEventListener(`scroll`, c),
        window.removeEventListener(`resize`, c),
        i && window.cancelAnimationFrame(i));
    }),
    r
  );
}
function Go() {
  let e = R(0),
    t = R(1),
    n = 0,
    r = () => {
      ((n = 0),
        (e.value = window.scrollY),
        (t.value = window.innerHeight || 1));
    },
    i = () => {
      n ||= window.requestAnimationFrame(r);
    };
  return (
    gr(() => {
      (r(),
        window.addEventListener(`scroll`, i, { passive: !0 }),
        window.addEventListener(`resize`, i));
    }),
    yr(() => {
      (window.removeEventListener(`scroll`, i),
        window.removeEventListener(`resize`, i),
        n && window.cancelAnimationFrame(n));
    }),
    { scrollY: e, viewportHeight: t }
  );
}
var Ko = {
  hackclub: `https://hackclub.com`,
  slack: `https://hackclub.com/slack`,
  github: `https://github.com/hackclubpenang`,
  conduct: `https://hackclub.com/conduct`,
  instagram: `https://instagram.com/haven.hackclub.penang`,
};
function qo() {
  let e = R(new Set()),
    t = R(new Set()),
    n = new Map(),
    r = 0;
  function i(i) {
    (n.forEach((e) => window.clearTimeout(e)),
      n.clear(),
      window.clearTimeout(r));
    let a = [...e.value][0];
    ((e.value = new Set([i])),
      a !== void 0 && a !== i
        ? ((t.value = new Set([a])),
          (r = window.setTimeout(() => {
            t.value = new Set();
          }, 1600)))
        : (t.value = new Set()));
    let o = window.setTimeout(() => {
      ((e.value = new Set()),
        (t.value = new Set([i])),
        (r = window.setTimeout(() => {
          t.value = new Set();
        }, 1600)),
        n.delete(i));
    }, 2e4);
    n.set(i, o);
  }
  return (
    yr(() => {
      (n.forEach((e) => window.clearTimeout(e)),
        n.clear(),
        window.clearTimeout(r));
    }),
    { poppedStickers: e, spawningStickers: t, popSticker: i }
  );
}
var Jo = [`inert`, `aria-hidden`],
  Yo = {
    class: `hero-scatter contain-paint pointer-events-none absolute inset-0 z-10 hidden xl:block`,
    style: { transform: `translate3d(0, calc(var(--fan, 0) * -26px), 0)` },
    "aria-hidden": `true`,
  },
  Xo = [`onClick`],
  Zo = [`src`, `alt`],
  Qo = {
    class: `marquee pointer-events-none absolute inset-x-0 bottom-6 z-0 overflow-hidden xl:hidden`,
    "aria-hidden": `true`,
  },
  $o = { class: `marquee-track flex w-max animate-marquee items-end` },
  es = [`src`, `alt`],
  ts = { class: `relative mx-auto w-full max-w-6xl px-5 sm:px-8` },
  ns = {
    class: `animate-rise mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row`,
    style: { "animation-delay": `240ms` },
  },
  rs = { class: `mt-10 flex justify-center` },
  is = {
    __name: `HeroSection`,
    setup(e) {
      let { scrollY: t, viewportHeight: n } = Go(),
        r = $(() => {
          if (Bo()) return 0;
          let e = Math.max(240, n.value * 0.32);
          return Vo(t.value / e);
        }),
        i = $(() =>
          Bo() ? 1 : Vo(1 - t.value / Math.max(320, n.value * 0.55)),
        ),
        a = $(() => (Bo() ? 0 : Vo(t.value / Uo(n.value)))),
        o = $(() => a.value > 0.92),
        s = $(() =>
          Bo() || (typeof window < `u` && window.innerWidth < 768)
            ? {}
            : {
                opacity: String(1 - a.value),
                transform: `scale(${(1 - a.value * 0.02).toFixed(3)})`,
                transformOrigin: `top center`,
                pointerEvents: o.value ? `none` : void 0,
              },
        ),
        { poppedStickers: c, spawningStickers: l, popSticker: u } = qo(),
        d = [
          {
            src: `/art/daksa.webp`,
            alt: ``,
            side: `left`,
            top: `25%`,
            size: `w-48 2xl:w-54`,
            tilt: `-6deg`,
            delay: `0s`,
          },
          {
            src: `/art/darian.webp`,
            alt: ``,
            side: `right`,
            top: `10%`,
            size: `w-42 2xl:w-55`,
            tilt: `9deg`,
            delay: `-1.3s`,
          },
          {
            src: `/art/pudding.webp`,
            alt: ``,
            side: `right`,
            top: `30%`,
            size: `w-45 2xl:w-55`,
            tilt: `9deg`,
            delay: `-1.3s`,
          },
          {
            src: `/art/kitcat.webp`,
            alt: ``,
            side: `left`,
            top: `52%`,
            size: `w-45 2xl:w-55`,
            tilt: `5deg`,
            delay: `-2.6s`,
          },
          {
            src: `/art/warrior.webp`,
            alt: ``,
            side: `left`,
            top: `75%`,
            size: `w-48 2xl:w-58`,
            tilt: `-4deg`,
            delay: `-1.9s`,
          },
          {
            src: `/art/daven.webp`,
            alt: ``,
            side: `right`,
            top: `53%`,
            size: `w-46 2xl:w-52`,
            tilt: `6deg`,
            delay: `-5.2s`,
          },
          {
            src: `/art/solar.webp`,
            alt: ``,
            side: `right`,
            top: `73%`,
            size: `w-38 2xl:w-46`,
            tilt: `7deg`,
            delay: `-4.5s`,
          },
        ];
      return (e, t) => (
        J(),
        Y(
          G,
          null,
          [
            X(
              `section`,
              {
                id: `top`,
                class: `hero-sticky z-0 flex min-h-[100svh] flex-col items-center justify-center overflow-hidden py-20 sm:py-24`,
                style: k({ ...s.value, "--fan": r.value }),
                inert: o.value,
                "aria-hidden": o.value ? `true` : void 0,
              },
              [
                (t[5] ||= X(
                  `div`,
                  {
                    class: `hero-lines pointer-events-none absolute inset-0 opacity-50`,
                    style: {
                      "mask-image": `radial-gradient(
          ellipse 65% 60% at 50% 38%,
          black,
          transparent 100%
        )`,
                    },
                    "aria-hidden": `true`,
                  },
                  null,
                  -1,
                )),
                (t[6] ||= X(
                  `div`,
                  {
                    class: `hero-aurora contain-paint pointer-events-none absolute inset-0 opacity-0 dark:opacity-100`,
                    "aria-hidden": `true`,
                  },
                  null,
                  -1,
                )),
                (t[7] ||= X(
                  `div`,
                  {
                    class: `pointer-events-none absolute inset-0 hidden bg-dots-light opacity-[0.12] dark:block`,
                    style: {
                      "mask-image": `radial-gradient(
          ellipse 70% 65% at 50% 40%,
          black,
          transparent 100%
        )`,
                    },
                    "aria-hidden": `true`,
                  },
                  null,
                  -1,
                )),
                Z(zo),
                (t[8] ||= X(
                  `a`,
                  {
                    href: `https://hackclub.com`,
                    target: `_blank`,
                    "aria-label": `Link To Hack Club Website`,
                  },
                  [
                    X(`img`, {
                      src: `/art/flag-orpheus-left.svg`,
                      alt: ``,
                      class: `pointer-events-none absolute left-0 top-6 z-0 w-38 opacity-90 xl:hidden`,
                      loading: `lazy`,
                      decoding: `async`,
                      draggable: `false`,
                    }),
                  ],
                  -1,
                )),
                X(`div`, Yo, [
                  (J(),
                  Y(
                    G,
                    null,
                    Ar(d, (e, t) =>
                      X(
                        `span`,
                        {
                          key: `${e.src}-${t}`,
                          class: A([
                            `pointer-events-auto absolute block cursor-sticker`,
                            [
                              e.side === `left`
                                ? `left-6 2xl:left-12`
                                : `right-6 2xl:right-12`,
                            ],
                          ]),
                          style: k({
                            top: e.top,
                            transform: `rotate(${e.tilt})`,
                          }),
                          onClick: (e) => z(u)(t),
                        },
                        [
                          X(
                            `span`,
                            {
                              class: A([
                                `block`,
                                z(c).has(t)
                                  ? `sticker-pop`
                                  : z(l).has(t)
                                    ? `sticker-spawn`
                                    : ``,
                              ]),
                            },
                            [
                              X(
                                `img`,
                                {
                                  src: e.src,
                                  alt: e.alt,
                                  class: A([e.size, `h-auto opacity-90`]),
                                  loading: `lazy`,
                                  decoding: `async`,
                                  draggable: `false`,
                                },
                                null,
                                10,
                                Zo,
                              ),
                            ],
                            2,
                          ),
                        ],
                        14,
                        Xo,
                      ),
                    ),
                    64,
                  )),
                ]),
                X(`div`, Qo, [
                  X(`div`, $o, [
                    (J(),
                    Y(
                      G,
                      null,
                      Ar(4, (e) =>
                        X(
                          `div`,
                          {
                            key: `rep-${e}`,
                            class: `marquee-group flex shrink-0 items-end gap-6 pr-6`,
                          },
                          [
                            (J(),
                            Y(
                              G,
                              null,
                              Ar(d, (t, n) =>
                                X(
                                  `img`,
                                  {
                                    key: `m-${e}-${n}`,
                                    src: t.src,
                                    alt: t.alt,
                                    class: `h-auto w-16 opacity-90`,
                                    style: k({
                                      transform: `rotate(${t.tilt})`,
                                    }),
                                    loading: `lazy`,
                                    decoding: `async`,
                                    draggable: `false`,
                                  },
                                  null,
                                  12,
                                  es,
                                ),
                              ),
                              64,
                            )),
                          ],
                        ),
                      ),
                      64,
                    )),
                  ]),
                ]),
                X(`div`, ts, [
                  (t[3] ||= X(
                    `h1`,
                    {
                      class: `animate-rise mx-auto max-w-5xl text-center text-[clamp(2.6rem,7.6vw,5.4rem)] font-extrabold leading-[0.93] tracking-[-0.035em] text-balance`,
                      style: { "animation-delay": `80ms` },
                    },
                    [
                      sa(` Make cool things `),
                      X(
                        `span`,
                        {
                          class: `relative mx-1 inline-block whitespace-nowrap text-hc-red`,
                        },
                        ` with friends `,
                      ),
                      sa(` in Penang. `),
                    ],
                    -1,
                  )),
                  (t[4] ||= X(
                    `p`,
                    {
                      class: `animate-rise mx-auto mt-6 max-w-xl text-center text-base leading-relaxed text-ink/65 text-pretty sm:text-lg`,
                      style: { "animation-delay": `160ms` },
                    },
                    ` A community of teens in Penang building games, websites and wild ideas together. `,
                    -1,
                  )),
                  X(`div`, ns, [
                    Z(
                      Oo,
                      { href: `#events`, size: `lg` },
                      {
                        default: Dn(() => [
                          ...(t[0] ||= [
                            sa(` Past Events `, -1),
                            X(`span`, { "aria-hidden": `true` }, `↓`, -1),
                          ]),
                        ]),
                        _: 1,
                      },
                    ),
                    Z(
                      Oo,
                      {
                        href: z(Ko).slack,
                        external: ``,
                        variant: `secondary`,
                        size: `lg`,
                      },
                      {
                        default: Dn(() => [
                          ...(t[1] ||= [
                            sa(` Join the club `, -1),
                            X(`span`, { "aria-hidden": `true` }, `→`, -1),
                          ]),
                        ]),
                        _: 1,
                      },
                      8,
                      [`href`],
                    ),
                  ]),
                  X(`div`, rs, [
                    X(
                      `a`,
                      {
                        href: `#events`,
                        class: `hidden h-9 w-9 animate-bounce place-items-center rounded-full border border-ink bg-paper text-ink transition-colors duration-300 hover:bg-paper-hover sm:grid`,
                        style: k({
                          opacity: i.value,
                          pointerEvents: i.value < 0.1 ? `none` : void 0,
                        }),
                        "aria-label": `Scroll to our events`,
                      },
                      [
                        ...(t[2] ||= [
                          X(
                            `svg`,
                            {
                              class: `h-4 w-4`,
                              viewBox: `0 0 24 24`,
                              fill: `none`,
                              stroke: `currentColor`,
                              "stroke-width": `2`,
                              "stroke-linecap": `round`,
                              "stroke-linejoin": `round`,
                              "aria-hidden": `true`,
                            },
                            [X(`path`, { d: `M12 5v14M6 13l6 6 6-6` })],
                            -1,
                          ),
                        ]),
                      ],
                      4,
                    ),
                  ]),
                ]),
              ],
              12,
              Jo,
            ),
            (J(),
            $i(Jn, { to: `body` }, [
              (t[9] ||= X(
                `span`,
                {
                  class: `pointer-events-auto fixed left-0 top-8 z-30 hidden cursor-sticker xl:block`,
                  style: { transform: `rotate(-8deg)` },
                },
                [
                  X(
                    `a`,
                    {
                      href: `https://hackclub.com`,
                      target: `_blank`,
                      "aria-label": `Link To Hack Club Website`,
                    },
                    [
                      X(`img`, {
                        src: `/art/flag-orpheus-left.svg`,
                        alt: ``,
                        class: `h-auto w-58 opacity-90 2xl:w-88 rotate-8`,
                        loading: `lazy`,
                        decoding: `async`,
                        draggable: `false`,
                      }),
                    ],
                  ),
                ],
                -1,
              )),
            ])),
          ],
          64,
        )
      );
    },
  },
  as = {
    class: `relative isolate overflow-hidden rounded-2xl border border-ink/10 bg-cream`,
  },
  os = [`src`, `alt`],
  ss = {
    __name: `PhotoPlaceholder`,
    props: {
      src: { type: String, default: `` },
      alt: { type: String, default: `` },
    },
    setup(e) {
      return (t, n) => (
        J(),
        Y(`figure`, as, [
          e.src
            ? (J(),
              Y(
                `img`,
                {
                  key: 0,
                  src: e.src,
                  alt: e.alt,
                  class: `h-full w-full object-cover`,
                  loading: `lazy`,
                  decoding: `async`,
                  fetchpriority: `low`,
                  draggable: `false`,
                },
                null,
                8,
                os,
              ))
            : ca(``, !0),
        ])
      );
    },
  },
  cs = [`aria-label`],
  ls = [`aria-hidden`],
  us = { class: `relative mt-1 flex items-center` },
  ds = { class: `hidden items-center gap-1.5 sm:flex` },
  fs = { class: `sr-only`, "aria-live": `polite` },
  ps = {
    __name: `PhotoDeck`,
    props: {
      photos: { type: Array, default: () => [] },
      eventName: { type: String, default: `Event` },
      full: { type: Boolean, default: !1 },
    },
    setup(e) {
      let t = e,
        n = R(null),
        r = R(0),
        i = R(0),
        a = R(!1),
        o = R(!1),
        s = $(() => t.photos.length),
        c = $(() => t.photos[r.value] ?? t.photos[0] ?? null),
        l = $(() => {
          let e = s.value;
          if (!e) return [];
          let t = Math.min(4, e);
          return Array.from({ length: t }, (t, n) => (r.value + n) % e);
        }),
        u = Wo(n, { start: 0.98, end: 0.32 }),
        d = $(() => (s.value > 1 ? u.value : 1)),
        f = 0,
        p = 0,
        m = ``,
        h = !1,
        g = 0;
      function _(e) {
        s.value && (r.value = (e + s.value) % s.value);
      }
      function v(e) {
        _(r.value + e);
      }
      function y(e, t) {
        let n = s.value;
        return (
          (n &&
            (t === r.value ||
              t === (r.value + 1) % n ||
              t === (r.value - 1 + n) % n) &&
            (e.src || e.image || e.img)) ||
          ``
        );
      }
      function b(e) {
        let t = (e - r.value + s.value) % s.value,
          n = d.value,
          a = (t * 3.5 * n).toFixed(2),
          o = (t * (e % 2 == 0 ? 1 : -1) * 2.2 * n).toFixed(2),
          c = (1 - t * 0.04 * n).toFixed(3),
          l =
            t === 0 && i.value
              ? ` translateX(${i.value.toFixed(1)}px) rotate(${(i.value * 0.018).toFixed(2)}deg)`
              : ``;
        return {
          zIndex: String(s.value - t),
          opacity: t > 1 ? `0.7` : `1`,
          transform: `translate(${a}%, -${a}%) rotate(${o}deg) scale(${c})${l}`,
        };
      }
      function x(e) {
        (e.pointerType !== `mouse` || e.button === 0) &&
          ((a.value = !0),
          (f = e.clientX),
          (p = e.clientY),
          (m = ``),
          (i.value = 0),
          e.currentTarget.setPointerCapture?.(e.pointerId));
      }
      function S(e) {
        if (!a.value) return;
        let t = e.clientX - f,
          n = e.clientY - p;
        (!m &&
          (Math.abs(t) > 6 || Math.abs(n) > 6) &&
          (m = Math.abs(t) > Math.abs(n) ? `x` : `y`),
          m === `x` &&
            ((i.value = Math.max(-120, Math.min(120, t))),
            e.cancelable && e.preventDefault()));
      }
      function C(e) {
        if (!a.value) return;
        ((a.value = !1), e.currentTarget.releasePointerCapture?.(e.pointerId));
        let t = i.value;
        ((i.value = 0),
          m === `x` && Math.abs(t) > 34 && (v(t < 0 ? 1 : -1), (o.value = !0)));
      }
      function w() {
        o.value ? (o.value = !1) : v(1);
      }
      function ee() {
        ((a.value = !1), (i.value = 0), (m = ``));
      }
      function te(e) {
        Math.abs(e.deltaX) <= Math.abs(e.deltaY) ||
          (e.preventDefault(),
          h ||
            ((h = !0),
            v(e.deltaX > 0 ? 1 : -1),
            (g = window.setTimeout(() => {
              h = !1;
            }, 320))));
      }
      function ne(e) {
        e.key === `ArrowLeft`
          ? (e.preventDefault(), v(-1))
          : e.key === `ArrowRight` && (e.preventDefault(), v(1));
      }
      return (
        yr(() => {
          g && window.clearTimeout(g);
        }),
        (t, i) => (
          J(),
          Y(
            `div`,
            {
              class: A(
                e.full ? `flex h-full select-none flex-col` : `select-none`,
              ),
            },
            [
              X(
                `div`,
                {
                  class: A(
                    e.full
                      ? `relative flex min-h-0 flex-1 flex-col pb-4 pr-4 pt-4`
                      : `relative pb-4 pr-4 pt-4 sm:pb-5 sm:pr-5 sm:pt-5`,
                  ),
                },
                [
                  X(
                    `div`,
                    {
                      ref_key: `deckRef`,
                      ref: n,
                      class: A([
                        `photo-deck relative touch-pan-y`,
                        { "is-dragging": a.value, "min-h-0 flex-1": e.full },
                      ]),
                      tabindex: `0`,
                      role: `group`,
                      "aria-roledescription": `carousel`,
                      "aria-label": `${e.eventName} photos`,
                      onPointerdown: x,
                      onPointermove: S,
                      onPointerup: C,
                      onPointercancel: ee,
                      onKeydown: ne,
                      onWheel: te,
                      onClick: w,
                    },
                    [
                      X(
                        `div`,
                        {
                          class: A([
                            `relative w-full`,
                            e.full ? `h-full` : `aspect-[4/3]`,
                          ]),
                        },
                        [
                          (J(!0),
                          Y(
                            G,
                            null,
                            Ar(
                              l.value,
                              (t) => (
                                J(),
                                Y(
                                  `div`,
                                  {
                                    key: `${e.eventName}-${t}`,
                                    class: A([
                                      `photo-card absolute inset-0 border border-ink/10 bg-paper p-2`,
                                      [
                                        `rounded-2xl`,
                                        t === r.value
                                          ? `border-ink/30`
                                          : `border-ink/10`,
                                      ],
                                    ]),
                                    style: k(b(t)),
                                    "aria-hidden":
                                      t === r.value ? void 0 : `true`,
                                  },
                                  [
                                    Z(
                                      ss,
                                      {
                                        src: y(e.photos[t], t),
                                        alt:
                                          e.photos[t].alt ?? e.photos[t].label,
                                        class: `h-full w-full`,
                                      },
                                      null,
                                      8,
                                      [`src`, `alt`],
                                    ),
                                  ],
                                  14,
                                  ls,
                                )
                              ),
                            ),
                            128,
                          )),
                        ],
                        2,
                      ),
                    ],
                    42,
                    cs,
                  ),
                  X(`div`, us, [
                    X(`div`, ds, [
                      X(
                        `button`,
                        {
                          type: `button`,
                          class: `grid h-9 w-9 place-items-center rounded-full border border-ink bg-paper text-sm font-bold transition-colors hover:bg-paper-hover`,
                          "aria-label": `Previous photo`,
                          onClick: (i[0] ||= (e) => v(-1)),
                        },
                        [
                          ...(i[2] ||= [
                            X(`span`, { "aria-hidden": `true` }, `←`, -1),
                          ]),
                        ],
                      ),
                      X(
                        `button`,
                        {
                          type: `button`,
                          class: `grid h-9 w-9 place-items-center rounded-full border border-ink bg-paper text-sm font-bold transition-colors hover:bg-paper-hover`,
                          "aria-label": `Next photo`,
                          onClick: (i[1] ||= (e) => v(1)),
                        },
                        [
                          ...(i[3] ||= [
                            X(`span`, { "aria-hidden": `true` }, `→`, -1),
                          ]),
                        ],
                      ),
                    ]),
                  ]),
                  X(
                    `p`,
                    fs,
                    ` Showing ` +
                      we(c.value?.label ?? `photo`) +
                      ` (` +
                      we(r.value + 1) +
                      ` of ` +
                      we(s.value) +
                      `) `,
                    1,
                  ),
                ],
                2,
              ),
            ],
            2,
          )
        )
      );
    },
  },
  ms = {
    class: `inline-block shrink-0 transition-transform duration-300 ease-out hover:z-20 hover:rotate-0 hover:scale-105`,
    "aria-hidden": `true`,
  },
  hs = [`src`, `alt`],
  gs = {
    __name: `Sticker`,
    props: {
      src: { type: String, required: !0 },
      alt: { type: String, default: `` },
      float: { type: Boolean, default: !1 },
      delay: { type: String, default: `0ms` },
    },
    setup(e) {
      return (t, n) => (
        J(),
        Y(`div`, ms, [
          X(
            `div`,
            {
              class: A(e.float ? `animate-float` : ``),
              style: k(e.float ? { animationDelay: e.delay } : null),
            },
            [
              X(
                `img`,
                {
                  src: e.src,
                  alt: e.alt,
                  class: `h-auto w-full drop-shadow-[0_10px_14px_rgba(33,32,43,0.16)]`,
                  loading: `lazy`,
                  draggable: `false`,
                },
                null,
                8,
                hs,
              ),
            ],
            6,
          ),
        ])
      );
    },
  },
  _s = [`id`],
  vs = [`src`, `alt`],
  ys = [`onClick`],
  bs = {
    __name: `EventCard`,
    props: {
      event: { type: Object, required: !0 },
      full: { type: Boolean, default: !1 },
    },
    setup(e) {
      let t = e,
        n = $(() => t.event.driftStickers ?? []),
        { poppedStickers: r, spawningStickers: i, popSticker: a } = qo();
      return (t, o) => (
        J(),
        Y(
          `article`,
          {
            id: e.event.id,
            class: A([
              `scroll-mt-28`,
              e.full
                ? `flex h-full w-full max-w-6xl flex-col gap-4 sm:gap-6 lg:grid lg:grid-cols-[1fr_minmax(0,32rem)] lg:items-stretch lg:gap-12`
                : `grid items-center gap-8 md:grid-cols-[1fr_1.05fr] md:gap-12 lg:gap-16`,
            ]),
          },
          [
            X(
              `div`,
              { class: A(e.full ? `flex flex-col justify-center` : ``) },
              [
                e.event.logo
                  ? (J(),
                    Y(
                      `img`,
                      {
                        key: 0,
                        src: e.event.logo,
                        alt: e.event.name,
                        class: A([
                          `mt-4 h-14 w-auto animate-float-slow self-start object-contain sm:mt-5 sm:h-20 lg:mt-6`,
                          [e.full ? `lg:mt-4` : ``, e.event.logoClass || ``],
                        ]),
                        loading: `lazy`,
                        decoding: `async`,
                        draggable: `false`,
                      },
                      null,
                      10,
                      vs,
                    ))
                  : (J(),
                    Y(
                      `h3`,
                      {
                        key: 1,
                        class: A([
                          `mt-4 font-extrabold tracking-tight text-ink`,
                          e.full
                            ? `mt-3 text-2xl sm:text-3xl lg:mt-4 lg:text-5xl`
                            : `text-3xl sm:text-4xl`,
                        ]),
                      },
                      we(e.event.name),
                      3,
                    )),
                X(
                  `p`,
                  {
                    class: A([
                      `mt-3 leading-relaxed text-ink/65`,
                      e.full
                        ? `mt-2 max-w-xl text-sm sm:text-base lg:mt-3 lg:text-xl`
                        : `max-w-md text-base`,
                    ]),
                  },
                  we(e.event.description),
                  3,
                ),
                X(
                  `p`,
                  {
                    class: A([
                      `mt-4 font-extrabold uppercase leading-relaxed tracking-[0.13em] text-ink/40`,
                      e.full
                        ? `mt-3 text-[9px] sm:text-[10px] lg:mt-4 lg:text-[11px]`
                        : `text-[10px]`,
                    ]),
                  },
                  [
                    sa(we(e.event.date) + ` `, 1),
                    (o[0] ||= X(`span`, { class: `px-1` }, `·`, -1)),
                    sa(` ` + we(e.event.location), 1),
                  ],
                  2,
                ),
                X(
                  `div`,
                  { class: A(e.full ? `mt-4 lg:mt-6` : `mt-6`) },
                  [
                    Z(
                      Oo,
                      {
                        href: e.event.href,
                        external: ``,
                        variant: `secondary`,
                        size: e.full ? `md` : `sm`,
                      },
                      {
                        default: Dn(() => [
                          sa(we(e.event.name) + ` `, 1),
                          (o[1] ||= X(
                            `span`,
                            { "aria-hidden": `true` },
                            `↗`,
                            -1,
                          )),
                        ]),
                        _: 1,
                      },
                      8,
                      [`href`, `size`],
                    ),
                  ],
                  2,
                ),
              ],
              2,
            ),
            X(
              `div`,
              {
                class: A([
                  `relative`,
                  e.full
                    ? `min-h-0 flex-1 lg:h-full lg:max-h-[70vh] lg:self-center`
                    : ``,
                ]),
              },
              [
                Z(
                  ps,
                  {
                    photos: e.event.photos,
                    "event-name": e.event.name,
                    full: e.full,
                  },
                  null,
                  8,
                  [`photos`, `event-name`, `full`],
                ),
                n.value.length
                  ? (J(!0),
                    Y(
                      G,
                      { key: 0 },
                      Ar(
                        n.value,
                        (e, t) => (
                          J(),
                          Y(
                            `div`,
                            {
                              key: `${e.src}-${t}`,
                              class: A([
                                `event-drift-sticker pointer-events-auto absolute z-20 cursor-sticker`,
                                e.class,
                              ]),
                              style: k({
                                "--sticker-drift": e.drift,
                                "--sticker-drift-y": e.lift,
                                "--sticker-turn": e.turn,
                              }),
                              onClick: (e) => z(a)(t),
                            },
                            [
                              X(
                                `span`,
                                {
                                  class: A([
                                    `block`,
                                    z(r).has(t)
                                      ? `sticker-pop`
                                      : z(i).has(t)
                                        ? `sticker-spawn`
                                        : ``,
                                  ]),
                                },
                                [
                                  Z(
                                    gs,
                                    { src: e.src, float: ``, delay: e.delay },
                                    null,
                                    8,
                                    [`src`, `delay`],
                                  ),
                                ],
                                2,
                              ),
                            ],
                            14,
                            ys,
                          )
                        ),
                      ),
                      128,
                    ))
                  : ca(``, !0),
              ],
              2,
            ),
          ],
          10,
          _s,
        )
      );
    },
  },
  xs = 768,
  Ss = 560,
  Cs = 0.35;
function ws({ trackRef: e, rowRef: t, sectionRef: n }) {
  let r = () =>
      typeof window < `u` &&
      window.innerWidth >= xs &&
      window.innerHeight >= Ss &&
      !Bo(),
    i = R(r()),
    a = R(0),
    o = R(0),
    s = 0,
    c = 0,
    l = 0,
    u = 0,
    d = null,
    f = null,
    p = () => {
      l = 0;
      let n = e.value,
        r = t.value;
      if (!n || !r || !i.value) return;
      let u = n.getBoundingClientRect().top + window.scrollY,
        d = Math.max(1, c + s),
        f = Vo(window.scrollY - u, 0, d),
        p = c * Cs,
        m = c > p ? Vo((f - p) / (c - p)) : 1,
        h = s > 0 ? Vo((f - c) / s) : 0;
      ((o.value = m),
        r.style.setProperty(`--events-x`, `${(-h * s).toFixed(2)}px`));
      let g = r.children.length,
        _ = h * Math.max(1, g - 1);
      for (let e = 0; e < g; e += 1)
        r.children[e].style.setProperty(`--slide-shift`, (_ - e).toFixed(3));
      a.value = Math.min(Math.max(0, g - 1), Math.max(0, Math.round(_)));
    },
    m = () => {
      u = 0;
      let r = e.value,
        a = t.value;
      if (!r || !a || !i.value) return;
      let o = window.innerHeight || 1,
        l = a.firstElementChild?.offsetWidth ?? 0,
        d = a.children.length;
      ((s = Math.round(l * Math.max(0, d - 1))), (c = Math.round(Ho(o))));
      let f = n?.value,
        m = document.getElementById(`top`);
      (f && m && (f.style.marginTop = `-${m.offsetHeight}px`),
        r.style.setProperty(`--events-fade`, `${c}px`),
        r.style.setProperty(`--events-travel`, `${s}px`),
        p());
    },
    h = () => {
      l ||= window.requestAnimationFrame(p);
    },
    g = () => {
      u ||= window.requestAnimationFrame(m);
    },
    _ = () => {
      let e = r();
      e === i.value
        ? e && g()
        : ((i.value = e),
          e
            ? ((o.value = 0),
              mn(() => {
                (m(), g());
              }))
            : (n?.value && (n.value.style.marginTop = ``),
              (o.value = 1),
              (a.value = 0)));
    };
  return (
    gr(() => {
      if (
        (i.value &&
          mn(() => {
            (m(), g());
          }),
        window.addEventListener(`scroll`, h, { passive: !0 }),
        window.addEventListener(`resize`, _),
        (f = window.matchMedia(`(prefers-reduced-motion: reduce)`)),
        f.addEventListener?.(`change`, _),
        `ResizeObserver` in window)
      ) {
        ((d = new ResizeObserver(g)),
          t.value && d.observe(t.value),
          t.value?.firstElementChild && d.observe(t.value.firstElementChild));
        let e = document.getElementById(`top`);
        e && d.observe(e);
      }
      document.fonts?.ready && document.fonts.ready.then(g);
    }),
    yr(() => {
      (window.removeEventListener(`scroll`, h),
        window.removeEventListener(`resize`, _),
        f?.removeEventListener?.(`change`, _),
        d?.disconnect(),
        l && window.cancelAnimationFrame(l),
        u && window.cancelAnimationFrame(u));
    }),
    { enabled: i, activeIndex: a, eventsOpacity: o }
  );
}
var Ts = [
    {
      id: `haven`,
      name: `Haven Penang`,
      logo: `/photos/haven.webp`,
      logoClass: `h-40 sm:h-38 lg:h-50`,
      driftStickers: [
        {
          src: `/art/star_daven.webp`,
          class: `-right-3 top-3 w-30 sm:w-40 lg:w-40`,
          drift: `88px`,
          lift: `16px`,
          turn: `16deg`,
          delay: `-1s`,
        },
        {
          src: `/art/fire_daven.webp`,
          class: `-left-3 bottom-5 sm:bottom-20 w-30 sm:w-40 lg:w-40`,
          drift: `-70px`,
          lift: `-16px`,
          turn: `-14deg`,
          delay: `-2.8s`,
        },
        {
          src: `/art/nasi_lemak.webp`,
          class: `-left-2 top-5 sm:top-10 w-30 sm:w-40 lg:w-40`,
          drift: `-70px`,
          lift: `-16px`,
          turn: `-14deg`,
          delay: `-2.8s`,
        },
        {
          src: `/art/lockedout_daven.webp`,
          class: `-right-4 bottom-1 sm:bottom-24 w-30 sm:w-40 lg:w-40`,
          drift: `92px`,
          lift: `-10px`,
          turn: `12deg`,
          delay: `-0.4s`,
        },
      ],
      date: `November 14–15, 2026`,
      location: `DISTED College, George Town`,
      description: `Two days of game-making, workshops and a pop-up arcade.`,
      photos: [
        {
          src: `/photos/Haven/haven-01.webp`,
          alt: `Haven photo 1`,
          label: `Haven 1`,
        },
        {
          src: `/photos/Haven/haven-02.webp`,
          alt: `Haven photo 2`,
          label: `Haven 2`,
        },
        {
          src: `/photos/Haven/haven-03.webp`,
          alt: `Haven photo 3`,
          label: `Haven 3`,
        },
        {
          src: `/photos/Haven/haven-04.webp`,
          alt: `Haven photo 4`,
          label: `Haven 4`,
        },
        {
          src: `/photos/Haven/haven-05.webp`,
          alt: `Haven photo 5`,
          label: `Haven 5`,
        },
        {
          src: `/photos/Haven/haven-06.webp`,
          alt: `Haven photo 6`,
          label: `Haven 6`,
        },
        {
          src: `/photos/Haven/haven-07.webp`,
          alt: `Haven photo 7`,
          label: `Haven 7`,
        },
        {
          src: `/photos/Haven/haven-08.webp`,
          alt: `Haven photo 8`,
          label: `Haven 8`,
        },
        {
          src: `/photos/Haven/haven-09.webp`,
          alt: `Haven photo 9`,
          label: `Haven 9`,
        },
        {
          src: `/photos/Haven/haven-10.webp`,
          alt: `Haven photo 10`,
          label: `Haven 10`,
        },
        {
          src: `/photos/Haven/haven-11.webp`,
          alt: `Haven photo 11`,
          label: `Haven 11`,
        },
        {
          src: `/photos/Haven/haven-12.webp`,
          alt: `Haven photo 12`,
          label: `Haven 12`,
        },
        {
          src: `/photos/Haven/haven-13.webp`,
          alt: `Haven photo 13`,
          label: `Haven 13`,
        },
        {
          src: `/photos/Haven/haven-14.webp`,
          alt: `Haven photo 14`,
          label: `Haven 14`,
        },
        {
          src: `/photos/Haven/haven-15.webp`,
          alt: `Haven photo 15`,
          label: `Haven 15`,
        },
        {
          src: `/photos/Haven/haven-16.webp`,
          alt: `Haven photo 16`,
          label: `Haven 16`,
        },
        {
          src: `/photos/Haven/haven-17.webp`,
          alt: `Haven photo 17`,
          label: `Haven 17`,
        },
        {
          src: `/photos/Haven/haven-18.webp`,
          alt: `Haven photo 18`,
          label: `Haven 18`,
        },
      ],
      href: `https://haven.hackclub.com/penang`,
    },
    {
      id: `sunbeam`,
      name: `Sunbeam Penang`,
      logo: `/photos/sunbeam.webp`,
      logoClass: `h-48 sm:h-28 lg:h-40`,
      driftStickers: [
        {
          src: `/art/ray.webp`,
          class: `-left-3 top-3 w-30 sm:w-30 lg:w-40`,
          drift: `-72px`,
          lift: `14px`,
          turn: `-16deg`,
          delay: `-0.6s`,
        },
        {
          src: `/art/solar.webp`,
          class: `-right-3 bottom-1 sm:bottom-20 w-25 sm:w-30 lg:w-40`,
          drift: `80px`,
          lift: `-14px`,
          turn: `14deg`,
          delay: `-2.4s`,
        },
        {
          src: `/art/shark.webp`,
          class: `-left-4 bottom-1 sm:bottom-24 w-25 sm:w-30 lg:w-40`,
          drift: `-90px`,
          lift: `-10px`,
          turn: `-12deg`,
          delay: `-1.8s`,
        },
        {
          src: `/art/turtle.webp`,
          class: `-right-4 top-2 w-25 sm:w-30 lg:w-40`,
          drift: `-72px`,
          lift: `14px`,
          turn: `-16deg`,
          delay: `-0.6s`,
        },
      ],
      date: `August 29, 2026`,
      location: `Penang Science Cluster, George Town`,
      description: `A free social coding event for girls 13–18, made for beginners.`,
      photos: [
        {
          src: `/photos/Sunbeam/sunbeam-01.webp`,
          alt: `Sunbeam photo 1`,
          label: `Sunbeam 1`,
        },
        {
          src: `/photos/Sunbeam/sunbeam-02.webp`,
          alt: `Sunbeam photo 2`,
          label: `Sunbeam 2`,
        },
        {
          src: `/photos/Sunbeam/sunbeam-03.webp`,
          alt: `Sunbeam photo 3`,
          label: `Sunbeam 3`,
        },
        {
          src: `/photos/Sunbeam/sunbeam-04.webp`,
          alt: `Sunbeam photo 4`,
          label: `Sunbeam 4`,
        },
        {
          src: `/photos/Sunbeam/sunbeam-05.webp`,
          alt: `Sunbeam photo 5`,
          label: `Sunbeam 5`,
        },
        {
          src: `/photos/Sunbeam/sunbeam-06.webp`,
          alt: `Sunbeam photo 6`,
          label: `Sunbeam 6`,
        },
        {
          src: `/photos/Sunbeam/sunbeam-07.webp`,
          alt: `Sunbeam photo 7`,
          label: `Sunbeam 7`,
        },
        {
          src: `/photos/Sunbeam/sunbeam-08.webp`,
          alt: `Sunbeam photo 8`,
          label: `Sunbeam 8`,
        },
        {
          src: `/photos/Sunbeam/sunbeam-09.webp`,
          alt: `Sunbeam photo 9`,
          label: `Sunbeam 9`,
        },
        {
          src: `/photos/Sunbeam/sunbeam-10.webp`,
          alt: `Sunbeam photo 10`,
          label: `Sunbeam 10`,
        },
        {
          src: `/photos/Sunbeam/sunbeam-11.webp`,
          alt: `Sunbeam photo 11`,
          label: `Sunbeam 11`,
        },
        {
          src: `/photos/Sunbeam/sunbeam-12.webp`,
          alt: `Sunbeam photo 12`,
          label: `Sunbeam 12`,
        },
        {
          src: `/photos/Sunbeam/sunbeam-13.webp`,
          alt: `Sunbeam photo 13`,
          label: `Sunbeam 13`,
        },
        {
          src: `/photos/Sunbeam/sunbeam-14.webp`,
          alt: `Sunbeam photo 14`,
          label: `Sunbeam 14`,
        },
        {
          src: `/photos/Sunbeam/sunbeam-15.webp`,
          alt: `Sunbeam photo 15`,
          label: `Sunbeam 15`,
        },
      ],
      href: `https://sunbeam.hackclub.com/penang`,
    },
    {
      id: `daydream`,
      name: `Daydream Penang`,
      logo: `/photos/daydream.svg`,
      logoClass: `lg:h-28 h-30`,
      driftStickers: [
        {
          src: `/art/daydream-penang.webp`,
          class: `-right-2 top-1 w-45 sm:w-50 lg:w-65`,
          drift: `-104px`,
          lift: `18px`,
          turn: `10deg`,
          delay: `-1.2s`,
        },
        {
          src: `/art/daydream-star.webp`,
          class: `-left-3 bottom-20 w-20 sm:w-25 lg:w-25`,
          drift: `68px`,
          lift: `-16px`,
          turn: `-14deg`,
          delay: `-3s`,
        },
        {
          src: `/art/paper-airplane.webp`,
          class: `-right-1 sm:-right-10 bottom-1 sm:bottom-24 w-25 sm:w-35 lg:w-35`,
          drift: `46px`,
          lift: `-10px`,
          turn: `12deg`,
          delay: `-2s`,
        },
      ],
      date: `September 27, 2025`,
      location: `Penang Science Cluster, George Town`,
      description: `Our very first Hack Club satellite event hosted in Penang`,
      photos: [
        {
          src: `/photos/Daydream/daydream-01.webp`,
          alt: `Daydream photo 01`,
          label: `Daydream kickoff`,
        },
        {
          src: `/photos/Daydream/daydream-02.webp`,
          alt: `Daydream photo 02`,
          label: `Build room`,
        },
        {
          src: `/photos/Daydream/daydream-03.webp`,
          alt: `Daydream photo 03`,
          label: `Game demos`,
        },
        {
          src: `/photos/Daydream/daydream-04.webp`,
          alt: `Daydream photo 04`,
          label: `Participants`,
        },
        {
          src: `/photos/Daydream/daydream-05.webp`,
          alt: `Daydream photo 05`,
          label: `Pop-up arcade`,
        },
        {
          src: `/photos/Daydream/daydream-06.webp`,
          alt: `Daydream photo 06`,
          label: `Snack table`,
        },
        {
          src: `/photos/Daydream/daydream-07.webp`,
          alt: `Daydream photo 07`,
          label: `Snack table`,
        },
        {
          src: `/photos/Daydream/daydream-08.webp`,
          alt: `Daydream photo 08`,
          label: `Snack table`,
        },
      ],
      href: `https://daydream.hackclub.com/penang`,
    },
  ],
  Es = [`inert`, `aria-hidden`],
  Ds = { key: 0, id: `events`, class: `relative z-10 scroll-mt-24` },
  Os = { key: 1, class: `sr-only` },
  ks = { class: `events-horizontal-stage bg-paper` },
  As = [`inert`, `aria-hidden`],
  js = { class: `events-slide-inner relative z-10` },
  Ms = {
    key: 3,
    class: `relative z-10 mx-auto max-w-5xl px-5 pt-12 sm:px-8 sm:pt-14`,
  },
  Ns = { class: `flex flex-col gap-16 sm:gap-24` },
  Ps = {
    __name: `EventsSection`,
    setup(e) {
      let t = R(null),
        n = R(null),
        r = R(null),
        {
          enabled: i,
          activeIndex: a,
          eventsOpacity: o,
        } = ws({ trackRef: n, rowRef: r, sectionRef: t }),
        s = $(() => i.value && o.value < 0.92);
      return (e, c) => (
        J(),
        Y(
          `section`,
          {
            ref_key: `sectionRef`,
            ref: t,
            class: A([
              `relative z-10 bg-paper`,
              z(i) ? `events-crossfade` : ``,
            ]),
            "aria-label": `Our events`,
            style: k(
              z(i)
                ? { opacity: z(o), pointerEvents: s.value ? `none` : void 0 }
                : void 0,
            ),
            inert: s.value,
            "aria-hidden": s.value ? `true` : void 0,
          },
          [
            z(i) ? (J(), Y(`h2`, Os, `Our events`)) : (J(), Y(`div`, Ds)),
            z(i)
              ? (J(),
                Y(
                  `div`,
                  {
                    key: 2,
                    ref_key: `trackRef`,
                    ref: n,
                    class: `events-horizontal-track relative z-10`,
                  },
                  [
                    (c[0] ||= X(
                      `span`,
                      {
                        id: `events`,
                        class: `pointer-events-none absolute left-0 top-[calc(var(--events-fade,0px)+1px)]`,
                        "aria-hidden": `true`,
                      },
                      null,
                      -1,
                    )),
                    X(`div`, ks, [
                      X(
                        `div`,
                        { ref_key: `rowRef`, ref: r, class: `events-row z-10` },
                        [
                          (J(!0),
                          Y(
                            G,
                            null,
                            Ar(
                              z(Ts),
                              (e, t) => (
                                J(),
                                Y(
                                  `div`,
                                  {
                                    key: e.id,
                                    class: `events-slide`,
                                    inert: z(a) !== t,
                                    "aria-hidden": z(a) === t ? void 0 : `true`,
                                  },
                                  [
                                    X(`div`, js, [
                                      Z(bs, { event: e, full: `` }, null, 8, [
                                        `event`,
                                      ]),
                                    ]),
                                  ],
                                  8,
                                  As,
                                )
                              ),
                            ),
                            128,
                          )),
                        ],
                        512,
                      ),
                    ]),
                  ],
                  512,
                ))
              : (J(),
                Y(`div`, Ms, [
                  X(`div`, Ns, [
                    (J(!0),
                    Y(
                      G,
                      null,
                      Ar(
                        z(Ts),
                        (e) => (
                          J(),
                          $i(bs, { key: e.id, event: e }, null, 8, [`event`])
                        ),
                      ),
                      128,
                    )),
                  ]),
                ])),
            (c[1] ||= X(
              `div`,
              {
                class: `relative z-10 mx-auto max-w-5xl px-5 pb-16 pt-10 sm:px-8 sm:pb-24`,
              },
              [
                X(
                  `p`,
                  { class: `text-center text-sm font-semibold text-ink/50` },
                  [
                    X(
                      `a`,
                      {
                        href: `https://instagram.com/haven.penang.hackclub`,
                        target: `_blank`,
                        class: `font-extrabold text-hc-red underline decoration-hc-red/30 decoration-2 underline-offset-4 transition hover:decoration-hc-red`,
                      },
                      ` Follow us on Instagram `,
                    ),
                    sa(` to stay updated. `),
                  ],
                ),
              ],
              -1,
            )),
          ],
          14,
          Es,
        )
      );
    },
  },
  Fs = {
    class: `relative z-10 border-t-2 border-ink/10 bg-paper px-5 py-10 sm:px-8`,
  },
  Is = { class: `mx-auto max-w-6xl` },
  Ls = {
    class: `flex flex-col items-center gap-6 sm:flex-row sm:justify-between`,
  },
  Rs = {
    "aria-label": `Footer`,
    class: `flex flex-wrap justify-center gap-x-5 gap-y-2`,
  },
  zs = [`href`],
  Bs = {
    __name: `SiteFooter`,
    setup(e) {
      let t = [
        { label: `Hack Club`, href: Ko.hackclub },
        { label: `Slack`, href: Ko.slack },
        { label: `Github`, href: Ko.github },
        { label: `Instagram`, href: Ko.instagram },
        { label: `Code of Conduct`, href: Ko.conduct },
      ];
      return (e, n) => (
        J(),
        Y(`footer`, Fs, [
          X(`div`, Is, [
            X(`div`, Ls, [
              X(`nav`, Rs, [
                (J(),
                Y(
                  G,
                  null,
                  Ar(t, (e) =>
                    X(
                      `a`,
                      {
                        key: e.label,
                        href: e.href,
                        target: `_blank`,
                        rel: `noopener noreferrer`,
                        class: `text-xs font-semibold text-ink/55 transition hover:text-hc-red`,
                      },
                      we(e.label),
                      9,
                      zs,
                    ),
                  ),
                  64,
                )),
              ]),
            ]),
            (n[0] ||= X(
              `div`,
              {
                class: `mt-8 flex flex-col items-center gap-2 pt-2 text-center text-[11px] text-ink/40 sm:flex-row sm:justify-between sm:text-left`,
              },
              [
                X(
                  `p`,
                  null,
                  `Made with ♥︎ by teenagers, for teenagers at Hack Club`,
                ),
              ],
              -1,
            )),
          ]),
        ])
      );
    },
  },
  Vs = `hackclub-penang-theme`,
  Hs = R(`light`),
  Us = !1;
function Ws(e) {
  ((Hs.value = e),
    document.documentElement.classList.toggle(`dark`, e === `dark`),
    (document.documentElement.style.colorScheme = e));
  let t = document.querySelector(`meta[name="theme-color"]`);
  t && t.setAttribute(`content`, e === `dark` ? `#121018` : `#fbf5e9`);
}
function Gs() {
  let e = localStorage.getItem(Vs);
  return e === `dark` || e === `light`
    ? e
    : window.matchMedia(`(prefers-color-scheme: dark)`).matches
      ? `dark`
      : `light`;
}
function Ks() {
  !Us && typeof window < `u` && ((Us = !0), Ws(Gs()));
  let e = (e) => {
    (Ws(e), localStorage.setItem(Vs, e));
  };
  return {
    theme: Hs,
    toggleTheme: () => e(Hs.value === `dark` ? `light` : `dark`),
  };
}
var qs = [`aria-label`, `aria-pressed`],
  Js = {
    key: 0,
    class: `h-5 w-5`,
    viewBox: `0 0 24 24`,
    fill: `none`,
    stroke: `currentColor`,
    "stroke-width": `2`,
    "stroke-linecap": `round`,
    "aria-hidden": `true`,
  },
  Ys = {
    key: 1,
    class: `h-5 w-5`,
    viewBox: `0 0 24 24`,
    fill: `none`,
    stroke: `currentColor`,
    "stroke-width": `2`,
    "stroke-linecap": `round`,
    "stroke-linejoin": `round`,
    "aria-hidden": `true`,
  },
  Xs = {
    __name: `ThemeToggle`,
    setup(e) {
      let { theme: t, toggleTheme: n } = Ks(),
        r = $(() => t.value === `dark`);
      return (e, t) => (
        J(),
        Y(
          `button`,
          {
            type: `button`,
            class: `fixed right-4 top-4 z-40 grid h-10 w-10 place-items-center rounded-full border border-ink bg-paper text-ink transition-colors duration-200 hover:bg-paper-hover sm:right-5 sm:top-5`,
            "aria-label": r.value
              ? `Switch to light mode`
              : `Switch to dark mode`,
            "aria-pressed": r.value,
            onClick: (t[0] ||= (...e) => z(n) && z(n)(...e)),
          },
          [
            r.value
              ? (J(),
                Y(`svg`, Js, [
                  ...(t[1] ||= [
                    X(`circle`, { cx: `12`, cy: `12`, r: `4` }, null, -1),
                    X(
                      `path`,
                      {
                        d: `M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41`,
                      },
                      null,
                      -1,
                    ),
                  ]),
                ]))
              : (J(),
                Y(`svg`, Ys, [
                  ...(t[2] ||= [
                    X(
                      `path`,
                      { d: `M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z` },
                      null,
                      -1,
                    ),
                  ]),
                ])),
          ],
          8,
          qs,
        )
      );
    },
  },
  Zs = { id: `main` };
To({
  __name: `App`,
  setup(e) {
    return (e, t) => (
      J(),
      Y(
        G,
        null,
        [
          (t[0] ||= X(
            `a`,
            {
              href: `#main`,
              class: `sr-only z-[100] rounded-full border-2 border-ink bg-paper px-4 py-2 font-bold focus:not-sr-only focus:fixed focus:left-4 focus:top-4`,
            },
            ` Skip to content `,
            -1,
          )),
          Z(Xs),
          X(`main`, Zs, [Z(is), Z(Ps)]),
          Z(Bs),
        ],
        64,
      )
    );
  },
}).mount(`#app`);
