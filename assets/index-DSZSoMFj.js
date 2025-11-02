(function () {
  const r = document.createElement("link").relList;
  if (r && r.supports && r.supports("modulepreload")) return;
  for (const d of document.querySelectorAll('link[rel="modulepreload"]')) f(d);
  new MutationObserver((d) => {
    for (const m of d)
      if (m.type === "childList")
        for (const S of m.addedNodes)
          S.tagName === "LINK" && S.rel === "modulepreload" && f(S);
  }).observe(document, { childList: !0, subtree: !0 });
  function s(d) {
    const m = {};
    return (
      d.integrity && (m.integrity = d.integrity),
      d.referrerPolicy && (m.referrerPolicy = d.referrerPolicy),
      d.crossOrigin === "use-credentials"
        ? (m.credentials = "include")
        : d.crossOrigin === "anonymous"
        ? (m.credentials = "omit")
        : (m.credentials = "same-origin"),
      m
    );
  }
  function f(d) {
    if (d.ep) return;
    d.ep = !0;
    const m = s(d);
    fetch(d.href, m);
  }
})();
var Rf = { exports: {} },
  Un = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var wd;
function k0() {
  if (wd) return Un;
  wd = 1;
  var i = Symbol.for("react.transitional.element"),
    r = Symbol.for("react.fragment");
  function s(f, d, m) {
    var S = null;
    if (
      (m !== void 0 && (S = "" + m),
      d.key !== void 0 && (S = "" + d.key),
      "key" in d)
    ) {
      m = {};
      for (var T in d) T !== "key" && (m[T] = d[T]);
    } else m = d;
    return (
      (d = m.ref),
      { $$typeof: i, type: f, key: S, ref: d !== void 0 ? d : null, props: m }
    );
  }
  return (Un.Fragment = r), (Un.jsx = s), (Un.jsxs = s), Un;
}
var qd;
function $0() {
  return qd || ((qd = 1), (Rf.exports = k0())), Rf.exports;
}
var Tt = $0(),
  zf = { exports: {} },
  et = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Bd;
function W0() {
  if (Bd) return et;
  Bd = 1;
  var i = Symbol.for("react.transitional.element"),
    r = Symbol.for("react.portal"),
    s = Symbol.for("react.fragment"),
    f = Symbol.for("react.strict_mode"),
    d = Symbol.for("react.profiler"),
    m = Symbol.for("react.consumer"),
    S = Symbol.for("react.context"),
    T = Symbol.for("react.forward_ref"),
    v = Symbol.for("react.suspense"),
    h = Symbol.for("react.memo"),
    A = Symbol.for("react.lazy"),
    N = Symbol.iterator;
  function U(p) {
    return p === null || typeof p != "object"
      ? null
      : ((p = (N && p[N]) || p["@@iterator"]),
        typeof p == "function" ? p : null);
  }
  var q = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    H = Object.assign,
    Z = {};
  function L(p, w, X) {
    (this.props = p),
      (this.context = w),
      (this.refs = Z),
      (this.updater = X || q);
  }
  (L.prototype.isReactComponent = {}),
    (L.prototype.setState = function (p, w) {
      if (typeof p != "object" && typeof p != "function" && p != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables."
        );
      this.updater.enqueueSetState(this, p, w, "setState");
    }),
    (L.prototype.forceUpdate = function (p) {
      this.updater.enqueueForceUpdate(this, p, "forceUpdate");
    });
  function B() {}
  B.prototype = L.prototype;
  function P(p, w, X) {
    (this.props = p),
      (this.context = w),
      (this.refs = Z),
      (this.updater = X || q);
  }
  var G = (P.prototype = new B());
  (G.constructor = P), H(G, L.prototype), (G.isPureReactComponent = !0);
  var ct = Array.isArray,
    I = { H: null, A: null, T: null, S: null, V: null },
    Ut = Object.prototype.hasOwnProperty;
  function zt(p, w, X, Y, K, ft) {
    return (
      (X = ft.ref),
      { $$typeof: i, type: p, key: w, ref: X !== void 0 ? X : null, props: ft }
    );
  }
  function Ot(p, w) {
    return zt(p.type, w, void 0, void 0, void 0, p.props);
  }
  function St(p) {
    return typeof p == "object" && p !== null && p.$$typeof === i;
  }
  function Wt(p) {
    var w = { "=": "=0", ":": "=2" };
    return (
      "$" +
      p.replace(/[=:]/g, function (X) {
        return w[X];
      })
    );
  }
  var he = /\/+/g;
  function Vt(p, w) {
    return typeof p == "object" && p !== null && p.key != null
      ? Wt("" + p.key)
      : w.toString(36);
  }
  function Rl() {}
  function zl(p) {
    switch (p.status) {
      case "fulfilled":
        return p.value;
      case "rejected":
        throw p.reason;
      default:
        switch (
          (typeof p.status == "string"
            ? p.then(Rl, Rl)
            : ((p.status = "pending"),
              p.then(
                function (w) {
                  p.status === "pending" &&
                    ((p.status = "fulfilled"), (p.value = w));
                },
                function (w) {
                  p.status === "pending" &&
                    ((p.status = "rejected"), (p.reason = w));
                }
              )),
          p.status)
        ) {
          case "fulfilled":
            return p.value;
          case "rejected":
            throw p.reason;
        }
    }
    throw p;
  }
  function Kt(p, w, X, Y, K) {
    var ft = typeof p;
    (ft === "undefined" || ft === "boolean") && (p = null);
    var tt = !1;
    if (p === null) tt = !0;
    else
      switch (ft) {
        case "bigint":
        case "string":
        case "number":
          tt = !0;
          break;
        case "object":
          switch (p.$$typeof) {
            case i:
            case r:
              tt = !0;
              break;
            case A:
              return (tt = p._init), Kt(tt(p._payload), w, X, Y, K);
          }
      }
    if (tt)
      return (
        (K = K(p)),
        (tt = Y === "" ? "." + Vt(p, 0) : Y),
        ct(K)
          ? ((X = ""),
            tt != null && (X = tt.replace(he, "$&/") + "/"),
            Kt(K, w, X, "", function (Fe) {
              return Fe;
            }))
          : K != null &&
            (St(K) &&
              (K = Ot(
                K,
                X +
                  (K.key == null || (p && p.key === K.key)
                    ? ""
                    : ("" + K.key).replace(he, "$&/") + "/") +
                  tt
              )),
            w.push(K)),
        1
      );
    tt = 0;
    var ae = Y === "" ? "." : Y + ":";
    if (ct(p))
      for (var bt = 0; bt < p.length; bt++)
        (Y = p[bt]), (ft = ae + Vt(Y, bt)), (tt += Kt(Y, w, X, ft, K));
    else if (((bt = U(p)), typeof bt == "function"))
      for (p = bt.call(p), bt = 0; !(Y = p.next()).done; )
        (Y = Y.value), (ft = ae + Vt(Y, bt++)), (tt += Kt(Y, w, X, ft, K));
    else if (ft === "object") {
      if (typeof p.then == "function") return Kt(zl(p), w, X, Y, K);
      throw (
        ((w = String(p)),
        Error(
          "Objects are not valid as a React child (found: " +
            (w === "[object Object]"
              ? "object with keys {" + Object.keys(p).join(", ") + "}"
              : w) +
            "). If you meant to render a collection of children, use an array instead."
        ))
      );
    }
    return tt;
  }
  function O(p, w, X) {
    if (p == null) return p;
    var Y = [],
      K = 0;
    return (
      Kt(p, Y, "", "", function (ft) {
        return w.call(X, ft, K++);
      }),
      Y
    );
  }
  function j(p) {
    if (p._status === -1) {
      var w = p._result;
      (w = w()),
        w.then(
          function (X) {
            (p._status === 0 || p._status === -1) &&
              ((p._status = 1), (p._result = X));
          },
          function (X) {
            (p._status === 0 || p._status === -1) &&
              ((p._status = 2), (p._result = X));
          }
        ),
        p._status === -1 && ((p._status = 0), (p._result = w));
    }
    if (p._status === 1) return p._result.default;
    throw p._result;
  }
  var $ =
    typeof reportError == "function"
      ? reportError
      : function (p) {
          if (
            typeof window == "object" &&
            typeof window.ErrorEvent == "function"
          ) {
            var w = new window.ErrorEvent("error", {
              bubbles: !0,
              cancelable: !0,
              message:
                typeof p == "object" &&
                p !== null &&
                typeof p.message == "string"
                  ? String(p.message)
                  : String(p),
              error: p,
            });
            if (!window.dispatchEvent(w)) return;
          } else if (
            typeof process == "object" &&
            typeof process.emit == "function"
          ) {
            process.emit("uncaughtException", p);
            return;
          }
          console.error(p);
        };
  function vt() {}
  return (
    (et.Children = {
      map: O,
      forEach: function (p, w, X) {
        O(
          p,
          function () {
            w.apply(this, arguments);
          },
          X
        );
      },
      count: function (p) {
        var w = 0;
        return (
          O(p, function () {
            w++;
          }),
          w
        );
      },
      toArray: function (p) {
        return (
          O(p, function (w) {
            return w;
          }) || []
        );
      },
      only: function (p) {
        if (!St(p))
          throw Error(
            "React.Children.only expected to receive a single React element child."
          );
        return p;
      },
    }),
    (et.Component = L),
    (et.Fragment = s),
    (et.Profiler = d),
    (et.PureComponent = P),
    (et.StrictMode = f),
    (et.Suspense = v),
    (et.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = I),
    (et.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (p) {
        return I.H.useMemoCache(p);
      },
    }),
    (et.cache = function (p) {
      return function () {
        return p.apply(null, arguments);
      };
    }),
    (et.cloneElement = function (p, w, X) {
      if (p == null)
        throw Error(
          "The argument must be a React element, but you passed " + p + "."
        );
      var Y = H({}, p.props),
        K = p.key,
        ft = void 0;
      if (w != null)
        for (tt in (w.ref !== void 0 && (ft = void 0),
        w.key !== void 0 && (K = "" + w.key),
        w))
          !Ut.call(w, tt) ||
            tt === "key" ||
            tt === "__self" ||
            tt === "__source" ||
            (tt === "ref" && w.ref === void 0) ||
            (Y[tt] = w[tt]);
      var tt = arguments.length - 2;
      if (tt === 1) Y.children = X;
      else if (1 < tt) {
        for (var ae = Array(tt), bt = 0; bt < tt; bt++)
          ae[bt] = arguments[bt + 2];
        Y.children = ae;
      }
      return zt(p.type, K, void 0, void 0, ft, Y);
    }),
    (et.createContext = function (p) {
      return (
        (p = {
          $$typeof: S,
          _currentValue: p,
          _currentValue2: p,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (p.Provider = p),
        (p.Consumer = { $$typeof: m, _context: p }),
        p
      );
    }),
    (et.createElement = function (p, w, X) {
      var Y,
        K = {},
        ft = null;
      if (w != null)
        for (Y in (w.key !== void 0 && (ft = "" + w.key), w))
          Ut.call(w, Y) &&
            Y !== "key" &&
            Y !== "__self" &&
            Y !== "__source" &&
            (K[Y] = w[Y]);
      var tt = arguments.length - 2;
      if (tt === 1) K.children = X;
      else if (1 < tt) {
        for (var ae = Array(tt), bt = 0; bt < tt; bt++)
          ae[bt] = arguments[bt + 2];
        K.children = ae;
      }
      if (p && p.defaultProps)
        for (Y in ((tt = p.defaultProps), tt))
          K[Y] === void 0 && (K[Y] = tt[Y]);
      return zt(p, ft, void 0, void 0, null, K);
    }),
    (et.createRef = function () {
      return { current: null };
    }),
    (et.forwardRef = function (p) {
      return { $$typeof: T, render: p };
    }),
    (et.isValidElement = St),
    (et.lazy = function (p) {
      return { $$typeof: A, _payload: { _status: -1, _result: p }, _init: j };
    }),
    (et.memo = function (p, w) {
      return { $$typeof: h, type: p, compare: w === void 0 ? null : w };
    }),
    (et.startTransition = function (p) {
      var w = I.T,
        X = {};
      I.T = X;
      try {
        var Y = p(),
          K = I.S;
        K !== null && K(X, Y),
          typeof Y == "object" &&
            Y !== null &&
            typeof Y.then == "function" &&
            Y.then(vt, $);
      } catch (ft) {
        $(ft);
      } finally {
        I.T = w;
      }
    }),
    (et.unstable_useCacheRefresh = function () {
      return I.H.useCacheRefresh();
    }),
    (et.use = function (p) {
      return I.H.use(p);
    }),
    (et.useActionState = function (p, w, X) {
      return I.H.useActionState(p, w, X);
    }),
    (et.useCallback = function (p, w) {
      return I.H.useCallback(p, w);
    }),
    (et.useContext = function (p) {
      return I.H.useContext(p);
    }),
    (et.useDebugValue = function () {}),
    (et.useDeferredValue = function (p, w) {
      return I.H.useDeferredValue(p, w);
    }),
    (et.useEffect = function (p, w, X) {
      var Y = I.H;
      if (typeof X == "function")
        throw Error(
          "useEffect CRUD overload is not enabled in this build of React."
        );
      return Y.useEffect(p, w);
    }),
    (et.useId = function () {
      return I.H.useId();
    }),
    (et.useImperativeHandle = function (p, w, X) {
      return I.H.useImperativeHandle(p, w, X);
    }),
    (et.useInsertionEffect = function (p, w) {
      return I.H.useInsertionEffect(p, w);
    }),
    (et.useLayoutEffect = function (p, w) {
      return I.H.useLayoutEffect(p, w);
    }),
    (et.useMemo = function (p, w) {
      return I.H.useMemo(p, w);
    }),
    (et.useOptimistic = function (p, w) {
      return I.H.useOptimistic(p, w);
    }),
    (et.useReducer = function (p, w, X) {
      return I.H.useReducer(p, w, X);
    }),
    (et.useRef = function (p) {
      return I.H.useRef(p);
    }),
    (et.useState = function (p) {
      return I.H.useState(p);
    }),
    (et.useSyncExternalStore = function (p, w, X) {
      return I.H.useSyncExternalStore(p, w, X);
    }),
    (et.useTransition = function () {
      return I.H.useTransition();
    }),
    (et.version = "19.1.0"),
    et
  );
}
var Yd;
function wf() {
  return Yd || ((Yd = 1), (zf.exports = W0())), zf.exports;
}
var x = wf(),
  Mf = { exports: {} },
  Nn = {},
  Df = { exports: {} },
  Of = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var jd;
function I0() {
  return (
    jd ||
      ((jd = 1),
      (function (i) {
        function r(O, j) {
          var $ = O.length;
          O.push(j);
          t: for (; 0 < $; ) {
            var vt = ($ - 1) >>> 1,
              p = O[vt];
            if (0 < d(p, j)) (O[vt] = j), (O[$] = p), ($ = vt);
            else break t;
          }
        }
        function s(O) {
          return O.length === 0 ? null : O[0];
        }
        function f(O) {
          if (O.length === 0) return null;
          var j = O[0],
            $ = O.pop();
          if ($ !== j) {
            O[0] = $;
            t: for (var vt = 0, p = O.length, w = p >>> 1; vt < w; ) {
              var X = 2 * (vt + 1) - 1,
                Y = O[X],
                K = X + 1,
                ft = O[K];
              if (0 > d(Y, $))
                K < p && 0 > d(ft, Y)
                  ? ((O[vt] = ft), (O[K] = $), (vt = K))
                  : ((O[vt] = Y), (O[X] = $), (vt = X));
              else if (K < p && 0 > d(ft, $))
                (O[vt] = ft), (O[K] = $), (vt = K);
              else break t;
            }
          }
          return j;
        }
        function d(O, j) {
          var $ = O.sortIndex - j.sortIndex;
          return $ !== 0 ? $ : O.id - j.id;
        }
        if (
          ((i.unstable_now = void 0),
          typeof performance == "object" &&
            typeof performance.now == "function")
        ) {
          var m = performance;
          i.unstable_now = function () {
            return m.now();
          };
        } else {
          var S = Date,
            T = S.now();
          i.unstable_now = function () {
            return S.now() - T;
          };
        }
        var v = [],
          h = [],
          A = 1,
          N = null,
          U = 3,
          q = !1,
          H = !1,
          Z = !1,
          L = !1,
          B = typeof setTimeout == "function" ? setTimeout : null,
          P = typeof clearTimeout == "function" ? clearTimeout : null,
          G = typeof setImmediate < "u" ? setImmediate : null;
        function ct(O) {
          for (var j = s(h); j !== null; ) {
            if (j.callback === null) f(h);
            else if (j.startTime <= O)
              f(h), (j.sortIndex = j.expirationTime), r(v, j);
            else break;
            j = s(h);
          }
        }
        function I(O) {
          if (((Z = !1), ct(O), !H))
            if (s(v) !== null) (H = !0), Ut || ((Ut = !0), Vt());
            else {
              var j = s(h);
              j !== null && Kt(I, j.startTime - O);
            }
        }
        var Ut = !1,
          zt = -1,
          Ot = 5,
          St = -1;
        function Wt() {
          return L ? !0 : !(i.unstable_now() - St < Ot);
        }
        function he() {
          if (((L = !1), Ut)) {
            var O = i.unstable_now();
            St = O;
            var j = !0;
            try {
              t: {
                (H = !1), Z && ((Z = !1), P(zt), (zt = -1)), (q = !0);
                var $ = U;
                try {
                  e: {
                    for (
                      ct(O), N = s(v);
                      N !== null && !(N.expirationTime > O && Wt());

                    ) {
                      var vt = N.callback;
                      if (typeof vt == "function") {
                        (N.callback = null), (U = N.priorityLevel);
                        var p = vt(N.expirationTime <= O);
                        if (((O = i.unstable_now()), typeof p == "function")) {
                          (N.callback = p), ct(O), (j = !0);
                          break e;
                        }
                        N === s(v) && f(v), ct(O);
                      } else f(v);
                      N = s(v);
                    }
                    if (N !== null) j = !0;
                    else {
                      var w = s(h);
                      w !== null && Kt(I, w.startTime - O), (j = !1);
                    }
                  }
                  break t;
                } finally {
                  (N = null), (U = $), (q = !1);
                }
                j = void 0;
              }
            } finally {
              j ? Vt() : (Ut = !1);
            }
          }
        }
        var Vt;
        if (typeof G == "function")
          Vt = function () {
            G(he);
          };
        else if (typeof MessageChannel < "u") {
          var Rl = new MessageChannel(),
            zl = Rl.port2;
          (Rl.port1.onmessage = he),
            (Vt = function () {
              zl.postMessage(null);
            });
        } else
          Vt = function () {
            B(he, 0);
          };
        function Kt(O, j) {
          zt = B(function () {
            O(i.unstable_now());
          }, j);
        }
        (i.unstable_IdlePriority = 5),
          (i.unstable_ImmediatePriority = 1),
          (i.unstable_LowPriority = 4),
          (i.unstable_NormalPriority = 3),
          (i.unstable_Profiling = null),
          (i.unstable_UserBlockingPriority = 2),
          (i.unstable_cancelCallback = function (O) {
            O.callback = null;
          }),
          (i.unstable_forceFrameRate = function (O) {
            0 > O || 125 < O
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
                )
              : (Ot = 0 < O ? Math.floor(1e3 / O) : 5);
          }),
          (i.unstable_getCurrentPriorityLevel = function () {
            return U;
          }),
          (i.unstable_next = function (O) {
            switch (U) {
              case 1:
              case 2:
              case 3:
                var j = 3;
                break;
              default:
                j = U;
            }
            var $ = U;
            U = j;
            try {
              return O();
            } finally {
              U = $;
            }
          }),
          (i.unstable_requestPaint = function () {
            L = !0;
          }),
          (i.unstable_runWithPriority = function (O, j) {
            switch (O) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                O = 3;
            }
            var $ = U;
            U = O;
            try {
              return j();
            } finally {
              U = $;
            }
          }),
          (i.unstable_scheduleCallback = function (O, j, $) {
            var vt = i.unstable_now();
            switch (
              (typeof $ == "object" && $ !== null
                ? (($ = $.delay),
                  ($ = typeof $ == "number" && 0 < $ ? vt + $ : vt))
                : ($ = vt),
              O)
            ) {
              case 1:
                var p = -1;
                break;
              case 2:
                p = 250;
                break;
              case 5:
                p = 1073741823;
                break;
              case 4:
                p = 1e4;
                break;
              default:
                p = 5e3;
            }
            return (
              (p = $ + p),
              (O = {
                id: A++,
                callback: j,
                priorityLevel: O,
                startTime: $,
                expirationTime: p,
                sortIndex: -1,
              }),
              $ > vt
                ? ((O.sortIndex = $),
                  r(h, O),
                  s(v) === null &&
                    O === s(h) &&
                    (Z ? (P(zt), (zt = -1)) : (Z = !0), Kt(I, $ - vt)))
                : ((O.sortIndex = p),
                  r(v, O),
                  H || q || ((H = !0), Ut || ((Ut = !0), Vt()))),
              O
            );
          }),
          (i.unstable_shouldYield = Wt),
          (i.unstable_wrapCallback = function (O) {
            var j = U;
            return function () {
              var $ = U;
              U = j;
              try {
                return O.apply(this, arguments);
              } finally {
                U = $;
              }
            };
          });
      })(Of)),
    Of
  );
}
var Ld;
function P0() {
  return Ld || ((Ld = 1), (Df.exports = I0())), Df.exports;
}
var _f = { exports: {} },
  $t = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Gd;
function F0() {
  if (Gd) return $t;
  Gd = 1;
  var i = wf();
  function r(v) {
    var h = "https://react.dev/errors/" + v;
    if (1 < arguments.length) {
      h += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var A = 2; A < arguments.length; A++)
        h += "&args[]=" + encodeURIComponent(arguments[A]);
    }
    return (
      "Minified React error #" +
      v +
      "; visit " +
      h +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function s() {}
  var f = {
      d: {
        f: s,
        r: function () {
          throw Error(r(522));
        },
        D: s,
        C: s,
        L: s,
        m: s,
        X: s,
        S: s,
        M: s,
      },
      p: 0,
      findDOMNode: null,
    },
    d = Symbol.for("react.portal");
  function m(v, h, A) {
    var N =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: d,
      key: N == null ? null : "" + N,
      children: v,
      containerInfo: h,
      implementation: A,
    };
  }
  var S = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function T(v, h) {
    if (v === "font") return "";
    if (typeof h == "string") return h === "use-credentials" ? h : "";
  }
  return (
    ($t.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = f),
    ($t.createPortal = function (v, h) {
      var A =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!h || (h.nodeType !== 1 && h.nodeType !== 9 && h.nodeType !== 11))
        throw Error(r(299));
      return m(v, h, null, A);
    }),
    ($t.flushSync = function (v) {
      var h = S.T,
        A = f.p;
      try {
        if (((S.T = null), (f.p = 2), v)) return v();
      } finally {
        (S.T = h), (f.p = A), f.d.f();
      }
    }),
    ($t.preconnect = function (v, h) {
      typeof v == "string" &&
        (h
          ? ((h = h.crossOrigin),
            (h =
              typeof h == "string"
                ? h === "use-credentials"
                  ? h
                  : ""
                : void 0))
          : (h = null),
        f.d.C(v, h));
    }),
    ($t.prefetchDNS = function (v) {
      typeof v == "string" && f.d.D(v);
    }),
    ($t.preinit = function (v, h) {
      if (typeof v == "string" && h && typeof h.as == "string") {
        var A = h.as,
          N = T(A, h.crossOrigin),
          U = typeof h.integrity == "string" ? h.integrity : void 0,
          q = typeof h.fetchPriority == "string" ? h.fetchPriority : void 0;
        A === "style"
          ? f.d.S(v, typeof h.precedence == "string" ? h.precedence : void 0, {
              crossOrigin: N,
              integrity: U,
              fetchPriority: q,
            })
          : A === "script" &&
            f.d.X(v, {
              crossOrigin: N,
              integrity: U,
              fetchPriority: q,
              nonce: typeof h.nonce == "string" ? h.nonce : void 0,
            });
      }
    }),
    ($t.preinitModule = function (v, h) {
      if (typeof v == "string")
        if (typeof h == "object" && h !== null) {
          if (h.as == null || h.as === "script") {
            var A = T(h.as, h.crossOrigin);
            f.d.M(v, {
              crossOrigin: A,
              integrity: typeof h.integrity == "string" ? h.integrity : void 0,
              nonce: typeof h.nonce == "string" ? h.nonce : void 0,
            });
          }
        } else h == null && f.d.M(v);
    }),
    ($t.preload = function (v, h) {
      if (
        typeof v == "string" &&
        typeof h == "object" &&
        h !== null &&
        typeof h.as == "string"
      ) {
        var A = h.as,
          N = T(A, h.crossOrigin);
        f.d.L(v, A, {
          crossOrigin: N,
          integrity: typeof h.integrity == "string" ? h.integrity : void 0,
          nonce: typeof h.nonce == "string" ? h.nonce : void 0,
          type: typeof h.type == "string" ? h.type : void 0,
          fetchPriority:
            typeof h.fetchPriority == "string" ? h.fetchPriority : void 0,
          referrerPolicy:
            typeof h.referrerPolicy == "string" ? h.referrerPolicy : void 0,
          imageSrcSet:
            typeof h.imageSrcSet == "string" ? h.imageSrcSet : void 0,
          imageSizes: typeof h.imageSizes == "string" ? h.imageSizes : void 0,
          media: typeof h.media == "string" ? h.media : void 0,
        });
      }
    }),
    ($t.preloadModule = function (v, h) {
      if (typeof v == "string")
        if (h) {
          var A = T(h.as, h.crossOrigin);
          f.d.m(v, {
            as: typeof h.as == "string" && h.as !== "script" ? h.as : void 0,
            crossOrigin: A,
            integrity: typeof h.integrity == "string" ? h.integrity : void 0,
          });
        } else f.d.m(v);
    }),
    ($t.requestFormReset = function (v) {
      f.d.r(v);
    }),
    ($t.unstable_batchedUpdates = function (v, h) {
      return v(h);
    }),
    ($t.useFormState = function (v, h, A) {
      return S.H.useFormState(v, h, A);
    }),
    ($t.useFormStatus = function () {
      return S.H.useHostTransitionStatus();
    }),
    ($t.version = "19.1.0"),
    $t
  );
}
var Xd;
function ty() {
  if (Xd) return _f.exports;
  Xd = 1;
  function i() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (r) {
        console.error(r);
      }
  }
  return i(), (_f.exports = F0()), _f.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Qd;
function ey() {
  if (Qd) return Nn;
  Qd = 1;
  var i = P0(),
    r = wf(),
    s = ty();
  function f(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        e += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return (
      "Minified React error #" +
      t +
      "; visit " +
      e +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function d(t) {
    return !(!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11));
  }
  function m(t) {
    var e = t,
      l = t;
    if (t.alternate) for (; e.return; ) e = e.return;
    else {
      t = e;
      do (e = t), (e.flags & 4098) !== 0 && (l = e.return), (t = e.return);
      while (t);
    }
    return e.tag === 3 ? l : null;
  }
  function S(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (
        (e === null && ((t = t.alternate), t !== null && (e = t.memoizedState)),
        e !== null)
      )
        return e.dehydrated;
    }
    return null;
  }
  function T(t) {
    if (m(t) !== t) throw Error(f(188));
  }
  function v(t) {
    var e = t.alternate;
    if (!e) {
      if (((e = m(t)), e === null)) throw Error(f(188));
      return e !== t ? null : t;
    }
    for (var l = t, a = e; ; ) {
      var n = l.return;
      if (n === null) break;
      var u = n.alternate;
      if (u === null) {
        if (((a = n.return), a !== null)) {
          l = a;
          continue;
        }
        break;
      }
      if (n.child === u.child) {
        for (u = n.child; u; ) {
          if (u === l) return T(n), t;
          if (u === a) return T(n), e;
          u = u.sibling;
        }
        throw Error(f(188));
      }
      if (l.return !== a.return) (l = n), (a = u);
      else {
        for (var c = !1, o = n.child; o; ) {
          if (o === l) {
            (c = !0), (l = n), (a = u);
            break;
          }
          if (o === a) {
            (c = !0), (a = n), (l = u);
            break;
          }
          o = o.sibling;
        }
        if (!c) {
          for (o = u.child; o; ) {
            if (o === l) {
              (c = !0), (l = u), (a = n);
              break;
            }
            if (o === a) {
              (c = !0), (a = u), (l = n);
              break;
            }
            o = o.sibling;
          }
          if (!c) throw Error(f(189));
        }
      }
      if (l.alternate !== a) throw Error(f(190));
    }
    if (l.tag !== 3) throw Error(f(188));
    return l.stateNode.current === l ? t : e;
  }
  function h(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (((e = h(t)), e !== null)) return e;
      t = t.sibling;
    }
    return null;
  }
  var A = Object.assign,
    N = Symbol.for("react.element"),
    U = Symbol.for("react.transitional.element"),
    q = Symbol.for("react.portal"),
    H = Symbol.for("react.fragment"),
    Z = Symbol.for("react.strict_mode"),
    L = Symbol.for("react.profiler"),
    B = Symbol.for("react.provider"),
    P = Symbol.for("react.consumer"),
    G = Symbol.for("react.context"),
    ct = Symbol.for("react.forward_ref"),
    I = Symbol.for("react.suspense"),
    Ut = Symbol.for("react.suspense_list"),
    zt = Symbol.for("react.memo"),
    Ot = Symbol.for("react.lazy"),
    St = Symbol.for("react.activity"),
    Wt = Symbol.for("react.memo_cache_sentinel"),
    he = Symbol.iterator;
  function Vt(t) {
    return t === null || typeof t != "object"
      ? null
      : ((t = (he && t[he]) || t["@@iterator"]),
        typeof t == "function" ? t : null);
  }
  var Rl = Symbol.for("react.client.reference");
  function zl(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === Rl ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case H:
        return "Fragment";
      case L:
        return "Profiler";
      case Z:
        return "StrictMode";
      case I:
        return "Suspense";
      case Ut:
        return "SuspenseList";
      case St:
        return "Activity";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case q:
          return "Portal";
        case G:
          return (t.displayName || "Context") + ".Provider";
        case P:
          return (t._context.displayName || "Context") + ".Consumer";
        case ct:
          var e = t.render;
          return (
            (t = t.displayName),
            t ||
              ((t = e.displayName || e.name || ""),
              (t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")),
            t
          );
        case zt:
          return (
            (e = t.displayName || null), e !== null ? e : zl(t.type) || "Memo"
          );
        case Ot:
          (e = t._payload), (t = t._init);
          try {
            return zl(t(e));
          } catch {}
      }
    return null;
  }
  var Kt = Array.isArray,
    O = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    j = s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    $ = { pending: !1, data: null, method: null, action: null },
    vt = [],
    p = -1;
  function w(t) {
    return { current: t };
  }
  function X(t) {
    0 > p || ((t.current = vt[p]), (vt[p] = null), p--);
  }
  function Y(t, e) {
    p++, (vt[p] = t.current), (t.current = e);
  }
  var K = w(null),
    ft = w(null),
    tt = w(null),
    ae = w(null);
  function bt(t, e) {
    switch ((Y(tt, e), Y(ft, t), Y(K, null), e.nodeType)) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? rd(t) : 0;
        break;
      default:
        if (((t = e.tagName), (e = e.namespaceURI)))
          (e = rd(e)), (t = od(e, t));
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    X(K), Y(K, t);
  }
  function Fe() {
    X(K), X(ft), X(tt);
  }
  function fi(t) {
    t.memoizedState !== null && Y(ae, t);
    var e = K.current,
      l = od(e, t.type);
    e !== l && (Y(ft, t), Y(K, l));
  }
  function jn(t) {
    ft.current === t && (X(K), X(ft)),
      ae.current === t && (X(ae), (Mn._currentValue = $));
  }
  var ri = Object.prototype.hasOwnProperty,
    oi = i.unstable_scheduleCallback,
    si = i.unstable_cancelCallback,
    Mh = i.unstable_shouldYield,
    Dh = i.unstable_requestPaint,
    De = i.unstable_now,
    Oh = i.unstable_getCurrentPriorityLevel,
    Xf = i.unstable_ImmediatePriority,
    Qf = i.unstable_UserBlockingPriority,
    Ln = i.unstable_NormalPriority,
    _h = i.unstable_LowPriority,
    Zf = i.unstable_IdlePriority,
    xh = i.log,
    Uh = i.unstable_setDisableYieldValue,
    Ha = null,
    ne = null;
  function tl(t) {
    if (
      (typeof xh == "function" && Uh(t),
      ne && typeof ne.setStrictMode == "function")
    )
      try {
        ne.setStrictMode(Ha, t);
      } catch {}
  }
  var ue = Math.clz32 ? Math.clz32 : Ch,
    Nh = Math.log,
    Hh = Math.LN2;
  function Ch(t) {
    return (t >>>= 0), t === 0 ? 32 : (31 - ((Nh(t) / Hh) | 0)) | 0;
  }
  var Gn = 256,
    Xn = 4194304;
  function Ml(t) {
    var e = t & 42;
    if (e !== 0) return e;
    switch (t & -t) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 4194048;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return t;
    }
  }
  function Qn(t, e, l) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var n = 0,
      u = t.suspendedLanes,
      c = t.pingedLanes;
    t = t.warmLanes;
    var o = a & 134217727;
    return (
      o !== 0
        ? ((a = o & ~u),
          a !== 0
            ? (n = Ml(a))
            : ((c &= o),
              c !== 0
                ? (n = Ml(c))
                : l || ((l = o & ~t), l !== 0 && (n = Ml(l)))))
        : ((o = a & ~u),
          o !== 0
            ? (n = Ml(o))
            : c !== 0
            ? (n = Ml(c))
            : l || ((l = a & ~t), l !== 0 && (n = Ml(l)))),
      n === 0
        ? 0
        : e !== 0 &&
          e !== n &&
          (e & u) === 0 &&
          ((u = n & -n),
          (l = e & -e),
          u >= l || (u === 32 && (l & 4194048) !== 0))
        ? e
        : n
    );
  }
  function Ca(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function wh(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return e + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Vf() {
    var t = Gn;
    return (Gn <<= 1), (Gn & 4194048) === 0 && (Gn = 256), t;
  }
  function Kf() {
    var t = Xn;
    return (Xn <<= 1), (Xn & 62914560) === 0 && (Xn = 4194304), t;
  }
  function di(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function wa(t, e) {
    (t.pendingLanes |= e),
      e !== 268435456 &&
        ((t.suspendedLanes = 0), (t.pingedLanes = 0), (t.warmLanes = 0));
  }
  function qh(t, e, l, a, n, u) {
    var c = t.pendingLanes;
    (t.pendingLanes = l),
      (t.suspendedLanes = 0),
      (t.pingedLanes = 0),
      (t.warmLanes = 0),
      (t.expiredLanes &= l),
      (t.entangledLanes &= l),
      (t.errorRecoveryDisabledLanes &= l),
      (t.shellSuspendCounter = 0);
    var o = t.entanglements,
      y = t.expirationTimes,
      R = t.hiddenUpdates;
    for (l = c & ~l; 0 < l; ) {
      var D = 31 - ue(l),
        C = 1 << D;
      (o[D] = 0), (y[D] = -1);
      var z = R[D];
      if (z !== null)
        for (R[D] = null, D = 0; D < z.length; D++) {
          var M = z[D];
          M !== null && (M.lane &= -536870913);
        }
      l &= ~C;
    }
    a !== 0 && Jf(t, a, 0),
      u !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(c & ~e));
  }
  function Jf(t, e, l) {
    (t.pendingLanes |= e), (t.suspendedLanes &= ~e);
    var a = 31 - ue(e);
    (t.entangledLanes |= e),
      (t.entanglements[a] = t.entanglements[a] | 1073741824 | (l & 4194090));
  }
  function kf(t, e) {
    var l = (t.entangledLanes |= e);
    for (t = t.entanglements; l; ) {
      var a = 31 - ue(l),
        n = 1 << a;
      (n & e) | (t[a] & e) && (t[a] |= e), (l &= ~n);
    }
  }
  function hi(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function mi(t) {
    return (
      (t &= -t),
      2 < t ? (8 < t ? ((t & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function $f() {
    var t = j.p;
    return t !== 0 ? t : ((t = window.event), t === void 0 ? 32 : _d(t.type));
  }
  function Bh(t, e) {
    var l = j.p;
    try {
      return (j.p = t), e();
    } finally {
      j.p = l;
    }
  }
  var el = Math.random().toString(36).slice(2),
    Jt = "__reactFiber$" + el,
    Pt = "__reactProps$" + el,
    Kl = "__reactContainer$" + el,
    yi = "__reactEvents$" + el,
    Yh = "__reactListeners$" + el,
    jh = "__reactHandles$" + el,
    Wf = "__reactResources$" + el,
    qa = "__reactMarker$" + el;
  function vi(t) {
    delete t[Jt], delete t[Pt], delete t[yi], delete t[Yh], delete t[jh];
  }
  function Jl(t) {
    var e = t[Jt];
    if (e) return e;
    for (var l = t.parentNode; l; ) {
      if ((e = l[Kl] || l[Jt])) {
        if (
          ((l = e.alternate),
          e.child !== null || (l !== null && l.child !== null))
        )
          for (t = md(t); t !== null; ) {
            if ((l = t[Jt])) return l;
            t = md(t);
          }
        return e;
      }
      (t = l), (l = t.parentNode);
    }
    return null;
  }
  function kl(t) {
    if ((t = t[Jt] || t[Kl])) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function Ba(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(f(33));
  }
  function $l(t) {
    var e = t[Wf];
    return (
      e ||
        (e = t[Wf] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      e
    );
  }
  function qt(t) {
    t[qa] = !0;
  }
  var If = new Set(),
    Pf = {};
  function Dl(t, e) {
    Wl(t, e), Wl(t + "Capture", e);
  }
  function Wl(t, e) {
    for (Pf[t] = e, t = 0; t < e.length; t++) If.add(e[t]);
  }
  var Lh = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
    ),
    Ff = {},
    tr = {};
  function Gh(t) {
    return ri.call(tr, t)
      ? !0
      : ri.call(Ff, t)
      ? !1
      : Lh.test(t)
      ? (tr[t] = !0)
      : ((Ff[t] = !0), !1);
  }
  function Zn(t, e, l) {
    if (Gh(e))
      if (l === null) t.removeAttribute(e);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var a = e.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, "" + l);
      }
  }
  function Vn(t, e, l) {
    if (l === null) t.removeAttribute(e);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, "" + l);
    }
  }
  function we(t, e, l, a) {
    if (a === null) t.removeAttribute(l);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(l);
          return;
      }
      t.setAttributeNS(e, l, "" + a);
    }
  }
  var pi, er;
  function Il(t) {
    if (pi === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        (pi = (e && e[1]) || ""),
          (er =
            -1 <
            l.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < l.stack.indexOf("@")
              ? "@unknown:0:0"
              : "");
      }
    return (
      `
` +
      pi +
      t +
      er
    );
  }
  var gi = !1;
  function Si(t, e) {
    if (!t || gi) return "";
    gi = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function () {
          try {
            if (e) {
              var C = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(C.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(C, []);
                } catch (M) {
                  var z = M;
                }
                Reflect.construct(t, [], C);
              } else {
                try {
                  C.call();
                } catch (M) {
                  z = M;
                }
                t.call(C.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (M) {
                z = M;
              }
              (C = t()) &&
                typeof C.catch == "function" &&
                C.catch(function () {});
            }
          } catch (M) {
            if (M && z && typeof M.stack == "string") return [M.stack, z.stack];
          }
          return [null, null];
        },
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var n = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      n &&
        n.configurable &&
        Object.defineProperty(a.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot",
        });
      var u = a.DetermineComponentFrameRoot(),
        c = u[0],
        o = u[1];
      if (c && o) {
        var y = c.split(`
`),
          R = o.split(`
`);
        for (
          n = a = 0;
          a < y.length && !y[a].includes("DetermineComponentFrameRoot");

        )
          a++;
        for (; n < R.length && !R[n].includes("DetermineComponentFrameRoot"); )
          n++;
        if (a === y.length || n === R.length)
          for (
            a = y.length - 1, n = R.length - 1;
            1 <= a && 0 <= n && y[a] !== R[n];

          )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (y[a] !== R[n]) {
            if (a !== 1 || n !== 1)
              do
                if ((a--, n--, 0 > n || y[a] !== R[n])) {
                  var D =
                    `
` + y[a].replace(" at new ", " at ");
                  return (
                    t.displayName &&
                      D.includes("<anonymous>") &&
                      (D = D.replace("<anonymous>", t.displayName)),
                    D
                  );
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      (gi = !1), (Error.prepareStackTrace = l);
    }
    return (l = t ? t.displayName || t.name : "") ? Il(l) : "";
  }
  function Xh(t) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Il(t.type);
      case 16:
        return Il("Lazy");
      case 13:
        return Il("Suspense");
      case 19:
        return Il("SuspenseList");
      case 0:
      case 15:
        return Si(t.type, !1);
      case 11:
        return Si(t.type.render, !1);
      case 1:
        return Si(t.type, !0);
      case 31:
        return Il("Activity");
      default:
        return "";
    }
  }
  function lr(t) {
    try {
      var e = "";
      do (e += Xh(t)), (t = t.return);
      while (t);
      return e;
    } catch (l) {
      return (
        `
Error generating stack: ` +
        l.message +
        `
` +
        l.stack
      );
    }
  }
  function me(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function ar(t) {
    var e = t.type;
    return (
      (t = t.nodeName) &&
      t.toLowerCase() === "input" &&
      (e === "checkbox" || e === "radio")
    );
  }
  function Qh(t) {
    var e = ar(t) ? "checked" : "value",
      l = Object.getOwnPropertyDescriptor(t.constructor.prototype, e),
      a = "" + t[e];
    if (
      !t.hasOwnProperty(e) &&
      typeof l < "u" &&
      typeof l.get == "function" &&
      typeof l.set == "function"
    ) {
      var n = l.get,
        u = l.set;
      return (
        Object.defineProperty(t, e, {
          configurable: !0,
          get: function () {
            return n.call(this);
          },
          set: function (c) {
            (a = "" + c), u.call(this, c);
          },
        }),
        Object.defineProperty(t, e, { enumerable: l.enumerable }),
        {
          getValue: function () {
            return a;
          },
          setValue: function (c) {
            a = "" + c;
          },
          stopTracking: function () {
            (t._valueTracker = null), delete t[e];
          },
        }
      );
    }
  }
  function Kn(t) {
    t._valueTracker || (t._valueTracker = Qh(t));
  }
  function nr(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(),
      a = "";
    return (
      t && (a = ar(t) ? (t.checked ? "true" : "false") : t.value),
      (t = a),
      t !== l ? (e.setValue(t), !0) : !1
    );
  }
  function Jn(t) {
    if (
      ((t = t || (typeof document < "u" ? document : void 0)), typeof t > "u")
    )
      return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  var Zh = /[\n"\\]/g;
  function ye(t) {
    return t.replace(Zh, function (e) {
      return "\\" + e.charCodeAt(0).toString(16) + " ";
    });
  }
  function bi(t, e, l, a, n, u, c, o) {
    (t.name = ""),
      c != null &&
      typeof c != "function" &&
      typeof c != "symbol" &&
      typeof c != "boolean"
        ? (t.type = c)
        : t.removeAttribute("type"),
      e != null
        ? c === "number"
          ? ((e === 0 && t.value === "") || t.value != e) &&
            (t.value = "" + me(e))
          : t.value !== "" + me(e) && (t.value = "" + me(e))
        : (c !== "submit" && c !== "reset") || t.removeAttribute("value"),
      e != null
        ? Ei(t, c, me(e))
        : l != null
        ? Ei(t, c, me(l))
        : a != null && t.removeAttribute("value"),
      n == null && u != null && (t.defaultChecked = !!u),
      n != null &&
        (t.checked = n && typeof n != "function" && typeof n != "symbol"),
      o != null &&
      typeof o != "function" &&
      typeof o != "symbol" &&
      typeof o != "boolean"
        ? (t.name = "" + me(o))
        : t.removeAttribute("name");
  }
  function ur(t, e, l, a, n, u, c, o) {
    if (
      (u != null &&
        typeof u != "function" &&
        typeof u != "symbol" &&
        typeof u != "boolean" &&
        (t.type = u),
      e != null || l != null)
    ) {
      if (!((u !== "submit" && u !== "reset") || e != null)) return;
      (l = l != null ? "" + me(l) : ""),
        (e = e != null ? "" + me(e) : l),
        o || e === t.value || (t.value = e),
        (t.defaultValue = e);
    }
    (a = a ?? n),
      (a = typeof a != "function" && typeof a != "symbol" && !!a),
      (t.checked = o ? t.checked : !!a),
      (t.defaultChecked = !!a),
      c != null &&
        typeof c != "function" &&
        typeof c != "symbol" &&
        typeof c != "boolean" &&
        (t.name = c);
  }
  function Ei(t, e, l) {
    (e === "number" && Jn(t.ownerDocument) === t) ||
      t.defaultValue === "" + l ||
      (t.defaultValue = "" + l);
  }
  function Pl(t, e, l, a) {
    if (((t = t.options), e)) {
      e = {};
      for (var n = 0; n < l.length; n++) e["$" + l[n]] = !0;
      for (l = 0; l < t.length; l++)
        (n = e.hasOwnProperty("$" + t[l].value)),
          t[l].selected !== n && (t[l].selected = n),
          n && a && (t[l].defaultSelected = !0);
    } else {
      for (l = "" + me(l), e = null, n = 0; n < t.length; n++) {
        if (t[n].value === l) {
          (t[n].selected = !0), a && (t[n].defaultSelected = !0);
          return;
        }
        e !== null || t[n].disabled || (e = t[n]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function ir(t, e, l) {
    if (
      e != null &&
      ((e = "" + me(e)), e !== t.value && (t.value = e), l == null)
    ) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + me(l) : "";
  }
  function cr(t, e, l, a) {
    if (e == null) {
      if (a != null) {
        if (l != null) throw Error(f(92));
        if (Kt(a)) {
          if (1 < a.length) throw Error(f(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), (e = l);
    }
    (l = me(e)),
      (t.defaultValue = l),
      (a = t.textContent),
      a === l && a !== "" && a !== null && (t.value = a);
  }
  function Fl(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var Vh = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function fr(t, e, l) {
    var a = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === ""
      ? a
        ? t.setProperty(e, "")
        : e === "float"
        ? (t.cssFloat = "")
        : (t[e] = "")
      : a
      ? t.setProperty(e, l)
      : typeof l != "number" || l === 0 || Vh.has(e)
      ? e === "float"
        ? (t.cssFloat = l)
        : (t[e] = ("" + l).trim())
      : (t[e] = l + "px");
  }
  function rr(t, e, l) {
    if (e != null && typeof e != "object") throw Error(f(62));
    if (((t = t.style), l != null)) {
      for (var a in l)
        !l.hasOwnProperty(a) ||
          (e != null && e.hasOwnProperty(a)) ||
          (a.indexOf("--") === 0
            ? t.setProperty(a, "")
            : a === "float"
            ? (t.cssFloat = "")
            : (t[a] = ""));
      for (var n in e)
        (a = e[n]), e.hasOwnProperty(n) && l[n] !== a && fr(t, n, a);
    } else for (var u in e) e.hasOwnProperty(u) && fr(t, u, e[u]);
  }
  function Ti(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Kh = new Map([
      ["acceptCharset", "accept-charset"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
      ["crossOrigin", "crossorigin"],
      ["accentHeight", "accent-height"],
      ["alignmentBaseline", "alignment-baseline"],
      ["arabicForm", "arabic-form"],
      ["baselineShift", "baseline-shift"],
      ["capHeight", "cap-height"],
      ["clipPath", "clip-path"],
      ["clipRule", "clip-rule"],
      ["colorInterpolation", "color-interpolation"],
      ["colorInterpolationFilters", "color-interpolation-filters"],
      ["colorProfile", "color-profile"],
      ["colorRendering", "color-rendering"],
      ["dominantBaseline", "dominant-baseline"],
      ["enableBackground", "enable-background"],
      ["fillOpacity", "fill-opacity"],
      ["fillRule", "fill-rule"],
      ["floodColor", "flood-color"],
      ["floodOpacity", "flood-opacity"],
      ["fontFamily", "font-family"],
      ["fontSize", "font-size"],
      ["fontSizeAdjust", "font-size-adjust"],
      ["fontStretch", "font-stretch"],
      ["fontStyle", "font-style"],
      ["fontVariant", "font-variant"],
      ["fontWeight", "font-weight"],
      ["glyphName", "glyph-name"],
      ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
      ["glyphOrientationVertical", "glyph-orientation-vertical"],
      ["horizAdvX", "horiz-adv-x"],
      ["horizOriginX", "horiz-origin-x"],
      ["imageRendering", "image-rendering"],
      ["letterSpacing", "letter-spacing"],
      ["lightingColor", "lighting-color"],
      ["markerEnd", "marker-end"],
      ["markerMid", "marker-mid"],
      ["markerStart", "marker-start"],
      ["overlinePosition", "overline-position"],
      ["overlineThickness", "overline-thickness"],
      ["paintOrder", "paint-order"],
      ["panose-1", "panose-1"],
      ["pointerEvents", "pointer-events"],
      ["renderingIntent", "rendering-intent"],
      ["shapeRendering", "shape-rendering"],
      ["stopColor", "stop-color"],
      ["stopOpacity", "stop-opacity"],
      ["strikethroughPosition", "strikethrough-position"],
      ["strikethroughThickness", "strikethrough-thickness"],
      ["strokeDasharray", "stroke-dasharray"],
      ["strokeDashoffset", "stroke-dashoffset"],
      ["strokeLinecap", "stroke-linecap"],
      ["strokeLinejoin", "stroke-linejoin"],
      ["strokeMiterlimit", "stroke-miterlimit"],
      ["strokeOpacity", "stroke-opacity"],
      ["strokeWidth", "stroke-width"],
      ["textAnchor", "text-anchor"],
      ["textDecoration", "text-decoration"],
      ["textRendering", "text-rendering"],
      ["transformOrigin", "transform-origin"],
      ["underlinePosition", "underline-position"],
      ["underlineThickness", "underline-thickness"],
      ["unicodeBidi", "unicode-bidi"],
      ["unicodeRange", "unicode-range"],
      ["unitsPerEm", "units-per-em"],
      ["vAlphabetic", "v-alphabetic"],
      ["vHanging", "v-hanging"],
      ["vIdeographic", "v-ideographic"],
      ["vMathematical", "v-mathematical"],
      ["vectorEffect", "vector-effect"],
      ["vertAdvY", "vert-adv-y"],
      ["vertOriginX", "vert-origin-x"],
      ["vertOriginY", "vert-origin-y"],
      ["wordSpacing", "word-spacing"],
      ["writingMode", "writing-mode"],
      ["xmlnsXlink", "xmlns:xlink"],
      ["xHeight", "x-height"],
    ]),
    Jh =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function kn(t) {
    return Jh.test("" + t)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : t;
  }
  var Ai = null;
  function Ri(t) {
    return (
      (t = t.target || t.srcElement || window),
      t.correspondingUseElement && (t = t.correspondingUseElement),
      t.nodeType === 3 ? t.parentNode : t
    );
  }
  var ta = null,
    ea = null;
  function or(t) {
    var e = kl(t);
    if (e && (t = e.stateNode)) {
      var l = t[Pt] || null;
      t: switch (((t = e.stateNode), e.type)) {
        case "input":
          if (
            (bi(
              t,
              l.value,
              l.defaultValue,
              l.defaultValue,
              l.checked,
              l.defaultChecked,
              l.type,
              l.name
            ),
            (e = l.name),
            l.type === "radio" && e != null)
          ) {
            for (l = t; l.parentNode; ) l = l.parentNode;
            for (
              l = l.querySelectorAll(
                'input[name="' + ye("" + e) + '"][type="radio"]'
              ),
                e = 0;
              e < l.length;
              e++
            ) {
              var a = l[e];
              if (a !== t && a.form === t.form) {
                var n = a[Pt] || null;
                if (!n) throw Error(f(90));
                bi(
                  a,
                  n.value,
                  n.defaultValue,
                  n.defaultValue,
                  n.checked,
                  n.defaultChecked,
                  n.type,
                  n.name
                );
              }
            }
            for (e = 0; e < l.length; e++)
              (a = l[e]), a.form === t.form && nr(a);
          }
          break t;
        case "textarea":
          ir(t, l.value, l.defaultValue);
          break t;
        case "select":
          (e = l.value), e != null && Pl(t, !!l.multiple, e, !1);
      }
    }
  }
  var zi = !1;
  function sr(t, e, l) {
    if (zi) return t(e, l);
    zi = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (
        ((zi = !1),
        (ta !== null || ea !== null) &&
          (Hu(), ta && ((e = ta), (t = ea), (ea = ta = null), or(e), t)))
      )
        for (e = 0; e < t.length; e++) or(t[e]);
    }
  }
  function Ya(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var a = l[Pt] || null;
    if (a === null) return null;
    l = a[e];
    t: switch (e) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (a = !a.disabled) ||
          ((t = t.type),
          (a = !(
            t === "button" ||
            t === "input" ||
            t === "select" ||
            t === "textarea"
          ))),
          (t = !a);
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (l && typeof l != "function") throw Error(f(231, e, typeof l));
    return l;
  }
  var qe = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    Mi = !1;
  if (qe)
    try {
      var ja = {};
      Object.defineProperty(ja, "passive", {
        get: function () {
          Mi = !0;
        },
      }),
        window.addEventListener("test", ja, ja),
        window.removeEventListener("test", ja, ja);
    } catch {
      Mi = !1;
    }
  var ll = null,
    Di = null,
    $n = null;
  function dr() {
    if ($n) return $n;
    var t,
      e = Di,
      l = e.length,
      a,
      n = "value" in ll ? ll.value : ll.textContent,
      u = n.length;
    for (t = 0; t < l && e[t] === n[t]; t++);
    var c = l - t;
    for (a = 1; a <= c && e[l - a] === n[u - a]; a++);
    return ($n = n.slice(t, 1 < a ? 1 - a : void 0));
  }
  function Wn(t) {
    var e = t.keyCode;
    return (
      "charCode" in t
        ? ((t = t.charCode), t === 0 && e === 13 && (t = 13))
        : (t = e),
      t === 10 && (t = 13),
      32 <= t || t === 13 ? t : 0
    );
  }
  function In() {
    return !0;
  }
  function hr() {
    return !1;
  }
  function Ft(t) {
    function e(l, a, n, u, c) {
      (this._reactName = l),
        (this._targetInst = n),
        (this.type = a),
        (this.nativeEvent = u),
        (this.target = c),
        (this.currentTarget = null);
      for (var o in t)
        t.hasOwnProperty(o) && ((l = t[o]), (this[o] = l ? l(u) : u[o]));
      return (
        (this.isDefaultPrevented = (
          u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1
        )
          ? In
          : hr),
        (this.isPropagationStopped = hr),
        this
      );
    }
    return (
      A(e.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var l = this.nativeEvent;
          l &&
            (l.preventDefault
              ? l.preventDefault()
              : typeof l.returnValue != "unknown" && (l.returnValue = !1),
            (this.isDefaultPrevented = In));
        },
        stopPropagation: function () {
          var l = this.nativeEvent;
          l &&
            (l.stopPropagation
              ? l.stopPropagation()
              : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0),
            (this.isPropagationStopped = In));
        },
        persist: function () {},
        isPersistent: In,
      }),
      e
    );
  }
  var Ol = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (t) {
        return t.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    Pn = Ft(Ol),
    La = A({}, Ol, { view: 0, detail: 0 }),
    kh = Ft(La),
    Oi,
    _i,
    Ga,
    Fn = A({}, La, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: Ui,
      button: 0,
      buttons: 0,
      relatedTarget: function (t) {
        return t.relatedTarget === void 0
          ? t.fromElement === t.srcElement
            ? t.toElement
            : t.fromElement
          : t.relatedTarget;
      },
      movementX: function (t) {
        return "movementX" in t
          ? t.movementX
          : (t !== Ga &&
              (Ga && t.type === "mousemove"
                ? ((Oi = t.screenX - Ga.screenX), (_i = t.screenY - Ga.screenY))
                : (_i = Oi = 0),
              (Ga = t)),
            Oi);
      },
      movementY: function (t) {
        return "movementY" in t ? t.movementY : _i;
      },
    }),
    mr = Ft(Fn),
    $h = A({}, Fn, { dataTransfer: 0 }),
    Wh = Ft($h),
    Ih = A({}, La, { relatedTarget: 0 }),
    xi = Ft(Ih),
    Ph = A({}, Ol, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Fh = Ft(Ph),
    tm = A({}, Ol, {
      clipboardData: function (t) {
        return "clipboardData" in t ? t.clipboardData : window.clipboardData;
      },
    }),
    em = Ft(tm),
    lm = A({}, Ol, { data: 0 }),
    yr = Ft(lm),
    am = {
      Esc: "Escape",
      Spacebar: " ",
      Left: "ArrowLeft",
      Up: "ArrowUp",
      Right: "ArrowRight",
      Down: "ArrowDown",
      Del: "Delete",
      Win: "OS",
      Menu: "ContextMenu",
      Apps: "ContextMenu",
      Scroll: "ScrollLock",
      MozPrintableKey: "Unidentified",
    },
    nm = {
      8: "Backspace",
      9: "Tab",
      12: "Clear",
      13: "Enter",
      16: "Shift",
      17: "Control",
      18: "Alt",
      19: "Pause",
      20: "CapsLock",
      27: "Escape",
      32: " ",
      33: "PageUp",
      34: "PageDown",
      35: "End",
      36: "Home",
      37: "ArrowLeft",
      38: "ArrowUp",
      39: "ArrowRight",
      40: "ArrowDown",
      45: "Insert",
      46: "Delete",
      112: "F1",
      113: "F2",
      114: "F3",
      115: "F4",
      116: "F5",
      117: "F6",
      118: "F7",
      119: "F8",
      120: "F9",
      121: "F10",
      122: "F11",
      123: "F12",
      144: "NumLock",
      145: "ScrollLock",
      224: "Meta",
    },
    um = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function im(t) {
    var e = this.nativeEvent;
    return e.getModifierState
      ? e.getModifierState(t)
      : (t = um[t])
      ? !!e[t]
      : !1;
  }
  function Ui() {
    return im;
  }
  var cm = A({}, La, {
      key: function (t) {
        if (t.key) {
          var e = am[t.key] || t.key;
          if (e !== "Unidentified") return e;
        }
        return t.type === "keypress"
          ? ((t = Wn(t)), t === 13 ? "Enter" : String.fromCharCode(t))
          : t.type === "keydown" || t.type === "keyup"
          ? nm[t.keyCode] || "Unidentified"
          : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: Ui,
      charCode: function (t) {
        return t.type === "keypress" ? Wn(t) : 0;
      },
      keyCode: function (t) {
        return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
      },
      which: function (t) {
        return t.type === "keypress"
          ? Wn(t)
          : t.type === "keydown" || t.type === "keyup"
          ? t.keyCode
          : 0;
      },
    }),
    fm = Ft(cm),
    rm = A({}, Fn, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    vr = Ft(rm),
    om = A({}, La, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Ui,
    }),
    sm = Ft(om),
    dm = A({}, Ol, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    hm = Ft(dm),
    mm = A({}, Fn, {
      deltaX: function (t) {
        return "deltaX" in t
          ? t.deltaX
          : "wheelDeltaX" in t
          ? -t.wheelDeltaX
          : 0;
      },
      deltaY: function (t) {
        return "deltaY" in t
          ? t.deltaY
          : "wheelDeltaY" in t
          ? -t.wheelDeltaY
          : "wheelDelta" in t
          ? -t.wheelDelta
          : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    ym = Ft(mm),
    vm = A({}, Ol, { newState: 0, oldState: 0 }),
    pm = Ft(vm),
    gm = [9, 13, 27, 32],
    Ni = qe && "CompositionEvent" in window,
    Xa = null;
  qe && "documentMode" in document && (Xa = document.documentMode);
  var Sm = qe && "TextEvent" in window && !Xa,
    pr = qe && (!Ni || (Xa && 8 < Xa && 11 >= Xa)),
    gr = " ",
    Sr = !1;
  function br(t, e) {
    switch (t) {
      case "keyup":
        return gm.indexOf(e.keyCode) !== -1;
      case "keydown":
        return e.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Er(t) {
    return (t = t.detail), typeof t == "object" && "data" in t ? t.data : null;
  }
  var la = !1;
  function bm(t, e) {
    switch (t) {
      case "compositionend":
        return Er(e);
      case "keypress":
        return e.which !== 32 ? null : ((Sr = !0), gr);
      case "textInput":
        return (t = e.data), t === gr && Sr ? null : t;
      default:
        return null;
    }
  }
  function Em(t, e) {
    if (la)
      return t === "compositionend" || (!Ni && br(t, e))
        ? ((t = dr()), ($n = Di = ll = null), (la = !1), t)
        : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || (e.ctrlKey && e.altKey)) {
          if (e.char && 1 < e.char.length) return e.char;
          if (e.which) return String.fromCharCode(e.which);
        }
        return null;
      case "compositionend":
        return pr && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var Tm = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0,
  };
  function Tr(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!Tm[t.type] : e === "textarea";
  }
  function Ar(t, e, l, a) {
    ta ? (ea ? ea.push(a) : (ea = [a])) : (ta = a),
      (e = ju(e, "onChange")),
      0 < e.length &&
        ((l = new Pn("onChange", "change", null, l, a)),
        t.push({ event: l, listeners: e }));
  }
  var Qa = null,
    Za = null;
  function Am(t) {
    nd(t, 0);
  }
  function tu(t) {
    var e = Ba(t);
    if (nr(e)) return t;
  }
  function Rr(t, e) {
    if (t === "change") return e;
  }
  var zr = !1;
  if (qe) {
    var Hi;
    if (qe) {
      var Ci = "oninput" in document;
      if (!Ci) {
        var Mr = document.createElement("div");
        Mr.setAttribute("oninput", "return;"),
          (Ci = typeof Mr.oninput == "function");
      }
      Hi = Ci;
    } else Hi = !1;
    zr = Hi && (!document.documentMode || 9 < document.documentMode);
  }
  function Dr() {
    Qa && (Qa.detachEvent("onpropertychange", Or), (Za = Qa = null));
  }
  function Or(t) {
    if (t.propertyName === "value" && tu(Za)) {
      var e = [];
      Ar(e, Za, t, Ri(t)), sr(Am, e);
    }
  }
  function Rm(t, e, l) {
    t === "focusin"
      ? (Dr(), (Qa = e), (Za = l), Qa.attachEvent("onpropertychange", Or))
      : t === "focusout" && Dr();
  }
  function zm(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return tu(Za);
  }
  function Mm(t, e) {
    if (t === "click") return tu(e);
  }
  function Dm(t, e) {
    if (t === "input" || t === "change") return tu(e);
  }
  function Om(t, e) {
    return (t === e && (t !== 0 || 1 / t === 1 / e)) || (t !== t && e !== e);
  }
  var ie = typeof Object.is == "function" ? Object.is : Om;
  function Va(t, e) {
    if (ie(t, e)) return !0;
    if (
      typeof t != "object" ||
      t === null ||
      typeof e != "object" ||
      e === null
    )
      return !1;
    var l = Object.keys(t),
      a = Object.keys(e);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!ri.call(e, n) || !ie(t[n], e[n])) return !1;
    }
    return !0;
  }
  function _r(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function xr(t, e) {
    var l = _r(t);
    t = 0;
    for (var a; l; ) {
      if (l.nodeType === 3) {
        if (((a = t + l.textContent.length), t <= e && a >= e))
          return { node: l, offset: e - t };
        t = a;
      }
      t: {
        for (; l; ) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break t;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = _r(l);
    }
  }
  function Ur(t, e) {
    return t && e
      ? t === e
        ? !0
        : t && t.nodeType === 3
        ? !1
        : e && e.nodeType === 3
        ? Ur(t, e.parentNode)
        : "contains" in t
        ? t.contains(e)
        : t.compareDocumentPosition
        ? !!(t.compareDocumentPosition(e) & 16)
        : !1
      : !1;
  }
  function Nr(t) {
    t =
      t != null &&
      t.ownerDocument != null &&
      t.ownerDocument.defaultView != null
        ? t.ownerDocument.defaultView
        : window;
    for (var e = Jn(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var l = typeof e.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) t = e.contentWindow;
      else break;
      e = Jn(t.document);
    }
    return e;
  }
  function wi(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return (
      e &&
      ((e === "input" &&
        (t.type === "text" ||
          t.type === "search" ||
          t.type === "tel" ||
          t.type === "url" ||
          t.type === "password")) ||
        e === "textarea" ||
        t.contentEditable === "true")
    );
  }
  var _m = qe && "documentMode" in document && 11 >= document.documentMode,
    aa = null,
    qi = null,
    Ka = null,
    Bi = !1;
  function Hr(t, e, l) {
    var a =
      l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Bi ||
      aa == null ||
      aa !== Jn(a) ||
      ((a = aa),
      "selectionStart" in a && wi(a)
        ? (a = { start: a.selectionStart, end: a.selectionEnd })
        : ((a = (
            (a.ownerDocument && a.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (a = {
            anchorNode: a.anchorNode,
            anchorOffset: a.anchorOffset,
            focusNode: a.focusNode,
            focusOffset: a.focusOffset,
          })),
      (Ka && Va(Ka, a)) ||
        ((Ka = a),
        (a = ju(qi, "onSelect")),
        0 < a.length &&
          ((e = new Pn("onSelect", "select", null, e, l)),
          t.push({ event: e, listeners: a }),
          (e.target = aa))));
  }
  function _l(t, e) {
    var l = {};
    return (
      (l[t.toLowerCase()] = e.toLowerCase()),
      (l["Webkit" + t] = "webkit" + e),
      (l["Moz" + t] = "moz" + e),
      l
    );
  }
  var na = {
      animationend: _l("Animation", "AnimationEnd"),
      animationiteration: _l("Animation", "AnimationIteration"),
      animationstart: _l("Animation", "AnimationStart"),
      transitionrun: _l("Transition", "TransitionRun"),
      transitionstart: _l("Transition", "TransitionStart"),
      transitioncancel: _l("Transition", "TransitionCancel"),
      transitionend: _l("Transition", "TransitionEnd"),
    },
    Yi = {},
    Cr = {};
  qe &&
    ((Cr = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete na.animationend.animation,
      delete na.animationiteration.animation,
      delete na.animationstart.animation),
    "TransitionEvent" in window || delete na.transitionend.transition);
  function xl(t) {
    if (Yi[t]) return Yi[t];
    if (!na[t]) return t;
    var e = na[t],
      l;
    for (l in e) if (e.hasOwnProperty(l) && l in Cr) return (Yi[t] = e[l]);
    return t;
  }
  var wr = xl("animationend"),
    qr = xl("animationiteration"),
    Br = xl("animationstart"),
    xm = xl("transitionrun"),
    Um = xl("transitionstart"),
    Nm = xl("transitioncancel"),
    Yr = xl("transitionend"),
    jr = new Map(),
    ji =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " "
      );
  ji.push("scrollEnd");
  function Ae(t, e) {
    jr.set(t, e), Dl(e, [t]);
  }
  var Lr = new WeakMap();
  function ve(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = Lr.get(t);
      return l !== void 0
        ? l
        : ((e = { value: t, source: e, stack: lr(e) }), Lr.set(t, e), e);
    }
    return { value: t, source: e, stack: lr(e) };
  }
  var pe = [],
    ua = 0,
    Li = 0;
  function eu() {
    for (var t = ua, e = (Li = ua = 0); e < t; ) {
      var l = pe[e];
      pe[e++] = null;
      var a = pe[e];
      pe[e++] = null;
      var n = pe[e];
      pe[e++] = null;
      var u = pe[e];
      if (((pe[e++] = null), a !== null && n !== null)) {
        var c = a.pending;
        c === null ? (n.next = n) : ((n.next = c.next), (c.next = n)),
          (a.pending = n);
      }
      u !== 0 && Gr(l, n, u);
    }
  }
  function lu(t, e, l, a) {
    (pe[ua++] = t),
      (pe[ua++] = e),
      (pe[ua++] = l),
      (pe[ua++] = a),
      (Li |= a),
      (t.lanes |= a),
      (t = t.alternate),
      t !== null && (t.lanes |= a);
  }
  function Gi(t, e, l, a) {
    return lu(t, e, l, a), au(t);
  }
  function ia(t, e) {
    return lu(t, null, null, e), au(t);
  }
  function Gr(t, e, l) {
    t.lanes |= l;
    var a = t.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, u = t.return; u !== null; )
      (u.childLanes |= l),
        (a = u.alternate),
        a !== null && (a.childLanes |= l),
        u.tag === 22 &&
          ((t = u.stateNode), t === null || t._visibility & 1 || (n = !0)),
        (t = u),
        (u = u.return);
    return t.tag === 3
      ? ((u = t.stateNode),
        n &&
          e !== null &&
          ((n = 31 - ue(l)),
          (t = u.hiddenUpdates),
          (a = t[n]),
          a === null ? (t[n] = [e]) : a.push(e),
          (e.lane = l | 536870912)),
        u)
      : null;
  }
  function au(t) {
    if (50 < gn) throw ((gn = 0), (Jc = null), Error(f(185)));
    for (var e = t.return; e !== null; ) (t = e), (e = t.return);
    return t.tag === 3 ? t.stateNode : null;
  }
  var ca = {};
  function Hm(t, e, l, a) {
    (this.tag = t),
      (this.key = l),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.refCleanup = this.ref = null),
      (this.pendingProps = e),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = a),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null);
  }
  function ce(t, e, l, a) {
    return new Hm(t, e, l, a);
  }
  function Xi(t) {
    return (t = t.prototype), !(!t || !t.isReactComponent);
  }
  function Be(t, e) {
    var l = t.alternate;
    return (
      l === null
        ? ((l = ce(t.tag, e, t.key, t.mode)),
          (l.elementType = t.elementType),
          (l.type = t.type),
          (l.stateNode = t.stateNode),
          (l.alternate = t),
          (t.alternate = l))
        : ((l.pendingProps = e),
          (l.type = t.type),
          (l.flags = 0),
          (l.subtreeFlags = 0),
          (l.deletions = null)),
      (l.flags = t.flags & 65011712),
      (l.childLanes = t.childLanes),
      (l.lanes = t.lanes),
      (l.child = t.child),
      (l.memoizedProps = t.memoizedProps),
      (l.memoizedState = t.memoizedState),
      (l.updateQueue = t.updateQueue),
      (e = t.dependencies),
      (l.dependencies =
        e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }),
      (l.sibling = t.sibling),
      (l.index = t.index),
      (l.ref = t.ref),
      (l.refCleanup = t.refCleanup),
      l
    );
  }
  function Xr(t, e) {
    t.flags &= 65011714;
    var l = t.alternate;
    return (
      l === null
        ? ((t.childLanes = 0),
          (t.lanes = e),
          (t.child = null),
          (t.subtreeFlags = 0),
          (t.memoizedProps = null),
          (t.memoizedState = null),
          (t.updateQueue = null),
          (t.dependencies = null),
          (t.stateNode = null))
        : ((t.childLanes = l.childLanes),
          (t.lanes = l.lanes),
          (t.child = l.child),
          (t.subtreeFlags = 0),
          (t.deletions = null),
          (t.memoizedProps = l.memoizedProps),
          (t.memoizedState = l.memoizedState),
          (t.updateQueue = l.updateQueue),
          (t.type = l.type),
          (e = l.dependencies),
          (t.dependencies =
            e === null
              ? null
              : { lanes: e.lanes, firstContext: e.firstContext })),
      t
    );
  }
  function nu(t, e, l, a, n, u) {
    var c = 0;
    if (((a = t), typeof t == "function")) Xi(t) && (c = 1);
    else if (typeof t == "string")
      c = w0(t, l, K.current)
        ? 26
        : t === "html" || t === "head" || t === "body"
        ? 27
        : 5;
    else
      t: switch (t) {
        case St:
          return (t = ce(31, l, e, n)), (t.elementType = St), (t.lanes = u), t;
        case H:
          return Ul(l.children, n, u, e);
        case Z:
          (c = 8), (n |= 24);
          break;
        case L:
          return (
            (t = ce(12, l, e, n | 2)), (t.elementType = L), (t.lanes = u), t
          );
        case I:
          return (t = ce(13, l, e, n)), (t.elementType = I), (t.lanes = u), t;
        case Ut:
          return (t = ce(19, l, e, n)), (t.elementType = Ut), (t.lanes = u), t;
        default:
          if (typeof t == "object" && t !== null)
            switch (t.$$typeof) {
              case B:
              case G:
                c = 10;
                break t;
              case P:
                c = 9;
                break t;
              case ct:
                c = 11;
                break t;
              case zt:
                c = 14;
                break t;
              case Ot:
                (c = 16), (a = null);
                break t;
            }
          (c = 29),
            (l = Error(f(130, t === null ? "null" : typeof t, ""))),
            (a = null);
      }
    return (
      (e = ce(c, l, e, n)), (e.elementType = t), (e.type = a), (e.lanes = u), e
    );
  }
  function Ul(t, e, l, a) {
    return (t = ce(7, t, a, e)), (t.lanes = l), t;
  }
  function Qi(t, e, l) {
    return (t = ce(6, t, null, e)), (t.lanes = l), t;
  }
  function Zi(t, e, l) {
    return (
      (e = ce(4, t.children !== null ? t.children : [], t.key, e)),
      (e.lanes = l),
      (e.stateNode = {
        containerInfo: t.containerInfo,
        pendingChildren: null,
        implementation: t.implementation,
      }),
      e
    );
  }
  var fa = [],
    ra = 0,
    uu = null,
    iu = 0,
    ge = [],
    Se = 0,
    Nl = null,
    Ye = 1,
    je = "";
  function Hl(t, e) {
    (fa[ra++] = iu), (fa[ra++] = uu), (uu = t), (iu = e);
  }
  function Qr(t, e, l) {
    (ge[Se++] = Ye), (ge[Se++] = je), (ge[Se++] = Nl), (Nl = t);
    var a = Ye;
    t = je;
    var n = 32 - ue(a) - 1;
    (a &= ~(1 << n)), (l += 1);
    var u = 32 - ue(e) + n;
    if (30 < u) {
      var c = n - (n % 5);
      (u = (a & ((1 << c) - 1)).toString(32)),
        (a >>= c),
        (n -= c),
        (Ye = (1 << (32 - ue(e) + n)) | (l << n) | a),
        (je = u + t);
    } else (Ye = (1 << u) | (l << n) | a), (je = t);
  }
  function Vi(t) {
    t.return !== null && (Hl(t, 1), Qr(t, 1, 0));
  }
  function Ki(t) {
    for (; t === uu; )
      (uu = fa[--ra]), (fa[ra] = null), (iu = fa[--ra]), (fa[ra] = null);
    for (; t === Nl; )
      (Nl = ge[--Se]),
        (ge[Se] = null),
        (je = ge[--Se]),
        (ge[Se] = null),
        (Ye = ge[--Se]),
        (ge[Se] = null);
  }
  var It = null,
    Mt = null,
    ot = !1,
    Cl = null,
    Oe = !1,
    Ji = Error(f(519));
  function wl(t) {
    var e = Error(f(418, ""));
    throw ($a(ve(e, t)), Ji);
  }
  function Zr(t) {
    var e = t.stateNode,
      l = t.type,
      a = t.memoizedProps;
    switch (((e[Jt] = t), (e[Pt] = a), l)) {
      case "dialog":
        ut("cancel", e), ut("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        ut("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < bn.length; l++) ut(bn[l], e);
        break;
      case "source":
        ut("error", e);
        break;
      case "img":
      case "image":
      case "link":
        ut("error", e), ut("load", e);
        break;
      case "details":
        ut("toggle", e);
        break;
      case "input":
        ut("invalid", e),
          ur(
            e,
            a.value,
            a.defaultValue,
            a.checked,
            a.defaultChecked,
            a.type,
            a.name,
            !0
          ),
          Kn(e);
        break;
      case "select":
        ut("invalid", e);
        break;
      case "textarea":
        ut("invalid", e), cr(e, a.value, a.defaultValue, a.children), Kn(e);
    }
    (l = a.children),
      (typeof l != "string" && typeof l != "number" && typeof l != "bigint") ||
      e.textContent === "" + l ||
      a.suppressHydrationWarning === !0 ||
      fd(e.textContent, l)
        ? (a.popover != null && (ut("beforetoggle", e), ut("toggle", e)),
          a.onScroll != null && ut("scroll", e),
          a.onScrollEnd != null && ut("scrollend", e),
          a.onClick != null && (e.onclick = Lu),
          (e = !0))
        : (e = !1),
      e || wl(t);
  }
  function Vr(t) {
    for (It = t.return; It; )
      switch (It.tag) {
        case 5:
        case 13:
          Oe = !1;
          return;
        case 27:
        case 3:
          Oe = !0;
          return;
        default:
          It = It.return;
      }
  }
  function Ja(t) {
    if (t !== It) return !1;
    if (!ot) return Vr(t), (ot = !0), !1;
    var e = t.tag,
      l;
    if (
      ((l = e !== 3 && e !== 27) &&
        ((l = e === 5) &&
          ((l = t.type),
          (l =
            !(l !== "form" && l !== "button") || of(t.type, t.memoizedProps))),
        (l = !l)),
      l && Mt && wl(t),
      Vr(t),
      e === 13)
    ) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(f(317));
      t: {
        for (t = t.nextSibling, e = 0; t; ) {
          if (t.nodeType === 8)
            if (((l = t.data), l === "/$")) {
              if (e === 0) {
                Mt = ze(t.nextSibling);
                break t;
              }
              e--;
            } else (l !== "$" && l !== "$!" && l !== "$?") || e++;
          t = t.nextSibling;
        }
        Mt = null;
      }
    } else
      e === 27
        ? ((e = Mt), gl(t.type) ? ((t = mf), (mf = null), (Mt = t)) : (Mt = e))
        : (Mt = It ? ze(t.stateNode.nextSibling) : null);
    return !0;
  }
  function ka() {
    (Mt = It = null), (ot = !1);
  }
  function Kr() {
    var t = Cl;
    return (
      t !== null &&
        (le === null ? (le = t) : le.push.apply(le, t), (Cl = null)),
      t
    );
  }
  function $a(t) {
    Cl === null ? (Cl = [t]) : Cl.push(t);
  }
  var ki = w(null),
    ql = null,
    Le = null;
  function al(t, e, l) {
    Y(ki, e._currentValue), (e._currentValue = l);
  }
  function Ge(t) {
    (t._currentValue = ki.current), X(ki);
  }
  function $i(t, e, l) {
    for (; t !== null; ) {
      var a = t.alternate;
      if (
        ((t.childLanes & e) !== e
          ? ((t.childLanes |= e), a !== null && (a.childLanes |= e))
          : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e),
        t === l)
      )
        break;
      t = t.return;
    }
  }
  function Wi(t, e, l, a) {
    var n = t.child;
    for (n !== null && (n.return = t); n !== null; ) {
      var u = n.dependencies;
      if (u !== null) {
        var c = n.child;
        u = u.firstContext;
        t: for (; u !== null; ) {
          var o = u;
          u = n;
          for (var y = 0; y < e.length; y++)
            if (o.context === e[y]) {
              (u.lanes |= l),
                (o = u.alternate),
                o !== null && (o.lanes |= l),
                $i(u.return, l, t),
                a || (c = null);
              break t;
            }
          u = o.next;
        }
      } else if (n.tag === 18) {
        if (((c = n.return), c === null)) throw Error(f(341));
        (c.lanes |= l),
          (u = c.alternate),
          u !== null && (u.lanes |= l),
          $i(c, l, t),
          (c = null);
      } else c = n.child;
      if (c !== null) c.return = n;
      else
        for (c = n; c !== null; ) {
          if (c === t) {
            c = null;
            break;
          }
          if (((n = c.sibling), n !== null)) {
            (n.return = c.return), (c = n);
            break;
          }
          c = c.return;
        }
      n = c;
    }
  }
  function Wa(t, e, l, a) {
    t = null;
    for (var n = e, u = !1; n !== null; ) {
      if (!u) {
        if ((n.flags & 524288) !== 0) u = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var c = n.alternate;
        if (c === null) throw Error(f(387));
        if (((c = c.memoizedProps), c !== null)) {
          var o = n.type;
          ie(n.pendingProps.value, c.value) ||
            (t !== null ? t.push(o) : (t = [o]));
        }
      } else if (n === ae.current) {
        if (((c = n.alternate), c === null)) throw Error(f(387));
        c.memoizedState.memoizedState !== n.memoizedState.memoizedState &&
          (t !== null ? t.push(Mn) : (t = [Mn]));
      }
      n = n.return;
    }
    t !== null && Wi(e, t, l, a), (e.flags |= 262144);
  }
  function cu(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!ie(t.context._currentValue, t.memoizedValue)) return !0;
      t = t.next;
    }
    return !1;
  }
  function Bl(t) {
    (ql = t),
      (Le = null),
      (t = t.dependencies),
      t !== null && (t.firstContext = null);
  }
  function kt(t) {
    return Jr(ql, t);
  }
  function fu(t, e) {
    return ql === null && Bl(t), Jr(t, e);
  }
  function Jr(t, e) {
    var l = e._currentValue;
    if (((e = { context: e, memoizedValue: l, next: null }), Le === null)) {
      if (t === null) throw Error(f(308));
      (Le = e),
        (t.dependencies = { lanes: 0, firstContext: e }),
        (t.flags |= 524288);
    } else Le = Le.next = e;
    return l;
  }
  var Cm =
      typeof AbortController < "u"
        ? AbortController
        : function () {
            var t = [],
              e = (this.signal = {
                aborted: !1,
                addEventListener: function (l, a) {
                  t.push(a);
                },
              });
            this.abort = function () {
              (e.aborted = !0),
                t.forEach(function (l) {
                  return l();
                });
            };
          },
    wm = i.unstable_scheduleCallback,
    qm = i.unstable_NormalPriority,
    Ct = {
      $$typeof: G,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function Ii() {
    return { controller: new Cm(), data: new Map(), refCount: 0 };
  }
  function Ia(t) {
    t.refCount--,
      t.refCount === 0 &&
        wm(qm, function () {
          t.controller.abort();
        });
  }
  var Pa = null,
    Pi = 0,
    oa = 0,
    sa = null;
  function Bm(t, e) {
    if (Pa === null) {
      var l = (Pa = []);
      (Pi = 0),
        (oa = tf()),
        (sa = {
          status: "pending",
          value: void 0,
          then: function (a) {
            l.push(a);
          },
        });
    }
    return Pi++, e.then(kr, kr), e;
  }
  function kr() {
    if (--Pi === 0 && Pa !== null) {
      sa !== null && (sa.status = "fulfilled");
      var t = Pa;
      (Pa = null), (oa = 0), (sa = null);
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function Ym(t, e) {
    var l = [],
      a = {
        status: "pending",
        value: null,
        reason: null,
        then: function (n) {
          l.push(n);
        },
      };
    return (
      t.then(
        function () {
          (a.status = "fulfilled"), (a.value = e);
          for (var n = 0; n < l.length; n++) (0, l[n])(e);
        },
        function (n) {
          for (a.status = "rejected", a.reason = n, n = 0; n < l.length; n++)
            (0, l[n])(void 0);
        }
      ),
      a
    );
  }
  var $r = O.S;
  O.S = function (t, e) {
    typeof e == "object" &&
      e !== null &&
      typeof e.then == "function" &&
      Bm(t, e),
      $r !== null && $r(t, e);
  };
  var Yl = w(null);
  function Fi() {
    var t = Yl.current;
    return t !== null ? t : gt.pooledCache;
  }
  function ru(t, e) {
    e === null ? Y(Yl, Yl.current) : Y(Yl, e.pool);
  }
  function Wr() {
    var t = Fi();
    return t === null ? null : { parent: Ct._currentValue, pool: t };
  }
  var Fa = Error(f(460)),
    Ir = Error(f(474)),
    ou = Error(f(542)),
    tc = { then: function () {} };
  function Pr(t) {
    return (t = t.status), t === "fulfilled" || t === "rejected";
  }
  function su() {}
  function Fr(t, e, l) {
    switch (
      ((l = t[l]),
      l === void 0 ? t.push(e) : l !== e && (e.then(su, su), (e = l)),
      e.status)
    ) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw ((t = e.reason), eo(t), t);
      default:
        if (typeof e.status == "string") e.then(su, su);
        else {
          if (((t = gt), t !== null && 100 < t.shellSuspendCounter))
            throw Error(f(482));
          (t = e),
            (t.status = "pending"),
            t.then(
              function (a) {
                if (e.status === "pending") {
                  var n = e;
                  (n.status = "fulfilled"), (n.value = a);
                }
              },
              function (a) {
                if (e.status === "pending") {
                  var n = e;
                  (n.status = "rejected"), (n.reason = a);
                }
              }
            );
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw ((t = e.reason), eo(t), t);
        }
        throw ((tn = e), Fa);
    }
  }
  var tn = null;
  function to() {
    if (tn === null) throw Error(f(459));
    var t = tn;
    return (tn = null), t;
  }
  function eo(t) {
    if (t === Fa || t === ou) throw Error(f(483));
  }
  var nl = !1;
  function ec(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function lc(t, e) {
    (t = t.updateQueue),
      e.updateQueue === t &&
        (e.updateQueue = {
          baseState: t.baseState,
          firstBaseUpdate: t.firstBaseUpdate,
          lastBaseUpdate: t.lastBaseUpdate,
          shared: t.shared,
          callbacks: null,
        });
  }
  function ul(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function il(t, e, l) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (((a = a.shared), (st & 2) !== 0)) {
      var n = a.pending;
      return (
        n === null ? (e.next = e) : ((e.next = n.next), (n.next = e)),
        (a.pending = e),
        (e = au(t)),
        Gr(t, null, l),
        e
      );
    }
    return lu(t, a, e, l), au(t);
  }
  function en(t, e, l) {
    if (
      ((e = e.updateQueue), e !== null && ((e = e.shared), (l & 4194048) !== 0))
    ) {
      var a = e.lanes;
      (a &= t.pendingLanes), (l |= a), (e.lanes = l), kf(t, l);
    }
  }
  function ac(t, e) {
    var l = t.updateQueue,
      a = t.alternate;
    if (a !== null && ((a = a.updateQueue), l === a)) {
      var n = null,
        u = null;
      if (((l = l.firstBaseUpdate), l !== null)) {
        do {
          var c = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null,
          };
          u === null ? (n = u = c) : (u = u.next = c), (l = l.next);
        } while (l !== null);
        u === null ? (n = u = e) : (u = u.next = e);
      } else n = u = e;
      (l = {
        baseState: a.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: u,
        shared: a.shared,
        callbacks: a.callbacks,
      }),
        (t.updateQueue = l);
      return;
    }
    (t = l.lastBaseUpdate),
      t === null ? (l.firstBaseUpdate = e) : (t.next = e),
      (l.lastBaseUpdate = e);
  }
  var nc = !1;
  function ln() {
    if (nc) {
      var t = sa;
      if (t !== null) throw t;
    }
  }
  function an(t, e, l, a) {
    nc = !1;
    var n = t.updateQueue;
    nl = !1;
    var u = n.firstBaseUpdate,
      c = n.lastBaseUpdate,
      o = n.shared.pending;
    if (o !== null) {
      n.shared.pending = null;
      var y = o,
        R = y.next;
      (y.next = null), c === null ? (u = R) : (c.next = R), (c = y);
      var D = t.alternate;
      D !== null &&
        ((D = D.updateQueue),
        (o = D.lastBaseUpdate),
        o !== c &&
          (o === null ? (D.firstBaseUpdate = R) : (o.next = R),
          (D.lastBaseUpdate = y)));
    }
    if (u !== null) {
      var C = n.baseState;
      (c = 0), (D = R = y = null), (o = u);
      do {
        var z = o.lane & -536870913,
          M = z !== o.lane;
        if (M ? (it & z) === z : (a & z) === z) {
          z !== 0 && z === oa && (nc = !0),
            D !== null &&
              (D = D.next =
                {
                  lane: 0,
                  tag: o.tag,
                  payload: o.payload,
                  callback: null,
                  next: null,
                });
          t: {
            var W = t,
              J = o;
            z = e;
            var yt = l;
            switch (J.tag) {
              case 1:
                if (((W = J.payload), typeof W == "function")) {
                  C = W.call(yt, C, z);
                  break t;
                }
                C = W;
                break t;
              case 3:
                W.flags = (W.flags & -65537) | 128;
              case 0:
                if (
                  ((W = J.payload),
                  (z = typeof W == "function" ? W.call(yt, C, z) : W),
                  z == null)
                )
                  break t;
                C = A({}, C, z);
                break t;
              case 2:
                nl = !0;
            }
          }
          (z = o.callback),
            z !== null &&
              ((t.flags |= 64),
              M && (t.flags |= 8192),
              (M = n.callbacks),
              M === null ? (n.callbacks = [z]) : M.push(z));
        } else
          (M = {
            lane: z,
            tag: o.tag,
            payload: o.payload,
            callback: o.callback,
            next: null,
          }),
            D === null ? ((R = D = M), (y = C)) : (D = D.next = M),
            (c |= z);
        if (((o = o.next), o === null)) {
          if (((o = n.shared.pending), o === null)) break;
          (M = o),
            (o = M.next),
            (M.next = null),
            (n.lastBaseUpdate = M),
            (n.shared.pending = null);
        }
      } while (!0);
      D === null && (y = C),
        (n.baseState = y),
        (n.firstBaseUpdate = R),
        (n.lastBaseUpdate = D),
        u === null && (n.shared.lanes = 0),
        (ml |= c),
        (t.lanes = c),
        (t.memoizedState = C);
    }
  }
  function lo(t, e) {
    if (typeof t != "function") throw Error(f(191, t));
    t.call(e);
  }
  function ao(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++) lo(l[t], e);
  }
  var da = w(null),
    du = w(0);
  function no(t, e) {
    (t = ke), Y(du, t), Y(da, e), (ke = t | e.baseLanes);
  }
  function uc() {
    Y(du, ke), Y(da, da.current);
  }
  function ic() {
    (ke = du.current), X(da), X(du);
  }
  var cl = 0,
    lt = null,
    ht = null,
    Nt = null,
    hu = !1,
    ha = !1,
    jl = !1,
    mu = 0,
    nn = 0,
    ma = null,
    jm = 0;
  function _t() {
    throw Error(f(321));
  }
  function cc(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!ie(t[l], e[l])) return !1;
    return !0;
  }
  function fc(t, e, l, a, n, u) {
    return (
      (cl = u),
      (lt = e),
      (e.memoizedState = null),
      (e.updateQueue = null),
      (e.lanes = 0),
      (O.H = t === null || t.memoizedState === null ? Xo : Qo),
      (jl = !1),
      (u = l(a, n)),
      (jl = !1),
      ha && (u = io(e, l, a, n)),
      uo(t),
      u
    );
  }
  function uo(t) {
    O.H = bu;
    var e = ht !== null && ht.next !== null;
    if (((cl = 0), (Nt = ht = lt = null), (hu = !1), (nn = 0), (ma = null), e))
      throw Error(f(300));
    t === null ||
      Bt ||
      ((t = t.dependencies), t !== null && cu(t) && (Bt = !0));
  }
  function io(t, e, l, a) {
    lt = t;
    var n = 0;
    do {
      if ((ha && (ma = null), (nn = 0), (ha = !1), 25 <= n))
        throw Error(f(301));
      if (((n += 1), (Nt = ht = null), t.updateQueue != null)) {
        var u = t.updateQueue;
        (u.lastEffect = null),
          (u.events = null),
          (u.stores = null),
          u.memoCache != null && (u.memoCache.index = 0);
      }
      (O.H = Km), (u = e(l, a));
    } while (ha);
    return u;
  }
  function Lm() {
    var t = O.H,
      e = t.useState()[0];
    return (
      (e = typeof e.then == "function" ? un(e) : e),
      (t = t.useState()[0]),
      (ht !== null ? ht.memoizedState : null) !== t && (lt.flags |= 1024),
      e
    );
  }
  function rc() {
    var t = mu !== 0;
    return (mu = 0), t;
  }
  function oc(t, e, l) {
    (e.updateQueue = t.updateQueue), (e.flags &= -2053), (t.lanes &= ~l);
  }
  function sc(t) {
    if (hu) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), (t = t.next);
      }
      hu = !1;
    }
    (cl = 0), (Nt = ht = lt = null), (ha = !1), (nn = mu = 0), (ma = null);
  }
  function te() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return Nt === null ? (lt.memoizedState = Nt = t) : (Nt = Nt.next = t), Nt;
  }
  function Ht() {
    if (ht === null) {
      var t = lt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = ht.next;
    var e = Nt === null ? lt.memoizedState : Nt.next;
    if (e !== null) (Nt = e), (ht = t);
    else {
      if (t === null)
        throw lt.alternate === null ? Error(f(467)) : Error(f(310));
      (ht = t),
        (t = {
          memoizedState: ht.memoizedState,
          baseState: ht.baseState,
          baseQueue: ht.baseQueue,
          queue: ht.queue,
          next: null,
        }),
        Nt === null ? (lt.memoizedState = Nt = t) : (Nt = Nt.next = t);
    }
    return Nt;
  }
  function dc() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function un(t) {
    var e = nn;
    return (
      (nn += 1),
      ma === null && (ma = []),
      (t = Fr(ma, t, e)),
      (e = lt),
      (Nt === null ? e.memoizedState : Nt.next) === null &&
        ((e = e.alternate),
        (O.H = e === null || e.memoizedState === null ? Xo : Qo)),
      t
    );
  }
  function yu(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return un(t);
      if (t.$$typeof === G) return kt(t);
    }
    throw Error(f(438, String(t)));
  }
  function hc(t) {
    var e = null,
      l = lt.updateQueue;
    if ((l !== null && (e = l.memoCache), e == null)) {
      var a = lt.alternate;
      a !== null &&
        ((a = a.updateQueue),
        a !== null &&
          ((a = a.memoCache),
          a != null &&
            (e = {
              data: a.data.map(function (n) {
                return n.slice();
              }),
              index: 0,
            })));
    }
    if (
      (e == null && (e = { data: [], index: 0 }),
      l === null && ((l = dc()), (lt.updateQueue = l)),
      (l.memoCache = e),
      (l = e.data[e.index]),
      l === void 0)
    )
      for (l = e.data[e.index] = Array(t), a = 0; a < t; a++) l[a] = Wt;
    return e.index++, l;
  }
  function Xe(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function vu(t) {
    var e = Ht();
    return mc(e, ht, t);
  }
  function mc(t, e, l) {
    var a = t.queue;
    if (a === null) throw Error(f(311));
    a.lastRenderedReducer = l;
    var n = t.baseQueue,
      u = a.pending;
    if (u !== null) {
      if (n !== null) {
        var c = n.next;
        (n.next = u.next), (u.next = c);
      }
      (e.baseQueue = n = u), (a.pending = null);
    }
    if (((u = t.baseState), n === null)) t.memoizedState = u;
    else {
      e = n.next;
      var o = (c = null),
        y = null,
        R = e,
        D = !1;
      do {
        var C = R.lane & -536870913;
        if (C !== R.lane ? (it & C) === C : (cl & C) === C) {
          var z = R.revertLane;
          if (z === 0)
            y !== null &&
              (y = y.next =
                {
                  lane: 0,
                  revertLane: 0,
                  action: R.action,
                  hasEagerState: R.hasEagerState,
                  eagerState: R.eagerState,
                  next: null,
                }),
              C === oa && (D = !0);
          else if ((cl & z) === z) {
            (R = R.next), z === oa && (D = !0);
            continue;
          } else
            (C = {
              lane: 0,
              revertLane: R.revertLane,
              action: R.action,
              hasEagerState: R.hasEagerState,
              eagerState: R.eagerState,
              next: null,
            }),
              y === null ? ((o = y = C), (c = u)) : (y = y.next = C),
              (lt.lanes |= z),
              (ml |= z);
          (C = R.action),
            jl && l(u, C),
            (u = R.hasEagerState ? R.eagerState : l(u, C));
        } else
          (z = {
            lane: C,
            revertLane: R.revertLane,
            action: R.action,
            hasEagerState: R.hasEagerState,
            eagerState: R.eagerState,
            next: null,
          }),
            y === null ? ((o = y = z), (c = u)) : (y = y.next = z),
            (lt.lanes |= C),
            (ml |= C);
        R = R.next;
      } while (R !== null && R !== e);
      if (
        (y === null ? (c = u) : (y.next = o),
        !ie(u, t.memoizedState) && ((Bt = !0), D && ((l = sa), l !== null)))
      )
        throw l;
      (t.memoizedState = u),
        (t.baseState = c),
        (t.baseQueue = y),
        (a.lastRenderedState = u);
    }
    return n === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function yc(t) {
    var e = Ht(),
      l = e.queue;
    if (l === null) throw Error(f(311));
    l.lastRenderedReducer = t;
    var a = l.dispatch,
      n = l.pending,
      u = e.memoizedState;
    if (n !== null) {
      l.pending = null;
      var c = (n = n.next);
      do (u = t(u, c.action)), (c = c.next);
      while (c !== n);
      ie(u, e.memoizedState) || (Bt = !0),
        (e.memoizedState = u),
        e.baseQueue === null && (e.baseState = u),
        (l.lastRenderedState = u);
    }
    return [u, a];
  }
  function co(t, e, l) {
    var a = lt,
      n = Ht(),
      u = ot;
    if (u) {
      if (l === void 0) throw Error(f(407));
      l = l();
    } else l = e();
    var c = !ie((ht || n).memoizedState, l);
    c && ((n.memoizedState = l), (Bt = !0)), (n = n.queue);
    var o = oo.bind(null, a, n, t);
    if (
      (cn(2048, 8, o, [t]),
      n.getSnapshot !== e || c || (Nt !== null && Nt.memoizedState.tag & 1))
    ) {
      if (
        ((a.flags |= 2048),
        ya(9, pu(), ro.bind(null, a, n, l, e), null),
        gt === null)
      )
        throw Error(f(349));
      u || (cl & 124) !== 0 || fo(a, e, l);
    }
    return l;
  }
  function fo(t, e, l) {
    (t.flags |= 16384),
      (t = { getSnapshot: e, value: l }),
      (e = lt.updateQueue),
      e === null
        ? ((e = dc()), (lt.updateQueue = e), (e.stores = [t]))
        : ((l = e.stores), l === null ? (e.stores = [t]) : l.push(t));
  }
  function ro(t, e, l, a) {
    (e.value = l), (e.getSnapshot = a), so(e) && ho(t);
  }
  function oo(t, e, l) {
    return l(function () {
      so(e) && ho(t);
    });
  }
  function so(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !ie(t, l);
    } catch {
      return !0;
    }
  }
  function ho(t) {
    var e = ia(t, 2);
    e !== null && de(e, t, 2);
  }
  function vc(t) {
    var e = te();
    if (typeof t == "function") {
      var l = t;
      if (((t = l()), jl)) {
        tl(!0);
        try {
          l();
        } finally {
          tl(!1);
        }
      }
    }
    return (
      (e.memoizedState = e.baseState = t),
      (e.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Xe,
        lastRenderedState: t,
      }),
      e
    );
  }
  function mo(t, e, l, a) {
    return (t.baseState = l), mc(t, ht, typeof a == "function" ? a : Xe);
  }
  function Gm(t, e, l, a, n) {
    if (Su(t)) throw Error(f(485));
    if (((t = e.action), t !== null)) {
      var u = {
        payload: n,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (c) {
          u.listeners.push(c);
        },
      };
      O.T !== null ? l(!0) : (u.isTransition = !1),
        a(u),
        (l = e.pending),
        l === null
          ? ((u.next = e.pending = u), yo(e, u))
          : ((u.next = l.next), (e.pending = l.next = u));
    }
  }
  function yo(t, e) {
    var l = e.action,
      a = e.payload,
      n = t.state;
    if (e.isTransition) {
      var u = O.T,
        c = {};
      O.T = c;
      try {
        var o = l(n, a),
          y = O.S;
        y !== null && y(c, o), vo(t, e, o);
      } catch (R) {
        pc(t, e, R);
      } finally {
        O.T = u;
      }
    } else
      try {
        (u = l(n, a)), vo(t, e, u);
      } catch (R) {
        pc(t, e, R);
      }
  }
  function vo(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function"
      ? l.then(
          function (a) {
            po(t, e, a);
          },
          function (a) {
            return pc(t, e, a);
          }
        )
      : po(t, e, l);
  }
  function po(t, e, l) {
    (e.status = "fulfilled"),
      (e.value = l),
      go(e),
      (t.state = l),
      (e = t.pending),
      e !== null &&
        ((l = e.next),
        l === e ? (t.pending = null) : ((l = l.next), (e.next = l), yo(t, l)));
  }
  function pc(t, e, l) {
    var a = t.pending;
    if (((t.pending = null), a !== null)) {
      a = a.next;
      do (e.status = "rejected"), (e.reason = l), go(e), (e = e.next);
      while (e !== a);
    }
    t.action = null;
  }
  function go(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function So(t, e) {
    return e;
  }
  function bo(t, e) {
    if (ot) {
      var l = gt.formState;
      if (l !== null) {
        t: {
          var a = lt;
          if (ot) {
            if (Mt) {
              e: {
                for (var n = Mt, u = Oe; n.nodeType !== 8; ) {
                  if (!u) {
                    n = null;
                    break e;
                  }
                  if (((n = ze(n.nextSibling)), n === null)) {
                    n = null;
                    break e;
                  }
                }
                (u = n.data), (n = u === "F!" || u === "F" ? n : null);
              }
              if (n) {
                (Mt = ze(n.nextSibling)), (a = n.data === "F!");
                break t;
              }
            }
            wl(a);
          }
          a = !1;
        }
        a && (e = l[0]);
      }
    }
    return (
      (l = te()),
      (l.memoizedState = l.baseState = e),
      (a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: So,
        lastRenderedState: e,
      }),
      (l.queue = a),
      (l = jo.bind(null, lt, a)),
      (a.dispatch = l),
      (a = vc(!1)),
      (u = Tc.bind(null, lt, !1, a.queue)),
      (a = te()),
      (n = { state: e, dispatch: null, action: t, pending: null }),
      (a.queue = n),
      (l = Gm.bind(null, lt, n, u, l)),
      (n.dispatch = l),
      (a.memoizedState = t),
      [e, l, !1]
    );
  }
  function Eo(t) {
    var e = Ht();
    return To(e, ht, t);
  }
  function To(t, e, l) {
    if (
      ((e = mc(t, e, So)[0]),
      (t = vu(Xe)[0]),
      typeof e == "object" && e !== null && typeof e.then == "function")
    )
      try {
        var a = un(e);
      } catch (c) {
        throw c === Fa ? ou : c;
      }
    else a = e;
    e = Ht();
    var n = e.queue,
      u = n.dispatch;
    return (
      l !== e.memoizedState &&
        ((lt.flags |= 2048), ya(9, pu(), Xm.bind(null, n, l), null)),
      [a, u, t]
    );
  }
  function Xm(t, e) {
    t.action = e;
  }
  function Ao(t) {
    var e = Ht(),
      l = ht;
    if (l !== null) return To(e, l, t);
    Ht(), (e = e.memoizedState), (l = Ht());
    var a = l.queue.dispatch;
    return (l.memoizedState = t), [e, a, !1];
  }
  function ya(t, e, l, a) {
    return (
      (t = { tag: t, create: l, deps: a, inst: e, next: null }),
      (e = lt.updateQueue),
      e === null && ((e = dc()), (lt.updateQueue = e)),
      (l = e.lastEffect),
      l === null
        ? (e.lastEffect = t.next = t)
        : ((a = l.next), (l.next = t), (t.next = a), (e.lastEffect = t)),
      t
    );
  }
  function pu() {
    return { destroy: void 0, resource: void 0 };
  }
  function Ro() {
    return Ht().memoizedState;
  }
  function gu(t, e, l, a) {
    var n = te();
    (a = a === void 0 ? null : a),
      (lt.flags |= t),
      (n.memoizedState = ya(1 | e, pu(), l, a));
  }
  function cn(t, e, l, a) {
    var n = Ht();
    a = a === void 0 ? null : a;
    var u = n.memoizedState.inst;
    ht !== null && a !== null && cc(a, ht.memoizedState.deps)
      ? (n.memoizedState = ya(e, u, l, a))
      : ((lt.flags |= t), (n.memoizedState = ya(1 | e, u, l, a)));
  }
  function zo(t, e) {
    gu(8390656, 8, t, e);
  }
  function Mo(t, e) {
    cn(2048, 8, t, e);
  }
  function Do(t, e) {
    return cn(4, 2, t, e);
  }
  function Oo(t, e) {
    return cn(4, 4, t, e);
  }
  function _o(t, e) {
    if (typeof e == "function") {
      t = t();
      var l = e(t);
      return function () {
        typeof l == "function" ? l() : e(null);
      };
    }
    if (e != null)
      return (
        (t = t()),
        (e.current = t),
        function () {
          e.current = null;
        }
      );
  }
  function xo(t, e, l) {
    (l = l != null ? l.concat([t]) : null), cn(4, 4, _o.bind(null, e, t), l);
  }
  function gc() {}
  function Uo(t, e) {
    var l = Ht();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    return e !== null && cc(e, a[1]) ? a[0] : ((l.memoizedState = [t, e]), t);
  }
  function No(t, e) {
    var l = Ht();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    if (e !== null && cc(e, a[1])) return a[0];
    if (((a = t()), jl)) {
      tl(!0);
      try {
        t();
      } finally {
        tl(!1);
      }
    }
    return (l.memoizedState = [a, e]), a;
  }
  function Sc(t, e, l) {
    return l === void 0 || (cl & 1073741824) !== 0
      ? (t.memoizedState = e)
      : ((t.memoizedState = l), (t = ws()), (lt.lanes |= t), (ml |= t), l);
  }
  function Ho(t, e, l, a) {
    return ie(l, e)
      ? l
      : da.current !== null
      ? ((t = Sc(t, l, a)), ie(t, e) || (Bt = !0), t)
      : (cl & 42) === 0
      ? ((Bt = !0), (t.memoizedState = l))
      : ((t = ws()), (lt.lanes |= t), (ml |= t), e);
  }
  function Co(t, e, l, a, n) {
    var u = j.p;
    j.p = u !== 0 && 8 > u ? u : 8;
    var c = O.T,
      o = {};
    (O.T = o), Tc(t, !1, e, l);
    try {
      var y = n(),
        R = O.S;
      if (
        (R !== null && R(o, y),
        y !== null && typeof y == "object" && typeof y.then == "function")
      ) {
        var D = Ym(y, a);
        fn(t, e, D, se(t));
      } else fn(t, e, a, se(t));
    } catch (C) {
      fn(t, e, { then: function () {}, status: "rejected", reason: C }, se());
    } finally {
      (j.p = u), (O.T = c);
    }
  }
  function Qm() {}
  function bc(t, e, l, a) {
    if (t.tag !== 5) throw Error(f(476));
    var n = wo(t).queue;
    Co(
      t,
      n,
      e,
      $,
      l === null
        ? Qm
        : function () {
            return qo(t), l(a);
          }
    );
  }
  function wo(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: $,
      baseState: $,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Xe,
        lastRenderedState: $,
      },
      next: null,
    };
    var l = {};
    return (
      (e.next = {
        memoizedState: l,
        baseState: l,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Xe,
          lastRenderedState: l,
        },
        next: null,
      }),
      (t.memoizedState = e),
      (t = t.alternate),
      t !== null && (t.memoizedState = e),
      e
    );
  }
  function qo(t) {
    var e = wo(t).next.queue;
    fn(t, e, {}, se());
  }
  function Ec() {
    return kt(Mn);
  }
  function Bo() {
    return Ht().memoizedState;
  }
  function Yo() {
    return Ht().memoizedState;
  }
  function Zm(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = se();
          t = ul(l);
          var a = il(e, t, l);
          a !== null && (de(a, e, l), en(a, e, l)),
            (e = { cache: Ii() }),
            (t.payload = e);
          return;
      }
      e = e.return;
    }
  }
  function Vm(t, e, l) {
    var a = se();
    (l = {
      lane: a,
      revertLane: 0,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      Su(t)
        ? Lo(e, l)
        : ((l = Gi(t, e, l, a)), l !== null && (de(l, t, a), Go(l, e, a)));
  }
  function jo(t, e, l) {
    var a = se();
    fn(t, e, l, a);
  }
  function fn(t, e, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (Su(t)) Lo(e, n);
    else {
      var u = t.alternate;
      if (
        t.lanes === 0 &&
        (u === null || u.lanes === 0) &&
        ((u = e.lastRenderedReducer), u !== null)
      )
        try {
          var c = e.lastRenderedState,
            o = u(c, l);
          if (((n.hasEagerState = !0), (n.eagerState = o), ie(o, c)))
            return lu(t, e, n, 0), gt === null && eu(), !1;
        } catch {
        } finally {
        }
      if (((l = Gi(t, e, n, a)), l !== null))
        return de(l, t, a), Go(l, e, a), !0;
    }
    return !1;
  }
  function Tc(t, e, l, a) {
    if (
      ((a = {
        lane: 2,
        revertLane: tf(),
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      Su(t))
    ) {
      if (e) throw Error(f(479));
    } else (e = Gi(t, l, a, 2)), e !== null && de(e, t, 2);
  }
  function Su(t) {
    var e = t.alternate;
    return t === lt || (e !== null && e === lt);
  }
  function Lo(t, e) {
    ha = hu = !0;
    var l = t.pending;
    l === null ? (e.next = e) : ((e.next = l.next), (l.next = e)),
      (t.pending = e);
  }
  function Go(t, e, l) {
    if ((l & 4194048) !== 0) {
      var a = e.lanes;
      (a &= t.pendingLanes), (l |= a), (e.lanes = l), kf(t, l);
    }
  }
  var bu = {
      readContext: kt,
      use: yu,
      useCallback: _t,
      useContext: _t,
      useEffect: _t,
      useImperativeHandle: _t,
      useLayoutEffect: _t,
      useInsertionEffect: _t,
      useMemo: _t,
      useReducer: _t,
      useRef: _t,
      useState: _t,
      useDebugValue: _t,
      useDeferredValue: _t,
      useTransition: _t,
      useSyncExternalStore: _t,
      useId: _t,
      useHostTransitionStatus: _t,
      useFormState: _t,
      useActionState: _t,
      useOptimistic: _t,
      useMemoCache: _t,
      useCacheRefresh: _t,
    },
    Xo = {
      readContext: kt,
      use: yu,
      useCallback: function (t, e) {
        return (te().memoizedState = [t, e === void 0 ? null : e]), t;
      },
      useContext: kt,
      useEffect: zo,
      useImperativeHandle: function (t, e, l) {
        (l = l != null ? l.concat([t]) : null),
          gu(4194308, 4, _o.bind(null, e, t), l);
      },
      useLayoutEffect: function (t, e) {
        return gu(4194308, 4, t, e);
      },
      useInsertionEffect: function (t, e) {
        gu(4, 2, t, e);
      },
      useMemo: function (t, e) {
        var l = te();
        e = e === void 0 ? null : e;
        var a = t();
        if (jl) {
          tl(!0);
          try {
            t();
          } finally {
            tl(!1);
          }
        }
        return (l.memoizedState = [a, e]), a;
      },
      useReducer: function (t, e, l) {
        var a = te();
        if (l !== void 0) {
          var n = l(e);
          if (jl) {
            tl(!0);
            try {
              l(e);
            } finally {
              tl(!1);
            }
          }
        } else n = e;
        return (
          (a.memoizedState = a.baseState = n),
          (t = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: t,
            lastRenderedState: n,
          }),
          (a.queue = t),
          (t = t.dispatch = Vm.bind(null, lt, t)),
          [a.memoizedState, t]
        );
      },
      useRef: function (t) {
        var e = te();
        return (t = { current: t }), (e.memoizedState = t);
      },
      useState: function (t) {
        t = vc(t);
        var e = t.queue,
          l = jo.bind(null, lt, e);
        return (e.dispatch = l), [t.memoizedState, l];
      },
      useDebugValue: gc,
      useDeferredValue: function (t, e) {
        var l = te();
        return Sc(l, t, e);
      },
      useTransition: function () {
        var t = vc(!1);
        return (
          (t = Co.bind(null, lt, t.queue, !0, !1)),
          (te().memoizedState = t),
          [!1, t]
        );
      },
      useSyncExternalStore: function (t, e, l) {
        var a = lt,
          n = te();
        if (ot) {
          if (l === void 0) throw Error(f(407));
          l = l();
        } else {
          if (((l = e()), gt === null)) throw Error(f(349));
          (it & 124) !== 0 || fo(a, e, l);
        }
        n.memoizedState = l;
        var u = { value: l, getSnapshot: e };
        return (
          (n.queue = u),
          zo(oo.bind(null, a, u, t), [t]),
          (a.flags |= 2048),
          ya(9, pu(), ro.bind(null, a, u, l, e), null),
          l
        );
      },
      useId: function () {
        var t = te(),
          e = gt.identifierPrefix;
        if (ot) {
          var l = je,
            a = Ye;
          (l = (a & ~(1 << (32 - ue(a) - 1))).toString(32) + l),
            (e = "«" + e + "R" + l),
            (l = mu++),
            0 < l && (e += "H" + l.toString(32)),
            (e += "»");
        } else (l = jm++), (e = "«" + e + "r" + l.toString(32) + "»");
        return (t.memoizedState = e);
      },
      useHostTransitionStatus: Ec,
      useFormState: bo,
      useActionState: bo,
      useOptimistic: function (t) {
        var e = te();
        e.memoizedState = e.baseState = t;
        var l = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null,
        };
        return (
          (e.queue = l),
          (e = Tc.bind(null, lt, !0, l)),
          (l.dispatch = e),
          [t, e]
        );
      },
      useMemoCache: hc,
      useCacheRefresh: function () {
        return (te().memoizedState = Zm.bind(null, lt));
      },
    },
    Qo = {
      readContext: kt,
      use: yu,
      useCallback: Uo,
      useContext: kt,
      useEffect: Mo,
      useImperativeHandle: xo,
      useInsertionEffect: Do,
      useLayoutEffect: Oo,
      useMemo: No,
      useReducer: vu,
      useRef: Ro,
      useState: function () {
        return vu(Xe);
      },
      useDebugValue: gc,
      useDeferredValue: function (t, e) {
        var l = Ht();
        return Ho(l, ht.memoizedState, t, e);
      },
      useTransition: function () {
        var t = vu(Xe)[0],
          e = Ht().memoizedState;
        return [typeof t == "boolean" ? t : un(t), e];
      },
      useSyncExternalStore: co,
      useId: Bo,
      useHostTransitionStatus: Ec,
      useFormState: Eo,
      useActionState: Eo,
      useOptimistic: function (t, e) {
        var l = Ht();
        return mo(l, ht, t, e);
      },
      useMemoCache: hc,
      useCacheRefresh: Yo,
    },
    Km = {
      readContext: kt,
      use: yu,
      useCallback: Uo,
      useContext: kt,
      useEffect: Mo,
      useImperativeHandle: xo,
      useInsertionEffect: Do,
      useLayoutEffect: Oo,
      useMemo: No,
      useReducer: yc,
      useRef: Ro,
      useState: function () {
        return yc(Xe);
      },
      useDebugValue: gc,
      useDeferredValue: function (t, e) {
        var l = Ht();
        return ht === null ? Sc(l, t, e) : Ho(l, ht.memoizedState, t, e);
      },
      useTransition: function () {
        var t = yc(Xe)[0],
          e = Ht().memoizedState;
        return [typeof t == "boolean" ? t : un(t), e];
      },
      useSyncExternalStore: co,
      useId: Bo,
      useHostTransitionStatus: Ec,
      useFormState: Ao,
      useActionState: Ao,
      useOptimistic: function (t, e) {
        var l = Ht();
        return ht !== null
          ? mo(l, ht, t, e)
          : ((l.baseState = t), [t, l.queue.dispatch]);
      },
      useMemoCache: hc,
      useCacheRefresh: Yo,
    },
    va = null,
    rn = 0;
  function Eu(t) {
    var e = rn;
    return (rn += 1), va === null && (va = []), Fr(va, t, e);
  }
  function on(t, e) {
    (e = e.props.ref), (t.ref = e !== void 0 ? e : null);
  }
  function Tu(t, e) {
    throw e.$$typeof === N
      ? Error(f(525))
      : ((t = Object.prototype.toString.call(e)),
        Error(
          f(
            31,
            t === "[object Object]"
              ? "object with keys {" + Object.keys(e).join(", ") + "}"
              : t
          )
        ));
  }
  function Zo(t) {
    var e = t._init;
    return e(t._payload);
  }
  function Vo(t) {
    function e(b, g) {
      if (t) {
        var E = b.deletions;
        E === null ? ((b.deletions = [g]), (b.flags |= 16)) : E.push(g);
      }
    }
    function l(b, g) {
      if (!t) return null;
      for (; g !== null; ) e(b, g), (g = g.sibling);
      return null;
    }
    function a(b) {
      for (var g = new Map(); b !== null; )
        b.key !== null ? g.set(b.key, b) : g.set(b.index, b), (b = b.sibling);
      return g;
    }
    function n(b, g) {
      return (b = Be(b, g)), (b.index = 0), (b.sibling = null), b;
    }
    function u(b, g, E) {
      return (
        (b.index = E),
        t
          ? ((E = b.alternate),
            E !== null
              ? ((E = E.index), E < g ? ((b.flags |= 67108866), g) : E)
              : ((b.flags |= 67108866), g))
          : ((b.flags |= 1048576), g)
      );
    }
    function c(b) {
      return t && b.alternate === null && (b.flags |= 67108866), b;
    }
    function o(b, g, E, _) {
      return g === null || g.tag !== 6
        ? ((g = Qi(E, b.mode, _)), (g.return = b), g)
        : ((g = n(g, E)), (g.return = b), g);
    }
    function y(b, g, E, _) {
      var Q = E.type;
      return Q === H
        ? D(b, g, E.props.children, _, E.key)
        : g !== null &&
          (g.elementType === Q ||
            (typeof Q == "object" &&
              Q !== null &&
              Q.$$typeof === Ot &&
              Zo(Q) === g.type))
        ? ((g = n(g, E.props)), on(g, E), (g.return = b), g)
        : ((g = nu(E.type, E.key, E.props, null, b.mode, _)),
          on(g, E),
          (g.return = b),
          g);
    }
    function R(b, g, E, _) {
      return g === null ||
        g.tag !== 4 ||
        g.stateNode.containerInfo !== E.containerInfo ||
        g.stateNode.implementation !== E.implementation
        ? ((g = Zi(E, b.mode, _)), (g.return = b), g)
        : ((g = n(g, E.children || [])), (g.return = b), g);
    }
    function D(b, g, E, _, Q) {
      return g === null || g.tag !== 7
        ? ((g = Ul(E, b.mode, _, Q)), (g.return = b), g)
        : ((g = n(g, E)), (g.return = b), g);
    }
    function C(b, g, E) {
      if (
        (typeof g == "string" && g !== "") ||
        typeof g == "number" ||
        typeof g == "bigint"
      )
        return (g = Qi("" + g, b.mode, E)), (g.return = b), g;
      if (typeof g == "object" && g !== null) {
        switch (g.$$typeof) {
          case U:
            return (
              (E = nu(g.type, g.key, g.props, null, b.mode, E)),
              on(E, g),
              (E.return = b),
              E
            );
          case q:
            return (g = Zi(g, b.mode, E)), (g.return = b), g;
          case Ot:
            var _ = g._init;
            return (g = _(g._payload)), C(b, g, E);
        }
        if (Kt(g) || Vt(g))
          return (g = Ul(g, b.mode, E, null)), (g.return = b), g;
        if (typeof g.then == "function") return C(b, Eu(g), E);
        if (g.$$typeof === G) return C(b, fu(b, g), E);
        Tu(b, g);
      }
      return null;
    }
    function z(b, g, E, _) {
      var Q = g !== null ? g.key : null;
      if (
        (typeof E == "string" && E !== "") ||
        typeof E == "number" ||
        typeof E == "bigint"
      )
        return Q !== null ? null : o(b, g, "" + E, _);
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case U:
            return E.key === Q ? y(b, g, E, _) : null;
          case q:
            return E.key === Q ? R(b, g, E, _) : null;
          case Ot:
            return (Q = E._init), (E = Q(E._payload)), z(b, g, E, _);
        }
        if (Kt(E) || Vt(E)) return Q !== null ? null : D(b, g, E, _, null);
        if (typeof E.then == "function") return z(b, g, Eu(E), _);
        if (E.$$typeof === G) return z(b, g, fu(b, E), _);
        Tu(b, E);
      }
      return null;
    }
    function M(b, g, E, _, Q) {
      if (
        (typeof _ == "string" && _ !== "") ||
        typeof _ == "number" ||
        typeof _ == "bigint"
      )
        return (b = b.get(E) || null), o(g, b, "" + _, Q);
      if (typeof _ == "object" && _ !== null) {
        switch (_.$$typeof) {
          case U:
            return (
              (b = b.get(_.key === null ? E : _.key) || null), y(g, b, _, Q)
            );
          case q:
            return (
              (b = b.get(_.key === null ? E : _.key) || null), R(g, b, _, Q)
            );
          case Ot:
            var at = _._init;
            return (_ = at(_._payload)), M(b, g, E, _, Q);
        }
        if (Kt(_) || Vt(_)) return (b = b.get(E) || null), D(g, b, _, Q, null);
        if (typeof _.then == "function") return M(b, g, E, Eu(_), Q);
        if (_.$$typeof === G) return M(b, g, E, fu(g, _), Q);
        Tu(g, _);
      }
      return null;
    }
    function W(b, g, E, _) {
      for (
        var Q = null, at = null, V = g, k = (g = 0), jt = null;
        V !== null && k < E.length;
        k++
      ) {
        V.index > k ? ((jt = V), (V = null)) : (jt = V.sibling);
        var rt = z(b, V, E[k], _);
        if (rt === null) {
          V === null && (V = jt);
          break;
        }
        t && V && rt.alternate === null && e(b, V),
          (g = u(rt, g, k)),
          at === null ? (Q = rt) : (at.sibling = rt),
          (at = rt),
          (V = jt);
      }
      if (k === E.length) return l(b, V), ot && Hl(b, k), Q;
      if (V === null) {
        for (; k < E.length; k++)
          (V = C(b, E[k], _)),
            V !== null &&
              ((g = u(V, g, k)),
              at === null ? (Q = V) : (at.sibling = V),
              (at = V));
        return ot && Hl(b, k), Q;
      }
      for (V = a(V); k < E.length; k++)
        (jt = M(V, b, k, E[k], _)),
          jt !== null &&
            (t &&
              jt.alternate !== null &&
              V.delete(jt.key === null ? k : jt.key),
            (g = u(jt, g, k)),
            at === null ? (Q = jt) : (at.sibling = jt),
            (at = jt));
      return (
        t &&
          V.forEach(function (Al) {
            return e(b, Al);
          }),
        ot && Hl(b, k),
        Q
      );
    }
    function J(b, g, E, _) {
      if (E == null) throw Error(f(151));
      for (
        var Q = null, at = null, V = g, k = (g = 0), jt = null, rt = E.next();
        V !== null && !rt.done;
        k++, rt = E.next()
      ) {
        V.index > k ? ((jt = V), (V = null)) : (jt = V.sibling);
        var Al = z(b, V, rt.value, _);
        if (Al === null) {
          V === null && (V = jt);
          break;
        }
        t && V && Al.alternate === null && e(b, V),
          (g = u(Al, g, k)),
          at === null ? (Q = Al) : (at.sibling = Al),
          (at = Al),
          (V = jt);
      }
      if (rt.done) return l(b, V), ot && Hl(b, k), Q;
      if (V === null) {
        for (; !rt.done; k++, rt = E.next())
          (rt = C(b, rt.value, _)),
            rt !== null &&
              ((g = u(rt, g, k)),
              at === null ? (Q = rt) : (at.sibling = rt),
              (at = rt));
        return ot && Hl(b, k), Q;
      }
      for (V = a(V); !rt.done; k++, rt = E.next())
        (rt = M(V, b, k, rt.value, _)),
          rt !== null &&
            (t &&
              rt.alternate !== null &&
              V.delete(rt.key === null ? k : rt.key),
            (g = u(rt, g, k)),
            at === null ? (Q = rt) : (at.sibling = rt),
            (at = rt));
      return (
        t &&
          V.forEach(function (J0) {
            return e(b, J0);
          }),
        ot && Hl(b, k),
        Q
      );
    }
    function yt(b, g, E, _) {
      if (
        (typeof E == "object" &&
          E !== null &&
          E.type === H &&
          E.key === null &&
          (E = E.props.children),
        typeof E == "object" && E !== null)
      ) {
        switch (E.$$typeof) {
          case U:
            t: {
              for (var Q = E.key; g !== null; ) {
                if (g.key === Q) {
                  if (((Q = E.type), Q === H)) {
                    if (g.tag === 7) {
                      l(b, g.sibling),
                        (_ = n(g, E.props.children)),
                        (_.return = b),
                        (b = _);
                      break t;
                    }
                  } else if (
                    g.elementType === Q ||
                    (typeof Q == "object" &&
                      Q !== null &&
                      Q.$$typeof === Ot &&
                      Zo(Q) === g.type)
                  ) {
                    l(b, g.sibling),
                      (_ = n(g, E.props)),
                      on(_, E),
                      (_.return = b),
                      (b = _);
                    break t;
                  }
                  l(b, g);
                  break;
                } else e(b, g);
                g = g.sibling;
              }
              E.type === H
                ? ((_ = Ul(E.props.children, b.mode, _, E.key)),
                  (_.return = b),
                  (b = _))
                : ((_ = nu(E.type, E.key, E.props, null, b.mode, _)),
                  on(_, E),
                  (_.return = b),
                  (b = _));
            }
            return c(b);
          case q:
            t: {
              for (Q = E.key; g !== null; ) {
                if (g.key === Q)
                  if (
                    g.tag === 4 &&
                    g.stateNode.containerInfo === E.containerInfo &&
                    g.stateNode.implementation === E.implementation
                  ) {
                    l(b, g.sibling),
                      (_ = n(g, E.children || [])),
                      (_.return = b),
                      (b = _);
                    break t;
                  } else {
                    l(b, g);
                    break;
                  }
                else e(b, g);
                g = g.sibling;
              }
              (_ = Zi(E, b.mode, _)), (_.return = b), (b = _);
            }
            return c(b);
          case Ot:
            return (Q = E._init), (E = Q(E._payload)), yt(b, g, E, _);
        }
        if (Kt(E)) return W(b, g, E, _);
        if (Vt(E)) {
          if (((Q = Vt(E)), typeof Q != "function")) throw Error(f(150));
          return (E = Q.call(E)), J(b, g, E, _);
        }
        if (typeof E.then == "function") return yt(b, g, Eu(E), _);
        if (E.$$typeof === G) return yt(b, g, fu(b, E), _);
        Tu(b, E);
      }
      return (typeof E == "string" && E !== "") ||
        typeof E == "number" ||
        typeof E == "bigint"
        ? ((E = "" + E),
          g !== null && g.tag === 6
            ? (l(b, g.sibling), (_ = n(g, E)), (_.return = b), (b = _))
            : (l(b, g), (_ = Qi(E, b.mode, _)), (_.return = b), (b = _)),
          c(b))
        : l(b, g);
    }
    return function (b, g, E, _) {
      try {
        rn = 0;
        var Q = yt(b, g, E, _);
        return (va = null), Q;
      } catch (V) {
        if (V === Fa || V === ou) throw V;
        var at = ce(29, V, null, b.mode);
        return (at.lanes = _), (at.return = b), at;
      } finally {
      }
    };
  }
  var pa = Vo(!0),
    Ko = Vo(!1),
    be = w(null),
    _e = null;
  function fl(t) {
    var e = t.alternate;
    Y(wt, wt.current & 1),
      Y(be, t),
      _e === null &&
        (e === null || da.current !== null || e.memoizedState !== null) &&
        (_e = t);
  }
  function Jo(t) {
    if (t.tag === 22) {
      if ((Y(wt, wt.current), Y(be, t), _e === null)) {
        var e = t.alternate;
        e !== null && e.memoizedState !== null && (_e = t);
      }
    } else rl();
  }
  function rl() {
    Y(wt, wt.current), Y(be, be.current);
  }
  function Qe(t) {
    X(be), _e === t && (_e = null), X(wt);
  }
  var wt = w(0);
  function Au(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (
          l !== null &&
          ((l = l.dehydrated), l === null || l.data === "$?" || hf(l))
        )
          return e;
      } else if (e.tag === 19 && e.memoizedProps.revealOrder !== void 0) {
        if ((e.flags & 128) !== 0) return e;
      } else if (e.child !== null) {
        (e.child.return = e), (e = e.child);
        continue;
      }
      if (e === t) break;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) return null;
        e = e.return;
      }
      (e.sibling.return = e.return), (e = e.sibling);
    }
    return null;
  }
  function Ac(t, e, l, a) {
    (e = t.memoizedState),
      (l = l(a, e)),
      (l = l == null ? e : A({}, e, l)),
      (t.memoizedState = l),
      t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var Rc = {
    enqueueSetState: function (t, e, l) {
      t = t._reactInternals;
      var a = se(),
        n = ul(a);
      (n.payload = e),
        l != null && (n.callback = l),
        (e = il(t, n, a)),
        e !== null && (de(e, t, a), en(e, t, a));
    },
    enqueueReplaceState: function (t, e, l) {
      t = t._reactInternals;
      var a = se(),
        n = ul(a);
      (n.tag = 1),
        (n.payload = e),
        l != null && (n.callback = l),
        (e = il(t, n, a)),
        e !== null && (de(e, t, a), en(e, t, a));
    },
    enqueueForceUpdate: function (t, e) {
      t = t._reactInternals;
      var l = se(),
        a = ul(l);
      (a.tag = 2),
        e != null && (a.callback = e),
        (e = il(t, a, l)),
        e !== null && (de(e, t, l), en(e, t, l));
    },
  };
  function ko(t, e, l, a, n, u, c) {
    return (
      (t = t.stateNode),
      typeof t.shouldComponentUpdate == "function"
        ? t.shouldComponentUpdate(a, u, c)
        : e.prototype && e.prototype.isPureReactComponent
        ? !Va(l, a) || !Va(n, u)
        : !0
    );
  }
  function $o(t, e, l, a) {
    (t = e.state),
      typeof e.componentWillReceiveProps == "function" &&
        e.componentWillReceiveProps(l, a),
      typeof e.UNSAFE_componentWillReceiveProps == "function" &&
        e.UNSAFE_componentWillReceiveProps(l, a),
      e.state !== t && Rc.enqueueReplaceState(e, e.state, null);
  }
  function Ll(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var a in e) a !== "ref" && (l[a] = e[a]);
    }
    if ((t = t.defaultProps)) {
      l === e && (l = A({}, l));
      for (var n in t) l[n] === void 0 && (l[n] = t[n]);
    }
    return l;
  }
  var Ru =
    typeof reportError == "function"
      ? reportError
      : function (t) {
          if (
            typeof window == "object" &&
            typeof window.ErrorEvent == "function"
          ) {
            var e = new window.ErrorEvent("error", {
              bubbles: !0,
              cancelable: !0,
              message:
                typeof t == "object" &&
                t !== null &&
                typeof t.message == "string"
                  ? String(t.message)
                  : String(t),
              error: t,
            });
            if (!window.dispatchEvent(e)) return;
          } else if (
            typeof process == "object" &&
            typeof process.emit == "function"
          ) {
            process.emit("uncaughtException", t);
            return;
          }
          console.error(t);
        };
  function Wo(t) {
    Ru(t);
  }
  function Io(t) {
    console.error(t);
  }
  function Po(t) {
    Ru(t);
  }
  function zu(t, e) {
    try {
      var l = t.onUncaughtError;
      l(e.value, { componentStack: e.stack });
    } catch (a) {
      setTimeout(function () {
        throw a;
      });
    }
  }
  function Fo(t, e, l) {
    try {
      var a = t.onCaughtError;
      a(l.value, {
        componentStack: l.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null,
      });
    } catch (n) {
      setTimeout(function () {
        throw n;
      });
    }
  }
  function zc(t, e, l) {
    return (
      (l = ul(l)),
      (l.tag = 3),
      (l.payload = { element: null }),
      (l.callback = function () {
        zu(t, e);
      }),
      l
    );
  }
  function ts(t) {
    return (t = ul(t)), (t.tag = 3), t;
  }
  function es(t, e, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var u = a.value;
      (t.payload = function () {
        return n(u);
      }),
        (t.callback = function () {
          Fo(e, l, a);
        });
    }
    var c = l.stateNode;
    c !== null &&
      typeof c.componentDidCatch == "function" &&
      (t.callback = function () {
        Fo(e, l, a),
          typeof n != "function" &&
            (yl === null ? (yl = new Set([this])) : yl.add(this));
        var o = a.stack;
        this.componentDidCatch(a.value, {
          componentStack: o !== null ? o : "",
        });
      });
  }
  function Jm(t, e, l, a, n) {
    if (
      ((l.flags |= 32768),
      a !== null && typeof a == "object" && typeof a.then == "function")
    ) {
      if (
        ((e = l.alternate),
        e !== null && Wa(e, l, n, !0),
        (l = be.current),
        l !== null)
      ) {
        switch (l.tag) {
          case 13:
            return (
              _e === null ? $c() : l.alternate === null && Dt === 0 && (Dt = 3),
              (l.flags &= -257),
              (l.flags |= 65536),
              (l.lanes = n),
              a === tc
                ? (l.flags |= 16384)
                : ((e = l.updateQueue),
                  e === null ? (l.updateQueue = new Set([a])) : e.add(a),
                  Ic(t, a, n)),
              !1
            );
          case 22:
            return (
              (l.flags |= 65536),
              a === tc
                ? (l.flags |= 16384)
                : ((e = l.updateQueue),
                  e === null
                    ? ((e = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([a]),
                      }),
                      (l.updateQueue = e))
                    : ((l = e.retryQueue),
                      l === null ? (e.retryQueue = new Set([a])) : l.add(a)),
                  Ic(t, a, n)),
              !1
            );
        }
        throw Error(f(435, l.tag));
      }
      return Ic(t, a, n), $c(), !1;
    }
    if (ot)
      return (
        (e = be.current),
        e !== null
          ? ((e.flags & 65536) === 0 && (e.flags |= 256),
            (e.flags |= 65536),
            (e.lanes = n),
            a !== Ji && ((t = Error(f(422), { cause: a })), $a(ve(t, l))))
          : (a !== Ji && ((e = Error(f(423), { cause: a })), $a(ve(e, l))),
            (t = t.current.alternate),
            (t.flags |= 65536),
            (n &= -n),
            (t.lanes |= n),
            (a = ve(a, l)),
            (n = zc(t.stateNode, a, n)),
            ac(t, n),
            Dt !== 4 && (Dt = 2)),
        !1
      );
    var u = Error(f(520), { cause: a });
    if (
      ((u = ve(u, l)),
      pn === null ? (pn = [u]) : pn.push(u),
      Dt !== 4 && (Dt = 2),
      e === null)
    )
      return !0;
    (a = ve(a, l)), (l = e);
    do {
      switch (l.tag) {
        case 3:
          return (
            (l.flags |= 65536),
            (t = n & -n),
            (l.lanes |= t),
            (t = zc(l.stateNode, a, t)),
            ac(l, t),
            !1
          );
        case 1:
          if (
            ((e = l.type),
            (u = l.stateNode),
            (l.flags & 128) === 0 &&
              (typeof e.getDerivedStateFromError == "function" ||
                (u !== null &&
                  typeof u.componentDidCatch == "function" &&
                  (yl === null || !yl.has(u)))))
          )
            return (
              (l.flags |= 65536),
              (n &= -n),
              (l.lanes |= n),
              (n = ts(n)),
              es(n, t, l, a),
              ac(l, n),
              !1
            );
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var ls = Error(f(461)),
    Bt = !1;
  function Xt(t, e, l, a) {
    e.child = t === null ? Ko(e, null, l, a) : pa(e, t.child, l, a);
  }
  function as(t, e, l, a, n) {
    l = l.render;
    var u = e.ref;
    if ("ref" in a) {
      var c = {};
      for (var o in a) o !== "ref" && (c[o] = a[o]);
    } else c = a;
    return (
      Bl(e),
      (a = fc(t, e, l, c, u, n)),
      (o = rc()),
      t !== null && !Bt
        ? (oc(t, e, n), Ze(t, e, n))
        : (ot && o && Vi(e), (e.flags |= 1), Xt(t, e, a, n), e.child)
    );
  }
  function ns(t, e, l, a, n) {
    if (t === null) {
      var u = l.type;
      return typeof u == "function" &&
        !Xi(u) &&
        u.defaultProps === void 0 &&
        l.compare === null
        ? ((e.tag = 15), (e.type = u), us(t, e, u, a, n))
        : ((t = nu(l.type, null, a, e, e.mode, n)),
          (t.ref = e.ref),
          (t.return = e),
          (e.child = t));
    }
    if (((u = t.child), !Hc(t, n))) {
      var c = u.memoizedProps;
      if (
        ((l = l.compare), (l = l !== null ? l : Va), l(c, a) && t.ref === e.ref)
      )
        return Ze(t, e, n);
    }
    return (
      (e.flags |= 1),
      (t = Be(u, a)),
      (t.ref = e.ref),
      (t.return = e),
      (e.child = t)
    );
  }
  function us(t, e, l, a, n) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (Va(u, a) && t.ref === e.ref)
        if (((Bt = !1), (e.pendingProps = a = u), Hc(t, n)))
          (t.flags & 131072) !== 0 && (Bt = !0);
        else return (e.lanes = t.lanes), Ze(t, e, n);
    }
    return Mc(t, e, l, a, n);
  }
  function is(t, e, l) {
    var a = e.pendingProps,
      n = a.children,
      u = t !== null ? t.memoizedState : null;
    if (a.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (((a = u !== null ? u.baseLanes | l : l), t !== null)) {
          for (n = e.child = t.child, u = 0; n !== null; )
            (u = u | n.lanes | n.childLanes), (n = n.sibling);
          e.childLanes = u & ~a;
        } else (e.childLanes = 0), (e.child = null);
        return cs(t, e, a, l);
      }
      if ((l & 536870912) !== 0)
        (e.memoizedState = { baseLanes: 0, cachePool: null }),
          t !== null && ru(e, u !== null ? u.cachePool : null),
          u !== null ? no(e, u) : uc(),
          Jo(e);
      else
        return (
          (e.lanes = e.childLanes = 536870912),
          cs(t, e, u !== null ? u.baseLanes | l : l, l)
        );
    } else
      u !== null
        ? (ru(e, u.cachePool), no(e, u), rl(), (e.memoizedState = null))
        : (t !== null && ru(e, null), uc(), rl());
    return Xt(t, e, n, l), e.child;
  }
  function cs(t, e, l, a) {
    var n = Fi();
    return (
      (n = n === null ? null : { parent: Ct._currentValue, pool: n }),
      (e.memoizedState = { baseLanes: l, cachePool: n }),
      t !== null && ru(e, null),
      uc(),
      Jo(e),
      t !== null && Wa(t, e, a, !0),
      null
    );
  }
  function Mu(t, e) {
    var l = e.ref;
    if (l === null) t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object") throw Error(f(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function Mc(t, e, l, a, n) {
    return (
      Bl(e),
      (l = fc(t, e, l, a, void 0, n)),
      (a = rc()),
      t !== null && !Bt
        ? (oc(t, e, n), Ze(t, e, n))
        : (ot && a && Vi(e), (e.flags |= 1), Xt(t, e, l, n), e.child)
    );
  }
  function fs(t, e, l, a, n, u) {
    return (
      Bl(e),
      (e.updateQueue = null),
      (l = io(e, a, l, n)),
      uo(t),
      (a = rc()),
      t !== null && !Bt
        ? (oc(t, e, u), Ze(t, e, u))
        : (ot && a && Vi(e), (e.flags |= 1), Xt(t, e, l, u), e.child)
    );
  }
  function rs(t, e, l, a, n) {
    if ((Bl(e), e.stateNode === null)) {
      var u = ca,
        c = l.contextType;
      typeof c == "object" && c !== null && (u = kt(c)),
        (u = new l(a, u)),
        (e.memoizedState =
          u.state !== null && u.state !== void 0 ? u.state : null),
        (u.updater = Rc),
        (e.stateNode = u),
        (u._reactInternals = e),
        (u = e.stateNode),
        (u.props = a),
        (u.state = e.memoizedState),
        (u.refs = {}),
        ec(e),
        (c = l.contextType),
        (u.context = typeof c == "object" && c !== null ? kt(c) : ca),
        (u.state = e.memoizedState),
        (c = l.getDerivedStateFromProps),
        typeof c == "function" && (Ac(e, l, c, a), (u.state = e.memoizedState)),
        typeof l.getDerivedStateFromProps == "function" ||
          typeof u.getSnapshotBeforeUpdate == "function" ||
          (typeof u.UNSAFE_componentWillMount != "function" &&
            typeof u.componentWillMount != "function") ||
          ((c = u.state),
          typeof u.componentWillMount == "function" && u.componentWillMount(),
          typeof u.UNSAFE_componentWillMount == "function" &&
            u.UNSAFE_componentWillMount(),
          c !== u.state && Rc.enqueueReplaceState(u, u.state, null),
          an(e, a, u, n),
          ln(),
          (u.state = e.memoizedState)),
        typeof u.componentDidMount == "function" && (e.flags |= 4194308),
        (a = !0);
    } else if (t === null) {
      u = e.stateNode;
      var o = e.memoizedProps,
        y = Ll(l, o);
      u.props = y;
      var R = u.context,
        D = l.contextType;
      (c = ca), typeof D == "object" && D !== null && (c = kt(D));
      var C = l.getDerivedStateFromProps;
      (D =
        typeof C == "function" ||
        typeof u.getSnapshotBeforeUpdate == "function"),
        (o = e.pendingProps !== o),
        D ||
          (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
            typeof u.componentWillReceiveProps != "function") ||
          ((o || R !== c) && $o(e, u, a, c)),
        (nl = !1);
      var z = e.memoizedState;
      (u.state = z),
        an(e, a, u, n),
        ln(),
        (R = e.memoizedState),
        o || z !== R || nl
          ? (typeof C == "function" && (Ac(e, l, C, a), (R = e.memoizedState)),
            (y = nl || ko(e, l, y, a, z, R, c))
              ? (D ||
                  (typeof u.UNSAFE_componentWillMount != "function" &&
                    typeof u.componentWillMount != "function") ||
                  (typeof u.componentWillMount == "function" &&
                    u.componentWillMount(),
                  typeof u.UNSAFE_componentWillMount == "function" &&
                    u.UNSAFE_componentWillMount()),
                typeof u.componentDidMount == "function" &&
                  (e.flags |= 4194308))
              : (typeof u.componentDidMount == "function" &&
                  (e.flags |= 4194308),
                (e.memoizedProps = a),
                (e.memoizedState = R)),
            (u.props = a),
            (u.state = R),
            (u.context = c),
            (a = y))
          : (typeof u.componentDidMount == "function" && (e.flags |= 4194308),
            (a = !1));
    } else {
      (u = e.stateNode),
        lc(t, e),
        (c = e.memoizedProps),
        (D = Ll(l, c)),
        (u.props = D),
        (C = e.pendingProps),
        (z = u.context),
        (R = l.contextType),
        (y = ca),
        typeof R == "object" && R !== null && (y = kt(R)),
        (o = l.getDerivedStateFromProps),
        (R =
          typeof o == "function" ||
          typeof u.getSnapshotBeforeUpdate == "function") ||
          (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
            typeof u.componentWillReceiveProps != "function") ||
          ((c !== C || z !== y) && $o(e, u, a, y)),
        (nl = !1),
        (z = e.memoizedState),
        (u.state = z),
        an(e, a, u, n),
        ln();
      var M = e.memoizedState;
      c !== C ||
      z !== M ||
      nl ||
      (t !== null && t.dependencies !== null && cu(t.dependencies))
        ? (typeof o == "function" && (Ac(e, l, o, a), (M = e.memoizedState)),
          (D =
            nl ||
            ko(e, l, D, a, z, M, y) ||
            (t !== null && t.dependencies !== null && cu(t.dependencies)))
            ? (R ||
                (typeof u.UNSAFE_componentWillUpdate != "function" &&
                  typeof u.componentWillUpdate != "function") ||
                (typeof u.componentWillUpdate == "function" &&
                  u.componentWillUpdate(a, M, y),
                typeof u.UNSAFE_componentWillUpdate == "function" &&
                  u.UNSAFE_componentWillUpdate(a, M, y)),
              typeof u.componentDidUpdate == "function" && (e.flags |= 4),
              typeof u.getSnapshotBeforeUpdate == "function" &&
                (e.flags |= 1024))
            : (typeof u.componentDidUpdate != "function" ||
                (c === t.memoizedProps && z === t.memoizedState) ||
                (e.flags |= 4),
              typeof u.getSnapshotBeforeUpdate != "function" ||
                (c === t.memoizedProps && z === t.memoizedState) ||
                (e.flags |= 1024),
              (e.memoizedProps = a),
              (e.memoizedState = M)),
          (u.props = a),
          (u.state = M),
          (u.context = y),
          (a = D))
        : (typeof u.componentDidUpdate != "function" ||
            (c === t.memoizedProps && z === t.memoizedState) ||
            (e.flags |= 4),
          typeof u.getSnapshotBeforeUpdate != "function" ||
            (c === t.memoizedProps && z === t.memoizedState) ||
            (e.flags |= 1024),
          (a = !1));
    }
    return (
      (u = a),
      Mu(t, e),
      (a = (e.flags & 128) !== 0),
      u || a
        ? ((u = e.stateNode),
          (l =
            a && typeof l.getDerivedStateFromError != "function"
              ? null
              : u.render()),
          (e.flags |= 1),
          t !== null && a
            ? ((e.child = pa(e, t.child, null, n)),
              (e.child = pa(e, null, l, n)))
            : Xt(t, e, l, n),
          (e.memoizedState = u.state),
          (t = e.child))
        : (t = Ze(t, e, n)),
      t
    );
  }
  function os(t, e, l, a) {
    return ka(), (e.flags |= 256), Xt(t, e, l, a), e.child;
  }
  var Dc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function Oc(t) {
    return { baseLanes: t, cachePool: Wr() };
  }
  function _c(t, e, l) {
    return (t = t !== null ? t.childLanes & ~l : 0), e && (t |= Ee), t;
  }
  function ss(t, e, l) {
    var a = e.pendingProps,
      n = !1,
      u = (e.flags & 128) !== 0,
      c;
    if (
      ((c = u) ||
        (c =
          t !== null && t.memoizedState === null ? !1 : (wt.current & 2) !== 0),
      c && ((n = !0), (e.flags &= -129)),
      (c = (e.flags & 32) !== 0),
      (e.flags &= -33),
      t === null)
    ) {
      if (ot) {
        if ((n ? fl(e) : rl(), ot)) {
          var o = Mt,
            y;
          if ((y = o)) {
            t: {
              for (y = o, o = Oe; y.nodeType !== 8; ) {
                if (!o) {
                  o = null;
                  break t;
                }
                if (((y = ze(y.nextSibling)), y === null)) {
                  o = null;
                  break t;
                }
              }
              o = y;
            }
            o !== null
              ? ((e.memoizedState = {
                  dehydrated: o,
                  treeContext: Nl !== null ? { id: Ye, overflow: je } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (y = ce(18, null, null, 0)),
                (y.stateNode = o),
                (y.return = e),
                (e.child = y),
                (It = e),
                (Mt = null),
                (y = !0))
              : (y = !1);
          }
          y || wl(e);
        }
        if (
          ((o = e.memoizedState),
          o !== null && ((o = o.dehydrated), o !== null))
        )
          return hf(o) ? (e.lanes = 32) : (e.lanes = 536870912), null;
        Qe(e);
      }
      return (
        (o = a.children),
        (a = a.fallback),
        n
          ? (rl(),
            (n = e.mode),
            (o = Du({ mode: "hidden", children: o }, n)),
            (a = Ul(a, n, l, null)),
            (o.return = e),
            (a.return = e),
            (o.sibling = a),
            (e.child = o),
            (n = e.child),
            (n.memoizedState = Oc(l)),
            (n.childLanes = _c(t, c, l)),
            (e.memoizedState = Dc),
            a)
          : (fl(e), xc(e, o))
      );
    }
    if (
      ((y = t.memoizedState), y !== null && ((o = y.dehydrated), o !== null))
    ) {
      if (u)
        e.flags & 256
          ? (fl(e), (e.flags &= -257), (e = Uc(t, e, l)))
          : e.memoizedState !== null
          ? (rl(), (e.child = t.child), (e.flags |= 128), (e = null))
          : (rl(),
            (n = a.fallback),
            (o = e.mode),
            (a = Du({ mode: "visible", children: a.children }, o)),
            (n = Ul(n, o, l, null)),
            (n.flags |= 2),
            (a.return = e),
            (n.return = e),
            (a.sibling = n),
            (e.child = a),
            pa(e, t.child, null, l),
            (a = e.child),
            (a.memoizedState = Oc(l)),
            (a.childLanes = _c(t, c, l)),
            (e.memoizedState = Dc),
            (e = n));
      else if ((fl(e), hf(o))) {
        if (((c = o.nextSibling && o.nextSibling.dataset), c)) var R = c.dgst;
        (c = R),
          (a = Error(f(419))),
          (a.stack = ""),
          (a.digest = c),
          $a({ value: a, source: null, stack: null }),
          (e = Uc(t, e, l));
      } else if (
        (Bt || Wa(t, e, l, !1), (c = (l & t.childLanes) !== 0), Bt || c)
      ) {
        if (
          ((c = gt),
          c !== null &&
            ((a = l & -l),
            (a = (a & 42) !== 0 ? 1 : hi(a)),
            (a = (a & (c.suspendedLanes | l)) !== 0 ? 0 : a),
            a !== 0 && a !== y.retryLane))
        )
          throw ((y.retryLane = a), ia(t, a), de(c, t, a), ls);
        o.data === "$?" || $c(), (e = Uc(t, e, l));
      } else
        o.data === "$?"
          ? ((e.flags |= 192), (e.child = t.child), (e = null))
          : ((t = y.treeContext),
            (Mt = ze(o.nextSibling)),
            (It = e),
            (ot = !0),
            (Cl = null),
            (Oe = !1),
            t !== null &&
              ((ge[Se++] = Ye),
              (ge[Se++] = je),
              (ge[Se++] = Nl),
              (Ye = t.id),
              (je = t.overflow),
              (Nl = e)),
            (e = xc(e, a.children)),
            (e.flags |= 4096));
      return e;
    }
    return n
      ? (rl(),
        (n = a.fallback),
        (o = e.mode),
        (y = t.child),
        (R = y.sibling),
        (a = Be(y, { mode: "hidden", children: a.children })),
        (a.subtreeFlags = y.subtreeFlags & 65011712),
        R !== null ? (n = Be(R, n)) : ((n = Ul(n, o, l, null)), (n.flags |= 2)),
        (n.return = e),
        (a.return = e),
        (a.sibling = n),
        (e.child = a),
        (a = n),
        (n = e.child),
        (o = t.child.memoizedState),
        o === null
          ? (o = Oc(l))
          : ((y = o.cachePool),
            y !== null
              ? ((R = Ct._currentValue),
                (y = y.parent !== R ? { parent: R, pool: R } : y))
              : (y = Wr()),
            (o = { baseLanes: o.baseLanes | l, cachePool: y })),
        (n.memoizedState = o),
        (n.childLanes = _c(t, c, l)),
        (e.memoizedState = Dc),
        a)
      : (fl(e),
        (l = t.child),
        (t = l.sibling),
        (l = Be(l, { mode: "visible", children: a.children })),
        (l.return = e),
        (l.sibling = null),
        t !== null &&
          ((c = e.deletions),
          c === null ? ((e.deletions = [t]), (e.flags |= 16)) : c.push(t)),
        (e.child = l),
        (e.memoizedState = null),
        l);
  }
  function xc(t, e) {
    return (
      (e = Du({ mode: "visible", children: e }, t.mode)),
      (e.return = t),
      (t.child = e)
    );
  }
  function Du(t, e) {
    return (
      (t = ce(22, t, null, e)),
      (t.lanes = 0),
      (t.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null,
      }),
      t
    );
  }
  function Uc(t, e, l) {
    return (
      pa(e, t.child, null, l),
      (t = xc(e, e.pendingProps.children)),
      (t.flags |= 2),
      (e.memoizedState = null),
      t
    );
  }
  function ds(t, e, l) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), $i(t.return, e, l);
  }
  function Nc(t, e, l, a, n) {
    var u = t.memoizedState;
    u === null
      ? (t.memoizedState = {
          isBackwards: e,
          rendering: null,
          renderingStartTime: 0,
          last: a,
          tail: l,
          tailMode: n,
        })
      : ((u.isBackwards = e),
        (u.rendering = null),
        (u.renderingStartTime = 0),
        (u.last = a),
        (u.tail = l),
        (u.tailMode = n));
  }
  function hs(t, e, l) {
    var a = e.pendingProps,
      n = a.revealOrder,
      u = a.tail;
    if ((Xt(t, e, a.children, l), (a = wt.current), (a & 2) !== 0))
      (a = (a & 1) | 2), (e.flags |= 128);
    else {
      if (t !== null && (t.flags & 128) !== 0)
        t: for (t = e.child; t !== null; ) {
          if (t.tag === 13) t.memoizedState !== null && ds(t, l, e);
          else if (t.tag === 19) ds(t, l, e);
          else if (t.child !== null) {
            (t.child.return = t), (t = t.child);
            continue;
          }
          if (t === e) break t;
          for (; t.sibling === null; ) {
            if (t.return === null || t.return === e) break t;
            t = t.return;
          }
          (t.sibling.return = t.return), (t = t.sibling);
        }
      a &= 1;
    }
    switch ((Y(wt, a), n)) {
      case "forwards":
        for (l = e.child, n = null; l !== null; )
          (t = l.alternate),
            t !== null && Au(t) === null && (n = l),
            (l = l.sibling);
        (l = n),
          l === null
            ? ((n = e.child), (e.child = null))
            : ((n = l.sibling), (l.sibling = null)),
          Nc(e, !1, n, l, u);
        break;
      case "backwards":
        for (l = null, n = e.child, e.child = null; n !== null; ) {
          if (((t = n.alternate), t !== null && Au(t) === null)) {
            e.child = n;
            break;
          }
          (t = n.sibling), (n.sibling = l), (l = n), (n = t);
        }
        Nc(e, !0, l, null, u);
        break;
      case "together":
        Nc(e, !1, null, null, void 0);
        break;
      default:
        e.memoizedState = null;
    }
    return e.child;
  }
  function Ze(t, e, l) {
    if (
      (t !== null && (e.dependencies = t.dependencies),
      (ml |= e.lanes),
      (l & e.childLanes) === 0)
    )
      if (t !== null) {
        if ((Wa(t, e, l, !1), (l & e.childLanes) === 0)) return null;
      } else return null;
    if (t !== null && e.child !== t.child) throw Error(f(153));
    if (e.child !== null) {
      for (
        t = e.child, l = Be(t, t.pendingProps), e.child = l, l.return = e;
        t.sibling !== null;

      )
        (t = t.sibling),
          (l = l.sibling = Be(t, t.pendingProps)),
          (l.return = e);
      l.sibling = null;
    }
    return e.child;
  }
  function Hc(t, e) {
    return (t.lanes & e) !== 0
      ? !0
      : ((t = t.dependencies), !!(t !== null && cu(t)));
  }
  function km(t, e, l) {
    switch (e.tag) {
      case 3:
        bt(e, e.stateNode.containerInfo),
          al(e, Ct, t.memoizedState.cache),
          ka();
        break;
      case 27:
      case 5:
        fi(e);
        break;
      case 4:
        bt(e, e.stateNode.containerInfo);
        break;
      case 10:
        al(e, e.type, e.memoizedProps.value);
        break;
      case 13:
        var a = e.memoizedState;
        if (a !== null)
          return a.dehydrated !== null
            ? (fl(e), (e.flags |= 128), null)
            : (l & e.child.childLanes) !== 0
            ? ss(t, e, l)
            : (fl(e), (t = Ze(t, e, l)), t !== null ? t.sibling : null);
        fl(e);
        break;
      case 19:
        var n = (t.flags & 128) !== 0;
        if (
          ((a = (l & e.childLanes) !== 0),
          a || (Wa(t, e, l, !1), (a = (l & e.childLanes) !== 0)),
          n)
        ) {
          if (a) return hs(t, e, l);
          e.flags |= 128;
        }
        if (
          ((n = e.memoizedState),
          n !== null &&
            ((n.rendering = null), (n.tail = null), (n.lastEffect = null)),
          Y(wt, wt.current),
          a)
        )
          break;
        return null;
      case 22:
      case 23:
        return (e.lanes = 0), is(t, e, l);
      case 24:
        al(e, Ct, t.memoizedState.cache);
    }
    return Ze(t, e, l);
  }
  function ms(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps) Bt = !0;
      else {
        if (!Hc(t, l) && (e.flags & 128) === 0) return (Bt = !1), km(t, e, l);
        Bt = (t.flags & 131072) !== 0;
      }
    else (Bt = !1), ot && (e.flags & 1048576) !== 0 && Qr(e, iu, e.index);
    switch (((e.lanes = 0), e.tag)) {
      case 16:
        t: {
          t = e.pendingProps;
          var a = e.elementType,
            n = a._init;
          if (((a = n(a._payload)), (e.type = a), typeof a == "function"))
            Xi(a)
              ? ((t = Ll(a, t)), (e.tag = 1), (e = rs(null, e, a, t, l)))
              : ((e.tag = 0), (e = Mc(null, e, a, t, l)));
          else {
            if (a != null) {
              if (((n = a.$$typeof), n === ct)) {
                (e.tag = 11), (e = as(null, e, a, t, l));
                break t;
              } else if (n === zt) {
                (e.tag = 14), (e = ns(null, e, a, t, l));
                break t;
              }
            }
            throw ((e = zl(a) || a), Error(f(306, e, "")));
          }
        }
        return e;
      case 0:
        return Mc(t, e, e.type, e.pendingProps, l);
      case 1:
        return (a = e.type), (n = Ll(a, e.pendingProps)), rs(t, e, a, n, l);
      case 3:
        t: {
          if ((bt(e, e.stateNode.containerInfo), t === null))
            throw Error(f(387));
          a = e.pendingProps;
          var u = e.memoizedState;
          (n = u.element), lc(t, e), an(e, a, null, l);
          var c = e.memoizedState;
          if (
            ((a = c.cache),
            al(e, Ct, a),
            a !== u.cache && Wi(e, [Ct], l, !0),
            ln(),
            (a = c.element),
            u.isDehydrated)
          )
            if (
              ((u = { element: a, isDehydrated: !1, cache: c.cache }),
              (e.updateQueue.baseState = u),
              (e.memoizedState = u),
              e.flags & 256)
            ) {
              e = os(t, e, a, l);
              break t;
            } else if (a !== n) {
              (n = ve(Error(f(424)), e)), $a(n), (e = os(t, e, a, l));
              break t;
            } else {
              switch (((t = e.stateNode.containerInfo), t.nodeType)) {
                case 9:
                  t = t.body;
                  break;
                default:
                  t = t.nodeName === "HTML" ? t.ownerDocument.body : t;
              }
              for (
                Mt = ze(t.firstChild),
                  It = e,
                  ot = !0,
                  Cl = null,
                  Oe = !0,
                  l = Ko(e, null, a, l),
                  e.child = l;
                l;

              )
                (l.flags = (l.flags & -3) | 4096), (l = l.sibling);
            }
          else {
            if ((ka(), a === n)) {
              e = Ze(t, e, l);
              break t;
            }
            Xt(t, e, a, l);
          }
          e = e.child;
        }
        return e;
      case 26:
        return (
          Mu(t, e),
          t === null
            ? (l = gd(e.type, null, e.pendingProps, null))
              ? (e.memoizedState = l)
              : ot ||
                ((l = e.type),
                (t = e.pendingProps),
                (a = Gu(tt.current).createElement(l)),
                (a[Jt] = e),
                (a[Pt] = t),
                Zt(a, l, t),
                qt(a),
                (e.stateNode = a))
            : (e.memoizedState = gd(
                e.type,
                t.memoizedProps,
                e.pendingProps,
                t.memoizedState
              )),
          null
        );
      case 27:
        return (
          fi(e),
          t === null &&
            ot &&
            ((a = e.stateNode = yd(e.type, e.pendingProps, tt.current)),
            (It = e),
            (Oe = !0),
            (n = Mt),
            gl(e.type) ? ((mf = n), (Mt = ze(a.firstChild))) : (Mt = n)),
          Xt(t, e, e.pendingProps.children, l),
          Mu(t, e),
          t === null && (e.flags |= 4194304),
          e.child
        );
      case 5:
        return (
          t === null &&
            ot &&
            ((n = a = Mt) &&
              ((a = T0(a, e.type, e.pendingProps, Oe)),
              a !== null
                ? ((e.stateNode = a),
                  (It = e),
                  (Mt = ze(a.firstChild)),
                  (Oe = !1),
                  (n = !0))
                : (n = !1)),
            n || wl(e)),
          fi(e),
          (n = e.type),
          (u = e.pendingProps),
          (c = t !== null ? t.memoizedProps : null),
          (a = u.children),
          of(n, u) ? (a = null) : c !== null && of(n, c) && (e.flags |= 32),
          e.memoizedState !== null &&
            ((n = fc(t, e, Lm, null, null, l)), (Mn._currentValue = n)),
          Mu(t, e),
          Xt(t, e, a, l),
          e.child
        );
      case 6:
        return (
          t === null &&
            ot &&
            ((t = l = Mt) &&
              ((l = A0(l, e.pendingProps, Oe)),
              l !== null
                ? ((e.stateNode = l), (It = e), (Mt = null), (t = !0))
                : (t = !1)),
            t || wl(e)),
          null
        );
      case 13:
        return ss(t, e, l);
      case 4:
        return (
          bt(e, e.stateNode.containerInfo),
          (a = e.pendingProps),
          t === null ? (e.child = pa(e, null, a, l)) : Xt(t, e, a, l),
          e.child
        );
      case 11:
        return as(t, e, e.type, e.pendingProps, l);
      case 7:
        return Xt(t, e, e.pendingProps, l), e.child;
      case 8:
        return Xt(t, e, e.pendingProps.children, l), e.child;
      case 12:
        return Xt(t, e, e.pendingProps.children, l), e.child;
      case 10:
        return (
          (a = e.pendingProps),
          al(e, e.type, a.value),
          Xt(t, e, a.children, l),
          e.child
        );
      case 9:
        return (
          (n = e.type._context),
          (a = e.pendingProps.children),
          Bl(e),
          (n = kt(n)),
          (a = a(n)),
          (e.flags |= 1),
          Xt(t, e, a, l),
          e.child
        );
      case 14:
        return ns(t, e, e.type, e.pendingProps, l);
      case 15:
        return us(t, e, e.type, e.pendingProps, l);
      case 19:
        return hs(t, e, l);
      case 31:
        return (
          (a = e.pendingProps),
          (l = e.mode),
          (a = { mode: a.mode, children: a.children }),
          t === null
            ? ((l = Du(a, l)),
              (l.ref = e.ref),
              (e.child = l),
              (l.return = e),
              (e = l))
            : ((l = Be(t.child, a)),
              (l.ref = e.ref),
              (e.child = l),
              (l.return = e),
              (e = l)),
          e
        );
      case 22:
        return is(t, e, l);
      case 24:
        return (
          Bl(e),
          (a = kt(Ct)),
          t === null
            ? ((n = Fi()),
              n === null &&
                ((n = gt),
                (u = Ii()),
                (n.pooledCache = u),
                u.refCount++,
                u !== null && (n.pooledCacheLanes |= l),
                (n = u)),
              (e.memoizedState = { parent: a, cache: n }),
              ec(e),
              al(e, Ct, n))
            : ((t.lanes & l) !== 0 && (lc(t, e), an(e, null, null, l), ln()),
              (n = t.memoizedState),
              (u = e.memoizedState),
              n.parent !== a
                ? ((n = { parent: a, cache: a }),
                  (e.memoizedState = n),
                  e.lanes === 0 &&
                    (e.memoizedState = e.updateQueue.baseState = n),
                  al(e, Ct, a))
                : ((a = u.cache),
                  al(e, Ct, a),
                  a !== n.cache && Wi(e, [Ct], l, !0))),
          Xt(t, e, e.pendingProps.children, l),
          e.child
        );
      case 29:
        throw e.pendingProps;
    }
    throw Error(f(156, e.tag));
  }
  function Ve(t) {
    t.flags |= 4;
  }
  function ys(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (((t.flags |= 16777216), !Ad(e))) {
      if (
        ((e = be.current),
        e !== null &&
          ((it & 4194048) === it
            ? _e !== null
            : ((it & 62914560) !== it && (it & 536870912) === 0) || e !== _e))
      )
        throw ((tn = tc), Ir);
      t.flags |= 8192;
    }
  }
  function Ou(t, e) {
    e !== null && (t.flags |= 4),
      t.flags & 16384 &&
        ((e = t.tag !== 22 ? Kf() : 536870912), (t.lanes |= e), (Ea |= e));
  }
  function sn(t, e) {
    if (!ot)
      switch (t.tailMode) {
        case "hidden":
          e = t.tail;
          for (var l = null; e !== null; )
            e.alternate !== null && (l = e), (e = e.sibling);
          l === null ? (t.tail = null) : (l.sibling = null);
          break;
        case "collapsed":
          l = t.tail;
          for (var a = null; l !== null; )
            l.alternate !== null && (a = l), (l = l.sibling);
          a === null
            ? e || t.tail === null
              ? (t.tail = null)
              : (t.tail.sibling = null)
            : (a.sibling = null);
      }
  }
  function At(t) {
    var e = t.alternate !== null && t.alternate.child === t.child,
      l = 0,
      a = 0;
    if (e)
      for (var n = t.child; n !== null; )
        (l |= n.lanes | n.childLanes),
          (a |= n.subtreeFlags & 65011712),
          (a |= n.flags & 65011712),
          (n.return = t),
          (n = n.sibling);
    else
      for (n = t.child; n !== null; )
        (l |= n.lanes | n.childLanes),
          (a |= n.subtreeFlags),
          (a |= n.flags),
          (n.return = t),
          (n = n.sibling);
    return (t.subtreeFlags |= a), (t.childLanes = l), e;
  }
  function $m(t, e, l) {
    var a = e.pendingProps;
    switch ((Ki(e), e.tag)) {
      case 31:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return At(e), null;
      case 1:
        return At(e), null;
      case 3:
        return (
          (l = e.stateNode),
          (a = null),
          t !== null && (a = t.memoizedState.cache),
          e.memoizedState.cache !== a && (e.flags |= 2048),
          Ge(Ct),
          Fe(),
          l.pendingContext &&
            ((l.context = l.pendingContext), (l.pendingContext = null)),
          (t === null || t.child === null) &&
            (Ja(e)
              ? Ve(e)
              : t === null ||
                (t.memoizedState.isDehydrated && (e.flags & 256) === 0) ||
                ((e.flags |= 1024), Kr())),
          At(e),
          null
        );
      case 26:
        return (
          (l = e.memoizedState),
          t === null
            ? (Ve(e),
              l !== null ? (At(e), ys(e, l)) : (At(e), (e.flags &= -16777217)))
            : l
            ? l !== t.memoizedState
              ? (Ve(e), At(e), ys(e, l))
              : (At(e), (e.flags &= -16777217))
            : (t.memoizedProps !== a && Ve(e), At(e), (e.flags &= -16777217)),
          null
        );
      case 27:
        jn(e), (l = tt.current);
        var n = e.type;
        if (t !== null && e.stateNode != null) t.memoizedProps !== a && Ve(e);
        else {
          if (!a) {
            if (e.stateNode === null) throw Error(f(166));
            return At(e), null;
          }
          (t = K.current),
            Ja(e) ? Zr(e) : ((t = yd(n, a, l)), (e.stateNode = t), Ve(e));
        }
        return At(e), null;
      case 5:
        if ((jn(e), (l = e.type), t !== null && e.stateNode != null))
          t.memoizedProps !== a && Ve(e);
        else {
          if (!a) {
            if (e.stateNode === null) throw Error(f(166));
            return At(e), null;
          }
          if (((t = K.current), Ja(e))) Zr(e);
          else {
            switch (((n = Gu(tt.current)), t)) {
              case 1:
                t = n.createElementNS("http://www.w3.org/2000/svg", l);
                break;
              case 2:
                t = n.createElementNS("http://www.w3.org/1998/Math/MathML", l);
                break;
              default:
                switch (l) {
                  case "svg":
                    t = n.createElementNS("http://www.w3.org/2000/svg", l);
                    break;
                  case "math":
                    t = n.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      l
                    );
                    break;
                  case "script":
                    (t = n.createElement("div")),
                      (t.innerHTML = "<script></script>"),
                      (t = t.removeChild(t.firstChild));
                    break;
                  case "select":
                    (t =
                      typeof a.is == "string"
                        ? n.createElement("select", { is: a.is })
                        : n.createElement("select")),
                      a.multiple
                        ? (t.multiple = !0)
                        : a.size && (t.size = a.size);
                    break;
                  default:
                    t =
                      typeof a.is == "string"
                        ? n.createElement(l, { is: a.is })
                        : n.createElement(l);
                }
            }
            (t[Jt] = e), (t[Pt] = a);
            t: for (n = e.child; n !== null; ) {
              if (n.tag === 5 || n.tag === 6) t.appendChild(n.stateNode);
              else if (n.tag !== 4 && n.tag !== 27 && n.child !== null) {
                (n.child.return = n), (n = n.child);
                continue;
              }
              if (n === e) break t;
              for (; n.sibling === null; ) {
                if (n.return === null || n.return === e) break t;
                n = n.return;
              }
              (n.sibling.return = n.return), (n = n.sibling);
            }
            e.stateNode = t;
            t: switch ((Zt(t, l, a), l)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                t = !!a.autoFocus;
                break t;
              case "img":
                t = !0;
                break t;
              default:
                t = !1;
            }
            t && Ve(e);
          }
        }
        return At(e), (e.flags &= -16777217), null;
      case 6:
        if (t && e.stateNode != null) t.memoizedProps !== a && Ve(e);
        else {
          if (typeof a != "string" && e.stateNode === null) throw Error(f(166));
          if (((t = tt.current), Ja(e))) {
            if (
              ((t = e.stateNode),
              (l = e.memoizedProps),
              (a = null),
              (n = It),
              n !== null)
            )
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            (t[Jt] = e),
              (t = !!(
                t.nodeValue === l ||
                (a !== null && a.suppressHydrationWarning === !0) ||
                fd(t.nodeValue, l)
              )),
              t || wl(e);
          } else (t = Gu(t).createTextNode(a)), (t[Jt] = e), (e.stateNode = t);
        }
        return At(e), null;
      case 13:
        if (
          ((a = e.memoizedState),
          t === null ||
            (t.memoizedState !== null && t.memoizedState.dehydrated !== null))
        ) {
          if (((n = Ja(e)), a !== null && a.dehydrated !== null)) {
            if (t === null) {
              if (!n) throw Error(f(318));
              if (
                ((n = e.memoizedState),
                (n = n !== null ? n.dehydrated : null),
                !n)
              )
                throw Error(f(317));
              n[Jt] = e;
            } else
              ka(),
                (e.flags & 128) === 0 && (e.memoizedState = null),
                (e.flags |= 4);
            At(e), (n = !1);
          } else
            (n = Kr()),
              t !== null &&
                t.memoizedState !== null &&
                (t.memoizedState.hydrationErrors = n),
              (n = !0);
          if (!n) return e.flags & 256 ? (Qe(e), e) : (Qe(e), null);
        }
        if ((Qe(e), (e.flags & 128) !== 0)) return (e.lanes = l), e;
        if (
          ((l = a !== null), (t = t !== null && t.memoizedState !== null), l)
        ) {
          (a = e.child),
            (n = null),
            a.alternate !== null &&
              a.alternate.memoizedState !== null &&
              a.alternate.memoizedState.cachePool !== null &&
              (n = a.alternate.memoizedState.cachePool.pool);
          var u = null;
          a.memoizedState !== null &&
            a.memoizedState.cachePool !== null &&
            (u = a.memoizedState.cachePool.pool),
            u !== n && (a.flags |= 2048);
        }
        return (
          l !== t && l && (e.child.flags |= 8192),
          Ou(e, e.updateQueue),
          At(e),
          null
        );
      case 4:
        return Fe(), t === null && nf(e.stateNode.containerInfo), At(e), null;
      case 10:
        return Ge(e.type), At(e), null;
      case 19:
        if ((X(wt), (n = e.memoizedState), n === null)) return At(e), null;
        if (((a = (e.flags & 128) !== 0), (u = n.rendering), u === null))
          if (a) sn(n, !1);
          else {
            if (Dt !== 0 || (t !== null && (t.flags & 128) !== 0))
              for (t = e.child; t !== null; ) {
                if (((u = Au(t)), u !== null)) {
                  for (
                    e.flags |= 128,
                      sn(n, !1),
                      t = u.updateQueue,
                      e.updateQueue = t,
                      Ou(e, t),
                      e.subtreeFlags = 0,
                      t = l,
                      l = e.child;
                    l !== null;

                  )
                    Xr(l, t), (l = l.sibling);
                  return Y(wt, (wt.current & 1) | 2), e.child;
                }
                t = t.sibling;
              }
            n.tail !== null &&
              De() > Uu &&
              ((e.flags |= 128), (a = !0), sn(n, !1), (e.lanes = 4194304));
          }
        else {
          if (!a)
            if (((t = Au(u)), t !== null)) {
              if (
                ((e.flags |= 128),
                (a = !0),
                (t = t.updateQueue),
                (e.updateQueue = t),
                Ou(e, t),
                sn(n, !0),
                n.tail === null &&
                  n.tailMode === "hidden" &&
                  !u.alternate &&
                  !ot)
              )
                return At(e), null;
            } else
              2 * De() - n.renderingStartTime > Uu &&
                l !== 536870912 &&
                ((e.flags |= 128), (a = !0), sn(n, !1), (e.lanes = 4194304));
          n.isBackwards
            ? ((u.sibling = e.child), (e.child = u))
            : ((t = n.last),
              t !== null ? (t.sibling = u) : (e.child = u),
              (n.last = u));
        }
        return n.tail !== null
          ? ((e = n.tail),
            (n.rendering = e),
            (n.tail = e.sibling),
            (n.renderingStartTime = De()),
            (e.sibling = null),
            (t = wt.current),
            Y(wt, a ? (t & 1) | 2 : t & 1),
            e)
          : (At(e), null);
      case 22:
      case 23:
        return (
          Qe(e),
          ic(),
          (a = e.memoizedState !== null),
          t !== null
            ? (t.memoizedState !== null) !== a && (e.flags |= 8192)
            : a && (e.flags |= 8192),
          a
            ? (l & 536870912) !== 0 &&
              (e.flags & 128) === 0 &&
              (At(e), e.subtreeFlags & 6 && (e.flags |= 8192))
            : At(e),
          (l = e.updateQueue),
          l !== null && Ou(e, l.retryQueue),
          (l = null),
          t !== null &&
            t.memoizedState !== null &&
            t.memoizedState.cachePool !== null &&
            (l = t.memoizedState.cachePool.pool),
          (a = null),
          e.memoizedState !== null &&
            e.memoizedState.cachePool !== null &&
            (a = e.memoizedState.cachePool.pool),
          a !== l && (e.flags |= 2048),
          t !== null && X(Yl),
          null
        );
      case 24:
        return (
          (l = null),
          t !== null && (l = t.memoizedState.cache),
          e.memoizedState.cache !== l && (e.flags |= 2048),
          Ge(Ct),
          At(e),
          null
        );
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(f(156, e.tag));
  }
  function Wm(t, e) {
    switch ((Ki(e), e.tag)) {
      case 1:
        return (
          (t = e.flags), t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 3:
        return (
          Ge(Ct),
          Fe(),
          (t = e.flags),
          (t & 65536) !== 0 && (t & 128) === 0
            ? ((e.flags = (t & -65537) | 128), e)
            : null
        );
      case 26:
      case 27:
      case 5:
        return jn(e), null;
      case 13:
        if (
          (Qe(e), (t = e.memoizedState), t !== null && t.dehydrated !== null)
        ) {
          if (e.alternate === null) throw Error(f(340));
          ka();
        }
        return (
          (t = e.flags), t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 19:
        return X(wt), null;
      case 4:
        return Fe(), null;
      case 10:
        return Ge(e.type), null;
      case 22:
      case 23:
        return (
          Qe(e),
          ic(),
          t !== null && X(Yl),
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 24:
        return Ge(Ct), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function vs(t, e) {
    switch ((Ki(e), e.tag)) {
      case 3:
        Ge(Ct), Fe();
        break;
      case 26:
      case 27:
      case 5:
        jn(e);
        break;
      case 4:
        Fe();
        break;
      case 13:
        Qe(e);
        break;
      case 19:
        X(wt);
        break;
      case 10:
        Ge(e.type);
        break;
      case 22:
      case 23:
        Qe(e), ic(), t !== null && X(Yl);
        break;
      case 24:
        Ge(Ct);
    }
  }
  function dn(t, e) {
    try {
      var l = e.updateQueue,
        a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        l = n;
        do {
          if ((l.tag & t) === t) {
            a = void 0;
            var u = l.create,
              c = l.inst;
            (a = u()), (c.destroy = a);
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (o) {
      pt(e, e.return, o);
    }
  }
  function ol(t, e, l) {
    try {
      var a = e.updateQueue,
        n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var u = n.next;
        a = u;
        do {
          if ((a.tag & t) === t) {
            var c = a.inst,
              o = c.destroy;
            if (o !== void 0) {
              (c.destroy = void 0), (n = e);
              var y = l,
                R = o;
              try {
                R();
              } catch (D) {
                pt(n, y, D);
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (D) {
      pt(e, e.return, D);
    }
  }
  function ps(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        ao(e, l);
      } catch (a) {
        pt(t, t.return, a);
      }
    }
  }
  function gs(t, e, l) {
    (l.props = Ll(t.type, t.memoizedProps)), (l.state = t.memoizedState);
    try {
      l.componentWillUnmount();
    } catch (a) {
      pt(t, e, a);
    }
  }
  function hn(t, e) {
    try {
      var l = t.ref;
      if (l !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var a = t.stateNode;
            break;
          case 30:
            a = t.stateNode;
            break;
          default:
            a = t.stateNode;
        }
        typeof l == "function" ? (t.refCleanup = l(a)) : (l.current = a);
      }
    } catch (n) {
      pt(t, e, n);
    }
  }
  function xe(t, e) {
    var l = t.ref,
      a = t.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          pt(t, e, n);
        } finally {
          (t.refCleanup = null),
            (t = t.alternate),
            t != null && (t.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          pt(t, e, n);
        }
      else l.current = null;
  }
  function Ss(t) {
    var e = t.type,
      l = t.memoizedProps,
      a = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && a.focus();
          break t;
        case "img":
          l.src ? (a.src = l.src) : l.srcSet && (a.srcset = l.srcSet);
      }
    } catch (n) {
      pt(t, t.return, n);
    }
  }
  function Cc(t, e, l) {
    try {
      var a = t.stateNode;
      p0(a, t.type, l, e), (a[Pt] = e);
    } catch (n) {
      pt(t, t.return, n);
    }
  }
  function bs(t) {
    return (
      t.tag === 5 ||
      t.tag === 3 ||
      t.tag === 26 ||
      (t.tag === 27 && gl(t.type)) ||
      t.tag === 4
    );
  }
  function wc(t) {
    t: for (;;) {
      for (; t.sibling === null; ) {
        if (t.return === null || bs(t.return)) return null;
        t = t.return;
      }
      for (
        t.sibling.return = t.return, t = t.sibling;
        t.tag !== 5 && t.tag !== 6 && t.tag !== 18;

      ) {
        if (
          (t.tag === 27 && gl(t.type)) ||
          t.flags & 2 ||
          t.child === null ||
          t.tag === 4
        )
          continue t;
        (t.child.return = t), (t = t.child);
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function qc(t, e, l) {
    var a = t.tag;
    if (a === 5 || a === 6)
      (t = t.stateNode),
        e
          ? (l.nodeType === 9
              ? l.body
              : l.nodeName === "HTML"
              ? l.ownerDocument.body
              : l
            ).insertBefore(t, e)
          : ((e =
              l.nodeType === 9
                ? l.body
                : l.nodeName === "HTML"
                ? l.ownerDocument.body
                : l),
            e.appendChild(t),
            (l = l._reactRootContainer),
            l != null || e.onclick !== null || (e.onclick = Lu));
    else if (
      a !== 4 &&
      (a === 27 && gl(t.type) && ((l = t.stateNode), (e = null)),
      (t = t.child),
      t !== null)
    )
      for (qc(t, e, l), t = t.sibling; t !== null; )
        qc(t, e, l), (t = t.sibling);
  }
  function _u(t, e, l) {
    var a = t.tag;
    if (a === 5 || a === 6)
      (t = t.stateNode), e ? l.insertBefore(t, e) : l.appendChild(t);
    else if (
      a !== 4 &&
      (a === 27 && gl(t.type) && (l = t.stateNode), (t = t.child), t !== null)
    )
      for (_u(t, e, l), t = t.sibling; t !== null; )
        _u(t, e, l), (t = t.sibling);
  }
  function Es(t) {
    var e = t.stateNode,
      l = t.memoizedProps;
    try {
      for (var a = t.type, n = e.attributes; n.length; )
        e.removeAttributeNode(n[0]);
      Zt(e, a, l), (e[Jt] = t), (e[Pt] = l);
    } catch (u) {
      pt(t, t.return, u);
    }
  }
  var Ke = !1,
    xt = !1,
    Bc = !1,
    Ts = typeof WeakSet == "function" ? WeakSet : Set,
    Yt = null;
  function Im(t, e) {
    if (((t = t.containerInfo), (ff = Ju), (t = Nr(t)), wi(t))) {
      if ("selectionStart" in t)
        var l = { start: t.selectionStart, end: t.selectionEnd };
      else
        t: {
          l = ((l = t.ownerDocument) && l.defaultView) || window;
          var a = l.getSelection && l.getSelection();
          if (a && a.rangeCount !== 0) {
            l = a.anchorNode;
            var n = a.anchorOffset,
              u = a.focusNode;
            a = a.focusOffset;
            try {
              l.nodeType, u.nodeType;
            } catch {
              l = null;
              break t;
            }
            var c = 0,
              o = -1,
              y = -1,
              R = 0,
              D = 0,
              C = t,
              z = null;
            e: for (;;) {
              for (
                var M;
                C !== l || (n !== 0 && C.nodeType !== 3) || (o = c + n),
                  C !== u || (a !== 0 && C.nodeType !== 3) || (y = c + a),
                  C.nodeType === 3 && (c += C.nodeValue.length),
                  (M = C.firstChild) !== null;

              )
                (z = C), (C = M);
              for (;;) {
                if (C === t) break e;
                if (
                  (z === l && ++R === n && (o = c),
                  z === u && ++D === a && (y = c),
                  (M = C.nextSibling) !== null)
                )
                  break;
                (C = z), (z = C.parentNode);
              }
              C = M;
            }
            l = o === -1 || y === -1 ? null : { start: o, end: y };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (
      rf = { focusedElem: t, selectionRange: l }, Ju = !1, Yt = e;
      Yt !== null;

    )
      if (
        ((e = Yt), (t = e.child), (e.subtreeFlags & 1024) !== 0 && t !== null)
      )
        (t.return = e), (Yt = t);
      else
        for (; Yt !== null; ) {
          switch (((e = Yt), (u = e.alternate), (t = e.flags), e.tag)) {
            case 0:
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((t & 1024) !== 0 && u !== null) {
                (t = void 0),
                  (l = e),
                  (n = u.memoizedProps),
                  (u = u.memoizedState),
                  (a = l.stateNode);
                try {
                  var W = Ll(l.type, n, l.elementType === l.type);
                  (t = a.getSnapshotBeforeUpdate(W, u)),
                    (a.__reactInternalSnapshotBeforeUpdate = t);
                } catch (J) {
                  pt(l, l.return, J);
                }
              }
              break;
            case 3:
              if ((t & 1024) !== 0) {
                if (
                  ((t = e.stateNode.containerInfo), (l = t.nodeType), l === 9)
                )
                  df(t);
                else if (l === 1)
                  switch (t.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      df(t);
                      break;
                    default:
                      t.textContent = "";
                  }
              }
              break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break;
            default:
              if ((t & 1024) !== 0) throw Error(f(163));
          }
          if (((t = e.sibling), t !== null)) {
            (t.return = e.return), (Yt = t);
            break;
          }
          Yt = e.return;
        }
  }
  function As(t, e, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        sl(t, l), a & 4 && dn(5, l);
        break;
      case 1:
        if ((sl(t, l), a & 4))
          if (((t = l.stateNode), e === null))
            try {
              t.componentDidMount();
            } catch (c) {
              pt(l, l.return, c);
            }
          else {
            var n = Ll(l.type, e.memoizedProps);
            e = e.memoizedState;
            try {
              t.componentDidUpdate(n, e, t.__reactInternalSnapshotBeforeUpdate);
            } catch (c) {
              pt(l, l.return, c);
            }
          }
        a & 64 && ps(l), a & 512 && hn(l, l.return);
        break;
      case 3:
        if ((sl(t, l), a & 64 && ((t = l.updateQueue), t !== null))) {
          if (((e = null), l.child !== null))
            switch (l.child.tag) {
              case 27:
              case 5:
                e = l.child.stateNode;
                break;
              case 1:
                e = l.child.stateNode;
            }
          try {
            ao(t, e);
          } catch (c) {
            pt(l, l.return, c);
          }
        }
        break;
      case 27:
        e === null && a & 4 && Es(l);
      case 26:
      case 5:
        sl(t, l), e === null && a & 4 && Ss(l), a & 512 && hn(l, l.return);
        break;
      case 12:
        sl(t, l);
        break;
      case 13:
        sl(t, l),
          a & 4 && Ms(t, l),
          a & 64 &&
            ((t = l.memoizedState),
            t !== null &&
              ((t = t.dehydrated),
              t !== null && ((l = i0.bind(null, l)), R0(t, l))));
        break;
      case 22:
        if (((a = l.memoizedState !== null || Ke), !a)) {
          (e = (e !== null && e.memoizedState !== null) || xt), (n = Ke);
          var u = xt;
          (Ke = a),
            (xt = e) && !u ? dl(t, l, (l.subtreeFlags & 8772) !== 0) : sl(t, l),
            (Ke = n),
            (xt = u);
        }
        break;
      case 30:
        break;
      default:
        sl(t, l);
    }
  }
  function Rs(t) {
    var e = t.alternate;
    e !== null && ((t.alternate = null), Rs(e)),
      (t.child = null),
      (t.deletions = null),
      (t.sibling = null),
      t.tag === 5 && ((e = t.stateNode), e !== null && vi(e)),
      (t.stateNode = null),
      (t.return = null),
      (t.dependencies = null),
      (t.memoizedProps = null),
      (t.memoizedState = null),
      (t.pendingProps = null),
      (t.stateNode = null),
      (t.updateQueue = null);
  }
  var Et = null,
    ee = !1;
  function Je(t, e, l) {
    for (l = l.child; l !== null; ) zs(t, e, l), (l = l.sibling);
  }
  function zs(t, e, l) {
    if (ne && typeof ne.onCommitFiberUnmount == "function")
      try {
        ne.onCommitFiberUnmount(Ha, l);
      } catch {}
    switch (l.tag) {
      case 26:
        xt || xe(l, e),
          Je(t, e, l),
          l.memoizedState
            ? l.memoizedState.count--
            : l.stateNode && ((l = l.stateNode), l.parentNode.removeChild(l));
        break;
      case 27:
        xt || xe(l, e);
        var a = Et,
          n = ee;
        gl(l.type) && ((Et = l.stateNode), (ee = !1)),
          Je(t, e, l),
          Tn(l.stateNode),
          (Et = a),
          (ee = n);
        break;
      case 5:
        xt || xe(l, e);
      case 6:
        if (
          ((a = Et),
          (n = ee),
          (Et = null),
          Je(t, e, l),
          (Et = a),
          (ee = n),
          Et !== null)
        )
          if (ee)
            try {
              (Et.nodeType === 9
                ? Et.body
                : Et.nodeName === "HTML"
                ? Et.ownerDocument.body
                : Et
              ).removeChild(l.stateNode);
            } catch (u) {
              pt(l, e, u);
            }
          else
            try {
              Et.removeChild(l.stateNode);
            } catch (u) {
              pt(l, e, u);
            }
        break;
      case 18:
        Et !== null &&
          (ee
            ? ((t = Et),
              hd(
                t.nodeType === 9
                  ? t.body
                  : t.nodeName === "HTML"
                  ? t.ownerDocument.body
                  : t,
                l.stateNode
              ),
              xn(t))
            : hd(Et, l.stateNode));
        break;
      case 4:
        (a = Et),
          (n = ee),
          (Et = l.stateNode.containerInfo),
          (ee = !0),
          Je(t, e, l),
          (Et = a),
          (ee = n);
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        xt || ol(2, l, e), xt || ol(4, l, e), Je(t, e, l);
        break;
      case 1:
        xt ||
          (xe(l, e),
          (a = l.stateNode),
          typeof a.componentWillUnmount == "function" && gs(l, e, a)),
          Je(t, e, l);
        break;
      case 21:
        Je(t, e, l);
        break;
      case 22:
        (xt = (a = xt) || l.memoizedState !== null), Je(t, e, l), (xt = a);
        break;
      default:
        Je(t, e, l);
    }
  }
  function Ms(t, e) {
    if (
      e.memoizedState === null &&
      ((t = e.alternate),
      t !== null &&
        ((t = t.memoizedState), t !== null && ((t = t.dehydrated), t !== null)))
    )
      try {
        xn(t);
      } catch (l) {
        pt(e, e.return, l);
      }
  }
  function Pm(t) {
    switch (t.tag) {
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new Ts()), e;
      case 22:
        return (
          (t = t.stateNode),
          (e = t._retryCache),
          e === null && (e = t._retryCache = new Ts()),
          e
        );
      default:
        throw Error(f(435, t.tag));
    }
  }
  function Yc(t, e) {
    var l = Pm(t);
    e.forEach(function (a) {
      var n = c0.bind(null, t, a);
      l.has(a) || (l.add(a), a.then(n, n));
    });
  }
  function fe(t, e) {
    var l = e.deletions;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a],
          u = t,
          c = e,
          o = c;
        t: for (; o !== null; ) {
          switch (o.tag) {
            case 27:
              if (gl(o.type)) {
                (Et = o.stateNode), (ee = !1);
                break t;
              }
              break;
            case 5:
              (Et = o.stateNode), (ee = !1);
              break t;
            case 3:
            case 4:
              (Et = o.stateNode.containerInfo), (ee = !0);
              break t;
          }
          o = o.return;
        }
        if (Et === null) throw Error(f(160));
        zs(u, c, n),
          (Et = null),
          (ee = !1),
          (u = n.alternate),
          u !== null && (u.return = null),
          (n.return = null);
      }
    if (e.subtreeFlags & 13878)
      for (e = e.child; e !== null; ) Ds(e, t), (e = e.sibling);
  }
  var Re = null;
  function Ds(t, e) {
    var l = t.alternate,
      a = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        fe(e, t),
          re(t),
          a & 4 && (ol(3, t, t.return), dn(3, t), ol(5, t, t.return));
        break;
      case 1:
        fe(e, t),
          re(t),
          a & 512 && (xt || l === null || xe(l, l.return)),
          a & 64 &&
            Ke &&
            ((t = t.updateQueue),
            t !== null &&
              ((a = t.callbacks),
              a !== null &&
                ((l = t.shared.hiddenCallbacks),
                (t.shared.hiddenCallbacks = l === null ? a : l.concat(a)))));
        break;
      case 26:
        var n = Re;
        if (
          (fe(e, t),
          re(t),
          a & 512 && (xt || l === null || xe(l, l.return)),
          a & 4)
        ) {
          var u = l !== null ? l.memoizedState : null;
          if (((a = t.memoizedState), l === null))
            if (a === null)
              if (t.stateNode === null) {
                t: {
                  (a = t.type),
                    (l = t.memoizedProps),
                    (n = n.ownerDocument || n);
                  e: switch (a) {
                    case "title":
                      (u = n.getElementsByTagName("title")[0]),
                        (!u ||
                          u[qa] ||
                          u[Jt] ||
                          u.namespaceURI === "http://www.w3.org/2000/svg" ||
                          u.hasAttribute("itemprop")) &&
                          ((u = n.createElement(a)),
                          n.head.insertBefore(
                            u,
                            n.querySelector("head > title")
                          )),
                        Zt(u, a, l),
                        (u[Jt] = t),
                        qt(u),
                        (a = u);
                      break t;
                    case "link":
                      var c = Ed("link", "href", n).get(a + (l.href || ""));
                      if (c) {
                        for (var o = 0; o < c.length; o++)
                          if (
                            ((u = c[o]),
                            u.getAttribute("href") ===
                              (l.href == null || l.href === ""
                                ? null
                                : l.href) &&
                              u.getAttribute("rel") ===
                                (l.rel == null ? null : l.rel) &&
                              u.getAttribute("title") ===
                                (l.title == null ? null : l.title) &&
                              u.getAttribute("crossorigin") ===
                                (l.crossOrigin == null ? null : l.crossOrigin))
                          ) {
                            c.splice(o, 1);
                            break e;
                          }
                      }
                      (u = n.createElement(a)),
                        Zt(u, a, l),
                        n.head.appendChild(u);
                      break;
                    case "meta":
                      if (
                        (c = Ed("meta", "content", n).get(
                          a + (l.content || "")
                        ))
                      ) {
                        for (o = 0; o < c.length; o++)
                          if (
                            ((u = c[o]),
                            u.getAttribute("content") ===
                              (l.content == null ? null : "" + l.content) &&
                              u.getAttribute("name") ===
                                (l.name == null ? null : l.name) &&
                              u.getAttribute("property") ===
                                (l.property == null ? null : l.property) &&
                              u.getAttribute("http-equiv") ===
                                (l.httpEquiv == null ? null : l.httpEquiv) &&
                              u.getAttribute("charset") ===
                                (l.charSet == null ? null : l.charSet))
                          ) {
                            c.splice(o, 1);
                            break e;
                          }
                      }
                      (u = n.createElement(a)),
                        Zt(u, a, l),
                        n.head.appendChild(u);
                      break;
                    default:
                      throw Error(f(468, a));
                  }
                  (u[Jt] = t), qt(u), (a = u);
                }
                t.stateNode = a;
              } else Td(n, t.type, t.stateNode);
            else t.stateNode = bd(n, a, t.memoizedProps);
          else
            u !== a
              ? (u === null
                  ? l.stateNode !== null &&
                    ((l = l.stateNode), l.parentNode.removeChild(l))
                  : u.count--,
                a === null
                  ? Td(n, t.type, t.stateNode)
                  : bd(n, a, t.memoizedProps))
              : a === null &&
                t.stateNode !== null &&
                Cc(t, t.memoizedProps, l.memoizedProps);
        }
        break;
      case 27:
        fe(e, t),
          re(t),
          a & 512 && (xt || l === null || xe(l, l.return)),
          l !== null && a & 4 && Cc(t, t.memoizedProps, l.memoizedProps);
        break;
      case 5:
        if (
          (fe(e, t),
          re(t),
          a & 512 && (xt || l === null || xe(l, l.return)),
          t.flags & 32)
        ) {
          n = t.stateNode;
          try {
            Fl(n, "");
          } catch (M) {
            pt(t, t.return, M);
          }
        }
        a & 4 &&
          t.stateNode != null &&
          ((n = t.memoizedProps), Cc(t, n, l !== null ? l.memoizedProps : n)),
          a & 1024 && (Bc = !0);
        break;
      case 6:
        if ((fe(e, t), re(t), a & 4)) {
          if (t.stateNode === null) throw Error(f(162));
          (a = t.memoizedProps), (l = t.stateNode);
          try {
            l.nodeValue = a;
          } catch (M) {
            pt(t, t.return, M);
          }
        }
        break;
      case 3:
        if (
          ((Zu = null),
          (n = Re),
          (Re = Xu(e.containerInfo)),
          fe(e, t),
          (Re = n),
          re(t),
          a & 4 && l !== null && l.memoizedState.isDehydrated)
        )
          try {
            xn(e.containerInfo);
          } catch (M) {
            pt(t, t.return, M);
          }
        Bc && ((Bc = !1), Os(t));
        break;
      case 4:
        (a = Re),
          (Re = Xu(t.stateNode.containerInfo)),
          fe(e, t),
          re(t),
          (Re = a);
        break;
      case 12:
        fe(e, t), re(t);
        break;
      case 13:
        fe(e, t),
          re(t),
          t.child.flags & 8192 &&
            (t.memoizedState !== null) !=
              (l !== null && l.memoizedState !== null) &&
            (Zc = De()),
          a & 4 &&
            ((a = t.updateQueue),
            a !== null && ((t.updateQueue = null), Yc(t, a)));
        break;
      case 22:
        n = t.memoizedState !== null;
        var y = l !== null && l.memoizedState !== null,
          R = Ke,
          D = xt;
        if (
          ((Ke = R || n),
          (xt = D || y),
          fe(e, t),
          (xt = D),
          (Ke = R),
          re(t),
          a & 8192)
        )
          t: for (
            e = t.stateNode,
              e._visibility = n ? e._visibility & -2 : e._visibility | 1,
              n && (l === null || y || Ke || xt || Gl(t)),
              l = null,
              e = t;
            ;

          ) {
            if (e.tag === 5 || e.tag === 26) {
              if (l === null) {
                y = l = e;
                try {
                  if (((u = y.stateNode), n))
                    (c = u.style),
                      typeof c.setProperty == "function"
                        ? c.setProperty("display", "none", "important")
                        : (c.display = "none");
                  else {
                    o = y.stateNode;
                    var C = y.memoizedProps.style,
                      z =
                        C != null && C.hasOwnProperty("display")
                          ? C.display
                          : null;
                    o.style.display =
                      z == null || typeof z == "boolean" ? "" : ("" + z).trim();
                  }
                } catch (M) {
                  pt(y, y.return, M);
                }
              }
            } else if (e.tag === 6) {
              if (l === null) {
                y = e;
                try {
                  y.stateNode.nodeValue = n ? "" : y.memoizedProps;
                } catch (M) {
                  pt(y, y.return, M);
                }
              }
            } else if (
              ((e.tag !== 22 && e.tag !== 23) ||
                e.memoizedState === null ||
                e === t) &&
              e.child !== null
            ) {
              (e.child.return = e), (e = e.child);
              continue;
            }
            if (e === t) break t;
            for (; e.sibling === null; ) {
              if (e.return === null || e.return === t) break t;
              l === e && (l = null), (e = e.return);
            }
            l === e && (l = null),
              (e.sibling.return = e.return),
              (e = e.sibling);
          }
        a & 4 &&
          ((a = t.updateQueue),
          a !== null &&
            ((l = a.retryQueue),
            l !== null && ((a.retryQueue = null), Yc(t, l))));
        break;
      case 19:
        fe(e, t),
          re(t),
          a & 4 &&
            ((a = t.updateQueue),
            a !== null && ((t.updateQueue = null), Yc(t, a)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        fe(e, t), re(t);
    }
  }
  function re(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, a = t.return; a !== null; ) {
          if (bs(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        if (l == null) throw Error(f(160));
        switch (l.tag) {
          case 27:
            var n = l.stateNode,
              u = wc(t);
            _u(t, u, n);
            break;
          case 5:
            var c = l.stateNode;
            l.flags & 32 && (Fl(c, ""), (l.flags &= -33));
            var o = wc(t);
            _u(t, o, c);
            break;
          case 3:
          case 4:
            var y = l.stateNode.containerInfo,
              R = wc(t);
            qc(t, R, y);
            break;
          default:
            throw Error(f(161));
        }
      } catch (D) {
        pt(t, t.return, D);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function Os(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        Os(e),
          e.tag === 5 && e.flags & 1024 && e.stateNode.reset(),
          (t = t.sibling);
      }
  }
  function sl(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; ) As(t, e.alternate, e), (e = e.sibling);
  }
  function Gl(t) {
    for (t = t.child; t !== null; ) {
      var e = t;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          ol(4, e, e.return), Gl(e);
          break;
        case 1:
          xe(e, e.return);
          var l = e.stateNode;
          typeof l.componentWillUnmount == "function" && gs(e, e.return, l),
            Gl(e);
          break;
        case 27:
          Tn(e.stateNode);
        case 26:
        case 5:
          xe(e, e.return), Gl(e);
          break;
        case 22:
          e.memoizedState === null && Gl(e);
          break;
        case 30:
          Gl(e);
          break;
        default:
          Gl(e);
      }
      t = t.sibling;
    }
  }
  function dl(t, e, l) {
    for (l = l && (e.subtreeFlags & 8772) !== 0, e = e.child; e !== null; ) {
      var a = e.alternate,
        n = t,
        u = e,
        c = u.flags;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          dl(n, u, l), dn(4, u);
          break;
        case 1:
          if (
            (dl(n, u, l),
            (a = u),
            (n = a.stateNode),
            typeof n.componentDidMount == "function")
          )
            try {
              n.componentDidMount();
            } catch (R) {
              pt(a, a.return, R);
            }
          if (((a = u), (n = a.updateQueue), n !== null)) {
            var o = a.stateNode;
            try {
              var y = n.shared.hiddenCallbacks;
              if (y !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < y.length; n++)
                  lo(y[n], o);
            } catch (R) {
              pt(a, a.return, R);
            }
          }
          l && c & 64 && ps(u), hn(u, u.return);
          break;
        case 27:
          Es(u);
        case 26:
        case 5:
          dl(n, u, l), l && a === null && c & 4 && Ss(u), hn(u, u.return);
          break;
        case 12:
          dl(n, u, l);
          break;
        case 13:
          dl(n, u, l), l && c & 4 && Ms(n, u);
          break;
        case 22:
          u.memoizedState === null && dl(n, u, l), hn(u, u.return);
          break;
        case 30:
          break;
        default:
          dl(n, u, l);
      }
      e = e.sibling;
    }
  }
  function jc(t, e) {
    var l = null;
    t !== null &&
      t.memoizedState !== null &&
      t.memoizedState.cachePool !== null &&
      (l = t.memoizedState.cachePool.pool),
      (t = null),
      e.memoizedState !== null &&
        e.memoizedState.cachePool !== null &&
        (t = e.memoizedState.cachePool.pool),
      t !== l && (t != null && t.refCount++, l != null && Ia(l));
  }
  function Lc(t, e) {
    (t = null),
      e.alternate !== null && (t = e.alternate.memoizedState.cache),
      (e = e.memoizedState.cache),
      e !== t && (e.refCount++, t != null && Ia(t));
  }
  function Ue(t, e, l, a) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) _s(t, e, l, a), (e = e.sibling);
  }
  function _s(t, e, l, a) {
    var n = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Ue(t, e, l, a), n & 2048 && dn(9, e);
        break;
      case 1:
        Ue(t, e, l, a);
        break;
      case 3:
        Ue(t, e, l, a),
          n & 2048 &&
            ((t = null),
            e.alternate !== null && (t = e.alternate.memoizedState.cache),
            (e = e.memoizedState.cache),
            e !== t && (e.refCount++, t != null && Ia(t)));
        break;
      case 12:
        if (n & 2048) {
          Ue(t, e, l, a), (t = e.stateNode);
          try {
            var u = e.memoizedProps,
              c = u.id,
              o = u.onPostCommit;
            typeof o == "function" &&
              o(
                c,
                e.alternate === null ? "mount" : "update",
                t.passiveEffectDuration,
                -0
              );
          } catch (y) {
            pt(e, e.return, y);
          }
        } else Ue(t, e, l, a);
        break;
      case 13:
        Ue(t, e, l, a);
        break;
      case 23:
        break;
      case 22:
        (u = e.stateNode),
          (c = e.alternate),
          e.memoizedState !== null
            ? u._visibility & 2
              ? Ue(t, e, l, a)
              : mn(t, e)
            : u._visibility & 2
            ? Ue(t, e, l, a)
            : ((u._visibility |= 2),
              ga(t, e, l, a, (e.subtreeFlags & 10256) !== 0)),
          n & 2048 && jc(c, e);
        break;
      case 24:
        Ue(t, e, l, a), n & 2048 && Lc(e.alternate, e);
        break;
      default:
        Ue(t, e, l, a);
    }
  }
  function ga(t, e, l, a, n) {
    for (n = n && (e.subtreeFlags & 10256) !== 0, e = e.child; e !== null; ) {
      var u = t,
        c = e,
        o = l,
        y = a,
        R = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          ga(u, c, o, y, n), dn(8, c);
          break;
        case 23:
          break;
        case 22:
          var D = c.stateNode;
          c.memoizedState !== null
            ? D._visibility & 2
              ? ga(u, c, o, y, n)
              : mn(u, c)
            : ((D._visibility |= 2), ga(u, c, o, y, n)),
            n && R & 2048 && jc(c.alternate, c);
          break;
        case 24:
          ga(u, c, o, y, n), n && R & 2048 && Lc(c.alternate, c);
          break;
        default:
          ga(u, c, o, y, n);
      }
      e = e.sibling;
    }
  }
  function mn(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var l = t,
          a = e,
          n = a.flags;
        switch (a.tag) {
          case 22:
            mn(l, a), n & 2048 && jc(a.alternate, a);
            break;
          case 24:
            mn(l, a), n & 2048 && Lc(a.alternate, a);
            break;
          default:
            mn(l, a);
        }
        e = e.sibling;
      }
  }
  var yn = 8192;
  function Sa(t) {
    if (t.subtreeFlags & yn)
      for (t = t.child; t !== null; ) xs(t), (t = t.sibling);
  }
  function xs(t) {
    switch (t.tag) {
      case 26:
        Sa(t),
          t.flags & yn &&
            t.memoizedState !== null &&
            B0(Re, t.memoizedState, t.memoizedProps);
        break;
      case 5:
        Sa(t);
        break;
      case 3:
      case 4:
        var e = Re;
        (Re = Xu(t.stateNode.containerInfo)), Sa(t), (Re = e);
        break;
      case 22:
        t.memoizedState === null &&
          ((e = t.alternate),
          e !== null && e.memoizedState !== null
            ? ((e = yn), (yn = 16777216), Sa(t), (yn = e))
            : Sa(t));
        break;
      default:
        Sa(t);
    }
  }
  function Us(t) {
    var e = t.alternate;
    if (e !== null && ((t = e.child), t !== null)) {
      e.child = null;
      do (e = t.sibling), (t.sibling = null), (t = e);
      while (t !== null);
    }
  }
  function vn(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          (Yt = a), Hs(a, t);
        }
      Us(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) Ns(t), (t = t.sibling);
  }
  function Ns(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        vn(t), t.flags & 2048 && ol(9, t, t.return);
        break;
      case 3:
        vn(t);
        break;
      case 12:
        vn(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null &&
        e._visibility & 2 &&
        (t.return === null || t.return.tag !== 13)
          ? ((e._visibility &= -3), xu(t))
          : vn(t);
        break;
      default:
        vn(t);
    }
  }
  function xu(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          (Yt = a), Hs(a, t);
        }
      Us(t);
    }
    for (t = t.child; t !== null; ) {
      switch (((e = t), e.tag)) {
        case 0:
        case 11:
        case 15:
          ol(8, e, e.return), xu(e);
          break;
        case 22:
          (l = e.stateNode),
            l._visibility & 2 && ((l._visibility &= -3), xu(e));
          break;
        default:
          xu(e);
      }
      t = t.sibling;
    }
  }
  function Hs(t, e) {
    for (; Yt !== null; ) {
      var l = Yt;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          ol(8, l, e);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Ia(l.memoizedState.cache);
      }
      if (((a = l.child), a !== null)) (a.return = l), (Yt = a);
      else
        t: for (l = t; Yt !== null; ) {
          a = Yt;
          var n = a.sibling,
            u = a.return;
          if ((Rs(a), a === l)) {
            Yt = null;
            break t;
          }
          if (n !== null) {
            (n.return = u), (Yt = n);
            break t;
          }
          Yt = u;
        }
    }
  }
  var Fm = {
      getCacheForType: function (t) {
        var e = kt(Ct),
          l = e.data.get(t);
        return l === void 0 && ((l = t()), e.data.set(t, l)), l;
      },
    },
    t0 = typeof WeakMap == "function" ? WeakMap : Map,
    st = 0,
    gt = null,
    nt = null,
    it = 0,
    dt = 0,
    oe = null,
    hl = !1,
    ba = !1,
    Gc = !1,
    ke = 0,
    Dt = 0,
    ml = 0,
    Xl = 0,
    Xc = 0,
    Ee = 0,
    Ea = 0,
    pn = null,
    le = null,
    Qc = !1,
    Zc = 0,
    Uu = 1 / 0,
    Nu = null,
    yl = null,
    Qt = 0,
    vl = null,
    Ta = null,
    Aa = 0,
    Vc = 0,
    Kc = null,
    Cs = null,
    gn = 0,
    Jc = null;
  function se() {
    if ((st & 2) !== 0 && it !== 0) return it & -it;
    if (O.T !== null) {
      var t = oa;
      return t !== 0 ? t : tf();
    }
    return $f();
  }
  function ws() {
    Ee === 0 && (Ee = (it & 536870912) === 0 || ot ? Vf() : 536870912);
    var t = be.current;
    return t !== null && (t.flags |= 32), Ee;
  }
  function de(t, e, l) {
    ((t === gt && (dt === 2 || dt === 9)) || t.cancelPendingCommit !== null) &&
      (Ra(t, 0), pl(t, it, Ee, !1)),
      wa(t, l),
      ((st & 2) === 0 || t !== gt) &&
        (t === gt &&
          ((st & 2) === 0 && (Xl |= l), Dt === 4 && pl(t, it, Ee, !1)),
        Ne(t));
  }
  function qs(t, e, l) {
    if ((st & 6) !== 0) throw Error(f(327));
    var a = (!l && (e & 124) === 0 && (e & t.expiredLanes) === 0) || Ca(t, e),
      n = a ? a0(t, e) : Wc(t, e, !0),
      u = a;
    do {
      if (n === 0) {
        ba && !a && pl(t, e, 0, !1);
        break;
      } else {
        if (((l = t.current.alternate), u && !e0(l))) {
          (n = Wc(t, e, !1)), (u = !1);
          continue;
        }
        if (n === 2) {
          if (((u = e), t.errorRecoveryDisabledLanes & u)) var c = 0;
          else
            (c = t.pendingLanes & -536870913),
              (c = c !== 0 ? c : c & 536870912 ? 536870912 : 0);
          if (c !== 0) {
            e = c;
            t: {
              var o = t;
              n = pn;
              var y = o.current.memoizedState.isDehydrated;
              if ((y && (Ra(o, c).flags |= 256), (c = Wc(o, c, !1)), c !== 2)) {
                if (Gc && !y) {
                  (o.errorRecoveryDisabledLanes |= u), (Xl |= u), (n = 4);
                  break t;
                }
                (u = le),
                  (le = n),
                  u !== null && (le === null ? (le = u) : le.push.apply(le, u));
              }
              n = c;
            }
            if (((u = !1), n !== 2)) continue;
          }
        }
        if (n === 1) {
          Ra(t, 0), pl(t, e, 0, !0);
          break;
        }
        t: {
          switch (((a = t), (u = n), u)) {
            case 0:
            case 1:
              throw Error(f(345));
            case 4:
              if ((e & 4194048) !== e) break;
            case 6:
              pl(a, e, Ee, !hl);
              break t;
            case 2:
              le = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(f(329));
          }
          if ((e & 62914560) === e && ((n = Zc + 300 - De()), 10 < n)) {
            if ((pl(a, e, Ee, !hl), Qn(a, 0, !0) !== 0)) break t;
            a.timeoutHandle = sd(
              Bs.bind(null, a, l, le, Nu, Qc, e, Ee, Xl, Ea, hl, u, 2, -0, 0),
              n
            );
            break t;
          }
          Bs(a, l, le, Nu, Qc, e, Ee, Xl, Ea, hl, u, 0, -0, 0);
        }
      }
      break;
    } while (!0);
    Ne(t);
  }
  function Bs(t, e, l, a, n, u, c, o, y, R, D, C, z, M) {
    if (
      ((t.timeoutHandle = -1),
      (C = e.subtreeFlags),
      (C & 8192 || (C & 16785408) === 16785408) &&
        ((zn = { stylesheets: null, count: 0, unsuspend: q0 }),
        xs(e),
        (C = Y0()),
        C !== null))
    ) {
      (t.cancelPendingCommit = C(
        Zs.bind(null, t, e, u, l, a, n, c, o, y, D, 1, z, M)
      )),
        pl(t, u, c, !R);
      return;
    }
    Zs(t, e, u, l, a, n, c, o, y);
  }
  function e0(t) {
    for (var e = t; ; ) {
      var l = e.tag;
      if (
        (l === 0 || l === 11 || l === 15) &&
        e.flags & 16384 &&
        ((l = e.updateQueue), l !== null && ((l = l.stores), l !== null))
      )
        for (var a = 0; a < l.length; a++) {
          var n = l[a],
            u = n.getSnapshot;
          n = n.value;
          try {
            if (!ie(u(), n)) return !1;
          } catch {
            return !1;
          }
        }
      if (((l = e.child), e.subtreeFlags & 16384 && l !== null))
        (l.return = e), (e = l);
      else {
        if (e === t) break;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) return !0;
          e = e.return;
        }
        (e.sibling.return = e.return), (e = e.sibling);
      }
    }
    return !0;
  }
  function pl(t, e, l, a) {
    (e &= ~Xc),
      (e &= ~Xl),
      (t.suspendedLanes |= e),
      (t.pingedLanes &= ~e),
      a && (t.warmLanes |= e),
      (a = t.expirationTimes);
    for (var n = e; 0 < n; ) {
      var u = 31 - ue(n),
        c = 1 << u;
      (a[u] = -1), (n &= ~c);
    }
    l !== 0 && Jf(t, l, e);
  }
  function Hu() {
    return (st & 6) === 0 ? (Sn(0), !1) : !0;
  }
  function kc() {
    if (nt !== null) {
      if (dt === 0) var t = nt.return;
      else (t = nt), (Le = ql = null), sc(t), (va = null), (rn = 0), (t = nt);
      for (; t !== null; ) vs(t.alternate, t), (t = t.return);
      nt = null;
    }
  }
  function Ra(t, e) {
    var l = t.timeoutHandle;
    l !== -1 && ((t.timeoutHandle = -1), S0(l)),
      (l = t.cancelPendingCommit),
      l !== null && ((t.cancelPendingCommit = null), l()),
      kc(),
      (gt = t),
      (nt = l = Be(t.current, null)),
      (it = e),
      (dt = 0),
      (oe = null),
      (hl = !1),
      (ba = Ca(t, e)),
      (Gc = !1),
      (Ea = Ee = Xc = Xl = ml = Dt = 0),
      (le = pn = null),
      (Qc = !1),
      (e & 8) !== 0 && (e |= e & 32);
    var a = t.entangledLanes;
    if (a !== 0)
      for (t = t.entanglements, a &= e; 0 < a; ) {
        var n = 31 - ue(a),
          u = 1 << n;
        (e |= t[n]), (a &= ~u);
      }
    return (ke = e), eu(), l;
  }
  function Ys(t, e) {
    (lt = null),
      (O.H = bu),
      e === Fa || e === ou
        ? ((e = to()), (dt = 3))
        : e === Ir
        ? ((e = to()), (dt = 4))
        : (dt =
            e === ls
              ? 8
              : e !== null &&
                typeof e == "object" &&
                typeof e.then == "function"
              ? 6
              : 1),
      (oe = e),
      nt === null && ((Dt = 1), zu(t, ve(e, t.current)));
  }
  function js() {
    var t = O.H;
    return (O.H = bu), t === null ? bu : t;
  }
  function Ls() {
    var t = O.A;
    return (O.A = Fm), t;
  }
  function $c() {
    (Dt = 4),
      hl || ((it & 4194048) !== it && be.current !== null) || (ba = !0),
      ((ml & 134217727) === 0 && (Xl & 134217727) === 0) ||
        gt === null ||
        pl(gt, it, Ee, !1);
  }
  function Wc(t, e, l) {
    var a = st;
    st |= 2;
    var n = js(),
      u = Ls();
    (gt !== t || it !== e) && ((Nu = null), Ra(t, e)), (e = !1);
    var c = Dt;
    t: do
      try {
        if (dt !== 0 && nt !== null) {
          var o = nt,
            y = oe;
          switch (dt) {
            case 8:
              kc(), (c = 6);
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              be.current === null && (e = !0);
              var R = dt;
              if (((dt = 0), (oe = null), za(t, o, y, R), l && ba)) {
                c = 0;
                break t;
              }
              break;
            default:
              (R = dt), (dt = 0), (oe = null), za(t, o, y, R);
          }
        }
        l0(), (c = Dt);
        break;
      } catch (D) {
        Ys(t, D);
      }
    while (!0);
    return (
      e && t.shellSuspendCounter++,
      (Le = ql = null),
      (st = a),
      (O.H = n),
      (O.A = u),
      nt === null && ((gt = null), (it = 0), eu()),
      c
    );
  }
  function l0() {
    for (; nt !== null; ) Gs(nt);
  }
  function a0(t, e) {
    var l = st;
    st |= 2;
    var a = js(),
      n = Ls();
    gt !== t || it !== e
      ? ((Nu = null), (Uu = De() + 500), Ra(t, e))
      : (ba = Ca(t, e));
    t: do
      try {
        if (dt !== 0 && nt !== null) {
          e = nt;
          var u = oe;
          e: switch (dt) {
            case 1:
              (dt = 0), (oe = null), za(t, e, u, 1);
              break;
            case 2:
            case 9:
              if (Pr(u)) {
                (dt = 0), (oe = null), Xs(e);
                break;
              }
              (e = function () {
                (dt !== 2 && dt !== 9) || gt !== t || (dt = 7), Ne(t);
              }),
                u.then(e, e);
              break t;
            case 3:
              dt = 7;
              break t;
            case 4:
              dt = 5;
              break t;
            case 7:
              Pr(u)
                ? ((dt = 0), (oe = null), Xs(e))
                : ((dt = 0), (oe = null), za(t, e, u, 7));
              break;
            case 5:
              var c = null;
              switch (nt.tag) {
                case 26:
                  c = nt.memoizedState;
                case 5:
                case 27:
                  var o = nt;
                  if (!c || Ad(c)) {
                    (dt = 0), (oe = null);
                    var y = o.sibling;
                    if (y !== null) nt = y;
                    else {
                      var R = o.return;
                      R !== null ? ((nt = R), Cu(R)) : (nt = null);
                    }
                    break e;
                  }
              }
              (dt = 0), (oe = null), za(t, e, u, 5);
              break;
            case 6:
              (dt = 0), (oe = null), za(t, e, u, 6);
              break;
            case 8:
              kc(), (Dt = 6);
              break t;
            default:
              throw Error(f(462));
          }
        }
        n0();
        break;
      } catch (D) {
        Ys(t, D);
      }
    while (!0);
    return (
      (Le = ql = null),
      (O.H = a),
      (O.A = n),
      (st = l),
      nt !== null ? 0 : ((gt = null), (it = 0), eu(), Dt)
    );
  }
  function n0() {
    for (; nt !== null && !Mh(); ) Gs(nt);
  }
  function Gs(t) {
    var e = ms(t.alternate, t, ke);
    (t.memoizedProps = t.pendingProps), e === null ? Cu(t) : (nt = e);
  }
  function Xs(t) {
    var e = t,
      l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = fs(l, e, e.pendingProps, e.type, void 0, it);
        break;
      case 11:
        e = fs(l, e, e.pendingProps, e.type.render, e.ref, it);
        break;
      case 5:
        sc(e);
      default:
        vs(l, e), (e = nt = Xr(e, ke)), (e = ms(l, e, ke));
    }
    (t.memoizedProps = t.pendingProps), e === null ? Cu(t) : (nt = e);
  }
  function za(t, e, l, a) {
    (Le = ql = null), sc(e), (va = null), (rn = 0);
    var n = e.return;
    try {
      if (Jm(t, n, e, l, it)) {
        (Dt = 1), zu(t, ve(l, t.current)), (nt = null);
        return;
      }
    } catch (u) {
      if (n !== null) throw ((nt = n), u);
      (Dt = 1), zu(t, ve(l, t.current)), (nt = null);
      return;
    }
    e.flags & 32768
      ? (ot || a === 1
          ? (t = !0)
          : ba || (it & 536870912) !== 0
          ? (t = !1)
          : ((hl = t = !0),
            (a === 2 || a === 9 || a === 3 || a === 6) &&
              ((a = be.current),
              a !== null && a.tag === 13 && (a.flags |= 16384))),
        Qs(e, t))
      : Cu(e);
  }
  function Cu(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        Qs(e, hl);
        return;
      }
      t = e.return;
      var l = $m(e.alternate, e, ke);
      if (l !== null) {
        nt = l;
        return;
      }
      if (((e = e.sibling), e !== null)) {
        nt = e;
        return;
      }
      nt = e = t;
    } while (e !== null);
    Dt === 0 && (Dt = 5);
  }
  function Qs(t, e) {
    do {
      var l = Wm(t.alternate, t);
      if (l !== null) {
        (l.flags &= 32767), (nt = l);
        return;
      }
      if (
        ((l = t.return),
        l !== null &&
          ((l.flags |= 32768), (l.subtreeFlags = 0), (l.deletions = null)),
        !e && ((t = t.sibling), t !== null))
      ) {
        nt = t;
        return;
      }
      nt = t = l;
    } while (t !== null);
    (Dt = 6), (nt = null);
  }
  function Zs(t, e, l, a, n, u, c, o, y) {
    t.cancelPendingCommit = null;
    do wu();
    while (Qt !== 0);
    if ((st & 6) !== 0) throw Error(f(327));
    if (e !== null) {
      if (e === t.current) throw Error(f(177));
      if (
        ((u = e.lanes | e.childLanes),
        (u |= Li),
        qh(t, l, u, c, o, y),
        t === gt && ((nt = gt = null), (it = 0)),
        (Ta = e),
        (vl = t),
        (Aa = l),
        (Vc = u),
        (Kc = n),
        (Cs = a),
        (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0
          ? ((t.callbackNode = null),
            (t.callbackPriority = 0),
            f0(Ln, function () {
              return $s(), null;
            }))
          : ((t.callbackNode = null), (t.callbackPriority = 0)),
        (a = (e.flags & 13878) !== 0),
        (e.subtreeFlags & 13878) !== 0 || a)
      ) {
        (a = O.T), (O.T = null), (n = j.p), (j.p = 2), (c = st), (st |= 4);
        try {
          Im(t, e, l);
        } finally {
          (st = c), (j.p = n), (O.T = a);
        }
      }
      (Qt = 1), Vs(), Ks(), Js();
    }
  }
  function Vs() {
    if (Qt === 1) {
      Qt = 0;
      var t = vl,
        e = Ta,
        l = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || l) {
        (l = O.T), (O.T = null);
        var a = j.p;
        j.p = 2;
        var n = st;
        st |= 4;
        try {
          Ds(e, t);
          var u = rf,
            c = Nr(t.containerInfo),
            o = u.focusedElem,
            y = u.selectionRange;
          if (
            c !== o &&
            o &&
            o.ownerDocument &&
            Ur(o.ownerDocument.documentElement, o)
          ) {
            if (y !== null && wi(o)) {
              var R = y.start,
                D = y.end;
              if ((D === void 0 && (D = R), "selectionStart" in o))
                (o.selectionStart = R),
                  (o.selectionEnd = Math.min(D, o.value.length));
              else {
                var C = o.ownerDocument || document,
                  z = (C && C.defaultView) || window;
                if (z.getSelection) {
                  var M = z.getSelection(),
                    W = o.textContent.length,
                    J = Math.min(y.start, W),
                    yt = y.end === void 0 ? J : Math.min(y.end, W);
                  !M.extend && J > yt && ((c = yt), (yt = J), (J = c));
                  var b = xr(o, J),
                    g = xr(o, yt);
                  if (
                    b &&
                    g &&
                    (M.rangeCount !== 1 ||
                      M.anchorNode !== b.node ||
                      M.anchorOffset !== b.offset ||
                      M.focusNode !== g.node ||
                      M.focusOffset !== g.offset)
                  ) {
                    var E = C.createRange();
                    E.setStart(b.node, b.offset),
                      M.removeAllRanges(),
                      J > yt
                        ? (M.addRange(E), M.extend(g.node, g.offset))
                        : (E.setEnd(g.node, g.offset), M.addRange(E));
                  }
                }
              }
            }
            for (C = [], M = o; (M = M.parentNode); )
              M.nodeType === 1 &&
                C.push({ element: M, left: M.scrollLeft, top: M.scrollTop });
            for (
              typeof o.focus == "function" && o.focus(), o = 0;
              o < C.length;
              o++
            ) {
              var _ = C[o];
              (_.element.scrollLeft = _.left), (_.element.scrollTop = _.top);
            }
          }
          (Ju = !!ff), (rf = ff = null);
        } finally {
          (st = n), (j.p = a), (O.T = l);
        }
      }
      (t.current = e), (Qt = 2);
    }
  }
  function Ks() {
    if (Qt === 2) {
      Qt = 0;
      var t = vl,
        e = Ta,
        l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        (l = O.T), (O.T = null);
        var a = j.p;
        j.p = 2;
        var n = st;
        st |= 4;
        try {
          As(t, e.alternate, e);
        } finally {
          (st = n), (j.p = a), (O.T = l);
        }
      }
      Qt = 3;
    }
  }
  function Js() {
    if (Qt === 4 || Qt === 3) {
      (Qt = 0), Dh();
      var t = vl,
        e = Ta,
        l = Aa,
        a = Cs;
      (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0
        ? (Qt = 5)
        : ((Qt = 0), (Ta = vl = null), ks(t, t.pendingLanes));
      var n = t.pendingLanes;
      if (
        (n === 0 && (yl = null),
        mi(l),
        (e = e.stateNode),
        ne && typeof ne.onCommitFiberRoot == "function")
      )
        try {
          ne.onCommitFiberRoot(Ha, e, void 0, (e.current.flags & 128) === 128);
        } catch {}
      if (a !== null) {
        (e = O.T), (n = j.p), (j.p = 2), (O.T = null);
        try {
          for (var u = t.onRecoverableError, c = 0; c < a.length; c++) {
            var o = a[c];
            u(o.value, { componentStack: o.stack });
          }
        } finally {
          (O.T = e), (j.p = n);
        }
      }
      (Aa & 3) !== 0 && wu(),
        Ne(t),
        (n = t.pendingLanes),
        (l & 4194090) !== 0 && (n & 42) !== 0
          ? t === Jc
            ? gn++
            : ((gn = 0), (Jc = t))
          : (gn = 0),
        Sn(0);
    }
  }
  function ks(t, e) {
    (t.pooledCacheLanes &= e) === 0 &&
      ((e = t.pooledCache), e != null && ((t.pooledCache = null), Ia(e)));
  }
  function wu(t) {
    return Vs(), Ks(), Js(), $s();
  }
  function $s() {
    if (Qt !== 5) return !1;
    var t = vl,
      e = Vc;
    Vc = 0;
    var l = mi(Aa),
      a = O.T,
      n = j.p;
    try {
      (j.p = 32 > l ? 32 : l), (O.T = null), (l = Kc), (Kc = null);
      var u = vl,
        c = Aa;
      if (((Qt = 0), (Ta = vl = null), (Aa = 0), (st & 6) !== 0))
        throw Error(f(331));
      var o = st;
      if (
        ((st |= 4),
        Ns(u.current),
        _s(u, u.current, c, l),
        (st = o),
        Sn(0, !1),
        ne && typeof ne.onPostCommitFiberRoot == "function")
      )
        try {
          ne.onPostCommitFiberRoot(Ha, u);
        } catch {}
      return !0;
    } finally {
      (j.p = n), (O.T = a), ks(t, e);
    }
  }
  function Ws(t, e, l) {
    (e = ve(l, e)),
      (e = zc(t.stateNode, e, 2)),
      (t = il(t, e, 2)),
      t !== null && (wa(t, 2), Ne(t));
  }
  function pt(t, e, l) {
    if (t.tag === 3) Ws(t, t, l);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          Ws(e, t, l);
          break;
        } else if (e.tag === 1) {
          var a = e.stateNode;
          if (
            typeof e.type.getDerivedStateFromError == "function" ||
            (typeof a.componentDidCatch == "function" &&
              (yl === null || !yl.has(a)))
          ) {
            (t = ve(l, t)),
              (l = ts(2)),
              (a = il(e, l, 2)),
              a !== null && (es(l, a, e, t), wa(a, 2), Ne(a));
            break;
          }
        }
        e = e.return;
      }
  }
  function Ic(t, e, l) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new t0();
      var n = new Set();
      a.set(e, n);
    } else (n = a.get(e)), n === void 0 && ((n = new Set()), a.set(e, n));
    n.has(l) ||
      ((Gc = !0), n.add(l), (t = u0.bind(null, t, e, l)), e.then(t, t));
  }
  function u0(t, e, l) {
    var a = t.pingCache;
    a !== null && a.delete(e),
      (t.pingedLanes |= t.suspendedLanes & l),
      (t.warmLanes &= ~l),
      gt === t &&
        (it & l) === l &&
        (Dt === 4 || (Dt === 3 && (it & 62914560) === it && 300 > De() - Zc)
          ? (st & 2) === 0 && Ra(t, 0)
          : (Xc |= l),
        Ea === it && (Ea = 0)),
      Ne(t);
  }
  function Is(t, e) {
    e === 0 && (e = Kf()), (t = ia(t, e)), t !== null && (wa(t, e), Ne(t));
  }
  function i0(t) {
    var e = t.memoizedState,
      l = 0;
    e !== null && (l = e.retryLane), Is(t, l);
  }
  function c0(t, e) {
    var l = 0;
    switch (t.tag) {
      case 13:
        var a = t.stateNode,
          n = t.memoizedState;
        n !== null && (l = n.retryLane);
        break;
      case 19:
        a = t.stateNode;
        break;
      case 22:
        a = t.stateNode._retryCache;
        break;
      default:
        throw Error(f(314));
    }
    a !== null && a.delete(e), Is(t, l);
  }
  function f0(t, e) {
    return oi(t, e);
  }
  var qu = null,
    Ma = null,
    Pc = !1,
    Bu = !1,
    Fc = !1,
    Ql = 0;
  function Ne(t) {
    t !== Ma &&
      t.next === null &&
      (Ma === null ? (qu = Ma = t) : (Ma = Ma.next = t)),
      (Bu = !0),
      Pc || ((Pc = !0), o0());
  }
  function Sn(t, e) {
    if (!Fc && Bu) {
      Fc = !0;
      do
        for (var l = !1, a = qu; a !== null; ) {
          if (t !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var u = 0;
            else {
              var c = a.suspendedLanes,
                o = a.pingedLanes;
              (u = (1 << (31 - ue(42 | t) + 1)) - 1),
                (u &= n & ~(c & ~o)),
                (u = u & 201326741 ? (u & 201326741) | 1 : u ? u | 2 : 0);
            }
            u !== 0 && ((l = !0), ed(a, u));
          } else
            (u = it),
              (u = Qn(
                a,
                a === gt ? u : 0,
                a.cancelPendingCommit !== null || a.timeoutHandle !== -1
              )),
              (u & 3) === 0 || Ca(a, u) || ((l = !0), ed(a, u));
          a = a.next;
        }
      while (l);
      Fc = !1;
    }
  }
  function r0() {
    Ps();
  }
  function Ps() {
    Bu = Pc = !1;
    var t = 0;
    Ql !== 0 && (g0() && (t = Ql), (Ql = 0));
    for (var e = De(), l = null, a = qu; a !== null; ) {
      var n = a.next,
        u = Fs(a, e);
      u === 0
        ? ((a.next = null),
          l === null ? (qu = n) : (l.next = n),
          n === null && (Ma = l))
        : ((l = a), (t !== 0 || (u & 3) !== 0) && (Bu = !0)),
        (a = n);
    }
    Sn(t);
  }
  function Fs(t, e) {
    for (
      var l = t.suspendedLanes,
        a = t.pingedLanes,
        n = t.expirationTimes,
        u = t.pendingLanes & -62914561;
      0 < u;

    ) {
      var c = 31 - ue(u),
        o = 1 << c,
        y = n[c];
      y === -1
        ? ((o & l) === 0 || (o & a) !== 0) && (n[c] = wh(o, e))
        : y <= e && (t.expiredLanes |= o),
        (u &= ~o);
    }
    if (
      ((e = gt),
      (l = it),
      (l = Qn(
        t,
        t === e ? l : 0,
        t.cancelPendingCommit !== null || t.timeoutHandle !== -1
      )),
      (a = t.callbackNode),
      l === 0 ||
        (t === e && (dt === 2 || dt === 9)) ||
        t.cancelPendingCommit !== null)
    )
      return (
        a !== null && a !== null && si(a),
        (t.callbackNode = null),
        (t.callbackPriority = 0)
      );
    if ((l & 3) === 0 || Ca(t, l)) {
      if (((e = l & -l), e === t.callbackPriority)) return e;
      switch ((a !== null && si(a), mi(l))) {
        case 2:
        case 8:
          l = Qf;
          break;
        case 32:
          l = Ln;
          break;
        case 268435456:
          l = Zf;
          break;
        default:
          l = Ln;
      }
      return (
        (a = td.bind(null, t)),
        (l = oi(l, a)),
        (t.callbackPriority = e),
        (t.callbackNode = l),
        e
      );
    }
    return (
      a !== null && a !== null && si(a),
      (t.callbackPriority = 2),
      (t.callbackNode = null),
      2
    );
  }
  function td(t, e) {
    if (Qt !== 0 && Qt !== 5)
      return (t.callbackNode = null), (t.callbackPriority = 0), null;
    var l = t.callbackNode;
    if (wu() && t.callbackNode !== l) return null;
    var a = it;
    return (
      (a = Qn(
        t,
        t === gt ? a : 0,
        t.cancelPendingCommit !== null || t.timeoutHandle !== -1
      )),
      a === 0
        ? null
        : (qs(t, a, e),
          Fs(t, De()),
          t.callbackNode != null && t.callbackNode === l
            ? td.bind(null, t)
            : null)
    );
  }
  function ed(t, e) {
    if (wu()) return null;
    qs(t, e, !0);
  }
  function o0() {
    b0(function () {
      (st & 6) !== 0 ? oi(Xf, r0) : Ps();
    });
  }
  function tf() {
    return Ql === 0 && (Ql = Vf()), Ql;
  }
  function ld(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean"
      ? null
      : typeof t == "function"
      ? t
      : kn("" + t);
  }
  function ad(t, e) {
    var l = e.ownerDocument.createElement("input");
    return (
      (l.name = e.name),
      (l.value = e.value),
      t.id && l.setAttribute("form", t.id),
      e.parentNode.insertBefore(l, e),
      (t = new FormData(t)),
      l.parentNode.removeChild(l),
      t
    );
  }
  function s0(t, e, l, a, n) {
    if (e === "submit" && l && l.stateNode === n) {
      var u = ld((n[Pt] || null).action),
        c = a.submitter;
      c &&
        ((e = (e = c[Pt] || null)
          ? ld(e.formAction)
          : c.getAttribute("formAction")),
        e !== null && ((u = e), (c = null)));
      var o = new Pn("action", "action", null, a, n);
      t.push({
        event: o,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (a.defaultPrevented) {
                if (Ql !== 0) {
                  var y = c ? ad(n, c) : new FormData(n);
                  bc(
                    l,
                    { pending: !0, data: y, method: n.method, action: u },
                    null,
                    y
                  );
                }
              } else
                typeof u == "function" &&
                  (o.preventDefault(),
                  (y = c ? ad(n, c) : new FormData(n)),
                  bc(
                    l,
                    { pending: !0, data: y, method: n.method, action: u },
                    u,
                    y
                  ));
            },
            currentTarget: n,
          },
        ],
      });
    }
  }
  for (var ef = 0; ef < ji.length; ef++) {
    var lf = ji[ef],
      d0 = lf.toLowerCase(),
      h0 = lf[0].toUpperCase() + lf.slice(1);
    Ae(d0, "on" + h0);
  }
  Ae(wr, "onAnimationEnd"),
    Ae(qr, "onAnimationIteration"),
    Ae(Br, "onAnimationStart"),
    Ae("dblclick", "onDoubleClick"),
    Ae("focusin", "onFocus"),
    Ae("focusout", "onBlur"),
    Ae(xm, "onTransitionRun"),
    Ae(Um, "onTransitionStart"),
    Ae(Nm, "onTransitionCancel"),
    Ae(Yr, "onTransitionEnd"),
    Wl("onMouseEnter", ["mouseout", "mouseover"]),
    Wl("onMouseLeave", ["mouseout", "mouseover"]),
    Wl("onPointerEnter", ["pointerout", "pointerover"]),
    Wl("onPointerLeave", ["pointerout", "pointerover"]),
    Dl(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " "
      )
    ),
    Dl(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " "
      )
    ),
    Dl("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    Dl(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" ")
    ),
    Dl(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" ")
    ),
    Dl(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
    );
  var bn =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " "
      ),
    m0 = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(bn)
    );
  function nd(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var a = t[l],
        n = a.event;
      a = a.listeners;
      t: {
        var u = void 0;
        if (e)
          for (var c = a.length - 1; 0 <= c; c--) {
            var o = a[c],
              y = o.instance,
              R = o.currentTarget;
            if (((o = o.listener), y !== u && n.isPropagationStopped()))
              break t;
            (u = o), (n.currentTarget = R);
            try {
              u(n);
            } catch (D) {
              Ru(D);
            }
            (n.currentTarget = null), (u = y);
          }
        else
          for (c = 0; c < a.length; c++) {
            if (
              ((o = a[c]),
              (y = o.instance),
              (R = o.currentTarget),
              (o = o.listener),
              y !== u && n.isPropagationStopped())
            )
              break t;
            (u = o), (n.currentTarget = R);
            try {
              u(n);
            } catch (D) {
              Ru(D);
            }
            (n.currentTarget = null), (u = y);
          }
      }
    }
  }
  function ut(t, e) {
    var l = e[yi];
    l === void 0 && (l = e[yi] = new Set());
    var a = t + "__bubble";
    l.has(a) || (ud(e, t, 2, !1), l.add(a));
  }
  function af(t, e, l) {
    var a = 0;
    e && (a |= 4), ud(l, t, a, e);
  }
  var Yu = "_reactListening" + Math.random().toString(36).slice(2);
  function nf(t) {
    if (!t[Yu]) {
      (t[Yu] = !0),
        If.forEach(function (l) {
          l !== "selectionchange" && (m0.has(l) || af(l, !1, t), af(l, !0, t));
        });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Yu] || ((e[Yu] = !0), af("selectionchange", !1, e));
    }
  }
  function ud(t, e, l, a) {
    switch (_d(e)) {
      case 2:
        var n = G0;
        break;
      case 8:
        n = X0;
        break;
      default:
        n = Sf;
    }
    (l = n.bind(null, e, l, t)),
      (n = void 0),
      !Mi ||
        (e !== "touchstart" && e !== "touchmove" && e !== "wheel") ||
        (n = !0),
      a
        ? n !== void 0
          ? t.addEventListener(e, l, { capture: !0, passive: n })
          : t.addEventListener(e, l, !0)
        : n !== void 0
        ? t.addEventListener(e, l, { passive: n })
        : t.addEventListener(e, l, !1);
  }
  function uf(t, e, l, a, n) {
    var u = a;
    if ((e & 1) === 0 && (e & 2) === 0 && a !== null)
      t: for (;;) {
        if (a === null) return;
        var c = a.tag;
        if (c === 3 || c === 4) {
          var o = a.stateNode.containerInfo;
          if (o === n) break;
          if (c === 4)
            for (c = a.return; c !== null; ) {
              var y = c.tag;
              if ((y === 3 || y === 4) && c.stateNode.containerInfo === n)
                return;
              c = c.return;
            }
          for (; o !== null; ) {
            if (((c = Jl(o)), c === null)) return;
            if (((y = c.tag), y === 5 || y === 6 || y === 26 || y === 27)) {
              a = u = c;
              continue t;
            }
            o = o.parentNode;
          }
        }
        a = a.return;
      }
    sr(function () {
      var R = u,
        D = Ri(l),
        C = [];
      t: {
        var z = jr.get(t);
        if (z !== void 0) {
          var M = Pn,
            W = t;
          switch (t) {
            case "keypress":
              if (Wn(l) === 0) break t;
            case "keydown":
            case "keyup":
              M = fm;
              break;
            case "focusin":
              (W = "focus"), (M = xi);
              break;
            case "focusout":
              (W = "blur"), (M = xi);
              break;
            case "beforeblur":
            case "afterblur":
              M = xi;
              break;
            case "click":
              if (l.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              M = mr;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              M = Wh;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              M = sm;
              break;
            case wr:
            case qr:
            case Br:
              M = Fh;
              break;
            case Yr:
              M = hm;
              break;
            case "scroll":
            case "scrollend":
              M = kh;
              break;
            case "wheel":
              M = ym;
              break;
            case "copy":
            case "cut":
            case "paste":
              M = em;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              M = vr;
              break;
            case "toggle":
            case "beforetoggle":
              M = pm;
          }
          var J = (e & 4) !== 0,
            yt = !J && (t === "scroll" || t === "scrollend"),
            b = J ? (z !== null ? z + "Capture" : null) : z;
          J = [];
          for (var g = R, E; g !== null; ) {
            var _ = g;
            if (
              ((E = _.stateNode),
              (_ = _.tag),
              (_ !== 5 && _ !== 26 && _ !== 27) ||
                E === null ||
                b === null ||
                ((_ = Ya(g, b)), _ != null && J.push(En(g, _, E))),
              yt)
            )
              break;
            g = g.return;
          }
          0 < J.length &&
            ((z = new M(z, W, null, l, D)), C.push({ event: z, listeners: J }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (
            ((z = t === "mouseover" || t === "pointerover"),
            (M = t === "mouseout" || t === "pointerout"),
            z &&
              l !== Ai &&
              (W = l.relatedTarget || l.fromElement) &&
              (Jl(W) || W[Kl]))
          )
            break t;
          if (
            (M || z) &&
            ((z =
              D.window === D
                ? D
                : (z = D.ownerDocument)
                ? z.defaultView || z.parentWindow
                : window),
            M
              ? ((W = l.relatedTarget || l.toElement),
                (M = R),
                (W = W ? Jl(W) : null),
                W !== null &&
                  ((yt = m(W)),
                  (J = W.tag),
                  W !== yt || (J !== 5 && J !== 27 && J !== 6)) &&
                  (W = null))
              : ((M = null), (W = R)),
            M !== W)
          ) {
            if (
              ((J = mr),
              (_ = "onMouseLeave"),
              (b = "onMouseEnter"),
              (g = "mouse"),
              (t === "pointerout" || t === "pointerover") &&
                ((J = vr),
                (_ = "onPointerLeave"),
                (b = "onPointerEnter"),
                (g = "pointer")),
              (yt = M == null ? z : Ba(M)),
              (E = W == null ? z : Ba(W)),
              (z = new J(_, g + "leave", M, l, D)),
              (z.target = yt),
              (z.relatedTarget = E),
              (_ = null),
              Jl(D) === R &&
                ((J = new J(b, g + "enter", W, l, D)),
                (J.target = E),
                (J.relatedTarget = yt),
                (_ = J)),
              (yt = _),
              M && W)
            )
              e: {
                for (J = M, b = W, g = 0, E = J; E; E = Da(E)) g++;
                for (E = 0, _ = b; _; _ = Da(_)) E++;
                for (; 0 < g - E; ) (J = Da(J)), g--;
                for (; 0 < E - g; ) (b = Da(b)), E--;
                for (; g--; ) {
                  if (J === b || (b !== null && J === b.alternate)) break e;
                  (J = Da(J)), (b = Da(b));
                }
                J = null;
              }
            else J = null;
            M !== null && id(C, z, M, J, !1),
              W !== null && yt !== null && id(C, yt, W, J, !0);
          }
        }
        t: {
          if (
            ((z = R ? Ba(R) : window),
            (M = z.nodeName && z.nodeName.toLowerCase()),
            M === "select" || (M === "input" && z.type === "file"))
          )
            var Q = Rr;
          else if (Tr(z))
            if (zr) Q = Dm;
            else {
              Q = zm;
              var at = Rm;
            }
          else
            (M = z.nodeName),
              !M ||
              M.toLowerCase() !== "input" ||
              (z.type !== "checkbox" && z.type !== "radio")
                ? R && Ti(R.elementType) && (Q = Rr)
                : (Q = Mm);
          if (Q && (Q = Q(t, R))) {
            Ar(C, Q, l, D);
            break t;
          }
          at && at(t, z, R),
            t === "focusout" &&
              R &&
              z.type === "number" &&
              R.memoizedProps.value != null &&
              Ei(z, "number", z.value);
        }
        switch (((at = R ? Ba(R) : window), t)) {
          case "focusin":
            (Tr(at) || at.contentEditable === "true") &&
              ((aa = at), (qi = R), (Ka = null));
            break;
          case "focusout":
            Ka = qi = aa = null;
            break;
          case "mousedown":
            Bi = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            (Bi = !1), Hr(C, l, D);
            break;
          case "selectionchange":
            if (_m) break;
          case "keydown":
          case "keyup":
            Hr(C, l, D);
        }
        var V;
        if (Ni)
          t: {
            switch (t) {
              case "compositionstart":
                var k = "onCompositionStart";
                break t;
              case "compositionend":
                k = "onCompositionEnd";
                break t;
              case "compositionupdate":
                k = "onCompositionUpdate";
                break t;
            }
            k = void 0;
          }
        else
          la
            ? br(t, l) && (k = "onCompositionEnd")
            : t === "keydown" &&
              l.keyCode === 229 &&
              (k = "onCompositionStart");
        k &&
          (pr &&
            l.locale !== "ko" &&
            (la || k !== "onCompositionStart"
              ? k === "onCompositionEnd" && la && (V = dr())
              : ((ll = D),
                (Di = "value" in ll ? ll.value : ll.textContent),
                (la = !0))),
          (at = ju(R, k)),
          0 < at.length &&
            ((k = new yr(k, t, null, l, D)),
            C.push({ event: k, listeners: at }),
            V ? (k.data = V) : ((V = Er(l)), V !== null && (k.data = V)))),
          (V = Sm ? bm(t, l) : Em(t, l)) &&
            ((k = ju(R, "onBeforeInput")),
            0 < k.length &&
              ((at = new yr("onBeforeInput", "beforeinput", null, l, D)),
              C.push({ event: at, listeners: k }),
              (at.data = V))),
          s0(C, t, R, l, D);
      }
      nd(C, e);
    });
  }
  function En(t, e, l) {
    return { instance: t, listener: e, currentTarget: l };
  }
  function ju(t, e) {
    for (var l = e + "Capture", a = []; t !== null; ) {
      var n = t,
        u = n.stateNode;
      if (
        ((n = n.tag),
        (n !== 5 && n !== 26 && n !== 27) ||
          u === null ||
          ((n = Ya(t, l)),
          n != null && a.unshift(En(t, n, u)),
          (n = Ya(t, e)),
          n != null && a.push(En(t, n, u))),
        t.tag === 3)
      )
        return a;
      t = t.return;
    }
    return [];
  }
  function Da(t) {
    if (t === null) return null;
    do t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function id(t, e, l, a, n) {
    for (var u = e._reactName, c = []; l !== null && l !== a; ) {
      var o = l,
        y = o.alternate,
        R = o.stateNode;
      if (((o = o.tag), y !== null && y === a)) break;
      (o !== 5 && o !== 26 && o !== 27) ||
        R === null ||
        ((y = R),
        n
          ? ((R = Ya(l, u)), R != null && c.unshift(En(l, R, y)))
          : n || ((R = Ya(l, u)), R != null && c.push(En(l, R, y)))),
        (l = l.return);
    }
    c.length !== 0 && t.push({ event: e, listeners: c });
  }
  var y0 = /\r\n?/g,
    v0 = /\u0000|\uFFFD/g;
  function cd(t) {
    return (typeof t == "string" ? t : "" + t)
      .replace(
        y0,
        `
`
      )
      .replace(v0, "");
  }
  function fd(t, e) {
    return (e = cd(e)), cd(t) === e;
  }
  function Lu() {}
  function mt(t, e, l, a, n, u) {
    switch (l) {
      case "children":
        typeof a == "string"
          ? e === "body" || (e === "textarea" && a === "") || Fl(t, a)
          : (typeof a == "number" || typeof a == "bigint") &&
            e !== "body" &&
            Fl(t, "" + a);
        break;
      case "className":
        Vn(t, "class", a);
        break;
      case "tabIndex":
        Vn(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Vn(t, l, a);
        break;
      case "style":
        rr(t, a, u);
        break;
      case "data":
        if (e !== "object") {
          Vn(t, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (e !== "a" || l !== "href")) {
          t.removeAttribute(l);
          break;
        }
        if (
          a == null ||
          typeof a == "function" ||
          typeof a == "symbol" ||
          typeof a == "boolean"
        ) {
          t.removeAttribute(l);
          break;
        }
        (a = kn("" + a)), t.setAttribute(l, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          t.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof u == "function" &&
            (l === "formAction"
              ? (e !== "input" && mt(t, e, "name", n.name, n, null),
                mt(t, e, "formEncType", n.formEncType, n, null),
                mt(t, e, "formMethod", n.formMethod, n, null),
                mt(t, e, "formTarget", n.formTarget, n, null))
              : (mt(t, e, "encType", n.encType, n, null),
                mt(t, e, "method", n.method, n, null),
                mt(t, e, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(l);
          break;
        }
        (a = kn("" + a)), t.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (t.onclick = Lu);
        break;
      case "onScroll":
        a != null && ut("scroll", t);
        break;
      case "onScrollEnd":
        a != null && ut("scrollend", t);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a)) throw Error(f(61));
          if (((l = a.__html), l != null)) {
            if (n.children != null) throw Error(f(60));
            t.innerHTML = l;
          }
        }
        break;
      case "multiple":
        t.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        t.muted = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (
          a == null ||
          typeof a == "function" ||
          typeof a == "boolean" ||
          typeof a == "symbol"
        ) {
          t.removeAttribute("xlink:href");
          break;
        }
        (l = kn("" + a)),
          t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", l);
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol"
          ? t.setAttribute(l, "" + a)
          : t.removeAttribute(l);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        a && typeof a != "function" && typeof a != "symbol"
          ? t.setAttribute(l, "")
          : t.removeAttribute(l);
        break;
      case "capture":
      case "download":
        a === !0
          ? t.setAttribute(l, "")
          : a !== !1 &&
            a != null &&
            typeof a != "function" &&
            typeof a != "symbol"
          ? t.setAttribute(l, a)
          : t.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null &&
        typeof a != "function" &&
        typeof a != "symbol" &&
        !isNaN(a) &&
        1 <= a
          ? t.setAttribute(l, a)
          : t.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a)
          ? t.removeAttribute(l)
          : t.setAttribute(l, a);
        break;
      case "popover":
        ut("beforetoggle", t), ut("toggle", t), Zn(t, "popover", a);
        break;
      case "xlinkActuate":
        we(t, "http://www.w3.org/1999/xlink", "xlink:actuate", a);
        break;
      case "xlinkArcrole":
        we(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", a);
        break;
      case "xlinkRole":
        we(t, "http://www.w3.org/1999/xlink", "xlink:role", a);
        break;
      case "xlinkShow":
        we(t, "http://www.w3.org/1999/xlink", "xlink:show", a);
        break;
      case "xlinkTitle":
        we(t, "http://www.w3.org/1999/xlink", "xlink:title", a);
        break;
      case "xlinkType":
        we(t, "http://www.w3.org/1999/xlink", "xlink:type", a);
        break;
      case "xmlBase":
        we(t, "http://www.w3.org/XML/1998/namespace", "xml:base", a);
        break;
      case "xmlLang":
        we(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", a);
        break;
      case "xmlSpace":
        we(t, "http://www.w3.org/XML/1998/namespace", "xml:space", a);
        break;
      case "is":
        Zn(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < l.length) ||
          (l[0] !== "o" && l[0] !== "O") ||
          (l[1] !== "n" && l[1] !== "N")) &&
          ((l = Kh.get(l) || l), Zn(t, l, a));
    }
  }
  function cf(t, e, l, a, n, u) {
    switch (l) {
      case "style":
        rr(t, a, u);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a)) throw Error(f(61));
          if (((l = a.__html), l != null)) {
            if (n.children != null) throw Error(f(60));
            t.innerHTML = l;
          }
        }
        break;
      case "children":
        typeof a == "string"
          ? Fl(t, a)
          : (typeof a == "number" || typeof a == "bigint") && Fl(t, "" + a);
        break;
      case "onScroll":
        a != null && ut("scroll", t);
        break;
      case "onScrollEnd":
        a != null && ut("scrollend", t);
        break;
      case "onClick":
        a != null && (t.onclick = Lu);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!Pf.hasOwnProperty(l))
          t: {
            if (
              l[0] === "o" &&
              l[1] === "n" &&
              ((n = l.endsWith("Capture")),
              (e = l.slice(2, n ? l.length - 7 : void 0)),
              (u = t[Pt] || null),
              (u = u != null ? u[l] : null),
              typeof u == "function" && t.removeEventListener(e, u, n),
              typeof a == "function")
            ) {
              typeof u != "function" &&
                u !== null &&
                (l in t
                  ? (t[l] = null)
                  : t.hasAttribute(l) && t.removeAttribute(l)),
                t.addEventListener(e, a, n);
              break t;
            }
            l in t
              ? (t[l] = a)
              : a === !0
              ? t.setAttribute(l, "")
              : Zn(t, l, a);
          }
    }
  }
  function Zt(t, e, l) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        ut("error", t), ut("load", t);
        var a = !1,
          n = !1,
          u;
        for (u in l)
          if (l.hasOwnProperty(u)) {
            var c = l[u];
            if (c != null)
              switch (u) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(f(137, e));
                default:
                  mt(t, e, u, c, l, null);
              }
          }
        n && mt(t, e, "srcSet", l.srcSet, l, null),
          a && mt(t, e, "src", l.src, l, null);
        return;
      case "input":
        ut("invalid", t);
        var o = (u = c = n = null),
          y = null,
          R = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var D = l[a];
            if (D != null)
              switch (a) {
                case "name":
                  n = D;
                  break;
                case "type":
                  c = D;
                  break;
                case "checked":
                  y = D;
                  break;
                case "defaultChecked":
                  R = D;
                  break;
                case "value":
                  u = D;
                  break;
                case "defaultValue":
                  o = D;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (D != null) throw Error(f(137, e));
                  break;
                default:
                  mt(t, e, a, D, l, null);
              }
          }
        ur(t, u, o, y, R, c, n, !1), Kn(t);
        return;
      case "select":
        ut("invalid", t), (a = c = u = null);
        for (n in l)
          if (l.hasOwnProperty(n) && ((o = l[n]), o != null))
            switch (n) {
              case "value":
                u = o;
                break;
              case "defaultValue":
                c = o;
                break;
              case "multiple":
                a = o;
              default:
                mt(t, e, n, o, l, null);
            }
        (e = u),
          (l = c),
          (t.multiple = !!a),
          e != null ? Pl(t, !!a, e, !1) : l != null && Pl(t, !!a, l, !0);
        return;
      case "textarea":
        ut("invalid", t), (u = n = a = null);
        for (c in l)
          if (l.hasOwnProperty(c) && ((o = l[c]), o != null))
            switch (c) {
              case "value":
                a = o;
                break;
              case "defaultValue":
                n = o;
                break;
              case "children":
                u = o;
                break;
              case "dangerouslySetInnerHTML":
                if (o != null) throw Error(f(91));
                break;
              default:
                mt(t, e, c, o, l, null);
            }
        cr(t, a, n, u), Kn(t);
        return;
      case "option":
        for (y in l)
          if (l.hasOwnProperty(y) && ((a = l[y]), a != null))
            switch (y) {
              case "selected":
                t.selected =
                  a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                mt(t, e, y, a, l, null);
            }
        return;
      case "dialog":
        ut("beforetoggle", t), ut("toggle", t), ut("cancel", t), ut("close", t);
        break;
      case "iframe":
      case "object":
        ut("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < bn.length; a++) ut(bn[a], t);
        break;
      case "image":
        ut("error", t), ut("load", t);
        break;
      case "details":
        ut("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        ut("error", t), ut("load", t);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (R in l)
          if (l.hasOwnProperty(R) && ((a = l[R]), a != null))
            switch (R) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(f(137, e));
              default:
                mt(t, e, R, a, l, null);
            }
        return;
      default:
        if (Ti(e)) {
          for (D in l)
            l.hasOwnProperty(D) &&
              ((a = l[D]), a !== void 0 && cf(t, e, D, a, l, void 0));
          return;
        }
    }
    for (o in l)
      l.hasOwnProperty(o) && ((a = l[o]), a != null && mt(t, e, o, a, l, null));
  }
  function p0(t, e, l, a) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var n = null,
          u = null,
          c = null,
          o = null,
          y = null,
          R = null,
          D = null;
        for (M in l) {
          var C = l[M];
          if (l.hasOwnProperty(M) && C != null)
            switch (M) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                y = C;
              default:
                a.hasOwnProperty(M) || mt(t, e, M, null, a, C);
            }
        }
        for (var z in a) {
          var M = a[z];
          if (((C = l[z]), a.hasOwnProperty(z) && (M != null || C != null)))
            switch (z) {
              case "type":
                u = M;
                break;
              case "name":
                n = M;
                break;
              case "checked":
                R = M;
                break;
              case "defaultChecked":
                D = M;
                break;
              case "value":
                c = M;
                break;
              case "defaultValue":
                o = M;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (M != null) throw Error(f(137, e));
                break;
              default:
                M !== C && mt(t, e, z, M, a, C);
            }
        }
        bi(t, c, o, y, R, D, u, n);
        return;
      case "select":
        M = c = o = z = null;
        for (u in l)
          if (((y = l[u]), l.hasOwnProperty(u) && y != null))
            switch (u) {
              case "value":
                break;
              case "multiple":
                M = y;
              default:
                a.hasOwnProperty(u) || mt(t, e, u, null, a, y);
            }
        for (n in a)
          if (
            ((u = a[n]),
            (y = l[n]),
            a.hasOwnProperty(n) && (u != null || y != null))
          )
            switch (n) {
              case "value":
                z = u;
                break;
              case "defaultValue":
                o = u;
                break;
              case "multiple":
                c = u;
              default:
                u !== y && mt(t, e, n, u, a, y);
            }
        (e = o),
          (l = c),
          (a = M),
          z != null
            ? Pl(t, !!l, z, !1)
            : !!a != !!l &&
              (e != null ? Pl(t, !!l, e, !0) : Pl(t, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        M = z = null;
        for (o in l)
          if (
            ((n = l[o]),
            l.hasOwnProperty(o) && n != null && !a.hasOwnProperty(o))
          )
            switch (o) {
              case "value":
                break;
              case "children":
                break;
              default:
                mt(t, e, o, null, a, n);
            }
        for (c in a)
          if (
            ((n = a[c]),
            (u = l[c]),
            a.hasOwnProperty(c) && (n != null || u != null))
          )
            switch (c) {
              case "value":
                z = n;
                break;
              case "defaultValue":
                M = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(f(91));
                break;
              default:
                n !== u && mt(t, e, c, n, a, u);
            }
        ir(t, z, M);
        return;
      case "option":
        for (var W in l)
          if (
            ((z = l[W]),
            l.hasOwnProperty(W) && z != null && !a.hasOwnProperty(W))
          )
            switch (W) {
              case "selected":
                t.selected = !1;
                break;
              default:
                mt(t, e, W, null, a, z);
            }
        for (y in a)
          if (
            ((z = a[y]),
            (M = l[y]),
            a.hasOwnProperty(y) && z !== M && (z != null || M != null))
          )
            switch (y) {
              case "selected":
                t.selected =
                  z && typeof z != "function" && typeof z != "symbol";
                break;
              default:
                mt(t, e, y, z, a, M);
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var J in l)
          (z = l[J]),
            l.hasOwnProperty(J) &&
              z != null &&
              !a.hasOwnProperty(J) &&
              mt(t, e, J, null, a, z);
        for (R in a)
          if (
            ((z = a[R]),
            (M = l[R]),
            a.hasOwnProperty(R) && z !== M && (z != null || M != null))
          )
            switch (R) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (z != null) throw Error(f(137, e));
                break;
              default:
                mt(t, e, R, z, a, M);
            }
        return;
      default:
        if (Ti(e)) {
          for (var yt in l)
            (z = l[yt]),
              l.hasOwnProperty(yt) &&
                z !== void 0 &&
                !a.hasOwnProperty(yt) &&
                cf(t, e, yt, void 0, a, z);
          for (D in a)
            (z = a[D]),
              (M = l[D]),
              !a.hasOwnProperty(D) ||
                z === M ||
                (z === void 0 && M === void 0) ||
                cf(t, e, D, z, a, M);
          return;
        }
    }
    for (var b in l)
      (z = l[b]),
        l.hasOwnProperty(b) &&
          z != null &&
          !a.hasOwnProperty(b) &&
          mt(t, e, b, null, a, z);
    for (C in a)
      (z = a[C]),
        (M = l[C]),
        !a.hasOwnProperty(C) ||
          z === M ||
          (z == null && M == null) ||
          mt(t, e, C, z, a, M);
  }
  var ff = null,
    rf = null;
  function Gu(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function rd(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function od(t, e) {
    if (t === 0)
      switch (e) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && e === "foreignObject" ? 0 : t;
  }
  function of(t, e) {
    return (
      t === "textarea" ||
      t === "noscript" ||
      typeof e.children == "string" ||
      typeof e.children == "number" ||
      typeof e.children == "bigint" ||
      (typeof e.dangerouslySetInnerHTML == "object" &&
        e.dangerouslySetInnerHTML !== null &&
        e.dangerouslySetInnerHTML.__html != null)
    );
  }
  var sf = null;
  function g0() {
    var t = window.event;
    return t && t.type === "popstate"
      ? t === sf
        ? !1
        : ((sf = t), !0)
      : ((sf = null), !1);
  }
  var sd = typeof setTimeout == "function" ? setTimeout : void 0,
    S0 = typeof clearTimeout == "function" ? clearTimeout : void 0,
    dd = typeof Promise == "function" ? Promise : void 0,
    b0 =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof dd < "u"
        ? function (t) {
            return dd.resolve(null).then(t).catch(E0);
          }
        : sd;
  function E0(t) {
    setTimeout(function () {
      throw t;
    });
  }
  function gl(t) {
    return t === "head";
  }
  function hd(t, e) {
    var l = e,
      a = 0,
      n = 0;
    do {
      var u = l.nextSibling;
      if ((t.removeChild(l), u && u.nodeType === 8))
        if (((l = u.data), l === "/$")) {
          if (0 < a && 8 > a) {
            l = a;
            var c = t.ownerDocument;
            if ((l & 1 && Tn(c.documentElement), l & 2 && Tn(c.body), l & 4))
              for (l = c.head, Tn(l), c = l.firstChild; c; ) {
                var o = c.nextSibling,
                  y = c.nodeName;
                c[qa] ||
                  y === "SCRIPT" ||
                  y === "STYLE" ||
                  (y === "LINK" && c.rel.toLowerCase() === "stylesheet") ||
                  l.removeChild(c),
                  (c = o);
              }
          }
          if (n === 0) {
            t.removeChild(u), xn(e);
            return;
          }
          n--;
        } else
          l === "$" || l === "$?" || l === "$!"
            ? n++
            : (a = l.charCodeAt(0) - 48);
      else a = 0;
      l = u;
    } while (l);
    xn(e);
  }
  function df(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var l = e;
      switch (((e = e.nextSibling), l.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          df(l), vi(l);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(l);
    }
  }
  function T0(t, e, l, a) {
    for (; t.nodeType === 1; ) {
      var n = l;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden")) break;
      } else if (a) {
        if (!t[qa])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (
                ((u = t.getAttribute("rel")),
                u === "stylesheet" && t.hasAttribute("data-precedence"))
              )
                break;
              if (
                u !== n.rel ||
                t.getAttribute("href") !==
                  (n.href == null || n.href === "" ? null : n.href) ||
                t.getAttribute("crossorigin") !==
                  (n.crossOrigin == null ? null : n.crossOrigin) ||
                t.getAttribute("title") !== (n.title == null ? null : n.title)
              )
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (
                ((u = t.getAttribute("src")),
                (u !== (n.src == null ? null : n.src) ||
                  t.getAttribute("type") !== (n.type == null ? null : n.type) ||
                  t.getAttribute("crossorigin") !==
                    (n.crossOrigin == null ? null : n.crossOrigin)) &&
                  u &&
                  t.hasAttribute("async") &&
                  !t.hasAttribute("itemprop"))
              )
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var u = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && t.getAttribute("name") === u) return t;
      } else return t;
      if (((t = ze(t.nextSibling)), t === null)) break;
    }
    return null;
  }
  function A0(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if (
        ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") &&
          !l) ||
        ((t = ze(t.nextSibling)), t === null)
      )
        return null;
    return t;
  }
  function hf(t) {
    return (
      t.data === "$!" ||
      (t.data === "$?" && t.ownerDocument.readyState === "complete")
    );
  }
  function R0(t, e) {
    var l = t.ownerDocument;
    if (t.data !== "$?" || l.readyState === "complete") e();
    else {
      var a = function () {
        e(), l.removeEventListener("DOMContentLoaded", a);
      };
      l.addEventListener("DOMContentLoaded", a), (t._reactRetry = a);
    }
  }
  function ze(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (
          ((e = t.data),
          e === "$" || e === "$!" || e === "$?" || e === "F!" || e === "F")
        )
          break;
        if (e === "/$") return null;
      }
    }
    return t;
  }
  var mf = null;
  function md(t) {
    t = t.previousSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "$" || l === "$!" || l === "$?") {
          if (e === 0) return t;
          e--;
        } else l === "/$" && e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function yd(t, e, l) {
    switch (((e = Gu(l)), t)) {
      case "html":
        if (((t = e.documentElement), !t)) throw Error(f(452));
        return t;
      case "head":
        if (((t = e.head), !t)) throw Error(f(453));
        return t;
      case "body":
        if (((t = e.body), !t)) throw Error(f(454));
        return t;
      default:
        throw Error(f(451));
    }
  }
  function Tn(t) {
    for (var e = t.attributes; e.length; ) t.removeAttributeNode(e[0]);
    vi(t);
  }
  var Te = new Map(),
    vd = new Set();
  function Xu(t) {
    return typeof t.getRootNode == "function"
      ? t.getRootNode()
      : t.nodeType === 9
      ? t
      : t.ownerDocument;
  }
  var $e = j.d;
  j.d = { f: z0, r: M0, D: D0, C: O0, L: _0, m: x0, X: N0, S: U0, M: H0 };
  function z0() {
    var t = $e.f(),
      e = Hu();
    return t || e;
  }
  function M0(t) {
    var e = kl(t);
    e !== null && e.tag === 5 && e.type === "form" ? qo(e) : $e.r(t);
  }
  var Oa = typeof document > "u" ? null : document;
  function pd(t, e, l) {
    var a = Oa;
    if (a && typeof e == "string" && e) {
      var n = ye(e);
      (n = 'link[rel="' + t + '"][href="' + n + '"]'),
        typeof l == "string" && (n += '[crossorigin="' + l + '"]'),
        vd.has(n) ||
          (vd.add(n),
          (t = { rel: t, crossOrigin: l, href: e }),
          a.querySelector(n) === null &&
            ((e = a.createElement("link")),
            Zt(e, "link", t),
            qt(e),
            a.head.appendChild(e)));
    }
  }
  function D0(t) {
    $e.D(t), pd("dns-prefetch", t, null);
  }
  function O0(t, e) {
    $e.C(t, e), pd("preconnect", t, e);
  }
  function _0(t, e, l) {
    $e.L(t, e, l);
    var a = Oa;
    if (a && t && e) {
      var n = 'link[rel="preload"][as="' + ye(e) + '"]';
      e === "image" && l && l.imageSrcSet
        ? ((n += '[imagesrcset="' + ye(l.imageSrcSet) + '"]'),
          typeof l.imageSizes == "string" &&
            (n += '[imagesizes="' + ye(l.imageSizes) + '"]'))
        : (n += '[href="' + ye(t) + '"]');
      var u = n;
      switch (e) {
        case "style":
          u = _a(t);
          break;
        case "script":
          u = xa(t);
      }
      Te.has(u) ||
        ((t = A(
          {
            rel: "preload",
            href: e === "image" && l && l.imageSrcSet ? void 0 : t,
            as: e,
          },
          l
        )),
        Te.set(u, t),
        a.querySelector(n) !== null ||
          (e === "style" && a.querySelector(An(u))) ||
          (e === "script" && a.querySelector(Rn(u))) ||
          ((e = a.createElement("link")),
          Zt(e, "link", t),
          qt(e),
          a.head.appendChild(e)));
    }
  }
  function x0(t, e) {
    $e.m(t, e);
    var l = Oa;
    if (l && t) {
      var a = e && typeof e.as == "string" ? e.as : "script",
        n =
          'link[rel="modulepreload"][as="' + ye(a) + '"][href="' + ye(t) + '"]',
        u = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = xa(t);
      }
      if (
        !Te.has(u) &&
        ((t = A({ rel: "modulepreload", href: t }, e)),
        Te.set(u, t),
        l.querySelector(n) === null)
      ) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(Rn(u))) return;
        }
        (a = l.createElement("link")),
          Zt(a, "link", t),
          qt(a),
          l.head.appendChild(a);
      }
    }
  }
  function U0(t, e, l) {
    $e.S(t, e, l);
    var a = Oa;
    if (a && t) {
      var n = $l(a).hoistableStyles,
        u = _a(t);
      e = e || "default";
      var c = n.get(u);
      if (!c) {
        var o = { loading: 0, preload: null };
        if ((c = a.querySelector(An(u)))) o.loading = 5;
        else {
          (t = A({ rel: "stylesheet", href: t, "data-precedence": e }, l)),
            (l = Te.get(u)) && yf(t, l);
          var y = (c = a.createElement("link"));
          qt(y),
            Zt(y, "link", t),
            (y._p = new Promise(function (R, D) {
              (y.onload = R), (y.onerror = D);
            })),
            y.addEventListener("load", function () {
              o.loading |= 1;
            }),
            y.addEventListener("error", function () {
              o.loading |= 2;
            }),
            (o.loading |= 4),
            Qu(c, e, a);
        }
        (c = { type: "stylesheet", instance: c, count: 1, state: o }),
          n.set(u, c);
      }
    }
  }
  function N0(t, e) {
    $e.X(t, e);
    var l = Oa;
    if (l && t) {
      var a = $l(l).hoistableScripts,
        n = xa(t),
        u = a.get(n);
      u ||
        ((u = l.querySelector(Rn(n))),
        u ||
          ((t = A({ src: t, async: !0 }, e)),
          (e = Te.get(n)) && vf(t, e),
          (u = l.createElement("script")),
          qt(u),
          Zt(u, "link", t),
          l.head.appendChild(u)),
        (u = { type: "script", instance: u, count: 1, state: null }),
        a.set(n, u));
    }
  }
  function H0(t, e) {
    $e.M(t, e);
    var l = Oa;
    if (l && t) {
      var a = $l(l).hoistableScripts,
        n = xa(t),
        u = a.get(n);
      u ||
        ((u = l.querySelector(Rn(n))),
        u ||
          ((t = A({ src: t, async: !0, type: "module" }, e)),
          (e = Te.get(n)) && vf(t, e),
          (u = l.createElement("script")),
          qt(u),
          Zt(u, "link", t),
          l.head.appendChild(u)),
        (u = { type: "script", instance: u, count: 1, state: null }),
        a.set(n, u));
    }
  }
  function gd(t, e, l, a) {
    var n = (n = tt.current) ? Xu(n) : null;
    if (!n) throw Error(f(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string"
          ? ((e = _a(l.href)),
            (l = $l(n).hoistableStyles),
            (a = l.get(e)),
            a ||
              ((a = { type: "style", instance: null, count: 0, state: null }),
              l.set(e, a)),
            a)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          l.rel === "stylesheet" &&
          typeof l.href == "string" &&
          typeof l.precedence == "string"
        ) {
          t = _a(l.href);
          var u = $l(n).hoistableStyles,
            c = u.get(t);
          if (
            (c ||
              ((n = n.ownerDocument || n),
              (c = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: { loading: 0, preload: null },
              }),
              u.set(t, c),
              (u = n.querySelector(An(t))) &&
                !u._p &&
                ((c.instance = u), (c.state.loading = 5)),
              Te.has(t) ||
                ((l = {
                  rel: "preload",
                  as: "style",
                  href: l.href,
                  crossOrigin: l.crossOrigin,
                  integrity: l.integrity,
                  media: l.media,
                  hrefLang: l.hrefLang,
                  referrerPolicy: l.referrerPolicy,
                }),
                Te.set(t, l),
                u || C0(n, t, l, c.state))),
            e && a === null)
          )
            throw Error(f(528, ""));
          return c;
        }
        if (e && a !== null) throw Error(f(529, ""));
        return null;
      case "script":
        return (
          (e = l.async),
          (l = l.src),
          typeof l == "string" &&
          e &&
          typeof e != "function" &&
          typeof e != "symbol"
            ? ((e = xa(l)),
              (l = $l(n).hoistableScripts),
              (a = l.get(e)),
              a ||
                ((a = {
                  type: "script",
                  instance: null,
                  count: 0,
                  state: null,
                }),
                l.set(e, a)),
              a)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(f(444, t));
    }
  }
  function _a(t) {
    return 'href="' + ye(t) + '"';
  }
  function An(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function Sd(t) {
    return A({}, t, { "data-precedence": t.precedence, precedence: null });
  }
  function C0(t, e, l, a) {
    t.querySelector('link[rel="preload"][as="style"][' + e + "]")
      ? (a.loading = 1)
      : ((e = t.createElement("link")),
        (a.preload = e),
        e.addEventListener("load", function () {
          return (a.loading |= 1);
        }),
        e.addEventListener("error", function () {
          return (a.loading |= 2);
        }),
        Zt(e, "link", l),
        qt(e),
        t.head.appendChild(e));
  }
  function xa(t) {
    return '[src="' + ye(t) + '"]';
  }
  function Rn(t) {
    return "script[async]" + t;
  }
  function bd(t, e, l) {
    if ((e.count++, e.instance === null))
      switch (e.type) {
        case "style":
          var a = t.querySelector('style[data-href~="' + ye(l.href) + '"]');
          if (a) return (e.instance = a), qt(a), a;
          var n = A({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null,
          });
          return (
            (a = (t.ownerDocument || t).createElement("style")),
            qt(a),
            Zt(a, "style", n),
            Qu(a, l.precedence, t),
            (e.instance = a)
          );
        case "stylesheet":
          n = _a(l.href);
          var u = t.querySelector(An(n));
          if (u) return (e.state.loading |= 4), (e.instance = u), qt(u), u;
          (a = Sd(l)),
            (n = Te.get(n)) && yf(a, n),
            (u = (t.ownerDocument || t).createElement("link")),
            qt(u);
          var c = u;
          return (
            (c._p = new Promise(function (o, y) {
              (c.onload = o), (c.onerror = y);
            })),
            Zt(u, "link", a),
            (e.state.loading |= 4),
            Qu(u, l.precedence, t),
            (e.instance = u)
          );
        case "script":
          return (
            (u = xa(l.src)),
            (n = t.querySelector(Rn(u)))
              ? ((e.instance = n), qt(n), n)
              : ((a = l),
                (n = Te.get(u)) && ((a = A({}, l)), vf(a, n)),
                (t = t.ownerDocument || t),
                (n = t.createElement("script")),
                qt(n),
                Zt(n, "link", a),
                t.head.appendChild(n),
                (e.instance = n))
          );
        case "void":
          return null;
        default:
          throw Error(f(443, e.type));
      }
    else
      e.type === "stylesheet" &&
        (e.state.loading & 4) === 0 &&
        ((a = e.instance), (e.state.loading |= 4), Qu(a, l.precedence, t));
    return e.instance;
  }
  function Qu(t, e, l) {
    for (
      var a = l.querySelectorAll(
          'link[rel="stylesheet"][data-precedence],style[data-precedence]'
        ),
        n = a.length ? a[a.length - 1] : null,
        u = n,
        c = 0;
      c < a.length;
      c++
    ) {
      var o = a[c];
      if (o.dataset.precedence === e) u = o;
      else if (u !== n) break;
    }
    u
      ? u.parentNode.insertBefore(t, u.nextSibling)
      : ((e = l.nodeType === 9 ? l.head : l), e.insertBefore(t, e.firstChild));
  }
  function yf(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
      t.title == null && (t.title = e.title);
  }
  function vf(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
      t.integrity == null && (t.integrity = e.integrity);
  }
  var Zu = null;
  function Ed(t, e, l) {
    if (Zu === null) {
      var a = new Map(),
        n = (Zu = new Map());
      n.set(l, a);
    } else (n = Zu), (a = n.get(l)), a || ((a = new Map()), n.set(l, a));
    if (a.has(t)) return a;
    for (
      a.set(t, null), l = l.getElementsByTagName(t), n = 0;
      n < l.length;
      n++
    ) {
      var u = l[n];
      if (
        !(
          u[qa] ||
          u[Jt] ||
          (t === "link" && u.getAttribute("rel") === "stylesheet")
        ) &&
        u.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var c = u.getAttribute(e) || "";
        c = t + c;
        var o = a.get(c);
        o ? o.push(u) : a.set(c, [u]);
      }
    }
    return a;
  }
  function Td(t, e, l) {
    (t = t.ownerDocument || t),
      t.head.insertBefore(
        l,
        e === "title" ? t.querySelector("head > title") : null
      );
  }
  function w0(t, e, l) {
    if (l === 1 || e.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (
          typeof e.precedence != "string" ||
          typeof e.href != "string" ||
          e.href === ""
        )
          break;
        return !0;
      case "link":
        if (
          typeof e.rel != "string" ||
          typeof e.href != "string" ||
          e.href === "" ||
          e.onLoad ||
          e.onError
        )
          break;
        switch (e.rel) {
          case "stylesheet":
            return (
              (t = e.disabled), typeof e.precedence == "string" && t == null
            );
          default:
            return !0;
        }
      case "script":
        if (
          e.async &&
          typeof e.async != "function" &&
          typeof e.async != "symbol" &&
          !e.onLoad &&
          !e.onError &&
          e.src &&
          typeof e.src == "string"
        )
          return !0;
    }
    return !1;
  }
  function Ad(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  var zn = null;
  function q0() {}
  function B0(t, e, l) {
    if (zn === null) throw Error(f(475));
    var a = zn;
    if (
      e.type === "stylesheet" &&
      (typeof l.media != "string" || matchMedia(l.media).matches !== !1) &&
      (e.state.loading & 4) === 0
    ) {
      if (e.instance === null) {
        var n = _a(l.href),
          u = t.querySelector(An(n));
        if (u) {
          (t = u._p),
            t !== null &&
              typeof t == "object" &&
              typeof t.then == "function" &&
              (a.count++, (a = Vu.bind(a)), t.then(a, a)),
            (e.state.loading |= 4),
            (e.instance = u),
            qt(u);
          return;
        }
        (u = t.ownerDocument || t),
          (l = Sd(l)),
          (n = Te.get(n)) && yf(l, n),
          (u = u.createElement("link")),
          qt(u);
        var c = u;
        (c._p = new Promise(function (o, y) {
          (c.onload = o), (c.onerror = y);
        })),
          Zt(u, "link", l),
          (e.instance = u);
      }
      a.stylesheets === null && (a.stylesheets = new Map()),
        a.stylesheets.set(e, t),
        (t = e.state.preload) &&
          (e.state.loading & 3) === 0 &&
          (a.count++,
          (e = Vu.bind(a)),
          t.addEventListener("load", e),
          t.addEventListener("error", e));
    }
  }
  function Y0() {
    if (zn === null) throw Error(f(475));
    var t = zn;
    return (
      t.stylesheets && t.count === 0 && pf(t, t.stylesheets),
      0 < t.count
        ? function (e) {
            var l = setTimeout(function () {
              if ((t.stylesheets && pf(t, t.stylesheets), t.unsuspend)) {
                var a = t.unsuspend;
                (t.unsuspend = null), a();
              }
            }, 6e4);
            return (
              (t.unsuspend = e),
              function () {
                (t.unsuspend = null), clearTimeout(l);
              }
            );
          }
        : null
    );
  }
  function Vu() {
    if ((this.count--, this.count === 0)) {
      if (this.stylesheets) pf(this, this.stylesheets);
      else if (this.unsuspend) {
        var t = this.unsuspend;
        (this.unsuspend = null), t();
      }
    }
  }
  var Ku = null;
  function pf(t, e) {
    (t.stylesheets = null),
      t.unsuspend !== null &&
        (t.count++,
        (Ku = new Map()),
        e.forEach(j0, t),
        (Ku = null),
        Vu.call(t));
  }
  function j0(t, e) {
    if (!(e.state.loading & 4)) {
      var l = Ku.get(t);
      if (l) var a = l.get(null);
      else {
        (l = new Map()), Ku.set(t, l);
        for (
          var n = t.querySelectorAll(
              "link[data-precedence],style[data-precedence]"
            ),
            u = 0;
          u < n.length;
          u++
        ) {
          var c = n[u];
          (c.nodeName === "LINK" || c.getAttribute("media") !== "not all") &&
            (l.set(c.dataset.precedence, c), (a = c));
        }
        a && l.set(null, a);
      }
      (n = e.instance),
        (c = n.getAttribute("data-precedence")),
        (u = l.get(c) || a),
        u === a && l.set(null, n),
        l.set(c, n),
        this.count++,
        (a = Vu.bind(this)),
        n.addEventListener("load", a),
        n.addEventListener("error", a),
        u
          ? u.parentNode.insertBefore(n, u.nextSibling)
          : ((t = t.nodeType === 9 ? t.head : t),
            t.insertBefore(n, t.firstChild)),
        (e.state.loading |= 4);
    }
  }
  var Mn = {
    $$typeof: G,
    Provider: null,
    Consumer: null,
    _currentValue: $,
    _currentValue2: $,
    _threadCount: 0,
  };
  function L0(t, e, l, a, n, u, c, o) {
    (this.tag = 1),
      (this.containerInfo = t),
      (this.pingCache = this.current = this.pendingChildren = null),
      (this.timeoutHandle = -1),
      (this.callbackNode =
        this.next =
        this.pendingContext =
        this.context =
        this.cancelPendingCommit =
          null),
      (this.callbackPriority = 0),
      (this.expirationTimes = di(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = di(0)),
      (this.hiddenUpdates = di(null)),
      (this.identifierPrefix = a),
      (this.onUncaughtError = n),
      (this.onCaughtError = u),
      (this.onRecoverableError = c),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = o),
      (this.incompleteTransitions = new Map());
  }
  function Rd(t, e, l, a, n, u, c, o, y, R, D, C) {
    return (
      (t = new L0(t, e, l, c, o, y, R, C)),
      (e = 1),
      u === !0 && (e |= 24),
      (u = ce(3, null, null, e)),
      (t.current = u),
      (u.stateNode = t),
      (e = Ii()),
      e.refCount++,
      (t.pooledCache = e),
      e.refCount++,
      (u.memoizedState = { element: a, isDehydrated: l, cache: e }),
      ec(u),
      t
    );
  }
  function zd(t) {
    return t ? ((t = ca), t) : ca;
  }
  function Md(t, e, l, a, n, u) {
    (n = zd(n)),
      a.context === null ? (a.context = n) : (a.pendingContext = n),
      (a = ul(e)),
      (a.payload = { element: l }),
      (u = u === void 0 ? null : u),
      u !== null && (a.callback = u),
      (l = il(t, a, e)),
      l !== null && (de(l, t, e), en(l, t, e));
  }
  function Dd(t, e) {
    if (((t = t.memoizedState), t !== null && t.dehydrated !== null)) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function gf(t, e) {
    Dd(t, e), (t = t.alternate) && Dd(t, e);
  }
  function Od(t) {
    if (t.tag === 13) {
      var e = ia(t, 67108864);
      e !== null && de(e, t, 67108864), gf(t, 67108864);
    }
  }
  var Ju = !0;
  function G0(t, e, l, a) {
    var n = O.T;
    O.T = null;
    var u = j.p;
    try {
      (j.p = 2), Sf(t, e, l, a);
    } finally {
      (j.p = u), (O.T = n);
    }
  }
  function X0(t, e, l, a) {
    var n = O.T;
    O.T = null;
    var u = j.p;
    try {
      (j.p = 8), Sf(t, e, l, a);
    } finally {
      (j.p = u), (O.T = n);
    }
  }
  function Sf(t, e, l, a) {
    if (Ju) {
      var n = bf(a);
      if (n === null) uf(t, e, a, ku, l), xd(t, a);
      else if (Z0(n, t, e, l, a)) a.stopPropagation();
      else if ((xd(t, a), e & 4 && -1 < Q0.indexOf(t))) {
        for (; n !== null; ) {
          var u = kl(n);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (((u = u.stateNode), u.current.memoizedState.isDehydrated)) {
                  var c = Ml(u.pendingLanes);
                  if (c !== 0) {
                    var o = u;
                    for (o.pendingLanes |= 2, o.entangledLanes |= 2; c; ) {
                      var y = 1 << (31 - ue(c));
                      (o.entanglements[1] |= y), (c &= ~y);
                    }
                    Ne(u), (st & 6) === 0 && ((Uu = De() + 500), Sn(0));
                  }
                }
                break;
              case 13:
                (o = ia(u, 2)), o !== null && de(o, u, 2), Hu(), gf(u, 2);
            }
          if (((u = bf(a)), u === null && uf(t, e, a, ku, l), u === n)) break;
          n = u;
        }
        n !== null && a.stopPropagation();
      } else uf(t, e, a, null, l);
    }
  }
  function bf(t) {
    return (t = Ri(t)), Ef(t);
  }
  var ku = null;
  function Ef(t) {
    if (((ku = null), (t = Jl(t)), t !== null)) {
      var e = m(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (((t = S(e)), t !== null)) return t;
          t = null;
        } else if (l === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return (ku = t), null;
  }
  function _d(t) {
    switch (t) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (Oh()) {
          case Xf:
            return 2;
          case Qf:
            return 8;
          case Ln:
          case _h:
            return 32;
          case Zf:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Tf = !1,
    Sl = null,
    bl = null,
    El = null,
    Dn = new Map(),
    On = new Map(),
    Tl = [],
    Q0 =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " "
      );
  function xd(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        Sl = null;
        break;
      case "dragenter":
      case "dragleave":
        bl = null;
        break;
      case "mouseover":
      case "mouseout":
        El = null;
        break;
      case "pointerover":
      case "pointerout":
        Dn.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        On.delete(e.pointerId);
    }
  }
  function _n(t, e, l, a, n, u) {
    return t === null || t.nativeEvent !== u
      ? ((t = {
          blockedOn: e,
          domEventName: l,
          eventSystemFlags: a,
          nativeEvent: u,
          targetContainers: [n],
        }),
        e !== null && ((e = kl(e)), e !== null && Od(e)),
        t)
      : ((t.eventSystemFlags |= a),
        (e = t.targetContainers),
        n !== null && e.indexOf(n) === -1 && e.push(n),
        t);
  }
  function Z0(t, e, l, a, n) {
    switch (e) {
      case "focusin":
        return (Sl = _n(Sl, t, e, l, a, n)), !0;
      case "dragenter":
        return (bl = _n(bl, t, e, l, a, n)), !0;
      case "mouseover":
        return (El = _n(El, t, e, l, a, n)), !0;
      case "pointerover":
        var u = n.pointerId;
        return Dn.set(u, _n(Dn.get(u) || null, t, e, l, a, n)), !0;
      case "gotpointercapture":
        return (
          (u = n.pointerId), On.set(u, _n(On.get(u) || null, t, e, l, a, n)), !0
        );
    }
    return !1;
  }
  function Ud(t) {
    var e = Jl(t.target);
    if (e !== null) {
      var l = m(e);
      if (l !== null) {
        if (((e = l.tag), e === 13)) {
          if (((e = S(l)), e !== null)) {
            (t.blockedOn = e),
              Bh(t.priority, function () {
                if (l.tag === 13) {
                  var a = se();
                  a = hi(a);
                  var n = ia(l, a);
                  n !== null && de(n, l, a), gf(l, a);
                }
              });
            return;
          }
        } else if (e === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function $u(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var l = bf(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var a = new l.constructor(l.type, l);
        (Ai = a), l.target.dispatchEvent(a), (Ai = null);
      } else return (e = kl(l)), e !== null && Od(e), (t.blockedOn = l), !1;
      e.shift();
    }
    return !0;
  }
  function Nd(t, e, l) {
    $u(t) && l.delete(e);
  }
  function V0() {
    (Tf = !1),
      Sl !== null && $u(Sl) && (Sl = null),
      bl !== null && $u(bl) && (bl = null),
      El !== null && $u(El) && (El = null),
      Dn.forEach(Nd),
      On.forEach(Nd);
  }
  function Wu(t, e) {
    t.blockedOn === e &&
      ((t.blockedOn = null),
      Tf ||
        ((Tf = !0),
        i.unstable_scheduleCallback(i.unstable_NormalPriority, V0)));
  }
  var Iu = null;
  function Hd(t) {
    Iu !== t &&
      ((Iu = t),
      i.unstable_scheduleCallback(i.unstable_NormalPriority, function () {
        Iu === t && (Iu = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e],
            a = t[e + 1],
            n = t[e + 2];
          if (typeof a != "function") {
            if (Ef(a || l) === null) continue;
            break;
          }
          var u = kl(l);
          u !== null &&
            (t.splice(e, 3),
            (e -= 3),
            bc(u, { pending: !0, data: n, method: l.method, action: a }, a, n));
        }
      }));
  }
  function xn(t) {
    function e(y) {
      return Wu(y, t);
    }
    Sl !== null && Wu(Sl, t),
      bl !== null && Wu(bl, t),
      El !== null && Wu(El, t),
      Dn.forEach(e),
      On.forEach(e);
    for (var l = 0; l < Tl.length; l++) {
      var a = Tl[l];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < Tl.length && ((l = Tl[0]), l.blockedOn === null); )
      Ud(l), l.blockedOn === null && Tl.shift();
    if (((l = (t.ownerDocument || t).$$reactFormReplay), l != null))
      for (a = 0; a < l.length; a += 3) {
        var n = l[a],
          u = l[a + 1],
          c = n[Pt] || null;
        if (typeof u == "function") c || Hd(l);
        else if (c) {
          var o = null;
          if (u && u.hasAttribute("formAction")) {
            if (((n = u), (c = u[Pt] || null))) o = c.formAction;
            else if (Ef(n) !== null) continue;
          } else o = c.action;
          typeof o == "function" ? (l[a + 1] = o) : (l.splice(a, 3), (a -= 3)),
            Hd(l);
        }
      }
  }
  function Af(t) {
    this._internalRoot = t;
  }
  (Pu.prototype.render = Af.prototype.render =
    function (t) {
      var e = this._internalRoot;
      if (e === null) throw Error(f(409));
      var l = e.current,
        a = se();
      Md(l, a, t, e, null, null);
    }),
    (Pu.prototype.unmount = Af.prototype.unmount =
      function () {
        var t = this._internalRoot;
        if (t !== null) {
          this._internalRoot = null;
          var e = t.containerInfo;
          Md(t.current, 2, null, t, null, null), Hu(), (e[Kl] = null);
        }
      });
  function Pu(t) {
    this._internalRoot = t;
  }
  Pu.prototype.unstable_scheduleHydration = function (t) {
    if (t) {
      var e = $f();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < Tl.length && e !== 0 && e < Tl[l].priority; l++);
      Tl.splice(l, 0, t), l === 0 && Ud(t);
    }
  };
  var Cd = r.version;
  if (Cd !== "19.1.0") throw Error(f(527, Cd, "19.1.0"));
  j.findDOMNode = function (t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function"
        ? Error(f(188))
        : ((t = Object.keys(t).join(",")), Error(f(268, t)));
    return (
      (t = v(e)),
      (t = t !== null ? h(t) : null),
      (t = t === null ? null : t.stateNode),
      t
    );
  };
  var K0 = {
    bundleType: 0,
    version: "19.1.0",
    rendererPackageName: "react-dom",
    currentDispatcherRef: O,
    reconcilerVersion: "19.1.0",
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Fu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Fu.isDisabled && Fu.supportsFiber)
      try {
        (Ha = Fu.inject(K0)), (ne = Fu);
      } catch {}
  }
  return (
    (Nn.createRoot = function (t, e) {
      if (!d(t)) throw Error(f(299));
      var l = !1,
        a = "",
        n = Wo,
        u = Io,
        c = Po,
        o = null;
      return (
        e != null &&
          (e.unstable_strictMode === !0 && (l = !0),
          e.identifierPrefix !== void 0 && (a = e.identifierPrefix),
          e.onUncaughtError !== void 0 && (n = e.onUncaughtError),
          e.onCaughtError !== void 0 && (u = e.onCaughtError),
          e.onRecoverableError !== void 0 && (c = e.onRecoverableError),
          e.unstable_transitionCallbacks !== void 0 &&
            (o = e.unstable_transitionCallbacks)),
        (e = Rd(t, 1, !1, null, null, l, a, n, u, c, o, null)),
        (t[Kl] = e.current),
        nf(t),
        new Af(e)
      );
    }),
    (Nn.hydrateRoot = function (t, e, l) {
      if (!d(t)) throw Error(f(299));
      var a = !1,
        n = "",
        u = Wo,
        c = Io,
        o = Po,
        y = null,
        R = null;
      return (
        l != null &&
          (l.unstable_strictMode === !0 && (a = !0),
          l.identifierPrefix !== void 0 && (n = l.identifierPrefix),
          l.onUncaughtError !== void 0 && (u = l.onUncaughtError),
          l.onCaughtError !== void 0 && (c = l.onCaughtError),
          l.onRecoverableError !== void 0 && (o = l.onRecoverableError),
          l.unstable_transitionCallbacks !== void 0 &&
            (y = l.unstable_transitionCallbacks),
          l.formState !== void 0 && (R = l.formState)),
        (e = Rd(t, 1, !0, e, l ?? null, a, n, u, c, o, y, R)),
        (e.context = zd(null)),
        (l = e.current),
        (a = se()),
        (a = hi(a)),
        (n = ul(a)),
        (n.callback = null),
        il(l, n, a),
        (l = a),
        (e.current.lanes = l),
        wa(e, l),
        Ne(e),
        (t[Kl] = e.current),
        nf(t),
        new Pu(e)
      );
    }),
    (Nn.version = "19.1.0"),
    Nn
  );
}
var Zd;
function ly() {
  if (Zd) return Mf.exports;
  Zd = 1;
  function i() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (r) {
        console.error(r);
      }
  }
  return i(), (Mf.exports = ey()), Mf.exports;
}
var ay = ly(),
  Hn = {},
  Vd;
function ny() {
  if (Vd) return Hn;
  (Vd = 1),
    Object.defineProperty(Hn, "__esModule", { value: !0 }),
    (Hn.parse = S),
    (Hn.serialize = h);
  const i = /^[\u0021-\u003A\u003C\u003E-\u007E]+$/,
    r = /^[\u0021-\u003A\u003C-\u007E]*$/,
    s =
      /^([.]?[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)([.][a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)*$/i,
    f = /^[\u0020-\u003A\u003D-\u007E]*$/,
    d = Object.prototype.toString,
    m = (() => {
      const U = function () {};
      return (U.prototype = Object.create(null)), U;
    })();
  function S(U, q) {
    const H = new m(),
      Z = U.length;
    if (Z < 2) return H;
    const L = (q == null ? void 0 : q.decode) || A;
    let B = 0;
    do {
      const P = U.indexOf("=", B);
      if (P === -1) break;
      const G = U.indexOf(";", B),
        ct = G === -1 ? Z : G;
      if (P > ct) {
        B = U.lastIndexOf(";", P - 1) + 1;
        continue;
      }
      const I = T(U, B, P),
        Ut = v(U, P, I),
        zt = U.slice(I, Ut);
      if (H[zt] === void 0) {
        let Ot = T(U, P + 1, ct),
          St = v(U, ct, Ot);
        const Wt = L(U.slice(Ot, St));
        H[zt] = Wt;
      }
      B = ct + 1;
    } while (B < Z);
    return H;
  }
  function T(U, q, H) {
    do {
      const Z = U.charCodeAt(q);
      if (Z !== 32 && Z !== 9) return q;
    } while (++q < H);
    return H;
  }
  function v(U, q, H) {
    for (; q > H; ) {
      const Z = U.charCodeAt(--q);
      if (Z !== 32 && Z !== 9) return q + 1;
    }
    return H;
  }
  function h(U, q, H) {
    const Z = (H == null ? void 0 : H.encode) || encodeURIComponent;
    if (!i.test(U)) throw new TypeError(`argument name is invalid: ${U}`);
    const L = Z(q);
    if (!r.test(L)) throw new TypeError(`argument val is invalid: ${q}`);
    let B = U + "=" + L;
    if (!H) return B;
    if (H.maxAge !== void 0) {
      if (!Number.isInteger(H.maxAge))
        throw new TypeError(`option maxAge is invalid: ${H.maxAge}`);
      B += "; Max-Age=" + H.maxAge;
    }
    if (H.domain) {
      if (!s.test(H.domain))
        throw new TypeError(`option domain is invalid: ${H.domain}`);
      B += "; Domain=" + H.domain;
    }
    if (H.path) {
      if (!f.test(H.path))
        throw new TypeError(`option path is invalid: ${H.path}`);
      B += "; Path=" + H.path;
    }
    if (H.expires) {
      if (!N(H.expires) || !Number.isFinite(H.expires.valueOf()))
        throw new TypeError(`option expires is invalid: ${H.expires}`);
      B += "; Expires=" + H.expires.toUTCString();
    }
    if (
      (H.httpOnly && (B += "; HttpOnly"),
      H.secure && (B += "; Secure"),
      H.partitioned && (B += "; Partitioned"),
      H.priority)
    )
      switch (
        typeof H.priority == "string" ? H.priority.toLowerCase() : void 0
      ) {
        case "low":
          B += "; Priority=Low";
          break;
        case "medium":
          B += "; Priority=Medium";
          break;
        case "high":
          B += "; Priority=High";
          break;
        default:
          throw new TypeError(`option priority is invalid: ${H.priority}`);
      }
    if (H.sameSite)
      switch (
        typeof H.sameSite == "string" ? H.sameSite.toLowerCase() : H.sameSite
      ) {
        case !0:
        case "strict":
          B += "; SameSite=Strict";
          break;
        case "lax":
          B += "; SameSite=Lax";
          break;
        case "none":
          B += "; SameSite=None";
          break;
        default:
          throw new TypeError(`option sameSite is invalid: ${H.sameSite}`);
      }
    return B;
  }
  function A(U) {
    if (U.indexOf("%") === -1) return U;
    try {
      return decodeURIComponent(U);
    } catch {
      return U;
    }
  }
  function N(U) {
    return d.call(U) === "[object Date]";
  }
  return Hn;
}
ny();
var Kd = "popstate";
function uy(i = {}) {
  function r(d, m) {
    let {
      pathname: S = "/",
      search: T = "",
      hash: v = "",
    } = Zl(d.location.hash.substring(1));
    return (
      !S.startsWith("/") && !S.startsWith(".") && (S = "/" + S),
      Hf(
        "",
        { pathname: S, search: T, hash: v },
        (m.state && m.state.usr) || null,
        (m.state && m.state.key) || "default"
      )
    );
  }
  function s(d, m) {
    let S = d.document.querySelector("base"),
      T = "";
    if (S && S.getAttribute("href")) {
      let v = d.location.href,
        h = v.indexOf("#");
      T = h === -1 ? v : v.slice(0, h);
    }
    return T + "#" + (typeof m == "string" ? m : wn(m));
  }
  function f(d, m) {
    Me(
      d.pathname.charAt(0) === "/",
      `relative pathnames are not supported in hash history.push(${JSON.stringify(
        m
      )})`
    );
  }
  return cy(r, s, f, i);
}
function Rt(i, r) {
  if (i === !1 || i === null || typeof i > "u") throw new Error(r);
}
function Me(i, r) {
  if (!i) {
    typeof console < "u" && console.warn(r);
    try {
      throw new Error(r);
    } catch {}
  }
}
function iy() {
  return Math.random().toString(36).substring(2, 10);
}
function Jd(i, r) {
  return { usr: i.state, key: i.key, idx: r };
}
function Hf(i, r, s = null, f) {
  return {
    pathname: typeof i == "string" ? i : i.pathname,
    search: "",
    hash: "",
    ...(typeof r == "string" ? Zl(r) : r),
    state: s,
    key: (r && r.key) || f || iy(),
  };
}
function wn({ pathname: i = "/", search: r = "", hash: s = "" }) {
  return (
    r && r !== "?" && (i += r.charAt(0) === "?" ? r : "?" + r),
    s && s !== "#" && (i += s.charAt(0) === "#" ? s : "#" + s),
    i
  );
}
function Zl(i) {
  let r = {};
  if (i) {
    let s = i.indexOf("#");
    s >= 0 && ((r.hash = i.substring(s)), (i = i.substring(0, s)));
    let f = i.indexOf("?");
    f >= 0 && ((r.search = i.substring(f)), (i = i.substring(0, f))),
      i && (r.pathname = i);
  }
  return r;
}
function cy(i, r, s, f = {}) {
  let { window: d = document.defaultView, v5Compat: m = !1 } = f,
    S = d.history,
    T = "POP",
    v = null,
    h = A();
  h == null && ((h = 0), S.replaceState({ ...S.state, idx: h }, ""));
  function A() {
    return (S.state || { idx: null }).idx;
  }
  function N() {
    T = "POP";
    let L = A(),
      B = L == null ? null : L - h;
    (h = L), v && v({ action: T, location: Z.location, delta: B });
  }
  function U(L, B) {
    T = "PUSH";
    let P = Hf(Z.location, L, B);
    s && s(P, L), (h = A() + 1);
    let G = Jd(P, h),
      ct = Z.createHref(P);
    try {
      S.pushState(G, "", ct);
    } catch (I) {
      if (I instanceof DOMException && I.name === "DataCloneError") throw I;
      d.location.assign(ct);
    }
    m && v && v({ action: T, location: Z.location, delta: 1 });
  }
  function q(L, B) {
    T = "REPLACE";
    let P = Hf(Z.location, L, B);
    s && s(P, L), (h = A());
    let G = Jd(P, h),
      ct = Z.createHref(P);
    S.replaceState(G, "", ct),
      m && v && v({ action: T, location: Z.location, delta: 0 });
  }
  function H(L) {
    return fy(L);
  }
  let Z = {
    get action() {
      return T;
    },
    get location() {
      return i(d, S);
    },
    listen(L) {
      if (v) throw new Error("A history only accepts one active listener");
      return (
        d.addEventListener(Kd, N),
        (v = L),
        () => {
          d.removeEventListener(Kd, N), (v = null);
        }
      );
    },
    createHref(L) {
      return r(d, L);
    },
    createURL: H,
    encodeLocation(L) {
      let B = H(L);
      return { pathname: B.pathname, search: B.search, hash: B.hash };
    },
    push: U,
    replace: q,
    go(L) {
      return S.go(L);
    },
  };
  return Z;
}
function fy(i, r = !1) {
  let s = "http://localhost";
  typeof window < "u" &&
    (s =
      window.location.origin !== "null"
        ? window.location.origin
        : window.location.href),
    Rt(s, "No window.location.(origin|href) available to create URL");
  let f = typeof i == "string" ? i : wn(i);
  return (
    (f = f.replace(/ $/, "%20")),
    !r && f.startsWith("//") && (f = s + f),
    new URL(f, s)
  );
}
function ih(i, r, s = "/") {
  return ry(i, r, s, !1);
}
function ry(i, r, s, f) {
  let d = typeof r == "string" ? Zl(r) : r,
    m = Pe(d.pathname || "/", s);
  if (m == null) return null;
  let S = ch(i);
  oy(S);
  let T = null;
  for (let v = 0; T == null && v < S.length; ++v) {
    let h = Ey(m);
    T = Sy(S[v], h, f);
  }
  return T;
}
function ch(i, r = [], s = [], f = "") {
  let d = (m, S, T) => {
    let v = {
      relativePath: T === void 0 ? m.path || "" : T,
      caseSensitive: m.caseSensitive === !0,
      childrenIndex: S,
      route: m,
    };
    v.relativePath.startsWith("/") &&
      (Rt(
        v.relativePath.startsWith(f),
        `Absolute route path "${v.relativePath}" nested under path "${f}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`
      ),
      (v.relativePath = v.relativePath.slice(f.length)));
    let h = Ie([f, v.relativePath]),
      A = s.concat(v);
    m.children &&
      m.children.length > 0 &&
      (Rt(
        m.index !== !0,
        `Index routes must not have child routes. Please remove all child routes from route path "${h}".`
      ),
      ch(m.children, r, A, h)),
      !(m.path == null && !m.index) &&
        r.push({ path: h, score: py(h, m.index), routesMeta: A });
  };
  return (
    i.forEach((m, S) => {
      var T;
      if (m.path === "" || !((T = m.path) != null && T.includes("?"))) d(m, S);
      else for (let v of fh(m.path)) d(m, S, v);
    }),
    r
  );
}
function fh(i) {
  let r = i.split("/");
  if (r.length === 0) return [];
  let [s, ...f] = r,
    d = s.endsWith("?"),
    m = s.replace(/\?$/, "");
  if (f.length === 0) return d ? [m, ""] : [m];
  let S = fh(f.join("/")),
    T = [];
  return (
    T.push(...S.map((v) => (v === "" ? m : [m, v].join("/")))),
    d && T.push(...S),
    T.map((v) => (i.startsWith("/") && v === "" ? "/" : v))
  );
}
function oy(i) {
  i.sort((r, s) =>
    r.score !== s.score
      ? s.score - r.score
      : gy(
          r.routesMeta.map((f) => f.childrenIndex),
          s.routesMeta.map((f) => f.childrenIndex)
        )
  );
}
var sy = /^:[\w-]+$/,
  dy = 3,
  hy = 2,
  my = 1,
  yy = 10,
  vy = -2,
  kd = (i) => i === "*";
function py(i, r) {
  let s = i.split("/"),
    f = s.length;
  return (
    s.some(kd) && (f += vy),
    r && (f += hy),
    s
      .filter((d) => !kd(d))
      .reduce((d, m) => d + (sy.test(m) ? dy : m === "" ? my : yy), f)
  );
}
function gy(i, r) {
  return i.length === r.length && i.slice(0, -1).every((f, d) => f === r[d])
    ? i[i.length - 1] - r[r.length - 1]
    : 0;
}
function Sy(i, r, s = !1) {
  let { routesMeta: f } = i,
    d = {},
    m = "/",
    S = [];
  for (let T = 0; T < f.length; ++T) {
    let v = f[T],
      h = T === f.length - 1,
      A = m === "/" ? r : r.slice(m.length) || "/",
      N = ui(
        { path: v.relativePath, caseSensitive: v.caseSensitive, end: h },
        A
      ),
      U = v.route;
    if (
      (!N &&
        h &&
        s &&
        !f[f.length - 1].route.index &&
        (N = ui(
          { path: v.relativePath, caseSensitive: v.caseSensitive, end: !1 },
          A
        )),
      !N)
    )
      return null;
    Object.assign(d, N.params),
      S.push({
        params: d,
        pathname: Ie([m, N.pathname]),
        pathnameBase: zy(Ie([m, N.pathnameBase])),
        route: U,
      }),
      N.pathnameBase !== "/" && (m = Ie([m, N.pathnameBase]));
  }
  return S;
}
function ui(i, r) {
  typeof i == "string" && (i = { path: i, caseSensitive: !1, end: !0 });
  let [s, f] = by(i.path, i.caseSensitive, i.end),
    d = r.match(s);
  if (!d) return null;
  let m = d[0],
    S = m.replace(/(.)\/+$/, "$1"),
    T = d.slice(1);
  return {
    params: f.reduce((h, { paramName: A, isOptional: N }, U) => {
      if (A === "*") {
        let H = T[U] || "";
        S = m.slice(0, m.length - H.length).replace(/(.)\/+$/, "$1");
      }
      const q = T[U];
      return (
        N && !q ? (h[A] = void 0) : (h[A] = (q || "").replace(/%2F/g, "/")), h
      );
    }, {}),
    pathname: m,
    pathnameBase: S,
    pattern: i,
  };
}
function by(i, r = !1, s = !0) {
  Me(
    i === "*" || !i.endsWith("*") || i.endsWith("/*"),
    `Route path "${i}" will be treated as if it were "${i.replace(
      /\*$/,
      "/*"
    )}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${i.replace(
      /\*$/,
      "/*"
    )}".`
  );
  let f = [],
    d =
      "^" +
      i
        .replace(/\/*\*?$/, "")
        .replace(/^\/*/, "/")
        .replace(/[\\.*+^${}|()[\]]/g, "\\$&")
        .replace(
          /\/:([\w-]+)(\?)?/g,
          (S, T, v) => (
            f.push({ paramName: T, isOptional: v != null }),
            v ? "/?([^\\/]+)?" : "/([^\\/]+)"
          )
        );
  return (
    i.endsWith("*")
      ? (f.push({ paramName: "*" }),
        (d += i === "*" || i === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$"))
      : s
      ? (d += "\\/*$")
      : i !== "" && i !== "/" && (d += "(?:(?=\\/|$))"),
    [new RegExp(d, r ? void 0 : "i"), f]
  );
}
function Ey(i) {
  try {
    return i
      .split("/")
      .map((r) => decodeURIComponent(r).replace(/\//g, "%2F"))
      .join("/");
  } catch (r) {
    return (
      Me(
        !1,
        `The URL path "${i}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${r}).`
      ),
      i
    );
  }
}
function Pe(i, r) {
  if (r === "/") return i;
  if (!i.toLowerCase().startsWith(r.toLowerCase())) return null;
  let s = r.endsWith("/") ? r.length - 1 : r.length,
    f = i.charAt(s);
  return f && f !== "/" ? null : i.slice(s) || "/";
}
function Ty(i, r = "/") {
  let {
    pathname: s,
    search: f = "",
    hash: d = "",
  } = typeof i == "string" ? Zl(i) : i;
  return {
    pathname: s ? (s.startsWith("/") ? s : Ay(s, r)) : r,
    search: My(f),
    hash: Dy(d),
  };
}
function Ay(i, r) {
  let s = r.replace(/\/+$/, "").split("/");
  return (
    i.split("/").forEach((d) => {
      d === ".." ? s.length > 1 && s.pop() : d !== "." && s.push(d);
    }),
    s.length > 1 ? s.join("/") : "/"
  );
}
function xf(i, r, s, f) {
  return `Cannot include a '${i}' character in a manually specified \`to.${r}\` field [${JSON.stringify(
    f
  )}].  Please separate it out to the \`to.${s}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
}
function Ry(i) {
  return i.filter(
    (r, s) => s === 0 || (r.route.path && r.route.path.length > 0)
  );
}
function rh(i) {
  let r = Ry(i);
  return r.map((s, f) => (f === r.length - 1 ? s.pathname : s.pathnameBase));
}
function oh(i, r, s, f = !1) {
  let d;
  typeof i == "string"
    ? (d = Zl(i))
    : ((d = { ...i }),
      Rt(
        !d.pathname || !d.pathname.includes("?"),
        xf("?", "pathname", "search", d)
      ),
      Rt(
        !d.pathname || !d.pathname.includes("#"),
        xf("#", "pathname", "hash", d)
      ),
      Rt(!d.search || !d.search.includes("#"), xf("#", "search", "hash", d)));
  let m = i === "" || d.pathname === "",
    S = m ? "/" : d.pathname,
    T;
  if (S == null) T = s;
  else {
    let N = r.length - 1;
    if (!f && S.startsWith("..")) {
      let U = S.split("/");
      for (; U[0] === ".."; ) U.shift(), (N -= 1);
      d.pathname = U.join("/");
    }
    T = N >= 0 ? r[N] : "/";
  }
  let v = Ty(d, T),
    h = S && S !== "/" && S.endsWith("/"),
    A = (m || S === ".") && s.endsWith("/");
  return !v.pathname.endsWith("/") && (h || A) && (v.pathname += "/"), v;
}
var Ie = (i) => i.join("/").replace(/\/\/+/g, "/"),
  zy = (i) => i.replace(/\/+$/, "").replace(/^\/*/, "/"),
  My = (i) => (!i || i === "?" ? "" : i.startsWith("?") ? i : "?" + i),
  Dy = (i) => (!i || i === "#" ? "" : i.startsWith("#") ? i : "#" + i);
function Oy(i) {
  return (
    i != null &&
    typeof i.status == "number" &&
    typeof i.statusText == "string" &&
    typeof i.internal == "boolean" &&
    "data" in i
  );
}
var sh = ["POST", "PUT", "PATCH", "DELETE"];
new Set(sh);
var _y = ["GET", ...sh];
new Set(_y);
var Na = x.createContext(null);
Na.displayName = "DataRouter";
var ii = x.createContext(null);
ii.displayName = "DataRouterState";
var dh = x.createContext({ isTransitioning: !1 });
dh.displayName = "ViewTransition";
var xy = x.createContext(new Map());
xy.displayName = "Fetchers";
var Uy = x.createContext(null);
Uy.displayName = "Await";
var He = x.createContext(null);
He.displayName = "Navigation";
var qn = x.createContext(null);
qn.displayName = "Location";
var Ce = x.createContext({ outlet: null, matches: [], isDataRoute: !1 });
Ce.displayName = "Route";
var qf = x.createContext(null);
qf.displayName = "RouteError";
function Ny(i, { relative: r } = {}) {
  Rt(
    Bn(),
    "useHref() may be used only in the context of a <Router> component."
  );
  let { basename: s, navigator: f } = x.useContext(He),
    { hash: d, pathname: m, search: S } = Yn(i, { relative: r }),
    T = m;
  return (
    s !== "/" && (T = m === "/" ? s : Ie([s, m])),
    f.createHref({ pathname: T, search: S, hash: d })
  );
}
function Bn() {
  return x.useContext(qn) != null;
}
function Vl() {
  return (
    Rt(
      Bn(),
      "useLocation() may be used only in the context of a <Router> component."
    ),
    x.useContext(qn).location
  );
}
var hh =
  "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function mh(i) {
  x.useContext(He).static || x.useLayoutEffect(i);
}
function Hy() {
  let { isDataRoute: i } = x.useContext(Ce);
  return i ? Jy() : Cy();
}
function Cy() {
  Rt(
    Bn(),
    "useNavigate() may be used only in the context of a <Router> component."
  );
  let i = x.useContext(Na),
    { basename: r, navigator: s } = x.useContext(He),
    { matches: f } = x.useContext(Ce),
    { pathname: d } = Vl(),
    m = JSON.stringify(rh(f)),
    S = x.useRef(!1);
  return (
    mh(() => {
      S.current = !0;
    }),
    x.useCallback(
      (v, h = {}) => {
        if ((Me(S.current, hh), !S.current)) return;
        if (typeof v == "number") {
          s.go(v);
          return;
        }
        let A = oh(v, JSON.parse(m), d, h.relative === "path");
        i == null &&
          r !== "/" &&
          (A.pathname = A.pathname === "/" ? r : Ie([r, A.pathname])),
          (h.replace ? s.replace : s.push)(A, h.state, h);
      },
      [r, s, m, d, i]
    )
  );
}
x.createContext(null);
function wy() {
  let { matches: i } = x.useContext(Ce),
    r = i[i.length - 1];
  return r ? r.params : {};
}
function Yn(i, { relative: r } = {}) {
  let { matches: s } = x.useContext(Ce),
    { pathname: f } = Vl(),
    d = JSON.stringify(rh(s));
  return x.useMemo(() => oh(i, JSON.parse(d), f, r === "path"), [i, d, f, r]);
}
function qy(i, r) {
  return yh(i, r);
}
function yh(i, r, s, f) {
  var P;
  Rt(
    Bn(),
    "useRoutes() may be used only in the context of a <Router> component."
  );
  let { navigator: d, static: m } = x.useContext(He),
    { matches: S } = x.useContext(Ce),
    T = S[S.length - 1],
    v = T ? T.params : {},
    h = T ? T.pathname : "/",
    A = T ? T.pathnameBase : "/",
    N = T && T.route;
  {
    let G = (N && N.path) || "";
    vh(
      h,
      !N || G.endsWith("*") || G.endsWith("*?"),
      `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${h}" (under <Route path="${G}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${G}"> to <Route path="${
        G === "/" ? "*" : `${G}/*`
      }">.`
    );
  }
  let U = Vl(),
    q;
  if (r) {
    let G = typeof r == "string" ? Zl(r) : r;
    Rt(
      A === "/" || ((P = G.pathname) == null ? void 0 : P.startsWith(A)),
      `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${A}" but pathname "${G.pathname}" was given in the \`location\` prop.`
    ),
      (q = G);
  } else q = U;
  let H = q.pathname || "/",
    Z = H;
  if (A !== "/") {
    let G = A.replace(/^\//, "").split("/");
    Z = "/" + H.replace(/^\//, "").split("/").slice(G.length).join("/");
  }
  let L =
    !m && s && s.matches && s.matches.length > 0
      ? s.matches
      : ih(i, { pathname: Z });
  Me(
    N || L != null,
    `No routes matched location "${q.pathname}${q.search}${q.hash}" `
  ),
    Me(
      L == null ||
        L[L.length - 1].route.element !== void 0 ||
        L[L.length - 1].route.Component !== void 0 ||
        L[L.length - 1].route.lazy !== void 0,
      `Matched leaf route at location "${q.pathname}${q.search}${q.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`
    );
  let B = Gy(
    L &&
      L.map((G) =>
        Object.assign({}, G, {
          params: Object.assign({}, v, G.params),
          pathname: Ie([
            A,
            d.encodeLocation
              ? d.encodeLocation(G.pathname).pathname
              : G.pathname,
          ]),
          pathnameBase:
            G.pathnameBase === "/"
              ? A
              : Ie([
                  A,
                  d.encodeLocation
                    ? d.encodeLocation(G.pathnameBase).pathname
                    : G.pathnameBase,
                ]),
        })
      ),
    S,
    s,
    f
  );
  return r && B
    ? x.createElement(
        qn.Provider,
        {
          value: {
            location: {
              pathname: "/",
              search: "",
              hash: "",
              state: null,
              key: "default",
              ...q,
            },
            navigationType: "POP",
          },
        },
        B
      )
    : B;
}
function By() {
  let i = Ky(),
    r = Oy(i)
      ? `${i.status} ${i.statusText}`
      : i instanceof Error
      ? i.message
      : JSON.stringify(i),
    s = i instanceof Error ? i.stack : null,
    f = "rgba(200,200,200, 0.5)",
    d = { padding: "0.5rem", backgroundColor: f },
    m = { padding: "2px 4px", backgroundColor: f },
    S = null;
  return (
    console.error("Error handled by React Router default ErrorBoundary:", i),
    (S = x.createElement(
      x.Fragment,
      null,
      x.createElement("p", null, "💿 Hey developer 👋"),
      x.createElement(
        "p",
        null,
        "You can provide a way better UX than this when your app throws errors by providing your own ",
        x.createElement("code", { style: m }, "ErrorBoundary"),
        " or",
        " ",
        x.createElement("code", { style: m }, "errorElement"),
        " prop on your route."
      )
    )),
    x.createElement(
      x.Fragment,
      null,
      x.createElement("h2", null, "Unexpected Application Error!"),
      x.createElement("h3", { style: { fontStyle: "italic" } }, r),
      s ? x.createElement("pre", { style: d }, s) : null,
      S
    )
  );
}
var Yy = x.createElement(By, null),
  jy = class extends x.Component {
    constructor(i) {
      super(i),
        (this.state = {
          location: i.location,
          revalidation: i.revalidation,
          error: i.error,
        });
    }
    static getDerivedStateFromError(i) {
      return { error: i };
    }
    static getDerivedStateFromProps(i, r) {
      return r.location !== i.location ||
        (r.revalidation !== "idle" && i.revalidation === "idle")
        ? { error: i.error, location: i.location, revalidation: i.revalidation }
        : {
            error: i.error !== void 0 ? i.error : r.error,
            location: r.location,
            revalidation: i.revalidation || r.revalidation,
          };
    }
    componentDidCatch(i, r) {
      console.error(
        "React Router caught the following error during render",
        i,
        r
      );
    }
    render() {
      return this.state.error !== void 0
        ? x.createElement(
            Ce.Provider,
            { value: this.props.routeContext },
            x.createElement(qf.Provider, {
              value: this.state.error,
              children: this.props.component,
            })
          )
        : this.props.children;
    }
  };
function Ly({ routeContext: i, match: r, children: s }) {
  let f = x.useContext(Na);
  return (
    f &&
      f.static &&
      f.staticContext &&
      (r.route.errorElement || r.route.ErrorBoundary) &&
      (f.staticContext._deepestRenderedBoundaryId = r.route.id),
    x.createElement(Ce.Provider, { value: i }, s)
  );
}
function Gy(i, r = [], s = null, f = null) {
  if (i == null) {
    if (!s) return null;
    if (s.errors) i = s.matches;
    else if (r.length === 0 && !s.initialized && s.matches.length > 0)
      i = s.matches;
    else return null;
  }
  let d = i,
    m = s == null ? void 0 : s.errors;
  if (m != null) {
    let v = d.findIndex(
      (h) => h.route.id && (m == null ? void 0 : m[h.route.id]) !== void 0
    );
    Rt(
      v >= 0,
      `Could not find a matching route for errors on route IDs: ${Object.keys(
        m
      ).join(",")}`
    ),
      (d = d.slice(0, Math.min(d.length, v + 1)));
  }
  let S = !1,
    T = -1;
  if (s)
    for (let v = 0; v < d.length; v++) {
      let h = d[v];
      if (
        ((h.route.HydrateFallback || h.route.hydrateFallbackElement) && (T = v),
        h.route.id)
      ) {
        let { loaderData: A, errors: N } = s,
          U =
            h.route.loader &&
            !A.hasOwnProperty(h.route.id) &&
            (!N || N[h.route.id] === void 0);
        if (h.route.lazy || U) {
          (S = !0), T >= 0 ? (d = d.slice(0, T + 1)) : (d = [d[0]]);
          break;
        }
      }
    }
  return d.reduceRight((v, h, A) => {
    let N,
      U = !1,
      q = null,
      H = null;
    s &&
      ((N = m && h.route.id ? m[h.route.id] : void 0),
      (q = h.route.errorElement || Yy),
      S &&
        (T < 0 && A === 0
          ? (vh(
              "route-fallback",
              !1,
              "No `HydrateFallback` element provided to render during initial hydration"
            ),
            (U = !0),
            (H = null))
          : T === A &&
            ((U = !0), (H = h.route.hydrateFallbackElement || null))));
    let Z = r.concat(d.slice(0, A + 1)),
      L = () => {
        let B;
        return (
          N
            ? (B = q)
            : U
            ? (B = H)
            : h.route.Component
            ? (B = x.createElement(h.route.Component, null))
            : h.route.element
            ? (B = h.route.element)
            : (B = v),
          x.createElement(Ly, {
            match: h,
            routeContext: { outlet: v, matches: Z, isDataRoute: s != null },
            children: B,
          })
        );
      };
    return s && (h.route.ErrorBoundary || h.route.errorElement || A === 0)
      ? x.createElement(jy, {
          location: s.location,
          revalidation: s.revalidation,
          component: q,
          error: N,
          children: L(),
          routeContext: { outlet: null, matches: Z, isDataRoute: !0 },
        })
      : L();
  }, null);
}
function Bf(i) {
  return `${i} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function Xy(i) {
  let r = x.useContext(Na);
  return Rt(r, Bf(i)), r;
}
function Qy(i) {
  let r = x.useContext(ii);
  return Rt(r, Bf(i)), r;
}
function Zy(i) {
  let r = x.useContext(Ce);
  return Rt(r, Bf(i)), r;
}
function Yf(i) {
  let r = Zy(i),
    s = r.matches[r.matches.length - 1];
  return (
    Rt(
      s.route.id,
      `${i} can only be used on routes that contain a unique "id"`
    ),
    s.route.id
  );
}
function Vy() {
  return Yf("useRouteId");
}
function Ky() {
  var f;
  let i = x.useContext(qf),
    r = Qy("useRouteError"),
    s = Yf("useRouteError");
  return i !== void 0 ? i : (f = r.errors) == null ? void 0 : f[s];
}
function Jy() {
  let { router: i } = Xy("useNavigate"),
    r = Yf("useNavigate"),
    s = x.useRef(!1);
  return (
    mh(() => {
      s.current = !0;
    }),
    x.useCallback(
      async (d, m = {}) => {
        Me(s.current, hh),
          s.current &&
            (typeof d == "number"
              ? i.navigate(d)
              : await i.navigate(d, { fromRouteId: r, ...m }));
      },
      [i, r]
    )
  );
}
var $d = {};
function vh(i, r, s) {
  !r && !$d[i] && (($d[i] = !0), Me(!1, s));
}
x.memo(ky);
function ky({ routes: i, future: r, state: s }) {
  return yh(i, void 0, s, r);
}
function ph(i) {
  Rt(
    !1,
    "A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>."
  );
}
function $y({
  basename: i = "/",
  children: r = null,
  location: s,
  navigationType: f = "POP",
  navigator: d,
  static: m = !1,
}) {
  Rt(
    !Bn(),
    "You cannot render a <Router> inside another <Router>. You should never have more than one in your app."
  );
  let S = i.replace(/^\/*/, "/"),
    T = x.useMemo(
      () => ({ basename: S, navigator: d, static: m, future: {} }),
      [S, d, m]
    );
  typeof s == "string" && (s = Zl(s));
  let {
      pathname: v = "/",
      search: h = "",
      hash: A = "",
      state: N = null,
      key: U = "default",
    } = s,
    q = x.useMemo(() => {
      let H = Pe(v, S);
      return H == null
        ? null
        : {
            location: { pathname: H, search: h, hash: A, state: N, key: U },
            navigationType: f,
          };
    }, [S, v, h, A, N, U, f]);
  return (
    Me(
      q != null,
      `<Router basename="${S}"> is not able to match the URL "${v}${h}${A}" because it does not start with the basename, so the <Router> won't render anything.`
    ),
    q == null
      ? null
      : x.createElement(
          He.Provider,
          { value: T },
          x.createElement(qn.Provider, { children: r, value: q })
        )
  );
}
function Wy({ children: i, location: r }) {
  return qy(Cf(i), r);
}
function Cf(i, r = []) {
  let s = [];
  return (
    x.Children.forEach(i, (f, d) => {
      if (!x.isValidElement(f)) return;
      let m = [...r, d];
      if (f.type === x.Fragment) {
        s.push.apply(s, Cf(f.props.children, m));
        return;
      }
      Rt(
        f.type === ph,
        `[${
          typeof f.type == "string" ? f.type : f.type.name
        }] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`
      ),
        Rt(
          !f.props.index || !f.props.children,
          "An index route cannot have child routes."
        );
      let S = {
        id: f.props.id || m.join("-"),
        caseSensitive: f.props.caseSensitive,
        element: f.props.element,
        Component: f.props.Component,
        index: f.props.index,
        path: f.props.path,
        loader: f.props.loader,
        action: f.props.action,
        hydrateFallbackElement: f.props.hydrateFallbackElement,
        HydrateFallback: f.props.HydrateFallback,
        errorElement: f.props.errorElement,
        ErrorBoundary: f.props.ErrorBoundary,
        hasErrorBoundary:
          f.props.hasErrorBoundary === !0 ||
          f.props.ErrorBoundary != null ||
          f.props.errorElement != null,
        shouldRevalidate: f.props.shouldRevalidate,
        handle: f.props.handle,
        lazy: f.props.lazy,
      };
      f.props.children && (S.children = Cf(f.props.children, m)), s.push(S);
    }),
    s
  );
}
var ai = "get",
  ni = "application/x-www-form-urlencoded";
function ci(i) {
  return i != null && typeof i.tagName == "string";
}
function Iy(i) {
  return ci(i) && i.tagName.toLowerCase() === "button";
}
function Py(i) {
  return ci(i) && i.tagName.toLowerCase() === "form";
}
function Fy(i) {
  return ci(i) && i.tagName.toLowerCase() === "input";
}
function tv(i) {
  return !!(i.metaKey || i.altKey || i.ctrlKey || i.shiftKey);
}
function ev(i, r) {
  return i.button === 0 && (!r || r === "_self") && !tv(i);
}
var ti = null;
function lv() {
  if (ti === null)
    try {
      new FormData(document.createElement("form"), 0), (ti = !1);
    } catch {
      ti = !0;
    }
  return ti;
}
var av = new Set([
  "application/x-www-form-urlencoded",
  "multipart/form-data",
  "text/plain",
]);
function Uf(i) {
  return i != null && !av.has(i)
    ? (Me(
        !1,
        `"${i}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${ni}"`
      ),
      null)
    : i;
}
function nv(i, r) {
  let s, f, d, m, S;
  if (Py(i)) {
    let T = i.getAttribute("action");
    (f = T ? Pe(T, r) : null),
      (s = i.getAttribute("method") || ai),
      (d = Uf(i.getAttribute("enctype")) || ni),
      (m = new FormData(i));
  } else if (Iy(i) || (Fy(i) && (i.type === "submit" || i.type === "image"))) {
    let T = i.form;
    if (T == null)
      throw new Error(
        'Cannot submit a <button> or <input type="submit"> without a <form>'
      );
    let v = i.getAttribute("formaction") || T.getAttribute("action");
    if (
      ((f = v ? Pe(v, r) : null),
      (s = i.getAttribute("formmethod") || T.getAttribute("method") || ai),
      (d =
        Uf(i.getAttribute("formenctype")) ||
        Uf(T.getAttribute("enctype")) ||
        ni),
      (m = new FormData(T, i)),
      !lv())
    ) {
      let { name: h, type: A, value: N } = i;
      if (A === "image") {
        let U = h ? `${h}.` : "";
        m.append(`${U}x`, "0"), m.append(`${U}y`, "0");
      } else h && m.append(h, N);
    }
  } else {
    if (ci(i))
      throw new Error(
        'Cannot submit element that is not <form>, <button>, or <input type="submit|image">'
      );
    (s = ai), (f = null), (d = ni), (S = i);
  }
  return (
    m && d === "text/plain" && ((S = m), (m = void 0)),
    { action: f, method: s.toLowerCase(), encType: d, formData: m, body: S }
  );
}
function jf(i, r) {
  if (i === !1 || i === null || typeof i > "u") throw new Error(r);
}
async function uv(i, r) {
  if (i.id in r) return r[i.id];
  try {
    let s = await import(i.module);
    return (r[i.id] = s), s;
  } catch (s) {
    return (
      console.error(
        `Error loading route module \`${i.module}\`, reloading page...`
      ),
      console.error(s),
      window.__reactRouterContext && window.__reactRouterContext.isSpaMode,
      window.location.reload(),
      new Promise(() => {})
    );
  }
}
function iv(i) {
  return i == null
    ? !1
    : i.href == null
    ? i.rel === "preload" &&
      typeof i.imageSrcSet == "string" &&
      typeof i.imageSizes == "string"
    : typeof i.rel == "string" && typeof i.href == "string";
}
async function cv(i, r, s) {
  let f = await Promise.all(
    i.map(async (d) => {
      let m = r.routes[d.route.id];
      if (m) {
        let S = await uv(m, s);
        return S.links ? S.links() : [];
      }
      return [];
    })
  );
  return sv(
    f
      .flat(1)
      .filter(iv)
      .filter((d) => d.rel === "stylesheet" || d.rel === "preload")
      .map((d) =>
        d.rel === "stylesheet"
          ? { ...d, rel: "prefetch", as: "style" }
          : { ...d, rel: "prefetch" }
      )
  );
}
function Wd(i, r, s, f, d, m) {
  let S = (v, h) => (s[h] ? v.route.id !== s[h].route.id : !0),
    T = (v, h) => {
      var A;
      return (
        s[h].pathname !== v.pathname ||
        (((A = s[h].route.path) == null ? void 0 : A.endsWith("*")) &&
          s[h].params["*"] !== v.params["*"])
      );
    };
  return m === "assets"
    ? r.filter((v, h) => S(v, h) || T(v, h))
    : m === "data"
    ? r.filter((v, h) => {
        var N;
        let A = f.routes[v.route.id];
        if (!A || !A.hasLoader) return !1;
        if (S(v, h) || T(v, h)) return !0;
        if (v.route.shouldRevalidate) {
          let U = v.route.shouldRevalidate({
            currentUrl: new URL(d.pathname + d.search + d.hash, window.origin),
            currentParams: ((N = s[0]) == null ? void 0 : N.params) || {},
            nextUrl: new URL(i, window.origin),
            nextParams: v.params,
            defaultShouldRevalidate: !0,
          });
          if (typeof U == "boolean") return U;
        }
        return !0;
      })
    : [];
}
function fv(i, r, { includeHydrateFallback: s } = {}) {
  return rv(
    i
      .map((f) => {
        let d = r.routes[f.route.id];
        if (!d) return [];
        let m = [d.module];
        return (
          d.clientActionModule && (m = m.concat(d.clientActionModule)),
          d.clientLoaderModule && (m = m.concat(d.clientLoaderModule)),
          s &&
            d.hydrateFallbackModule &&
            (m = m.concat(d.hydrateFallbackModule)),
          d.imports && (m = m.concat(d.imports)),
          m
        );
      })
      .flat(1)
  );
}
function rv(i) {
  return [...new Set(i)];
}
function ov(i) {
  let r = {},
    s = Object.keys(i).sort();
  for (let f of s) r[f] = i[f];
  return r;
}
function sv(i, r) {
  let s = new Set();
  return (
    new Set(r),
    i.reduce((f, d) => {
      let m = JSON.stringify(ov(d));
      return s.has(m) || (s.add(m), f.push({ key: m, link: d })), f;
    }, [])
  );
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
var dv = new Set([100, 101, 204, 205]);
function hv(i, r) {
  let s =
    typeof i == "string"
      ? new URL(
          i,
          typeof window > "u" ? "server://singlefetch/" : window.location.origin
        )
      : i;
  return (
    s.pathname === "/"
      ? (s.pathname = "_root.data")
      : r && Pe(s.pathname, r) === "/"
      ? (s.pathname = `${r.replace(/\/$/, "")}/_root.data`)
      : (s.pathname = `${s.pathname.replace(/\/$/, "")}.data`),
    s
  );
}
function gh() {
  let i = x.useContext(Na);
  return (
    jf(
      i,
      "You must render this element inside a <DataRouterContext.Provider> element"
    ),
    i
  );
}
function mv() {
  let i = x.useContext(ii);
  return (
    jf(
      i,
      "You must render this element inside a <DataRouterStateContext.Provider> element"
    ),
    i
  );
}
var Lf = x.createContext(void 0);
Lf.displayName = "FrameworkContext";
function Sh() {
  let i = x.useContext(Lf);
  return (
    jf(i, "You must render this element inside a <HydratedRouter> element"), i
  );
}
function yv(i, r) {
  let s = x.useContext(Lf),
    [f, d] = x.useState(!1),
    [m, S] = x.useState(!1),
    {
      onFocus: T,
      onBlur: v,
      onMouseEnter: h,
      onMouseLeave: A,
      onTouchStart: N,
    } = r,
    U = x.useRef(null);
  x.useEffect(() => {
    if ((i === "render" && S(!0), i === "viewport")) {
      let Z = (B) => {
          B.forEach((P) => {
            S(P.isIntersecting);
          });
        },
        L = new IntersectionObserver(Z, { threshold: 0.5 });
      return (
        U.current && L.observe(U.current),
        () => {
          L.disconnect();
        }
      );
    }
  }, [i]),
    x.useEffect(() => {
      if (f) {
        let Z = setTimeout(() => {
          S(!0);
        }, 100);
        return () => {
          clearTimeout(Z);
        };
      }
    }, [f]);
  let q = () => {
      d(!0);
    },
    H = () => {
      d(!1), S(!1);
    };
  return s
    ? i !== "intent"
      ? [m, U, {}]
      : [
          m,
          U,
          {
            onFocus: Cn(T, q),
            onBlur: Cn(v, H),
            onMouseEnter: Cn(h, q),
            onMouseLeave: Cn(A, H),
            onTouchStart: Cn(N, q),
          },
        ]
    : [!1, U, {}];
}
function Cn(i, r) {
  return (s) => {
    i && i(s), s.defaultPrevented || r(s);
  };
}
function vv({ page: i, ...r }) {
  let { router: s } = gh(),
    f = x.useMemo(() => ih(s.routes, i, s.basename), [s.routes, i, s.basename]);
  return f ? x.createElement(gv, { page: i, matches: f, ...r }) : null;
}
function pv(i) {
  let { manifest: r, routeModules: s } = Sh(),
    [f, d] = x.useState([]);
  return (
    x.useEffect(() => {
      let m = !1;
      return (
        cv(i, r, s).then((S) => {
          m || d(S);
        }),
        () => {
          m = !0;
        }
      );
    }, [i, r, s]),
    f
  );
}
function gv({ page: i, matches: r, ...s }) {
  let f = Vl(),
    { manifest: d, routeModules: m } = Sh(),
    { basename: S } = gh(),
    { loaderData: T, matches: v } = mv(),
    h = x.useMemo(() => Wd(i, r, v, d, f, "data"), [i, r, v, d, f]),
    A = x.useMemo(() => Wd(i, r, v, d, f, "assets"), [i, r, v, d, f]),
    N = x.useMemo(() => {
      if (i === f.pathname + f.search + f.hash) return [];
      let H = new Set(),
        Z = !1;
      if (
        (r.forEach((B) => {
          var G;
          let P = d.routes[B.route.id];
          !P ||
            !P.hasLoader ||
            ((!h.some((ct) => ct.route.id === B.route.id) &&
              B.route.id in T &&
              (G = m[B.route.id]) != null &&
              G.shouldRevalidate) ||
            P.hasClientLoader
              ? (Z = !0)
              : H.add(B.route.id));
        }),
        H.size === 0)
      )
        return [];
      let L = hv(i, S);
      return (
        Z &&
          H.size > 0 &&
          L.searchParams.set(
            "_routes",
            r
              .filter((B) => H.has(B.route.id))
              .map((B) => B.route.id)
              .join(",")
          ),
        [L.pathname + L.search]
      );
    }, [S, T, f, d, h, r, i, m]),
    U = x.useMemo(() => fv(A, d), [A, d]),
    q = pv(A);
  return x.createElement(
    x.Fragment,
    null,
    N.map((H) =>
      x.createElement("link", {
        key: H,
        rel: "prefetch",
        as: "fetch",
        href: H,
        ...s,
      })
    ),
    U.map((H) =>
      x.createElement("link", { key: H, rel: "modulepreload", href: H, ...s })
    ),
    q.map(({ key: H, link: Z }) => x.createElement("link", { key: H, ...Z }))
  );
}
function Sv(...i) {
  return (r) => {
    i.forEach((s) => {
      typeof s == "function" ? s(r) : s != null && (s.current = r);
    });
  };
}
var bh =
  typeof window < "u" &&
  typeof window.document < "u" &&
  typeof window.document.createElement < "u";
try {
  bh && (window.__reactRouterVersion = "7.6.0");
} catch {}
function bv({ basename: i, children: r, window: s }) {
  let f = x.useRef();
  f.current == null && (f.current = uy({ window: s, v5Compat: !0 }));
  let d = f.current,
    [m, S] = x.useState({ action: d.action, location: d.location }),
    T = x.useCallback(
      (v) => {
        x.startTransition(() => S(v));
      },
      [S]
    );
  return (
    x.useLayoutEffect(() => d.listen(T), [d, T]),
    x.createElement($y, {
      basename: i,
      children: r,
      location: m.location,
      navigationType: m.action,
      navigator: d,
    })
  );
}
var Eh = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
  Th = x.forwardRef(function (
    {
      onClick: r,
      discover: s = "render",
      prefetch: f = "none",
      relative: d,
      reloadDocument: m,
      replace: S,
      state: T,
      target: v,
      to: h,
      preventScrollReset: A,
      viewTransition: N,
      ...U
    },
    q
  ) {
    let { basename: H } = x.useContext(He),
      Z = typeof h == "string" && Eh.test(h),
      L,
      B = !1;
    if (typeof h == "string" && Z && ((L = h), bh))
      try {
        let St = new URL(window.location.href),
          Wt = h.startsWith("//") ? new URL(St.protocol + h) : new URL(h),
          he = Pe(Wt.pathname, H);
        Wt.origin === St.origin && he != null
          ? (h = he + Wt.search + Wt.hash)
          : (B = !0);
      } catch {
        Me(
          !1,
          `<Link to="${h}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`
        );
      }
    let P = Ny(h, { relative: d }),
      [G, ct, I] = yv(f, U),
      Ut = Rv(h, {
        replace: S,
        state: T,
        target: v,
        preventScrollReset: A,
        relative: d,
        viewTransition: N,
      });
    function zt(St) {
      r && r(St), St.defaultPrevented || Ut(St);
    }
    let Ot = x.createElement("a", {
      ...U,
      ...I,
      href: L || P,
      onClick: B || m ? r : zt,
      ref: Sv(q, ct),
      target: v,
      "data-discover": !Z && s === "render" ? "true" : void 0,
    });
    return G && !Z
      ? x.createElement(x.Fragment, null, Ot, x.createElement(vv, { page: P }))
      : Ot;
  });
Th.displayName = "Link";
var Ev = x.forwardRef(function (
  {
    "aria-current": r = "page",
    caseSensitive: s = !1,
    className: f = "",
    end: d = !1,
    style: m,
    to: S,
    viewTransition: T,
    children: v,
    ...h
  },
  A
) {
  let N = Yn(S, { relative: h.relative }),
    U = Vl(),
    q = x.useContext(ii),
    { navigator: H, basename: Z } = x.useContext(He),
    L = q != null && _v(N) && T === !0,
    B = H.encodeLocation ? H.encodeLocation(N).pathname : N.pathname,
    P = U.pathname,
    G =
      q && q.navigation && q.navigation.location
        ? q.navigation.location.pathname
        : null;
  s ||
    ((P = P.toLowerCase()),
    (G = G ? G.toLowerCase() : null),
    (B = B.toLowerCase())),
    G && Z && (G = Pe(G, Z) || G);
  const ct = B !== "/" && B.endsWith("/") ? B.length - 1 : B.length;
  let I = P === B || (!d && P.startsWith(B) && P.charAt(ct) === "/"),
    Ut =
      G != null &&
      (G === B || (!d && G.startsWith(B) && G.charAt(B.length) === "/")),
    zt = { isActive: I, isPending: Ut, isTransitioning: L },
    Ot = I ? r : void 0,
    St;
  typeof f == "function"
    ? (St = f(zt))
    : (St = [
        f,
        I ? "active" : null,
        Ut ? "pending" : null,
        L ? "transitioning" : null,
      ]
        .filter(Boolean)
        .join(" "));
  let Wt = typeof m == "function" ? m(zt) : m;
  return x.createElement(
    Th,
    {
      ...h,
      "aria-current": Ot,
      className: St,
      ref: A,
      style: Wt,
      to: S,
      viewTransition: T,
    },
    typeof v == "function" ? v(zt) : v
  );
});
Ev.displayName = "NavLink";
var Tv = x.forwardRef(
  (
    {
      discover: i = "render",
      fetcherKey: r,
      navigate: s,
      reloadDocument: f,
      replace: d,
      state: m,
      method: S = ai,
      action: T,
      onSubmit: v,
      relative: h,
      preventScrollReset: A,
      viewTransition: N,
      ...U
    },
    q
  ) => {
    let H = Dv(),
      Z = Ov(T, { relative: h }),
      L = S.toLowerCase() === "get" ? "get" : "post",
      B = typeof T == "string" && Eh.test(T),
      P = (G) => {
        if ((v && v(G), G.defaultPrevented)) return;
        G.preventDefault();
        let ct = G.nativeEvent.submitter,
          I = (ct == null ? void 0 : ct.getAttribute("formmethod")) || S;
        H(ct || G.currentTarget, {
          fetcherKey: r,
          method: I,
          navigate: s,
          replace: d,
          state: m,
          relative: h,
          preventScrollReset: A,
          viewTransition: N,
        });
      };
    return x.createElement("form", {
      ref: q,
      method: L,
      action: Z,
      onSubmit: f ? v : P,
      ...U,
      "data-discover": !B && i === "render" ? "true" : void 0,
    });
  }
);
Tv.displayName = "Form";
function Av(i) {
  return `${i} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function Ah(i) {
  let r = x.useContext(Na);
  return Rt(r, Av(i)), r;
}
function Rv(
  i,
  {
    target: r,
    replace: s,
    state: f,
    preventScrollReset: d,
    relative: m,
    viewTransition: S,
  } = {}
) {
  let T = Hy(),
    v = Vl(),
    h = Yn(i, { relative: m });
  return x.useCallback(
    (A) => {
      if (ev(A, r)) {
        A.preventDefault();
        let N = s !== void 0 ? s : wn(v) === wn(h);
        T(i, {
          replace: N,
          state: f,
          preventScrollReset: d,
          relative: m,
          viewTransition: S,
        });
      }
    },
    [v, T, h, s, f, r, i, d, m, S]
  );
}
var zv = 0,
  Mv = () => `__${String(++zv)}__`;
function Dv() {
  let { router: i } = Ah("useSubmit"),
    { basename: r } = x.useContext(He),
    s = Vy();
  return x.useCallback(
    async (f, d = {}) => {
      let { action: m, method: S, encType: T, formData: v, body: h } = nv(f, r);
      if (d.navigate === !1) {
        let A = d.fetcherKey || Mv();
        await i.fetch(A, s, d.action || m, {
          preventScrollReset: d.preventScrollReset,
          formData: v,
          body: h,
          formMethod: d.method || S,
          formEncType: d.encType || T,
          flushSync: d.flushSync,
        });
      } else
        await i.navigate(d.action || m, {
          preventScrollReset: d.preventScrollReset,
          formData: v,
          body: h,
          formMethod: d.method || S,
          formEncType: d.encType || T,
          replace: d.replace,
          state: d.state,
          fromRouteId: s,
          flushSync: d.flushSync,
          viewTransition: d.viewTransition,
        });
    },
    [i, r, s]
  );
}
function Ov(i, { relative: r } = {}) {
  let { basename: s } = x.useContext(He),
    f = x.useContext(Ce);
  Rt(f, "useFormAction must be used inside a RouteContext");
  let [d] = f.matches.slice(-1),
    m = { ...Yn(i || ".", { relative: r }) },
    S = Vl();
  if (i == null) {
    m.search = S.search;
    let T = new URLSearchParams(m.search),
      v = T.getAll("index");
    if (v.some((A) => A === "")) {
      T.delete("index"),
        v.filter((N) => N).forEach((N) => T.append("index", N));
      let A = T.toString();
      m.search = A ? `?${A}` : "";
    }
  }
  return (
    (!i || i === ".") &&
      d.route.index &&
      (m.search = m.search ? m.search.replace(/^\?/, "?index&") : "?index"),
    s !== "/" && (m.pathname = m.pathname === "/" ? s : Ie([s, m.pathname])),
    wn(m)
  );
}
function _v(i, r = {}) {
  let s = x.useContext(dh);
  Rt(
    s != null,
    "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?"
  );
  let { basename: f } = Ah("useViewTransitionState"),
    d = Yn(i, { relative: r.relative });
  if (!s.isTransitioning) return !1;
  let m = Pe(s.currentLocation.pathname, f) || s.currentLocation.pathname,
    S = Pe(s.nextLocation.pathname, f) || s.nextLocation.pathname;
  return ui(d.pathname, S) != null || ui(d.pathname, m) != null;
}
[...dv];
function Nf(i, r, s, f) {
  function d(m) {
    return m instanceof s
      ? m
      : new s(function (S) {
          S(m);
        });
  }
  return new (s || (s = Promise))(function (m, S) {
    function T(A) {
      try {
        h(f.next(A));
      } catch (N) {
        S(N);
      }
    }
    function v(A) {
      try {
        h(f.throw(A));
      } catch (N) {
        S(N);
      }
    }
    function h(A) {
      A.done ? m(A.value) : d(A.value).then(T, v);
    }
    h((f = f.apply(i, [])).next());
  });
}
function xv(i, r, s, f) {
  if (typeof r == "function" ? i !== r || !f : !r.has(i))
    throw new TypeError(
      "Cannot read private member from an object whose class did not declare it"
    );
  return s === "m" ? f : s === "a" ? f.call(i) : f ? f.value : r.get(i);
}
class F {
  constructor(r, s, f) {
    (this.method = r),
      (this.attribute = s),
      f !== void 0 &&
        (Array.isArray(f) ? (this.values = f) : (this.values = [f]));
  }
  toString() {
    return JSON.stringify({
      method: this.method,
      attribute: this.attribute,
      values: this.values,
    });
  }
}
F.equal = (i, r) => new F("equal", i, r).toString();
F.notEqual = (i, r) => new F("notEqual", i, r).toString();
F.lessThan = (i, r) => new F("lessThan", i, r).toString();
F.lessThanEqual = (i, r) => new F("lessThanEqual", i, r).toString();
F.greaterThan = (i, r) => new F("greaterThan", i, r).toString();
F.greaterThanEqual = (i, r) => new F("greaterThanEqual", i, r).toString();
F.isNull = (i) => new F("isNull", i).toString();
F.isNotNull = (i) => new F("isNotNull", i).toString();
F.between = (i, r, s) => new F("between", i, [r, s]).toString();
F.startsWith = (i, r) => new F("startsWith", i, r).toString();
F.endsWith = (i, r) => new F("endsWith", i, r).toString();
F.select = (i) => new F("select", void 0, i).toString();
F.search = (i, r) => new F("search", i, r).toString();
F.orderDesc = (i) => new F("orderDesc", i).toString();
F.orderAsc = (i) => new F("orderAsc", i).toString();
F.cursorAfter = (i) => new F("cursorAfter", void 0, i).toString();
F.cursorBefore = (i) => new F("cursorBefore", void 0, i).toString();
F.limit = (i) => new F("limit", void 0, i).toString();
F.offset = (i) => new F("offset", void 0, i).toString();
F.contains = (i, r) => new F("contains", i, r).toString();
F.or = (i) =>
  new F(
    "or",
    void 0,
    i.map((r) => JSON.parse(r))
  ).toString();
F.and = (i) =>
  new F(
    "and",
    void 0,
    i.map((r) => JSON.parse(r))
  ).toString();
class Gt extends Error {
  constructor(r, s = 0, f = "", d = "") {
    super(r),
      (this.name = "AppwriteException"),
      (this.message = r),
      (this.code = s),
      (this.type = f),
      (this.response = d);
  }
}
class We {
  constructor() {
    (this.config = {
      endpoint: "https://cloud.appwrite.io/v1",
      endpointRealtime: "",
      project: "",
      jwt: "",
      locale: "",
      session: "",
    }),
      (this.headers = {
        "x-sdk-name": "Web",
        "x-sdk-platform": "client",
        "x-sdk-language": "web",
        "x-sdk-version": "17.0.2",
        "X-Appwrite-Response-Format": "1.6.0",
      }),
      (this.realtime = {
        socket: void 0,
        timeout: void 0,
        heartbeat: void 0,
        url: "",
        channels: new Set(),
        subscriptions: new Map(),
        subscriptionsCounter: 0,
        reconnect: !0,
        reconnectAttempts: 0,
        lastMessage: void 0,
        connect: () => {
          clearTimeout(this.realtime.timeout),
            (this.realtime.timeout =
              window == null
                ? void 0
                : window.setTimeout(() => {
                    this.realtime.createSocket();
                  }, 50));
        },
        getTimeout: () => {
          switch (!0) {
            case this.realtime.reconnectAttempts < 5:
              return 1e3;
            case this.realtime.reconnectAttempts < 15:
              return 5e3;
            case this.realtime.reconnectAttempts < 100:
              return 1e4;
            default:
              return 6e4;
          }
        },
        createHeartbeat: () => {
          this.realtime.heartbeat && clearTimeout(this.realtime.heartbeat),
            (this.realtime.heartbeat =
              window == null
                ? void 0
                : window.setInterval(() => {
                    var r;
                    (r = this.realtime.socket) === null ||
                      r === void 0 ||
                      r.send(JSON.stringify({ type: "ping" }));
                  }, 2e4));
        },
        createSocket: () => {
          var r, s, f;
          if (this.realtime.channels.size < 1) {
            (this.realtime.reconnect = !1),
              (r = this.realtime.socket) === null || r === void 0 || r.close();
            return;
          }
          const d = new URLSearchParams();
          d.set("project", this.config.project),
            this.realtime.channels.forEach((S) => {
              d.append("channels[]", S);
            });
          const m = this.config.endpointRealtime + "/realtime?" + d.toString();
          (m !== this.realtime.url ||
            !this.realtime.socket ||
            ((s = this.realtime.socket) === null || s === void 0
              ? void 0
              : s.readyState) > WebSocket.OPEN) &&
            (this.realtime.socket &&
              ((f = this.realtime.socket) === null || f === void 0
                ? void 0
                : f.readyState) < WebSocket.CLOSING &&
              ((this.realtime.reconnect = !1), this.realtime.socket.close()),
            (this.realtime.url = m),
            (this.realtime.socket = new WebSocket(m)),
            this.realtime.socket.addEventListener(
              "message",
              this.realtime.onMessage
            ),
            this.realtime.socket.addEventListener("open", (S) => {
              (this.realtime.reconnectAttempts = 0),
                this.realtime.createHeartbeat();
            }),
            this.realtime.socket.addEventListener("close", (S) => {
              var T, v, h;
              if (
                !this.realtime.reconnect ||
                (((v =
                  (T = this.realtime) === null || T === void 0
                    ? void 0
                    : T.lastMessage) === null || v === void 0
                  ? void 0
                  : v.type) === "error" &&
                  ((h = this.realtime) === null || h === void 0
                    ? void 0
                    : h.lastMessage.data
                  ).code === 1008)
              ) {
                this.realtime.reconnect = !0;
                return;
              }
              const A = this.realtime.getTimeout();
              console.error(
                `Realtime got disconnected. Reconnect will be attempted in ${
                  A / 1e3
                } seconds.`,
                S.reason
              ),
                setTimeout(() => {
                  this.realtime.reconnectAttempts++,
                    this.realtime.createSocket();
                }, A);
            }));
        },
        onMessage: (r) => {
          var s, f;
          try {
            const d = JSON.parse(r.data);
            switch (((this.realtime.lastMessage = d), d.type)) {
              case "connected":
                const m = JSON.parse(
                    (s = window.localStorage.getItem("cookieFallback")) !==
                      null && s !== void 0
                      ? s
                      : "{}"
                  ),
                  S =
                    m == null ? void 0 : m[`a_session_${this.config.project}`],
                  T = d.data;
                S &&
                  !T.user &&
                  ((f = this.realtime.socket) === null ||
                    f === void 0 ||
                    f.send(
                      JSON.stringify({
                        type: "authentication",
                        data: { session: S },
                      })
                    ));
                break;
              case "event":
                let v = d.data;
                if (v != null && v.channels) {
                  if (!v.channels.some((A) => this.realtime.channels.has(A)))
                    return;
                  this.realtime.subscriptions.forEach((A) => {
                    v.channels.some((N) => A.channels.includes(N)) &&
                      setTimeout(() => A.callback(v));
                  });
                }
                break;
              case "pong":
                break;
              case "error":
                throw d.data;
              default:
                break;
            }
          } catch (d) {
            console.error(d);
          }
        },
        cleanUp: (r) => {
          this.realtime.channels.forEach((s) => {
            r.includes(s) &&
              (Array.from(this.realtime.subscriptions).some(([d, m]) =>
                m.channels.includes(s)
              ) ||
                this.realtime.channels.delete(s));
          });
        },
      });
  }
  setEndpoint(r) {
    if (!r.startsWith("http://") && !r.startsWith("https://"))
      throw new Gt("Invalid endpoint URL: " + r);
    return (
      (this.config.endpoint = r),
      (this.config.endpointRealtime = r
        .replace("https://", "wss://")
        .replace("http://", "ws://")),
      this
    );
  }
  setEndpointRealtime(r) {
    if (!r.startsWith("ws://") && !r.startsWith("wss://"))
      throw new Gt("Invalid realtime endpoint URL: " + r);
    return (this.config.endpointRealtime = r), this;
  }
  setProject(r) {
    return (
      (this.headers["X-Appwrite-Project"] = r), (this.config.project = r), this
    );
  }
  setJWT(r) {
    return (this.headers["X-Appwrite-JWT"] = r), (this.config.jwt = r), this;
  }
  setLocale(r) {
    return (
      (this.headers["X-Appwrite-Locale"] = r), (this.config.locale = r), this
    );
  }
  setSession(r) {
    return (
      (this.headers["X-Appwrite-Session"] = r), (this.config.session = r), this
    );
  }
  subscribe(r, s) {
    let f = typeof r == "string" ? [r] : r;
    f.forEach((m) => this.realtime.channels.add(m));
    const d = this.realtime.subscriptionsCounter++;
    return (
      this.realtime.subscriptions.set(d, { channels: f, callback: s }),
      this.realtime.connect(),
      () => {
        this.realtime.subscriptions.delete(d),
          this.realtime.cleanUp(f),
          this.realtime.connect();
      }
    );
  }
  prepareRequest(r, s, f = {}, d = {}) {
    if (
      ((r = r.toUpperCase()),
      (f = Object.assign({}, this.headers, f)),
      typeof window < "u" && window.localStorage)
    ) {
      const S = window.localStorage.getItem("cookieFallback");
      S && (f["X-Fallback-Cookies"] = S);
    }
    let m = { method: r, headers: f, credentials: "include" };
    if (r === "GET")
      for (const [S, T] of Object.entries(We.flatten(d)))
        s.searchParams.append(S, T);
    else
      switch (f["content-type"]) {
        case "application/json":
          m.body = JSON.stringify(d);
          break;
        case "multipart/form-data":
          const S = new FormData();
          for (const [T, v] of Object.entries(d))
            if (v instanceof File) S.append(T, v, v.name);
            else if (Array.isArray(v)) for (const h of v) S.append(`${T}[]`, h);
            else S.append(T, v);
          (m.body = S), delete f["content-type"];
          break;
      }
    return { uri: s.toString(), options: m };
  }
  chunkedUpload(r, s, f = {}, d = {}, m) {
    return Nf(this, void 0, void 0, function* () {
      const S = Object.values(d).find((h) => h instanceof File);
      if (!S) throw new Error("File not found in payload");
      if (S.size <= We.CHUNK_SIZE) return yield this.call(r, s, f, d);
      let T = 0,
        v = null;
      for (; T < S.size; ) {
        let h = T + We.CHUNK_SIZE;
        h >= S.size && (h = S.size),
          (f["content-range"] = `bytes ${T}-${h - 1}/${S.size}`);
        const A = S.slice(T, h);
        let N = Object.assign(Object.assign({}, d), {
          file: new File([A], S.name),
        });
        (v = yield this.call(r, s, f, N)),
          m &&
            typeof m == "function" &&
            m({
              $id: v.$id,
              progress: Math.round((h / S.size) * 100),
              sizeUploaded: h,
              chunksTotal: Math.ceil(S.size / We.CHUNK_SIZE),
              chunksUploaded: Math.ceil(h / We.CHUNK_SIZE),
            }),
          v && v.$id && (f["x-appwrite-id"] = v.$id),
          (T = h);
      }
      return v;
    });
  }
  ping() {
    return Nf(this, void 0, void 0, function* () {
      return this.call("GET", new URL(this.config.endpoint + "/ping"));
    });
  }
  call(r, s, f = {}, d = {}, m = "json") {
    var S, T;
    return Nf(this, void 0, void 0, function* () {
      const { uri: v, options: h } = this.prepareRequest(r, s, f, d);
      let A = null;
      const N = yield fetch(v, h),
        U = N.headers.get("x-appwrite-warning");
      if (
        (U && U.split(";").forEach((H) => console.warn("Warning: " + H)),
        !((S = N.headers.get("content-type")) === null || S === void 0) &&
        S.includes("application/json")
          ? (A = yield N.json())
          : m === "arrayBuffer"
          ? (A = yield N.arrayBuffer())
          : (A = { message: yield N.text() }),
        400 <= N.status)
      ) {
        let H = "";
        throw (
          ((!((T = N.headers.get("content-type")) === null || T === void 0) &&
            T.includes("application/json")) ||
          m === "arrayBuffer"
            ? (H = JSON.stringify(A))
            : (H = A == null ? void 0 : A.message),
          new Gt(
            A == null ? void 0 : A.message,
            N.status,
            A == null ? void 0 : A.type,
            H
          ))
        );
      }
      const q = N.headers.get("X-Fallback-Cookies");
      return (
        typeof window < "u" &&
          window.localStorage &&
          q &&
          (window.console.warn(
            "Appwrite is using localStorage for session management. Increase your security by adding a custom domain as your API endpoint."
          ),
          window.localStorage.setItem("cookieFallback", q)),
        A
      );
    });
  }
  static flatten(r, s = "") {
    let f = {};
    for (const [d, m] of Object.entries(r)) {
      let S = s ? s + "[" + d + "]" : d;
      Array.isArray(m)
        ? (f = Object.assign(Object.assign({}, f), We.flatten(m, S)))
        : (f[S] = m);
    }
    return f;
  }
}
We.CHUNK_SIZE = 1024 * 1024 * 5;
class Uv {
  constructor(r) {
    this.client = r;
  }
  listDocuments(r, s, f) {
    if (typeof r > "u")
      throw new Gt('Missing required parameter: "databaseId"');
    if (typeof s > "u")
      throw new Gt('Missing required parameter: "collectionId"');
    const d = "/databases/{databaseId}/collections/{collectionId}/documents"
        .replace("{databaseId}", r)
        .replace("{collectionId}", s),
      m = {};
    typeof f < "u" && (m.queries = f);
    const S = new URL(this.client.config.endpoint + d),
      T = {};
    return this.client.call("get", S, T, m);
  }
  createDocument(r, s, f, d, m) {
    if (typeof r > "u")
      throw new Gt('Missing required parameter: "databaseId"');
    if (typeof s > "u")
      throw new Gt('Missing required parameter: "collectionId"');
    if (typeof f > "u")
      throw new Gt('Missing required parameter: "documentId"');
    if (typeof d > "u") throw new Gt('Missing required parameter: "data"');
    const S = "/databases/{databaseId}/collections/{collectionId}/documents"
        .replace("{databaseId}", r)
        .replace("{collectionId}", s),
      T = {};
    typeof f < "u" && (T.documentId = f),
      typeof d < "u" && (T.data = d),
      typeof m < "u" && (T.permissions = m);
    const v = new URL(this.client.config.endpoint + S),
      h = { "content-type": "application/json" };
    return this.client.call("post", v, h, T);
  }
  getDocument(r, s, f, d) {
    if (typeof r > "u")
      throw new Gt('Missing required parameter: "databaseId"');
    if (typeof s > "u")
      throw new Gt('Missing required parameter: "collectionId"');
    if (typeof f > "u")
      throw new Gt('Missing required parameter: "documentId"');
    const m =
        "/databases/{databaseId}/collections/{collectionId}/documents/{documentId}"
          .replace("{databaseId}", r)
          .replace("{collectionId}", s)
          .replace("{documentId}", f),
      S = {};
    typeof d < "u" && (S.queries = d);
    const T = new URL(this.client.config.endpoint + m),
      v = {};
    return this.client.call("get", T, v, S);
  }
  updateDocument(r, s, f, d, m) {
    if (typeof r > "u")
      throw new Gt('Missing required parameter: "databaseId"');
    if (typeof s > "u")
      throw new Gt('Missing required parameter: "collectionId"');
    if (typeof f > "u")
      throw new Gt('Missing required parameter: "documentId"');
    const S =
        "/databases/{databaseId}/collections/{collectionId}/documents/{documentId}"
          .replace("{databaseId}", r)
          .replace("{collectionId}", s)
          .replace("{documentId}", f),
      T = {};
    typeof d < "u" && (T.data = d), typeof m < "u" && (T.permissions = m);
    const v = new URL(this.client.config.endpoint + S),
      h = { "content-type": "application/json" };
    return this.client.call("patch", v, h, T);
  }
  deleteDocument(r, s, f) {
    if (typeof r > "u")
      throw new Gt('Missing required parameter: "databaseId"');
    if (typeof s > "u")
      throw new Gt('Missing required parameter: "collectionId"');
    if (typeof f > "u")
      throw new Gt('Missing required parameter: "documentId"');
    const d =
        "/databases/{databaseId}/collections/{collectionId}/documents/{documentId}"
          .replace("{databaseId}", r)
          .replace("{collectionId}", s)
          .replace("{documentId}", f),
      m = {},
      S = new URL(this.client.config.endpoint + d),
      T = { "content-type": "application/json" };
    return this.client.call("delete", S, T, m);
  }
}
var Rh, zh;
class Ua {
  static custom(r) {
    return r;
  }
  static unique(r = 7) {
    const s = xv(Ua, Rh, "m", zh).call(Ua);
    let f = "";
    for (let d = 0; d < r; d++) {
      const m = Math.floor(Math.random() * 16).toString(16);
      f += m;
    }
    return s + f;
  }
}
(Rh = Ua),
  (zh = function () {
    const r = new Date(),
      s = Math.floor(r.getTime() / 1e3),
      f = r.getMilliseconds();
    return s.toString(16) + f.toString(16).padStart(5, "0");
  });
var Id;
(function (i) {
  i.Totp = "totp";
})(Id || (Id = {}));
var Pd;
(function (i) {
  (i.Email = "email"),
    (i.Phone = "phone"),
    (i.Totp = "totp"),
    (i.Recoverycode = "recoverycode");
})(Pd || (Pd = {}));
var Fd;
(function (i) {
  (i.Amazon = "amazon"),
    (i.Apple = "apple"),
    (i.Auth0 = "auth0"),
    (i.Authentik = "authentik"),
    (i.Autodesk = "autodesk"),
    (i.Bitbucket = "bitbucket"),
    (i.Bitly = "bitly"),
    (i.Box = "box"),
    (i.Dailymotion = "dailymotion"),
    (i.Discord = "discord"),
    (i.Disqus = "disqus"),
    (i.Dropbox = "dropbox"),
    (i.Etsy = "etsy"),
    (i.Facebook = "facebook"),
    (i.Figma = "figma"),
    (i.Github = "github"),
    (i.Gitlab = "gitlab"),
    (i.Google = "google"),
    (i.Linkedin = "linkedin"),
    (i.Microsoft = "microsoft"),
    (i.Notion = "notion"),
    (i.Oidc = "oidc"),
    (i.Okta = "okta"),
    (i.Paypal = "paypal"),
    (i.PaypalSandbox = "paypalSandbox"),
    (i.Podio = "podio"),
    (i.Salesforce = "salesforce"),
    (i.Slack = "slack"),
    (i.Spotify = "spotify"),
    (i.Stripe = "stripe"),
    (i.Tradeshift = "tradeshift"),
    (i.TradeshiftBox = "tradeshiftBox"),
    (i.Twitch = "twitch"),
    (i.Wordpress = "wordpress"),
    (i.Yahoo = "yahoo"),
    (i.Yammer = "yammer"),
    (i.Yandex = "yandex"),
    (i.Zoho = "zoho"),
    (i.Zoom = "zoom"),
    (i.Mock = "mock");
})(Fd || (Fd = {}));
var th;
(function (i) {
  (i.AvantBrowser = "aa"),
    (i.AndroidWebViewBeta = "an"),
    (i.GoogleChrome = "ch"),
    (i.GoogleChromeIOS = "ci"),
    (i.GoogleChromeMobile = "cm"),
    (i.Chromium = "cr"),
    (i.MozillaFirefox = "ff"),
    (i.Safari = "sf"),
    (i.MobileSafari = "mf"),
    (i.MicrosoftEdge = "ps"),
    (i.MicrosoftEdgeIOS = "oi"),
    (i.OperaMini = "om"),
    (i.Opera = "op"),
    (i.OperaNext = "on");
})(th || (th = {}));
var eh;
(function (i) {
  (i.AmericanExpress = "amex"),
    (i.Argencard = "argencard"),
    (i.Cabal = "cabal"),
    (i.Cencosud = "cencosud"),
    (i.DinersClub = "diners"),
    (i.Discover = "discover"),
    (i.Elo = "elo"),
    (i.Hipercard = "hipercard"),
    (i.JCB = "jcb"),
    (i.Mastercard = "mastercard"),
    (i.Naranja = "naranja"),
    (i.TarjetaShopping = "targeta-shopping"),
    (i.UnionChinaPay = "union-china-pay"),
    (i.Visa = "visa"),
    (i.MIR = "mir"),
    (i.Maestro = "maestro"),
    (i.Rupay = "rupay");
})(eh || (eh = {}));
var lh;
(function (i) {
  (i.Afghanistan = "af"),
    (i.Angola = "ao"),
    (i.Albania = "al"),
    (i.Andorra = "ad"),
    (i.UnitedArabEmirates = "ae"),
    (i.Argentina = "ar"),
    (i.Armenia = "am"),
    (i.AntiguaAndBarbuda = "ag"),
    (i.Australia = "au"),
    (i.Austria = "at"),
    (i.Azerbaijan = "az"),
    (i.Burundi = "bi"),
    (i.Belgium = "be"),
    (i.Benin = "bj"),
    (i.BurkinaFaso = "bf"),
    (i.Bangladesh = "bd"),
    (i.Bulgaria = "bg"),
    (i.Bahrain = "bh"),
    (i.Bahamas = "bs"),
    (i.BosniaAndHerzegovina = "ba"),
    (i.Belarus = "by"),
    (i.Belize = "bz"),
    (i.Bolivia = "bo"),
    (i.Brazil = "br"),
    (i.Barbados = "bb"),
    (i.BruneiDarussalam = "bn"),
    (i.Bhutan = "bt"),
    (i.Botswana = "bw"),
    (i.CentralAfricanRepublic = "cf"),
    (i.Canada = "ca"),
    (i.Switzerland = "ch"),
    (i.Chile = "cl"),
    (i.China = "cn"),
    (i.CoteDIvoire = "ci"),
    (i.Cameroon = "cm"),
    (i.DemocraticRepublicOfTheCongo = "cd"),
    (i.RepublicOfTheCongo = "cg"),
    (i.Colombia = "co"),
    (i.Comoros = "km"),
    (i.CapeVerde = "cv"),
    (i.CostaRica = "cr"),
    (i.Cuba = "cu"),
    (i.Cyprus = "cy"),
    (i.CzechRepublic = "cz"),
    (i.Germany = "de"),
    (i.Djibouti = "dj"),
    (i.Dominica = "dm"),
    (i.Denmark = "dk"),
    (i.DominicanRepublic = "do"),
    (i.Algeria = "dz"),
    (i.Ecuador = "ec"),
    (i.Egypt = "eg"),
    (i.Eritrea = "er"),
    (i.Spain = "es"),
    (i.Estonia = "ee"),
    (i.Ethiopia = "et"),
    (i.Finland = "fi"),
    (i.Fiji = "fj"),
    (i.France = "fr"),
    (i.MicronesiaFederatedStatesOf = "fm"),
    (i.Gabon = "ga"),
    (i.UnitedKingdom = "gb"),
    (i.Georgia = "ge"),
    (i.Ghana = "gh"),
    (i.Guinea = "gn"),
    (i.Gambia = "gm"),
    (i.GuineaBissau = "gw"),
    (i.EquatorialGuinea = "gq"),
    (i.Greece = "gr"),
    (i.Grenada = "gd"),
    (i.Guatemala = "gt"),
    (i.Guyana = "gy"),
    (i.Honduras = "hn"),
    (i.Croatia = "hr"),
    (i.Haiti = "ht"),
    (i.Hungary = "hu"),
    (i.Indonesia = "id"),
    (i.India = "in"),
    (i.Ireland = "ie"),
    (i.IranIslamicRepublicOf = "ir"),
    (i.Iraq = "iq"),
    (i.Iceland = "is"),
    (i.Israel = "il"),
    (i.Italy = "it"),
    (i.Jamaica = "jm"),
    (i.Jordan = "jo"),
    (i.Japan = "jp"),
    (i.Kazakhstan = "kz"),
    (i.Kenya = "ke"),
    (i.Kyrgyzstan = "kg"),
    (i.Cambodia = "kh"),
    (i.Kiribati = "ki"),
    (i.SaintKittsAndNevis = "kn"),
    (i.SouthKorea = "kr"),
    (i.Kuwait = "kw"),
    (i.LaoPeopleSDemocraticRepublic = "la"),
    (i.Lebanon = "lb"),
    (i.Liberia = "lr"),
    (i.Libya = "ly"),
    (i.SaintLucia = "lc"),
    (i.Liechtenstein = "li"),
    (i.SriLanka = "lk"),
    (i.Lesotho = "ls"),
    (i.Lithuania = "lt"),
    (i.Luxembourg = "lu"),
    (i.Latvia = "lv"),
    (i.Morocco = "ma"),
    (i.Monaco = "mc"),
    (i.Moldova = "md"),
    (i.Madagascar = "mg"),
    (i.Maldives = "mv"),
    (i.Mexico = "mx"),
    (i.MarshallIslands = "mh"),
    (i.NorthMacedonia = "mk"),
    (i.Mali = "ml"),
    (i.Malta = "mt"),
    (i.Myanmar = "mm"),
    (i.Montenegro = "me"),
    (i.Mongolia = "mn"),
    (i.Mozambique = "mz"),
    (i.Mauritania = "mr"),
    (i.Mauritius = "mu"),
    (i.Malawi = "mw"),
    (i.Malaysia = "my"),
    (i.Namibia = "na"),
    (i.Niger = "ne"),
    (i.Nigeria = "ng"),
    (i.Nicaragua = "ni"),
    (i.Netherlands = "nl"),
    (i.Norway = "no"),
    (i.Nepal = "np"),
    (i.Nauru = "nr"),
    (i.NewZealand = "nz"),
    (i.Oman = "om"),
    (i.Pakistan = "pk"),
    (i.Panama = "pa"),
    (i.Peru = "pe"),
    (i.Philippines = "ph"),
    (i.Palau = "pw"),
    (i.PapuaNewGuinea = "pg"),
    (i.Poland = "pl"),
    (i.FrenchPolynesia = "pf"),
    (i.NorthKorea = "kp"),
    (i.Portugal = "pt"),
    (i.Paraguay = "py"),
    (i.Qatar = "qa"),
    (i.Romania = "ro"),
    (i.Russia = "ru"),
    (i.Rwanda = "rw"),
    (i.SaudiArabia = "sa"),
    (i.Sudan = "sd"),
    (i.Senegal = "sn"),
    (i.Singapore = "sg"),
    (i.SolomonIslands = "sb"),
    (i.SierraLeone = "sl"),
    (i.ElSalvador = "sv"),
    (i.SanMarino = "sm"),
    (i.Somalia = "so"),
    (i.Serbia = "rs"),
    (i.SouthSudan = "ss"),
    (i.SaoTomeAndPrincipe = "st"),
    (i.Suriname = "sr"),
    (i.Slovakia = "sk"),
    (i.Slovenia = "si"),
    (i.Sweden = "se"),
    (i.Eswatini = "sz"),
    (i.Seychelles = "sc"),
    (i.Syria = "sy"),
    (i.Chad = "td"),
    (i.Togo = "tg"),
    (i.Thailand = "th"),
    (i.Tajikistan = "tj"),
    (i.Turkmenistan = "tm"),
    (i.TimorLeste = "tl"),
    (i.Tonga = "to"),
    (i.TrinidadAndTobago = "tt"),
    (i.Tunisia = "tn"),
    (i.Turkey = "tr"),
    (i.Tuvalu = "tv"),
    (i.Tanzania = "tz"),
    (i.Uganda = "ug"),
    (i.Ukraine = "ua"),
    (i.Uruguay = "uy"),
    (i.UnitedStates = "us"),
    (i.Uzbekistan = "uz"),
    (i.VaticanCity = "va"),
    (i.SaintVincentAndTheGrenadines = "vc"),
    (i.Venezuela = "ve"),
    (i.Vietnam = "vn"),
    (i.Vanuatu = "vu"),
    (i.Samoa = "ws"),
    (i.Yemen = "ye"),
    (i.SouthAfrica = "za"),
    (i.Zambia = "zm"),
    (i.Zimbabwe = "zw");
})(lh || (lh = {}));
var ah;
(function (i) {
  (i.GET = "GET"),
    (i.POST = "POST"),
    (i.PUT = "PUT"),
    (i.PATCH = "PATCH"),
    (i.DELETE = "DELETE"),
    (i.OPTIONS = "OPTIONS");
})(ah || (ah = {}));
var nh;
(function (i) {
  (i.Center = "center"),
    (i.Topleft = "top-left"),
    (i.Top = "top"),
    (i.Topright = "top-right"),
    (i.Left = "left"),
    (i.Right = "right"),
    (i.Bottomleft = "bottom-left"),
    (i.Bottom = "bottom"),
    (i.Bottomright = "bottom-right");
})(nh || (nh = {}));
var uh;
(function (i) {
  (i.Jpg = "jpg"),
    (i.Jpeg = "jpeg"),
    (i.Gif = "gif"),
    (i.Png = "png"),
    (i.Webp = "webp"),
    (i.Heic = "heic"),
    (i.Avif = "avif");
})(uh || (uh = {}));
const Nv = new We()
    .setEndpoint("https://cloud.appwrite.io/v1")
    .setProject("682ed327001560d520bd"),
  ei = new Uv(Nv),
  li = "682ed34900397eda467b",
  Hv = "68a8d69300088396583c",
  Cv = "68a8d798000a5a256402",
  wv = "68a8d7200033178bccd7",
  qv = "68a8d7f900388407cb33";
function Bv() {
  const { id: i } = wy(),
    [r, s] = x.useState(null),
    [f, d] = x.useState([]),
    [m, S] = x.useState({}),
    [T, v] = x.useState(!1);
  if (
    (x.useEffect(() => {
      i &&
        (async () => {
          try {
            const U = await ei.getDocument(li, Hv, i);
            s(U);
            const q = await ei.listDocuments(li, wv, [
              F.equal("formId", U.$id),
            ]);
            d(q.documents);
            const H = {};
            q.documents.forEach((Z) => {
              H[Z.$id] = "";
            }),
              S(H);
          } catch (U) {
            console.error("Error fetching form or fields:", U);
          }
        })();
    }, [i]),
    r && r.status === "closed")
  )
    return Tt.jsx("div", {
      style: Lt.container,
      children: Tt.jsx("header", {
        style: Lt.logoContainer,
        children: Tt.jsx("h1", {
          style: Lt.logoText,
          children: "Sorry, The form has been closed",
        }),
      }),
    });
  const h = (N, U) => {
      S((q) => ({ ...q, [N]: U }));
    },
    A = async (N) => {
      N.preventDefault(), v(!0);
      try {
        const U = await ei.createDocument(li, Cv, Ua.unique(), {
            formId: r.$id,
            timestamp: new Date().toISOString(),
          }),
          q = Object.entries(m).map(([H, Z]) =>
            ei.createDocument(li, qv, Ua.unique(), {
              formId: r.$id,
              entryId: U.$id,
              fieldId: H,
              value: Z,
            })
          );
        await Promise.all(q),
          alert("✅ Form submitted successfully!"),
          S(f.reduce((H, Z) => ((H[Z.$id] = ""), H), {}));
      } catch (U) {
        console.error("Error submitting form:", U),
          alert("❌ Error submitting form. Check console.");
      }
      v(!1);
    };
  return Tt.jsxs("div", {
    style: Lt.container,
    children: [
      Tt.jsx("header", {
        style: Lt.logoContainer,
        children: Tt.jsx("h1", { style: Lt.logoText, children: "FormApp" }),
      }),
      Tt.jsxs("div", {
        style: Lt.formCard,
        children: [
          Tt.jsx("h2", {
            style: Lt.title,
            children: r ? r.title : "Loading...",
          }),
          Tt.jsxs("form", {
            onSubmit: A,
            style: Lt.form,
            children: [
              [...f]
                .reverse()
                .map((N) =>
                  Tt.jsxs(
                    "div",
                    {
                      style: Lt.fieldContainer,
                      children: [
                        Tt.jsx("label", { style: Lt.label, children: N.label }),
                        Tt.jsx("div", {
                          style: Lt.inputWrapper,
                          children: Tt.jsx("input", {
                            type: N.type,
                            placeholder: N.label,
                            value: m[N.$id] || "",
                            onChange: (U) => h(N.$id, U.target.value),
                            style: Lt.input,
                          }),
                        }),
                      ],
                    },
                    N.$id
                  )
                ),
              Tt.jsx("button", {
                type: "submit",
                style: Lt.button,
                disabled: T,
                children: Tt.jsx("span", {
                  style: Lt.buttonText,
                  children: T ? "Submitting..." : "Submit",
                }),
              }),
            ],
          }),
        ],
      }),
      Tt.jsx("footer", {
        style: Lt.footer,
        children: Tt.jsxs("p", {
          style: Lt.signupText,
          children: [
            "This form was created inside",
            " ",
            Tt.jsx("span", { style: Lt.signupHighlight, children: "FormApp" }),
          ],
        }),
      }),
    ],
  });
}
const Lt = {
    container: {
      backgroundColor: "#1a1a1a",
      padding: 20,
      minHeight: "100vh",
      fontFamily: "Arial, sans-serif",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
    },
    logoContainer: { marginTop: 40, marginBottom: 20, textAlign: "center" },
    logoText: { color: "#9c7c5c", fontSize: 32, fontWeight: "bold" },
    formCard: {
      backgroundColor: "#2a2a2a",
      border: "1px solid #9c7c5c55",
      borderRadius: 12,
      padding: 20,
      width: "100%",
      maxWidth: 600,
      boxShadow: "0px 2px 6px rgba(0,0,0,0.4)",
    },
    title: {
      fontSize: 22,
      color: "#e0c9b7",
      fontWeight: "bold",
      marginBottom: 20,
      textAlign: "center",
    },
    form: { width: "100%" },
    fieldContainer: { marginBottom: 20 },
    label: {
      color: "#e0c9b7",
      fontSize: 14,
      marginBottom: 6,
      display: "block",
    },
    inputWrapper: {
      backgroundColor: "#1f1f1f",
      borderRadius: 10,
      padding: "10px",
      border: "1px solid #9c7c5c55",
    },
    input: {
      width: "100%",
      color: "#fff",
      fontSize: 16,
      background: "transparent",
      border: "none",
      outline: "none",
    },
    button: {
      backgroundColor: "#9c7c5c",
      borderRadius: 14,
      padding: "14px",
      cursor: "pointer",
      boxShadow: "0px 2px 6px rgba(156,124,92,0.6)",
      border: "none",
      width: "100%",
      marginTop: 10,
    },
    buttonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
    footer: { marginTop: 30, padding: 20, textAlign: "center" },
    signupText: { color: "#b8a189", fontSize: 14 },
    signupHighlight: { color: "#9c7c5c", fontWeight: "bold" },
  },
  Yv = `
@media (max-width: 600px) {
  h1 { font-size: 24px !important; }
  h2 { font-size: 18px !important; }
  input { font-size: 14px !important; }
  button { font-size: 14px !important; padding: 12px !important; }
}
`,
  Gf = document.createElement("style");
Gf.type = "text/css";
Gf.innerText = Yv;
document.head.appendChild(Gf);
function jv() {
  return Tt.jsx(bv, {
    children: Tt.jsx(Wy, {
      children: Tt.jsx(ph, { path: "/form/:id", element: Tt.jsx(Bv, {}) }),
    }),
  });
}
ay.createRoot(document.getElementById("root")).render(
  Tt.jsx(x.StrictMode, { children: Tt.jsx(jv, {}) })
);
