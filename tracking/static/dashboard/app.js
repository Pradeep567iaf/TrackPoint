var Es = { exports: {} }, fn = {};
var th;
function oy() {
  if (th) return fn;
  th = 1;
  var T = /* @__PURE__ */ Symbol.for("react.transitional.element"), O = /* @__PURE__ */ Symbol.for("react.fragment");
  function z(r, Y, A) {
    var H = null;
    if (A !== void 0 && (H = "" + A), Y.key !== void 0 && (H = "" + Y.key), "key" in Y) {
      A = {};
      for (var C in Y)
        C !== "key" && (A[C] = Y[C]);
    } else A = Y;
    return Y = A.ref, {
      $$typeof: T,
      type: r,
      key: H,
      ref: Y !== void 0 ? Y : null,
      props: A
    };
  }
  return fn.Fragment = O, fn.jsx = z, fn.jsxs = z, fn;
}
var eh;
function ry() {
  return eh || (eh = 1, Es.exports = oy()), Es.exports;
}
var c = ry(), js = { exports: {} }, el = {};
var ah;
function dy() {
  if (ah) return el;
  ah = 1;
  var T = /* @__PURE__ */ Symbol.for("react.transitional.element"), O = /* @__PURE__ */ Symbol.for("react.portal"), z = /* @__PURE__ */ Symbol.for("react.fragment"), r = /* @__PURE__ */ Symbol.for("react.strict_mode"), Y = /* @__PURE__ */ Symbol.for("react.profiler"), A = /* @__PURE__ */ Symbol.for("react.consumer"), H = /* @__PURE__ */ Symbol.for("react.context"), C = /* @__PURE__ */ Symbol.for("react.forward_ref"), w = /* @__PURE__ */ Symbol.for("react.suspense"), P = /* @__PURE__ */ Symbol.for("react.memo"), j = /* @__PURE__ */ Symbol.for("react.lazy"), h = /* @__PURE__ */ Symbol.for("react.activity"), _ = /* @__PURE__ */ Symbol.for("react.view_transition"), L = Symbol.iterator;
  function K(d) {
    return d === null || typeof d != "object" ? null : (d = L && d[L] || d["@@iterator"], typeof d == "function" ? d : null);
  }
  var ml = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, il = Object.assign, Q = {};
  function rl(d, x, W) {
    this.props = d, this.context = x, this.refs = Q, this.updater = W || ml;
  }
  rl.prototype.isReactComponent = {}, rl.prototype.setState = function(d, x) {
    if (typeof d != "object" && typeof d != "function" && d != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, d, x, "setState");
  }, rl.prototype.forceUpdate = function(d) {
    this.updater.enqueueForceUpdate(this, d, "forceUpdate");
  };
  function Xl() {
  }
  Xl.prototype = rl.prototype;
  function Rl(d, x, W) {
    this.props = d, this.context = x, this.refs = Q, this.updater = W || ml;
  }
  var p = Rl.prototype = new Xl();
  p.constructor = Rl, il(p, rl.prototype), p.isPureReactComponent = !0;
  var Z = Array.isArray;
  function M() {
  }
  var ll = { H: null, A: null, T: null, S: null }, nt = Object.prototype.hasOwnProperty;
  function Dl(d, x, W) {
    var k = W.ref;
    return {
      $$typeof: T,
      type: d,
      key: x,
      ref: k !== void 0 ? k : null,
      props: W
    };
  }
  function Kl(d, x) {
    return Dl(d.type, x, d.props);
  }
  function Hl(d) {
    return typeof d == "object" && d !== null && d.$$typeof === T;
  }
  function rt(d) {
    var x = { "=": "=0", ":": "=2" };
    return "$" + d.replace(/[=:]/g, function(W) {
      return x[W];
    });
  }
  var pl = /\/+/g;
  function X(d, x) {
    return typeof d == "object" && d !== null && d.key != null ? rt("" + d.key) : x.toString(36);
  }
  function D(d) {
    switch (d.status) {
      case "fulfilled":
        return d.value;
      case "rejected":
        throw d.reason;
      default:
        switch (typeof d.status == "string" ? d.then(M, M) : (d.status = "pending", d.then(
          function(x) {
            d.status === "pending" && (d.status = "fulfilled", d.value = x);
          },
          function(x) {
            d.status === "pending" && (d.status = "rejected", d.reason = x);
          }
        )), d.status) {
          case "fulfilled":
            return d.value;
          case "rejected":
            throw d.reason;
        }
    }
    throw d;
  }
  function V(d, x, W, k, hl) {
    var vl = typeof d;
    (vl === "undefined" || vl === "boolean") && (d = null);
    var Sl = !1;
    if (d === null) Sl = !0;
    else
      switch (vl) {
        case "bigint":
        case "string":
        case "number":
          Sl = !0;
          break;
        case "object":
          switch (d.$$typeof) {
            case T:
            case O:
              Sl = !0;
              break;
            case j:
              return Sl = d._init, V(
                Sl(d._payload),
                x,
                W,
                k,
                hl
              );
          }
      }
    if (Sl)
      return hl = hl(d), Sl = k === "" ? "." + X(d, 0) : k, Z(hl) ? (W = "", Sl != null && (W = Sl.replace(pl, "$&/") + "/"), V(hl, x, W, "", function(ne) {
        return ne;
      })) : hl != null && (Hl(hl) && (hl = Kl(
        hl,
        W + (hl.key == null || d && d.key === hl.key ? "" : ("" + hl.key).replace(
          pl,
          "$&/"
        ) + "/") + Sl
      )), x.push(hl)), 1;
    Sl = 0;
    var J = k === "" ? "." : k + ":";
    if (Z(d))
      for (var tl = 0; tl < d.length; tl++)
        k = d[tl], vl = J + X(k, tl), Sl += V(
          k,
          x,
          W,
          vl,
          hl
        );
    else if (tl = K(d), typeof tl == "function")
      for (d = tl.call(d), tl = 0; !(k = d.next()).done; )
        k = k.value, vl = J + X(k, tl++), Sl += V(
          k,
          x,
          W,
          vl,
          hl
        );
    else if (vl === "object") {
      if (typeof d.then == "function")
        return V(
          D(d),
          x,
          W,
          k,
          hl
        );
      throw x = String(d), Error(
        "Objects are not valid as a React child (found: " + (x === "[object Object]" ? "object with keys {" + Object.keys(d).join(", ") + "}" : x) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Sl;
  }
  function F(d, x, W) {
    if (d == null) return d;
    var k = [], hl = 0;
    return V(d, k, "", "", function(vl) {
      return x.call(W, vl, hl++);
    }), k;
  }
  function gl(d) {
    if (d._status === -1) {
      var x = d._result, W = x();
      W.then(
        function(k) {
          (d._status === 0 || d._status === -1) && (d._status = 1, d._result = k, W.status === void 0 && (W.status = "fulfilled", W.value = k));
        },
        function(k) {
          (d._status === 0 || d._status === -1) && (d._status = 2, d._result = k, W.status === void 0 && (W.status = "rejected", W.reason = k));
        }
      ), d._status === -1 && (d._status = 0, d._result = W);
    }
    if (d._status === 1) return d._result.default;
    throw d._result;
  }
  var B = typeof reportError == "function" ? reportError : function(d) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var x = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof d == "object" && d !== null && typeof d.message == "string" ? String(d.message) : String(d),
        error: d
      });
      if (!window.dispatchEvent(x)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", d);
      return;
    }
    console.error(d);
  };
  function Bl(d) {
    var x = ll.T, W = {};
    W.types = x !== null ? x.types : null, ll.T = W;
    try {
      var k = d(), hl = ll.S;
      hl !== null && hl(W, k), typeof k == "object" && k !== null && typeof k.then == "function" && k.then(M, B);
    } catch (vl) {
      B(vl);
    } finally {
      x !== null && W.types !== null && (x.types = W.types), ll.T = x;
    }
  }
  function Ct(d) {
    var x = ll.T;
    if (x !== null) {
      var W = x.types;
      W === null ? x.types = [d] : W.indexOf(d) === -1 && W.push(d);
    } else Bl(Ct.bind(null, d));
  }
  var Gt = {
    map: F,
    forEach: function(d, x, W) {
      F(
        d,
        function() {
          x.apply(this, arguments);
        },
        W
      );
    },
    count: function(d) {
      var x = 0;
      return F(d, function() {
        x++;
      }), x;
    },
    toArray: function(d) {
      return F(d, function(x) {
        return x;
      }) || [];
    },
    only: function(d) {
      if (!Hl(d))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return d;
    }
  };
  return el.Activity = h, el.Children = Gt, el.Component = rl, el.Fragment = z, el.Profiler = Y, el.PureComponent = Rl, el.StrictMode = r, el.Suspense = w, el.ViewTransition = _, el.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ll, el.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(d) {
      return ll.H.useMemoCache(d);
    }
  }, el.addTransitionType = Ct, el.cache = function(d) {
    return function() {
      return d.apply(null, arguments);
    };
  }, el.cacheSignal = function() {
    return null;
  }, el.cloneElement = function(d, x, W) {
    if (d == null)
      throw Error(
        "The argument must be a React element, but you passed " + d + "."
      );
    var k = il({}, d.props), hl = d.key;
    if (x != null)
      for (vl in x.key !== void 0 && (hl = "" + x.key), x)
        !nt.call(x, vl) || vl === "key" || vl === "__self" || vl === "__source" || vl === "ref" && x.ref === void 0 || (k[vl] = x[vl]);
    var vl = arguments.length - 2;
    if (vl === 1) k.children = W;
    else if (1 < vl) {
      for (var Sl = Array(vl), J = 0; J < vl; J++)
        Sl[J] = arguments[J + 2];
      k.children = Sl;
    }
    return Dl(d.type, hl, k);
  }, el.createContext = function(d) {
    return d = {
      $$typeof: H,
      _currentValue: d,
      _currentValue2: d,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, d.Provider = d, d.Consumer = {
      $$typeof: A,
      _context: d
    }, d;
  }, el.createElement = function(d, x, W) {
    var k, hl = {}, vl = null;
    if (x != null)
      for (k in x.key !== void 0 && (vl = "" + x.key), x)
        nt.call(x, k) && k !== "key" && k !== "__self" && k !== "__source" && (hl[k] = x[k]);
    var Sl = arguments.length - 2;
    if (Sl === 1) hl.children = W;
    else if (1 < Sl) {
      for (var J = Array(Sl), tl = 0; tl < Sl; tl++)
        J[tl] = arguments[tl + 2];
      hl.children = J;
    }
    if (d && d.defaultProps)
      for (k in Sl = d.defaultProps, Sl)
        hl[k] === void 0 && (hl[k] = Sl[k]);
    return Dl(d, vl, hl);
  }, el.createRef = function() {
    return { current: null };
  }, el.forwardRef = function(d) {
    return { $$typeof: C, render: d };
  }, el.isValidElement = Hl, el.lazy = function(d) {
    return {
      $$typeof: j,
      _payload: { _status: -1, _result: d },
      _init: gl
    };
  }, el.memo = function(d, x) {
    return {
      $$typeof: P,
      type: d,
      compare: x === void 0 ? null : x
    };
  }, el.startTransition = Bl, el.unstable_useCacheRefresh = function() {
    return ll.H.useCacheRefresh();
  }, el.use = function(d) {
    return ll.H.use(d);
  }, el.useActionState = function(d, x, W) {
    return ll.H.useActionState(d, x, W);
  }, el.useCallback = function(d, x) {
    return ll.H.useCallback(d, x);
  }, el.useContext = function(d) {
    return ll.H.useContext(d);
  }, el.useDebugValue = function() {
  }, el.useDeferredValue = function(d, x) {
    return ll.H.useDeferredValue(d, x);
  }, el.useEffect = function(d, x) {
    return ll.H.useEffect(d, x);
  }, el.useEffectEvent = function(d) {
    return ll.H.useEffectEvent(d);
  }, el.useId = function() {
    return ll.H.useId();
  }, el.useImperativeHandle = function(d, x, W) {
    return ll.H.useImperativeHandle(d, x, W);
  }, el.useInsertionEffect = function(d, x) {
    return ll.H.useInsertionEffect(d, x);
  }, el.useLayoutEffect = function(d, x) {
    return ll.H.useLayoutEffect(d, x);
  }, el.useMemo = function(d, x) {
    return ll.H.useMemo(d, x);
  }, el.useOptimistic = function(d, x) {
    return ll.H.useOptimistic(d, x);
  }, el.useReducer = function(d, x, W) {
    return ll.H.useReducer(d, x, W);
  }, el.useRef = function(d) {
    return ll.H.useRef(d);
  }, el.useState = function(d) {
    return ll.H.useState(d);
  }, el.useSyncExternalStore = function(d, x, W) {
    return ll.H.useSyncExternalStore(
      d,
      x,
      W
    );
  }, el.useTransition = function() {
    return ll.H.useTransition();
  }, el.version = "19.3.1", el;
}
var uh;
function Cs() {
  return uh || (uh = 1, js.exports = dy()), js.exports;
}
var R = Cs(), _s = { exports: {} }, sn = {}, xs = { exports: {} }, zs = {};
var nh;
function my() {
  return nh || (nh = 1, (function(T) {
    function O(D, V) {
      var F = D.length;
      D.push(V);
      l: for (; 0 < F; ) {
        var gl = F - 1 >>> 1, B = D[gl];
        if (0 < Y(B, V))
          D[gl] = V, D[F] = B, F = gl;
        else break l;
      }
    }
    function z(D) {
      return D.length === 0 ? null : D[0];
    }
    function r(D) {
      if (D.length === 0) return null;
      var V = D[0], F = D.pop();
      if (F !== V) {
        D[0] = F;
        l: for (var gl = 0, B = D.length, Bl = B >>> 1; gl < Bl; ) {
          var Ct = 2 * (gl + 1) - 1, Gt = D[Ct], d = Ct + 1, x = D[d];
          if (0 > Y(Gt, F))
            d < B && 0 > Y(x, Gt) ? (D[gl] = x, D[d] = F, gl = d) : (D[gl] = Gt, D[Ct] = F, gl = Ct);
          else if (d < B && 0 > Y(x, F))
            D[gl] = x, D[d] = F, gl = d;
          else break l;
        }
      }
      return V;
    }
    function Y(D, V) {
      var F = D.sortIndex - V.sortIndex;
      return F !== 0 ? F : D.id - V.id;
    }
    if (T.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var A = performance;
      T.unstable_now = function() {
        return A.now();
      };
    } else {
      var H = Date, C = H.now();
      T.unstable_now = function() {
        return H.now() - C;
      };
    }
    var w = [], P = [], j = 1, h = null, _ = 3, L = !1, K = !1, ml = !1, il = !1, Q = typeof setTimeout == "function" ? setTimeout : null, rl = typeof clearTimeout == "function" ? clearTimeout : null, Xl = typeof setImmediate < "u" ? setImmediate : null;
    function Rl(D) {
      for (var V = z(P); V !== null; ) {
        if (V.callback === null) r(P);
        else if (V.startTime <= D)
          r(P), V.sortIndex = V.expirationTime, O(w, V);
        else break;
        V = z(P);
      }
    }
    function p(D) {
      if (ml = !1, Rl(D), !K)
        if (z(w) !== null)
          K = !0, Z || (Z = !0, Hl());
        else {
          var V = z(P);
          V !== null && X(p, V.startTime - D);
        }
    }
    var Z = !1, M = -1, ll = 5, nt = -1;
    function Dl() {
      return il ? !0 : !(T.unstable_now() - nt < ll);
    }
    function Kl() {
      if (il = !1, Z) {
        var D = T.unstable_now();
        nt = D;
        var V = !0;
        try {
          l: {
            K = !1, ml && (ml = !1, rl(M), M = -1), L = !0;
            var F = _;
            try {
              t: {
                for (Rl(D), h = z(w); h !== null && !(h.expirationTime > D && Dl()); ) {
                  var gl = h.callback;
                  if (typeof gl == "function") {
                    h.callback = null, _ = h.priorityLevel;
                    var B = gl(
                      h.expirationTime <= D
                    );
                    if (D = T.unstable_now(), typeof B == "function") {
                      h.callback = B, Rl(D), V = !0;
                      break t;
                    }
                    h === z(w) && r(w), Rl(D);
                  } else r(w);
                  h = z(w);
                }
                if (h !== null) V = !0;
                else {
                  var Bl = z(P);
                  Bl !== null && X(
                    p,
                    Bl.startTime - D
                  ), V = !1;
                }
              }
              break l;
            } finally {
              h = null, _ = F, L = !1;
            }
            V = void 0;
          }
        } finally {
          V ? Hl() : Z = !1;
        }
      }
    }
    var Hl;
    if (typeof Xl == "function")
      Hl = function() {
        Xl(Kl);
      };
    else if (typeof MessageChannel < "u") {
      var rt = new MessageChannel(), pl = rt.port2;
      rt.port1.onmessage = Kl, Hl = function() {
        pl.postMessage(null);
      };
    } else
      Hl = function() {
        Q(Kl, 0);
      };
    function X(D, V) {
      M = Q(function() {
        D(T.unstable_now());
      }, V);
    }
    T.unstable_IdlePriority = 5, T.unstable_ImmediatePriority = 1, T.unstable_LowPriority = 4, T.unstable_NormalPriority = 3, T.unstable_Profiling = null, T.unstable_UserBlockingPriority = 2, T.unstable_cancelCallback = function(D) {
      D.callback = null;
    }, T.unstable_forceFrameRate = function(D) {
      0 > D || 125 < D ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : ll = 0 < D ? Math.floor(1e3 / D) : 5;
    }, T.unstable_getCurrentPriorityLevel = function() {
      return _;
    }, T.unstable_next = function(D) {
      switch (_) {
        case 1:
        case 2:
        case 3:
          var V = 3;
          break;
        default:
          V = _;
      }
      var F = _;
      _ = V;
      try {
        return D();
      } finally {
        _ = F;
      }
    }, T.unstable_requestPaint = function() {
      il = !0;
    }, T.unstable_runWithPriority = function(D, V) {
      switch (D) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          D = 3;
      }
      var F = _;
      _ = D;
      try {
        return V();
      } finally {
        _ = F;
      }
    }, T.unstable_scheduleCallback = function(D, V, F) {
      var gl = T.unstable_now();
      switch (typeof F == "object" && F !== null ? (F = F.delay, F = typeof F == "number" && 0 < F ? gl + F : gl) : F = gl, D) {
        case 1:
          var B = -1;
          break;
        case 2:
          B = 250;
          break;
        case 5:
          B = 1073741823;
          break;
        case 4:
          B = 1e4;
          break;
        default:
          B = 5e3;
      }
      return B = F + B, D = {
        id: j++,
        callback: V,
        priorityLevel: D,
        startTime: F,
        expirationTime: B,
        sortIndex: -1
      }, F > gl ? (D.sortIndex = F, O(P, D), z(w) === null && D === z(P) && (ml ? (rl(M), M = -1) : ml = !0, X(p, F - gl))) : (D.sortIndex = B, O(w, D), K || L || (K = !0, Z || (Z = !0, Hl()))), D;
    }, T.unstable_shouldYield = Dl, T.unstable_wrapCallback = function(D) {
      var V = _;
      return function() {
        var F = _;
        _ = V;
        try {
          return D.apply(this, arguments);
        } finally {
          _ = F;
        }
      };
    };
  })(zs)), zs;
}
var ih;
function hy() {
  return ih || (ih = 1, xs.exports = my()), xs.exports;
}
var As = { exports: {} }, ut = {};
var ch;
function vy() {
  if (ch) return ut;
  ch = 1;
  var T = Cs();
  function O(j) {
    var h = "https://react.dev/errors/" + j;
    if (1 < arguments.length) {
      h += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var _ = 2; _ < arguments.length; _++)
        h += "&args[]=" + encodeURIComponent(arguments[_]);
    }
    return "Minified React error #" + j + "; visit " + h + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function z() {
  }
  var r = {
    d: {
      f: z,
      r: function() {
        throw Error(O(522));
      },
      D: z,
      C: z,
      L: z,
      m: z,
      X: z,
      S: z,
      M: z
    },
    p: 0,
    findDOMNode: null
  }, Y = /* @__PURE__ */ Symbol.for("react.portal"), A = /* @__PURE__ */ Symbol.for("react.recoverable"), H = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function C(j, h, _) {
    var L = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: Y,
      key: L == null ? null : L === H ? H : "" + L,
      children: j,
      containerInfo: h,
      implementation: _
    };
  }
  var w = T.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function P(j, h) {
    if (j === "font") return "";
    if (typeof h == "string")
      return h === "use-credentials" ? h : "";
  }
  return ut.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, ut.browser = function(j) {
    return { $$typeof: A, _reason: j };
  }, ut.createPortal = function(j, h) {
    var _ = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!h || h.nodeType !== 1 && h.nodeType !== 9 && h.nodeType !== 11)
      throw Error(O(299));
    return C(j, h, null, _);
  }, ut.flushSync = function(j) {
    var h = w.T, _ = r.p;
    try {
      if (w.T = null, r.p = 2, j) return j();
    } finally {
      w.T = h, r.p = _, r.d.f();
    }
  }, ut.preconnect = function(j, h) {
    typeof j == "string" && (h ? (h = h.crossOrigin, h = typeof h == "string" ? h === "use-credentials" ? h : "" : void 0) : h = null, r.d.C(j, h));
  }, ut.prefetchDNS = function(j) {
    typeof j == "string" && r.d.D(j);
  }, ut.preinit = function(j, h) {
    if (typeof j == "string" && h && typeof h.as == "string") {
      var _ = h.as, L = P(_, h.crossOrigin), K = typeof h.integrity == "string" ? h.integrity : void 0, ml = typeof h.fetchPriority == "string" ? h.fetchPriority : void 0;
      _ === "style" ? r.d.S(
        j,
        typeof h.precedence == "string" ? h.precedence : void 0,
        {
          crossOrigin: L,
          integrity: K,
          fetchPriority: ml
        }
      ) : _ === "script" && r.d.X(j, {
        crossOrigin: L,
        integrity: K,
        fetchPriority: ml,
        nonce: typeof h.nonce == "string" ? h.nonce : void 0
      });
    }
  }, ut.preinitModule = function(j, h) {
    if (typeof j == "string")
      if (typeof h == "object" && h !== null) {
        if (h.as == null || h.as === "script") {
          var _ = P(
            h.as,
            h.crossOrigin
          );
          r.d.M(j, {
            crossOrigin: _,
            integrity: typeof h.integrity == "string" ? h.integrity : void 0,
            nonce: typeof h.nonce == "string" ? h.nonce : void 0,
            fetchPriority: typeof h.fetchPriority == "string" ? h.fetchPriority : void 0
          });
        }
      } else h == null && r.d.M(j);
  }, ut.preload = function(j, h) {
    if (typeof j == "string" && typeof h == "object" && h !== null && typeof h.as == "string") {
      var _ = h.as, L = P(_, h.crossOrigin);
      r.d.L(j, _, {
        crossOrigin: L,
        integrity: typeof h.integrity == "string" ? h.integrity : void 0,
        nonce: typeof h.nonce == "string" ? h.nonce : void 0,
        type: typeof h.type == "string" ? h.type : void 0,
        fetchPriority: typeof h.fetchPriority == "string" ? h.fetchPriority : void 0,
        referrerPolicy: typeof h.referrerPolicy == "string" ? h.referrerPolicy : void 0,
        imageSrcSet: typeof h.imageSrcSet == "string" ? h.imageSrcSet : void 0,
        imageSizes: typeof h.imageSizes == "string" ? h.imageSizes : void 0,
        media: typeof h.media == "string" ? h.media : void 0
      });
    }
  }, ut.preloadModule = function(j, h) {
    if (typeof j == "string")
      if (h) {
        var _ = P(h.as, h.crossOrigin);
        r.d.m(j, {
          as: typeof h.as == "string" && h.as !== "script" ? h.as : void 0,
          crossOrigin: _,
          integrity: typeof h.integrity == "string" ? h.integrity : void 0,
          nonce: typeof h.nonce == "string" ? h.nonce : void 0,
          fetchPriority: typeof h.fetchPriority == "string" ? h.fetchPriority : void 0
        });
      } else r.d.m(j);
  }, ut.requestFormReset = function(j) {
    r.d.r(j);
  }, ut.unstable_batchedUpdates = function(j, h) {
    return j(h);
  }, ut.useFormState = function(j, h, _) {
    return w.H.useFormState(j, h, _);
  }, ut.useFormStatus = function() {
    return w.H.useHostTransitionStatus();
  }, ut.version = "19.3.1", ut;
}
var fh;
function yy() {
  if (fh) return As.exports;
  fh = 1;
  function T() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(T);
      } catch (O) {
        console.error(O);
      }
  }
  return T(), As.exports = vy(), As.exports;
}
var sh;
function gy() {
  if (sh) return sn;
  sh = 1;
  var T = hy(), O = Cs(), z = yy();
  function r(l) {
    var t = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var e = 2; e < arguments.length; e++)
        t += "&args[]=" + encodeURIComponent(arguments[e]);
    }
    return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function Y(l) {
    return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
  }
  function A(l) {
    for (var t = l, e = t; e && !e.alternate; )
      t = e, (t.flags & 4098) !== 0 && (l = t.return), e = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? l : null;
  }
  function H(l) {
    if (l.tag === 13) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function C(l) {
    if (l.tag === 31) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function w(l) {
    if (A(l) !== l)
      throw Error(r(188));
  }
  function P(l) {
    var t = l.alternate;
    if (!t) {
      if (t = A(l), t === null) throw Error(r(188));
      return t !== l ? null : l;
    }
    for (var e = l, a = t; ; ) {
      var u = e.return;
      if (u === null) break;
      var n = u.alternate;
      if (n === null) {
        if (a = u.return, a !== null) {
          e = a;
          continue;
        }
        break;
      }
      if (u.child === n.child) {
        for (n = u.child; n; ) {
          if (n === e) return w(u), l;
          if (n === a) return w(u), t;
          n = n.sibling;
        }
        throw Error(r(188));
      }
      if (e.return !== a.return) e = u, a = n;
      else {
        for (var i = !1, f = u.child; f; ) {
          if (f === e) {
            i = !0, e = u, a = n;
            break;
          }
          if (f === a) {
            i = !0, a = u, e = n;
            break;
          }
          f = f.sibling;
        }
        if (!i) {
          for (f = n.child; f; ) {
            if (f === e) {
              i = !0, e = n, a = u;
              break;
            }
            if (f === a) {
              i = !0, a = n, e = u;
              break;
            }
            f = f.sibling;
          }
          if (!i) throw Error(r(189));
        }
      }
      if (e.alternate !== a) throw Error(r(190));
    }
    if (e.tag !== 3) throw Error(r(188));
    return e.stateNode.current === e ? l : t;
  }
  function j(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l;
    for (l = l.child; l !== null; ) {
      if (t = j(l), t !== null) return t;
      l = l.sibling;
    }
    return null;
  }
  function h(l, t, e, a, u, n) {
    for (; l !== null; ) {
      if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && e(l, a, u, n) || (l.tag !== 22 || l.memoizedState === null) && (t || l.tag !== 5 && l.tag !== 27) && h(
        l.child,
        t,
        e,
        a,
        u,
        n
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function _(l) {
    for (l = l.return; l !== null; ) {
      if (l.tag === 3 || l.tag === 5 || l.tag === 27) return l;
      l = l.return;
    }
    return null;
  }
  function L(l) {
    var t = !1;
    for (l = l.return; l !== null && (l.tag === 4 && (t = !0), !(l.tag === 3 || l.tag === 5 || l.tag === 27)); )
      l = l.return;
    return t;
  }
  function K(l) {
    var t = [null, null], e = _(l);
    return e === null || ml(
      t,
      l,
      e.child,
      { foundSelf: !1 }
    ), t;
  }
  function ml(l, t, e, a) {
    for (; e !== null; ) {
      if (e === t) a.foundSelf = !0;
      else if (e.tag === 5 || e.tag === 27 || e.tag === 6) {
        if (a.foundSelf) return l[1] = e, !0;
        l[0] = e;
      } else if ((e.tag !== 22 || e.memoizedState === null) && ml(
        l,
        t,
        e.child,
        a
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function il(l) {
    switch (l.tag) {
      case 5:
      case 27:
      case 6:
        return l.stateNode;
      case 3:
        return l.stateNode.containerInfo;
      default:
        throw Error(r(559));
    }
  }
  var Q = null, rl = null;
  function Xl(l, t, e) {
    return l === e ? !0 : l === t ? (Q = l, !0) : !1;
  }
  function Rl(l, t, e) {
    return l === e ? (rl = l, !1) : l === t ? (rl !== null && (Q = l), !0) : !1;
  }
  function p(l) {
    if (l === null) return null;
    do
      l = l === null ? null : l.return;
    while (l && l.tag !== 5 && l.tag !== 27 && l.tag !== 3);
    return l || null;
  }
  function Z(l, t, e) {
    for (var a = 0, u = l; u; u = e(u)) a++;
    u = 0;
    for (var n = t; n; n = e(n)) u++;
    for (; 0 < a - u; ) l = e(l), a--;
    for (; 0 < u - a; ) t = e(t), u--;
    for (; a--; ) {
      if (l === t || t !== null && l === t.alternate)
        return l;
      l = e(l), t = e(t);
    }
    return null;
  }
  var M = Object.assign, ll = /* @__PURE__ */ Symbol.for("react.element"), nt = /* @__PURE__ */ Symbol.for("react.transitional.element"), Dl = /* @__PURE__ */ Symbol.for("react.portal"), Kl = /* @__PURE__ */ Symbol.for("react.fragment"), Hl = /* @__PURE__ */ Symbol.for("react.strict_mode"), rt = /* @__PURE__ */ Symbol.for("react.profiler"), pl = /* @__PURE__ */ Symbol.for("react.consumer"), X = /* @__PURE__ */ Symbol.for("react.context"), D = /* @__PURE__ */ Symbol.for("react.forward_ref"), V = /* @__PURE__ */ Symbol.for("react.suspense"), F = /* @__PURE__ */ Symbol.for("react.suspense_list"), gl = /* @__PURE__ */ Symbol.for("react.memo"), B = /* @__PURE__ */ Symbol.for("react.lazy"), Bl = /* @__PURE__ */ Symbol.for("react.activity"), Ct = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), Gt = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), d = /* @__PURE__ */ Symbol.for("react.view_transition"), x = /* @__PURE__ */ Symbol.for("react.recoverable"), W = Symbol.iterator;
  function k(l) {
    return l === null || typeof l != "object" ? null : (l = W && l[W] || l["@@iterator"], typeof l == "function" ? l : null);
  }
  var hl = /* @__PURE__ */ Symbol.for("react.client.reference");
  function vl(l) {
    if (l == null) return null;
    if (typeof l == "function")
      return l.$$typeof === hl ? null : l.displayName || l.name || null;
    if (typeof l == "string") return l;
    switch (l) {
      case Kl:
        return "Fragment";
      case rt:
        return "Profiler";
      case Hl:
        return "StrictMode";
      case V:
        return "Suspense";
      case F:
        return "SuspenseList";
      case Bl:
        return "Activity";
      case d:
        return "ViewTransition";
    }
    if (typeof l == "object")
      switch (l.$$typeof) {
        case Dl:
          return "Portal";
        case X:
          return l.displayName || "Context";
        case pl:
          return (l._context.displayName || "Context") + ".Consumer";
        case D:
          var t = l.render;
          return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case gl:
          return t = l.displayName || null, t !== null ? t : vl(l.type) || "Memo";
        case B:
          t = l._payload, l = l._init;
          try {
            return vl(l(t));
          } catch {
          }
      }
    return null;
  }
  var Sl = Array.isArray, J = O.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, tl = z.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ne = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Xi = [], Na = -1;
  function Kt(l) {
    return { current: l };
  }
  function kl(l) {
    0 > Na || (l.current = Xi[Na], Xi[Na] = null, Na--);
  }
  function Al(l, t) {
    Na++, Xi[Na] = l.current, l.current = t;
  }
  var Jt = Kt(null), mu = Kt(null), Ee = Kt(null), on = Kt(null);
  function rn(l, t) {
    switch (Al(Ee, t), Al(mu, l), Al(Jt, null), t.nodeType) {
      case 9:
      case 11:
        l = (l = t.documentElement) && (l = l.namespaceURI) ? om(l) : 0;
        break;
      default:
        if (l = t.tagName, t = t.namespaceURI)
          t = om(t), l = rm(t, l);
        else
          switch (l) {
            case "svg":
              l = 1;
              break;
            case "math":
              l = 2;
              break;
            default:
              l = 0;
          }
    }
    kl(Jt), Al(Jt, l);
  }
  function Ea() {
    kl(Jt), kl(mu), kl(Ee);
  }
  function Qi(l) {
    var t = l.memoizedState;
    t !== null && (su._currentValue = t.memoizedState, Al(on, l)), t = Jt.current;
    var e = rm(t, l.type);
    t !== e && (Al(mu, l), Al(Jt, e));
  }
  function dn(l) {
    mu.current === l && (kl(Jt), kl(mu)), on.current === l && (kl(on), su._currentValue = ne);
  }
  var wi, ps;
  function je(l) {
    if (wi === void 0)
      try {
        throw Error();
      } catch (e) {
        var t = e.stack.trim().match(/\n( *(at )?)/);
        wi = t && t[1] || "", ps = -1 < e.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + wi + l + ps;
  }
  var Zi = !1;
  function Vi(l, t) {
    if (!l || Zi) return "";
    Zi = !0;
    var e = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var E = function() {
                throw Error();
              };
              if (Object.defineProperty(E.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(E, []);
                } catch (U) {
                  var m = U;
                }
                Reflect.construct(l, [], E);
              } else {
                try {
                  E.call();
                } catch (U) {
                  m = U;
                }
                E = !1;
                try {
                  var S = Object.getOwnPropertyDescriptor(
                    l.prototype,
                    "props"
                  );
                  Object.defineProperty(l.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), E = !0, new l();
                } finally {
                  E && (S !== void 0 ? Object.defineProperty(l.prototype, "props", S) : delete l.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (U) {
                m = U;
              }
              (E = l()) && typeof E.catch == "function" && E.catch(function() {
              });
            }
          } catch (U) {
            if (U && m && typeof U.stack == "string")
              return [U.stack, m.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var u = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      u && u.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var n = a.DetermineComponentFrameRoot(), i = n[0], f = n[1];
      if (i && f) {
        var s = i.split(`
`), y = f.split(`
`);
        for (u = a = 0; a < s.length && !s[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; u < y.length && !y[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (a === s.length || u === y.length)
          for (a = s.length - 1, u = y.length - 1; 1 <= a && 0 <= u && s[a] !== y[u]; )
            u--;
        for (; 1 <= a && 0 <= u; a--, u--)
          if (s[a] !== y[u]) {
            if (a !== 1 || u !== 1)
              do
                if (a--, u--, 0 > u || s[a] !== y[u]) {
                  var b = `
` + s[a].replace(" at new ", " at ");
                  return l.displayName && b.includes("<anonymous>") && (b = b.replace("<anonymous>", l.displayName)), b;
                }
              while (1 <= a && 0 <= u);
            break;
          }
      }
    } finally {
      Zi = !1, Error.prepareStackTrace = e;
    }
    return (e = l ? l.displayName || l.name : "") ? je(e) : "";
  }
  function hh(l, t) {
    switch (l.tag) {
      case 26:
      case 27:
      case 5:
        return je(l.type);
      case 16:
        return je("Lazy");
      case 13:
        return l.child !== t && t !== null ? je("Suspense Fallback") : je("Suspense");
      case 19:
        return je("SuspenseList");
      case 0:
      case 15:
        return Vi(l.type, !1);
      case 11:
        return Vi(l.type.render, !1);
      case 1:
        return Vi(l.type, !0);
      case 31:
        return je("Activity");
      case 30:
        return je("ViewTransition");
      default:
        return "";
    }
  }
  function Ds(l) {
    try {
      var t = "", e = null;
      do
        t += hh(l, e), e = l, l = l.return;
      while (l);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Li = Object.prototype.hasOwnProperty, Ki = T.unstable_scheduleCallback, Ji = T.unstable_cancelCallback, vh = T.unstable_shouldYield, yh = T.unstable_requestPaint, St = T.unstable_now, gh = T.unstable_getCurrentPriorityLevel, Us = T.unstable_ImmediatePriority, Ms = T.unstable_UserBlockingPriority, mn = T.unstable_NormalPriority, Sh = T.unstable_LowPriority, Rs = T.unstable_IdlePriority, bh = T.log, Th = T.unstable_setDisableYieldValue, hu = null, bt = null;
  function _e(l) {
    if (typeof bh == "function" && Th(l), bt && typeof bt.setStrictMode == "function")
      try {
        bt.setStrictMode(hu, l);
      } catch {
      }
  }
  var Tt = Math.clz32 ? Math.clz32 : jh, Nh = Math.log, Eh = Math.LN2;
  function jh(l) {
    return l >>>= 0, l === 0 ? 32 : 31 - (Nh(l) / Eh | 0) | 0;
  }
  var hn = 256, vn = 262144, yn = 4194304;
  function Ie(l) {
    var t = l & 42;
    if (t !== 0) return t;
    switch (l & -l) {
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
        return l & -l;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return l & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return l & 62914560;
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
        return l;
    }
  }
  function gn(l, t, e) {
    var a = l.pendingLanes;
    if (a === 0) return 0;
    var u = 0, n = l.suspendedLanes, i = l.pingedLanes;
    l = l.warmLanes;
    var f = a & 134217727;
    return f !== 0 ? (a = f & ~n, a !== 0 ? u = Ie(a) : (i &= f, i !== 0 ? u = Ie(i) : e || (e = f & ~l, e !== 0 && (u = Ie(e))))) : (f = a & ~n, f !== 0 ? u = Ie(f) : i !== 0 ? u = Ie(i) : e || (e = a & ~l, e !== 0 && (u = Ie(e)))), u === 0 ? 0 : t !== 0 && t !== u && (t & n) === 0 && (n = u & -u, e = t & -t, n >= e || n === 32 && (e & 4194048) !== 0) ? t : u;
  }
  function vu(l, t) {
    return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
  }
  function Hs(l, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var e = l.entangledLanes;
    if (e !== 0)
      for (l = l.entanglements, e &= t; 0 < e; ) {
        var a = 31 - Tt(e), u = 1 << a;
        t |= l[a], e &= ~u;
      }
    return t;
  }
  function _h(l, t) {
    switch (l) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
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
        return t + 5e3;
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
  function qs() {
    var l = yn;
    return yn <<= 1, (yn & 62914560) === 0 && (yn = 4194304), l;
  }
  function $i(l) {
    for (var t = [], e = 0; 31 > e; e++) t.push(l);
    return t;
  }
  function yu(l, t) {
    l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
  }
  function xh(l, t, e, a, u, n) {
    var i = l.pendingLanes;
    l.pendingLanes = e, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= e, l.entangledLanes &= e, l.errorRecoveryDisabledLanes &= e, l.shellSuspendCounter = 0;
    var f = l.entanglements, s = l.expirationTimes, y = l.hiddenUpdates;
    for (e = i & ~e; 0 < e; ) {
      var b = 31 - Tt(e), E = 1 << b;
      f[b] = 0, s[b] = -1;
      var m = y[b];
      if (m !== null)
        for (y[b] = null, b = 0; b < m.length; b++) {
          var S = m[b];
          S !== null && (S.lane &= -536870913);
        }
      e &= ~E;
    }
    a !== 0 && Ys(l, a, 0), n !== 0 && u === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(i & ~t));
  }
  function Ys(l, t, e) {
    l.pendingLanes |= t, l.suspendedLanes &= ~t;
    var a = 31 - Tt(t);
    l.entangledLanes |= t, l.entanglements[a] = l.entanglements[a] | 1073741824 | e & 261930;
  }
  function Bs(l, t) {
    var e = l.entangledLanes |= t;
    for (l = l.entanglements; e; ) {
      var a = 31 - Tt(e), u = 1 << a;
      u & t | l[a] & t && (l[a] |= t), e &= ~u;
    }
  }
  function Gs(l, t) {
    var e = t & -t;
    return e = (e & 42) !== 0 ? 1 : Fi(e), (e & (l.suspendedLanes | t)) !== 0 ? 0 : e;
  }
  function Fi(l) {
    switch (l) {
      case 2:
        l = 1;
        break;
      case 8:
        l = 4;
        break;
      case 32:
        l = 16;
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
        l = 128;
        break;
      case 268435456:
        l = 134217728;
        break;
      default:
        l = 0;
    }
    return l;
  }
  function Wi(l) {
    return l &= -l, 2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Xs() {
    var l = tl.p;
    return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : $m(l.type));
  }
  function Qs(l, t) {
    var e = tl.p;
    try {
      return tl.p = l, t();
    } finally {
      tl.p = e;
    }
  }
  var ie = Math.random().toString(36).slice(2), Il = "__reactFiber$" + ie, dt = "__reactProps$" + ie, ja = "__reactContainer$" + ie, ws = "__reactEvents$" + ie, zh = "__reactListeners$" + ie, Ah = "__reactHandles$" + ie, Zs = "__reactResources$" + ie, gu = "__reactMarker$" + ie, Sn = "__reactLoad$" + ie;
  function bn(l) {
    delete l[Il], delete l[dt], delete l[zh], delete l[Ah];
  }
  function Pe(l) {
    var t;
    if (t = l[Il]) return t;
    for (var e = l.parentNode; e; ) {
      if (t = e[ja] || e[Il]) {
        if (e = t.alternate, t.child !== null || e !== null && e.child !== null)
          for (l = Om(l); l !== null; ) {
            if (e = l[Il]) return e;
            l = Om(l);
          }
        return t;
      }
      l = e, e = l.parentNode;
    }
    return null;
  }
  function _a(l) {
    if (l = l[Il] || l[ja]) {
      var t = l.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return l;
    }
    return null;
  }
  function Su(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
    throw Error(r(33));
  }
  function xa(l) {
    var t = l[Zs];
    return t || (t = l[Zs] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Jl(l) {
    l[gu] = !0;
  }
  function Vs(l) {
    l[Sn] = void 0;
  }
  var Ls = /* @__PURE__ */ new Set(), Ks = {};
  function la(l, t) {
    za(l, t), za(l + "Capture", t);
  }
  function za(l, t) {
    for (Ks[l] = t, l = 0; l < t.length; l++)
      Ls.add(t[l]);
  }
  var Oh = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Js = {}, $s = {};
  function Ch(l) {
    return Li.call($s, l) ? !0 : Li.call(Js, l) ? !1 : Oh.test(l) ? $s[l] = !0 : (Js[l] = !0, !1);
  }
  var yl = !1;
  function Fs() {
    var l = yl;
    return yl = !1, l;
  }
  function Tn(l, t, e) {
    if (Ch(t))
      if (e === null) l.removeAttribute(t);
      else {
        switch (typeof e) {
          case "undefined":
          case "function":
          case "symbol":
            l.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              l.removeAttribute(t);
              return;
            }
        }
        l.setAttribute(t, e);
      }
  }
  function Nn(l, t, e) {
    if (e === null) l.removeAttribute(t);
    else {
      switch (typeof e) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(t);
          return;
      }
      l.setAttribute(t, e);
    }
  }
  function ce(l, t, e, a) {
    if (a === null) l.removeAttribute(e);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(e);
          return;
      }
      l.setAttributeNS(t, e, a);
    }
  }
  function Nt(l) {
    switch (typeof l) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return l;
      case "object":
        return l;
      default:
        return "";
    }
  }
  function Ws(l) {
    var t = l.type;
    return (l = l.nodeName) && l.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function ph(l, t, e) {
    var a = Object.getOwnPropertyDescriptor(
      l.constructor.prototype,
      t
    );
    if (!l.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var u = a.get, n = a.set;
      return Object.defineProperty(l, t, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(i) {
          e = "" + i, n.call(this, i);
        }
      }), Object.defineProperty(l, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return e;
        },
        setValue: function(i) {
          e = "" + i;
        },
        stopTracking: function() {
          l._valueTracker = null, delete l[t];
        }
      };
    }
  }
  function ki(l) {
    if (!l._valueTracker) {
      var t = Ws(l) ? "checked" : "value";
      l._valueTracker = ph(
        l,
        t,
        "" + l[t]
      );
    }
  }
  function ks(l) {
    if (!l) return !1;
    var t = l._valueTracker;
    if (!t) return !0;
    var e = t.getValue(), a = "";
    return l && (a = Ws(l) ? l.checked ? "true" : "false" : l.value), l = a, l !== e ? (t.setValue(l), !0) : !1;
  }
  var Dh = /[\n"\\]/g;
  function pt(l) {
    return l.replace(
      Dh,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Ii(l, t, e, a, u, n, i, f) {
    l.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? l.type = i : l.removeAttribute("type"), t != null ? i === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + Nt(t)) : l.value !== "" + Nt(t) && (l.value = "" + Nt(t)) : i !== "submit" && i !== "reset" || l.removeAttribute("value"), t != null ? i === "number" && l.value == t ? Pi(l, Nt(l.value)) : Pi(l, Nt(t)) : e != null ? Pi(l, Nt(e)) : a != null && l.removeAttribute("value"), u == null && n != null && (l.defaultChecked = !!n), u != null && (l.checked = u && typeof u != "function" && typeof u != "symbol"), f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? l.name = "" + Nt(f) : l.removeAttribute("name");
  }
  function Is(l, t, e, a, u, n, i, f) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || e != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        ki(l);
        return;
      }
      e = e != null ? "" + Nt(e) : "", t = t != null ? "" + Nt(t) : e, f || t === l.value || (l.value = t), l.defaultValue = t;
    }
    a = a ?? u, a = typeof a != "function" && typeof a != "symbol" && !!a, l.checked = f ? l.checked : !!a, l.defaultChecked = !!a, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (l.name = i), ki(l);
  }
  function Pi(l, t) {
    l.defaultValue !== "" + t && (l.defaultValue = "" + t);
  }
  function Aa(l, t, e, a) {
    if (l = l.options, t) {
      t = {};
      for (var u = 0; u < e.length; u++)
        t["$" + e[u]] = !0;
      for (e = 0; e < l.length; e++)
        u = t.hasOwnProperty("$" + l[e].value), l[e].selected !== u && (l[e].selected = u), u && a && (l[e].defaultSelected = !0);
    } else {
      for (e = "" + Nt(e), t = null, u = 0; u < l.length; u++) {
        if (l[u].value === e) {
          l[u].selected = !0, a && (l[u].defaultSelected = !0);
          return;
        }
        t !== null || l[u].disabled || (t = l[u]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Ps(l, t, e) {
    if (t != null && (t = "" + Nt(t), t !== l.value && (l.value = t), e == null)) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = e != null ? "" + Nt(e) : "";
  }
  function lo(l, t, e, a) {
    if (t == null) {
      if (a != null) {
        if (e != null) throw Error(r(92));
        if (Sl(a)) {
          if (1 < a.length) throw Error(r(93));
          a = a[0];
        }
        e = a;
      }
      e == null && (e = ""), t = e;
    }
    e = Nt(t), l.defaultValue = e, a = l.textContent, a === e && a !== "" && a !== null && (l.value = a), ki(l);
  }
  function Oa(l, t) {
    if (t) {
      var e = l.firstChild;
      if (e && e === l.lastChild && e.nodeType === 3) {
        e.nodeValue = t;
        return;
      }
    }
    l.textContent = t;
  }
  var Uh = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function to(l, t, e) {
    var a = t.indexOf("--") === 0;
    e == null || typeof e == "boolean" || e === "" ? a ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : a ? l.setProperty(t, e) : typeof e != "number" || e === 0 || Uh.has(t) ? t === "float" ? l.cssFloat = e : l[t] = ("" + e).trim() : l[t] = e + "px";
  }
  function eo(l, t, e) {
    if (t != null && typeof t != "object")
      throw Error(r(62));
    if (l = l.style, e != null) {
      for (var a in e)
        !e.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? l.setProperty(a, "") : a === "float" ? l.cssFloat = "" : l[a] = "", yl = !0);
      for (var u in t)
        a = t[u], t.hasOwnProperty(u) && e[u] !== a && (to(l, u, a), yl = !0);
    } else
      for (var n in t)
        t.hasOwnProperty(n) && to(l, n, t[n]);
  }
  function lc(l) {
    if (l.indexOf("-") === -1) return !1;
    switch (l) {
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
  var Mh = /* @__PURE__ */ new Map([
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
    ["maskType", "mask-type"],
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
    ["xHeight", "x-height"]
  ]), Rh = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function En(l) {
    return Rh.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
  }
  function $t() {
  }
  var tc = null;
  function ec(l) {
    return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
  }
  var Ca = null, pa = null;
  function ao(l) {
    var t = _a(l);
    if (t && (l = t.stateNode)) {
      var e = l[dt] || null;
      l: switch (l = t.stateNode, t.type) {
        case "input":
          if (Ii(
            l,
            e.value,
            e.defaultValue,
            e.defaultValue,
            e.checked,
            e.defaultChecked,
            e.type,
            e.name
          ), t = e.name, e.type === "radio" && t != null) {
            for (e = l; e.parentNode; ) e = e.parentNode;
            for (e = e.querySelectorAll(
              'input[name="' + pt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < e.length; t++) {
              var a = e[t];
              if (a !== l && a.form === l.form) {
                var u = a[dt] || null;
                if (!u) throw Error(r(90));
                Ii(
                  a,
                  u.value,
                  u.defaultValue,
                  u.defaultValue,
                  u.checked,
                  u.defaultChecked,
                  u.type,
                  u.name
                );
              }
            }
            for (t = 0; t < e.length; t++)
              a = e[t], a.form === l.form && ks(a);
          }
          break l;
        case "textarea":
          Ps(l, e.value, e.defaultValue);
          break l;
        case "select":
          t = e.value, t != null && Aa(l, !!e.multiple, t, !1);
      }
    }
  }
  var ac = !1;
  function uo(l, t, e) {
    if (ac) return l(t, e);
    ac = !0;
    try {
      var a = l(t);
      return a;
    } finally {
      if (ac = !1, (Ca !== null || pa !== null) && (Ei(), Ca && (t = Ca, l = pa, pa = Ca = null, ao(t), l)))
        for (t = 0; t < l.length; t++) ao(l[t]);
    }
  }
  function bu(l, t) {
    var e = l.stateNode;
    if (e === null) return null;
    var a = e[dt] || null;
    if (a === null) return null;
    e = a[t];
    l: switch (t) {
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
        (a = !a.disabled) || (l = l.type, a = !(l === "button" || l === "input" || l === "select" || l === "textarea")), l = !a;
        break l;
      default:
        l = !1;
    }
    if (l) return null;
    if (e && typeof e != "function")
      throw Error(
        r(231, t, typeof e)
      );
    return e;
  }
  var fe = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), uc = !1;
  if (fe)
    try {
      var Tu = {};
      Object.defineProperty(Tu, "passive", {
        get: function() {
          uc = !0;
        }
      }), window.addEventListener("test", Tu, Tu), window.removeEventListener("test", Tu, Tu);
    } catch {
      uc = !1;
    }
  var xe = null, nc = null, jn = null;
  function no() {
    if (jn) return jn;
    var l, t = nc, e = t.length, a, u = "value" in xe ? xe.value : xe.textContent, n = u.length;
    for (l = 0; l < e && t[l] === u[l]; l++) ;
    var i = e - l;
    for (a = 1; a <= i && t[e - a] === u[n - a]; a++) ;
    return jn = u.slice(l, 1 < a ? 1 - a : void 0);
  }
  function _n(l) {
    var t = l.keyCode;
    return "charCode" in l ? (l = l.charCode, l === 0 && t === 13 && (l = 13)) : l = t, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0;
  }
  function xn() {
    return !0;
  }
  function io() {
    return !1;
  }
  function ct(l) {
    function t(e, a, u, n, i) {
      this._reactName = e, this._targetInst = u, this.type = a, this.nativeEvent = n, this.target = i, this.currentTarget = null;
      for (var f in l)
        l.hasOwnProperty(f) && (e = l[f], this[f] = e ? e(n) : n[f]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? xn : io, this.isPropagationStopped = io, this;
    }
    return M(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var e = this.nativeEvent;
        e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = xn);
      },
      stopPropagation: function() {
        var e = this.nativeEvent;
        e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = xn);
      },
      persist: function() {
      },
      isPersistent: xn
    }), t;
  }
  var ze = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(l) {
      return l.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, zn = ct(ze), Nu = M({}, ze, { view: 0, detail: 0 }), Hh = ct(Nu), ic, cc, Eu, An = M({}, Nu, {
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
    getModifierState: sc,
    button: 0,
    buttons: 0,
    relatedTarget: function(l) {
      return l.relatedTarget === void 0 ? l.fromElement === l.srcElement ? l.toElement : l.fromElement : l.relatedTarget;
    },
    movementX: function(l) {
      return "movementX" in l ? l.movementX : (l !== Eu && (Eu && l.type === "mousemove" ? (ic = l.screenX - Eu.screenX, cc = l.screenY - Eu.screenY) : cc = ic = 0, Eu = l), ic);
    },
    movementY: function(l) {
      return "movementY" in l ? l.movementY : cc;
    }
  }), co = ct(An), qh = M({}, An, { dataTransfer: 0 }), Yh = ct(qh), Bh = M({}, Nu, { relatedTarget: 0 }), fc = ct(Bh), Gh = M({}, ze, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Xh = ct(Gh), Qh = M({}, ze, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), wh = ct(Qh), Zh = M({}, ze, { data: 0 }), fo = ct(Zh), Vh = {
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
    MozPrintableKey: "Unidentified"
  }, Lh = {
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
    224: "Meta"
  }, Kh = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Jh(l) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(l) : (l = Kh[l]) ? !!t[l] : !1;
  }
  function sc() {
    return Jh;
  }
  var $h = M({}, Nu, {
    key: function(l) {
      if (l.key) {
        var t = Vh[l.key] || l.key;
        if (t !== "Unidentified") return t;
      }
      return l.type === "keypress" ? (l = _n(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? Lh[l.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: sc,
    charCode: function(l) {
      return l.type === "keypress" ? _n(l) : 0;
    },
    keyCode: function(l) {
      return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    },
    which: function(l) {
      return l.type === "keypress" ? _n(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    }
  }), Fh = ct($h), Wh = M({}, An, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), so = ct(Wh), kh = M({}, ze, { submitter: 0 }), Ih = ct(kh), Ph = M({}, Nu, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: sc
  }), lv = ct(Ph), tv = M({}, ze, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), ev = ct(tv), av = M({}, An, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), uv = ct(av), nv = M({}, ze, {
    newState: 0,
    oldState: 0,
    source: 0
  }), iv = ct(nv), cv = [9, 13, 27, 32], oc = fe && "CompositionEvent" in window, ju = null;
  fe && "documentMode" in document && (ju = document.documentMode);
  var fv = fe && "TextEvent" in window && !ju, oo = fe && (!oc || ju && 8 < ju && 11 >= ju), ro = " ", mo = !1;
  function ho(l, t) {
    switch (l) {
      case "keyup":
        return cv.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function vo(l) {
    return l = l.detail, typeof l == "object" && "data" in l ? l.data : null;
  }
  var Da = !1;
  function sv(l, t) {
    switch (l) {
      case "compositionend":
        return vo(t);
      case "keypress":
        return t.which !== 32 ? null : (mo = !0, ro);
      case "textInput":
        return l = t.data, l === ro && mo ? null : l;
      default:
        return null;
    }
  }
  function ov(l, t) {
    if (Da)
      return l === "compositionend" || !oc && ho(l, t) ? (l = no(), jn = nc = xe = null, Da = !1, l) : null;
    switch (l) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return oo && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var rv = {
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
    week: !0
  };
  function yo(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t === "input" ? !!rv[l.type] : t === "textarea";
  }
  function go(l, t, e, a) {
    Ca ? pa ? pa.push(a) : pa = [a] : Ca = a, t = Oi(t, "onChange"), 0 < t.length && (e = new zn(
      "onChange",
      "change",
      null,
      e,
      a
    ), l.push({ event: e, listeners: t }));
  }
  var _u = null, xu = null;
  function dv(l) {
    um(l, 0);
  }
  function On(l) {
    var t = Su(l);
    if (ks(t)) return l;
  }
  function So(l, t) {
    if (l === "change") return t;
  }
  var bo = !1;
  if (fe) {
    var rc;
    if (fe) {
      var dc = "oninput" in document;
      if (!dc) {
        var To = document.createElement("div");
        To.setAttribute("oninput", "return;"), dc = typeof To.oninput == "function";
      }
      rc = dc;
    } else rc = !1;
    bo = rc && (!document.documentMode || 9 < document.documentMode);
  }
  function No() {
    _u && (_u.detachEvent("onpropertychange", Eo), xu = _u = null);
  }
  function Eo(l) {
    if (l.propertyName === "value" && On(xu)) {
      var t = [];
      go(
        t,
        xu,
        l,
        ec(l)
      ), uo(dv, t);
    }
  }
  function mv(l, t, e) {
    l === "focusin" ? (No(), _u = t, xu = e, _u.attachEvent("onpropertychange", Eo)) : l === "focusout" && No();
  }
  function hv(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return On(xu);
  }
  function vv(l, t) {
    if (l === "click") return On(t);
  }
  function yv(l, t) {
    if (l === "input" || l === "change")
      return On(t);
  }
  function gv(l, t) {
    return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t;
  }
  var Et = typeof Object.is == "function" ? Object.is : gv;
  function zu(l, t) {
    if (Et(l, t)) return !0;
    if (typeof l != "object" || l === null || typeof t != "object" || t === null)
      return !1;
    var e = Object.keys(l), a = Object.keys(t);
    if (e.length !== a.length) return !1;
    for (a = 0; a < e.length; a++) {
      var u = e[a];
      if (!Li.call(t, u) || !Et(l[u], t[u]))
        return !1;
    }
    return !0;
  }
  function mc(l) {
    if (l = l || (typeof document < "u" ? document : void 0), typeof l > "u") return null;
    try {
      return l.activeElement || l.body;
    } catch {
      return l.body;
    }
  }
  function jo(l) {
    for (; l && l.firstChild; ) l = l.firstChild;
    return l;
  }
  function _o(l, t) {
    var e = jo(l);
    l = 0;
    for (var a; e; ) {
      if (e.nodeType === 3) {
        if (a = l + e.textContent.length, l <= t && a >= t)
          return { node: e, offset: t - l };
        l = a;
      }
      l: {
        for (; e; ) {
          if (e.nextSibling) {
            e = e.nextSibling;
            break l;
          }
          e = e.parentNode;
        }
        e = void 0;
      }
      e = jo(e);
    }
  }
  function xo(l, t) {
    return l && t ? l === t ? !0 : l && l.nodeType === 3 ? !1 : t && t.nodeType === 3 ? xo(l, t.parentNode) : "contains" in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function zo(l) {
    l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
    for (var t = mc(l.document); t instanceof l.HTMLIFrameElement; ) {
      try {
        var e = typeof t.contentWindow.location.href == "string";
      } catch {
        e = !1;
      }
      if (e) l = t.contentWindow;
      else break;
      t = mc(l.document);
    }
    return t;
  }
  function hc(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t && (t === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || t === "textarea" || l.contentEditable === "true");
  }
  var Sv = fe && "documentMode" in document && 11 >= document.documentMode, Ua = null, vc = null, Au = null, yc = !1;
  function Ao(l, t, e) {
    var a = e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
    yc || Ua == null || Ua !== mc(a) || (a = Ua, "selectionStart" in a && hc(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Au && zu(Au, a) || (Au = a, a = Oi(vc, "onSelect"), 0 < a.length && (t = new zn(
      "onSelect",
      "select",
      null,
      t,
      e
    ), l.push({ event: t, listeners: a }), t.target = Ua)));
  }
  function ta(l, t) {
    var e = {};
    return e[l.toLowerCase()] = t.toLowerCase(), e["Webkit" + l] = "webkit" + t, e["Moz" + l] = "moz" + t, e;
  }
  var Ma = {
    animationend: ta("Animation", "AnimationEnd"),
    animationiteration: ta("Animation", "AnimationIteration"),
    animationstart: ta("Animation", "AnimationStart"),
    transitionrun: ta("Transition", "TransitionRun"),
    transitionstart: ta("Transition", "TransitionStart"),
    transitioncancel: ta("Transition", "TransitionCancel"),
    transitionend: ta("Transition", "TransitionEnd")
  }, gc = {}, Oo = {};
  fe && (Oo = document.createElement("div").style, "AnimationEvent" in window || (delete Ma.animationend.animation, delete Ma.animationiteration.animation, delete Ma.animationstart.animation), "TransitionEvent" in window || delete Ma.transitionend.transition);
  function ea(l) {
    if (gc[l]) return gc[l];
    if (!Ma[l]) return l;
    var t = Ma[l], e;
    for (e in t)
      if (t.hasOwnProperty(e) && e in Oo)
        return gc[l] = t[e];
    return l;
  }
  var Co = ea("animationend"), po = ea("animationiteration"), Do = ea("animationstart"), bv = ea("transitionrun"), Tv = ea("transitionstart"), Nv = ea("transitioncancel"), Uo = ea("transitionend"), Mo = /* @__PURE__ */ new Map(), Sc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Sc.push("scrollEnd");
  function Xt(l, t) {
    Mo.set(l, t), la(t, [l]);
  }
  var Ev = 0;
  function se(l, t) {
    if (l.name != null && l.name !== "auto") return l.name;
    if (t.autoName !== null) return t.autoName;
    l = Vt.identifierPrefix;
    var e = Ev++;
    return l = "_" + l + "t_" + e.toString(32) + "_", t.autoName = l;
  }
  function Ro(l) {
    if (l == null || typeof l == "string")
      return l;
    var t = null, e = Pa;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = l[e[a]];
        if (u != null) {
          if (u === "none") return "none";
          t = t == null ? u : t + (" " + u);
        }
      }
    return t ?? l.default;
  }
  function oe(l, t) {
    return l = Ro(l), t = Ro(t), t == null ? l === "auto" ? null : l : t === "auto" ? null : t;
  }
  var Cn = typeof reportError == "function" ? reportError : function(l) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof l == "object" && l !== null && typeof l.message == "string" ? String(l.message) : String(l),
        error: l
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", l);
      return;
    }
    console.error(l);
  }, Dt = [], Ra = 0, bc = 0;
  function pn() {
    for (var l = Ra, t = bc = Ra = 0; t < l; ) {
      var e = Dt[t];
      Dt[t++] = null;
      var a = Dt[t];
      Dt[t++] = null;
      var u = Dt[t];
      Dt[t++] = null;
      var n = Dt[t];
      if (Dt[t++] = null, a !== null && u !== null) {
        var i = a.pending;
        i === null ? u.next = u : (u.next = i.next, i.next = u), a.pending = u;
      }
      n !== 0 && Ho(e, u, n);
    }
  }
  function Dn(l, t, e, a) {
    Dt[Ra++] = l, Dt[Ra++] = t, Dt[Ra++] = e, Dt[Ra++] = a, bc |= a, l.lanes |= a, l = l.alternate, l !== null && (l.lanes |= a);
  }
  function Tc(l, t, e, a) {
    return Dn(l, t, e, a), Un(l);
  }
  function aa(l, t) {
    return Dn(l, null, null, t), Un(l);
  }
  function Ho(l, t, e) {
    l.lanes |= e;
    var a = l.alternate;
    a !== null && (a.lanes |= e);
    for (var u = !1, n = l.return; n !== null; )
      n.childLanes |= e, a = n.alternate, a !== null && (a.childLanes |= e), n.tag === 22 && (l = n.stateNode, l === null || l._visibility & 1 || (u = !0)), l = n, n = n.return;
    return l.tag === 3 ? (n = l.stateNode, u && t !== null && (u = 31 - Tt(e), l = n.hiddenUpdates, a = l[u], a === null ? l[u] = [t] : a.push(t), t.lane = e | 536870912), n) : null;
  }
  function Un(l) {
    if (50 < Fu)
      throw Fu = 0, Ni = null, Error(r(185));
    for (var t = l.return; t !== null; )
      l = t, t = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var Ha = {};
  function jv(l, t, e, a) {
    this.tag = l, this.key = e, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function mt(l, t, e, a) {
    return new jv(l, t, e, a);
  }
  function Nc(l) {
    return l = l.prototype, !(!l || !l.isReactComponent);
  }
  function re(l, t) {
    var e = l.alternate;
    return e === null ? (e = mt(
      l.tag,
      t,
      l.key,
      l.mode
    ), e.elementType = l.elementType, e.type = l.type, e.stateNode = l.stateNode, e.alternate = l, l.alternate = e) : (e.pendingProps = t, e.type = l.type, e.flags = 0, e.subtreeFlags = 0, e.deletions = null), e.flags = l.flags & 1206910976, e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, t = l.dependencies, e.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, e.sibling = l.sibling, e.index = l.index, e.ref = l.ref, e.refCleanup = l.refCleanup, e;
  }
  function qo(l, t) {
    l.flags &= 1206910978;
    var e = l.alternate;
    return e === null ? (l.childLanes = 0, l.lanes = t, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, l.type = e.type, t = e.dependencies, l.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), l;
  }
  function Mn(l, t, e, a, u, n) {
    var i = 0;
    if (a = l, typeof a == "function") Nc(a) && (i = 1);
    else if (typeof a == "string")
      i = k0(
        l,
        e,
        Jt.current
      ) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
    else
      l: switch (a) {
        case Bl:
          return l = mt(31, e, t, u), l.elementType = Bl, l.lanes = n, l;
        case Kl:
          return ua(e.children, u, n, t);
        case Hl:
          i = 8, u |= 24;
          break;
        case rt:
          return l = mt(12, e, t, u | 2), l.elementType = rt, l.lanes = n, l;
        case V:
          return l = mt(13, e, t, u), l.elementType = V, l.lanes = n, l;
        case F:
          return l = mt(19, e, t, u), l.elementType = F, l.lanes = n, l;
        case Ct:
        case d:
          return l = u | 32, l = mt(30, e, t, l), l.elementType = d, l.lanes = n, l.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, l;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case X:
                i = 10;
                break l;
              case pl:
                i = 9;
                break l;
              case D:
                i = 11;
                break l;
              case gl:
                i = 14;
                break l;
              case B:
                i = 16, a = null;
                break l;
            }
          i = 29, e = Error(
            r(130, l === null ? "null" : typeof l, "")
          ), a = null;
      }
    return t = mt(i, e, t, u), t.elementType = l, t.type = a, t.lanes = n, t;
  }
  function ua(l, t, e, a) {
    return l = mt(7, l, a, t), l.lanes = e, l;
  }
  function Ec(l, t, e) {
    return l = mt(6, l, null, t), l.lanes = e, l;
  }
  function Yo(l) {
    var t = mt(18, null, null, 0);
    return t.stateNode = l, t;
  }
  function jc(l, t, e) {
    return t = mt(
      4,
      l.children !== null ? l.children : [],
      l.key,
      t
    ), t.lanes = e, t.stateNode = {
      containerInfo: l.containerInfo,
      pendingChildren: null,
      implementation: l.implementation
    }, t;
  }
  var Bo = /* @__PURE__ */ new WeakMap();
  function Ut(l, t) {
    if (typeof l == "object" && l !== null) {
      var e = Bo.get(l);
      return e !== void 0 ? e : (t = {
        value: l,
        source: t,
        stack: Ds(t)
      }, Bo.set(l, t), t);
    }
    return {
      value: l,
      source: t,
      stack: Ds(t)
    };
  }
  var qa = [], Ya = 0, Rn = null, Ou = 0, Mt = [], Rt = 0, Ae = null, Ft = 1, Wt = "";
  function de(l, t) {
    qa[Ya++] = Ou, qa[Ya++] = Rn, Rn = l, Ou = t;
  }
  function Go(l, t, e) {
    Mt[Rt++] = Ft, Mt[Rt++] = Wt, Mt[Rt++] = Ae, Ae = l;
    var a = Ft;
    l = Wt;
    var u = 32 - Tt(a) - 1;
    a &= ~(1 << u), e += 1;
    var n = 32 - Tt(t) + u;
    if (30 < n) {
      var i = u - u % 5;
      n = (a & (1 << i) - 1).toString(32), a >>= i, u -= i, Ft = 1 << 32 - Tt(t) + u | e << u | a, Wt = n + l;
    } else
      Ft = 1 << n | e << u | a, Wt = l;
  }
  function Hn(l) {
    l.return !== null && (de(l, 1), Go(l, 1, 0));
  }
  function _c(l) {
    for (; l === Rn; )
      Rn = qa[--Ya], qa[Ya] = null, Ou = qa[--Ya], qa[Ya] = null;
    for (; l === Ae; )
      Ae = Mt[--Rt], Mt[Rt] = null, Wt = Mt[--Rt], Mt[Rt] = null, Ft = Mt[--Rt], Mt[Rt] = null;
  }
  function Xo(l, t) {
    Mt[Rt++] = Ft, Mt[Rt++] = Wt, Mt[Rt++] = Ae, Ft = t.id, Wt = t.overflow, Ae = l;
  }
  var $l = null, Ol = null, nl = !1, Oe = null, Ht = !1, xc = Error(r(519));
  function Ce(l) {
    var t = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Cu(Ut(t, l)), xc;
  }
  function Qo(l) {
    var t = l.stateNode, e = l.type, a = l.memoizedProps;
    switch (t[Il] = l, t[dt] = a, e) {
      case "dialog":
        fl("cancel", t), fl("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        fl("load", t);
        break;
      case "video":
      case "audio":
        for (e = 0; e < ku.length; e++)
          fl(ku[e], t);
        break;
      case "source":
        fl("error", t);
        break;
      case "img":
      case "image":
      case "link":
        fl("error", t), fl("load", t);
        break;
      case "details":
        fl("toggle", t);
        break;
      case "input":
        fl("invalid", t), Is(
          t,
          a.value,
          a.defaultValue,
          a.checked,
          a.defaultChecked,
          a.type,
          a.name,
          !0
        );
        break;
      case "select":
        fl("invalid", t);
        break;
      case "textarea":
        fl("invalid", t), lo(t, a.value, a.defaultValue, a.children);
    }
    e = a.children, typeof e != "string" && typeof e != "number" && typeof e != "bigint" || t.textContent === "" + e || a.suppressHydrationWarning === !0 || fm(t.textContent, e) ? (a.popover != null && (fl("beforetoggle", t), fl("toggle", t)), a.onScroll != null && fl("scroll", t), a.onScrollEnd != null && fl("scrollend", t), a.onClick != null && (t.onclick = $t), t = !0) : t = !1, t || Ce(l, !0);
  }
  function qn(l) {
    for ($l = l.return; $l; )
      switch ($l.tag) {
        case 5:
        case 31:
        case 13:
          Ht = !1;
          return;
        case 27:
        case 3:
          Ht = !0;
          return;
        default:
          $l = $l.return;
      }
  }
  function Ba(l) {
    if (l !== $l) return !1;
    if (!nl) return qn(l), nl = !0, !1;
    var t = l.tag, e;
    if ((e = t !== 3 && t !== 27) && ((e = t === 5) && (e = l.type, e = !(e !== "form" && e !== "button") || es(l.type, l.memoizedProps)), e = !e), e && Ol && Ce(l), qn(l), t === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(r(317));
      Ol = Am(l);
    } else if (t === 31) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(r(317));
      Ol = Am(l);
    } else
      t === 27 ? (t = Ol, Le(l.type) ? (l = rs, rs = null, Ol = l) : Ol = t) : Ol = $l ? Yt(l.stateNode.nextSibling) : null;
    return !0;
  }
  function na() {
    Ol = $l = null, nl = !1;
  }
  function zc() {
    var l = Oe;
    return l !== null && (yt === null ? yt = l : yt.push.apply(
      yt,
      l
    ), Oe = null), l;
  }
  function Cu(l) {
    Oe === null ? Oe = [l] : Oe.push(l);
  }
  var Ac = Kt(null), ia = null, me = null;
  function pe(l, t, e) {
    Al(Ac, t._currentValue), t._currentValue = e;
  }
  function he(l) {
    l._currentValue = Ac.current, kl(Ac);
  }
  function Yn(l, t, e) {
    for (; l !== null; ) {
      var a = l.alternate;
      if ((l.childLanes & t) !== t ? (l.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), l === e) break;
      l = l.return;
    }
  }
  function Oc(l, t, e, a) {
    var u = l.child;
    for (u !== null && (u.return = l); u !== null; ) {
      var n = u.dependencies;
      if (n !== null) {
        var i = u.child;
        n = n.firstContext;
        l: for (; n !== null; ) {
          var f = n;
          n = u;
          for (var s = 0; s < t.length; s++)
            if (f.context === t[s]) {
              n.lanes |= e, f = n.alternate, f !== null && (f.lanes |= e), Yn(
                n.return,
                e,
                l
              ), a || (i = null);
              break l;
            }
          n = f.next;
        }
      } else if (u.tag === 18) {
        if (i = u.return, i === null) throw Error(r(341));
        i.lanes |= e, n = i.alternate, n !== null && (n.lanes |= e), Yn(i, e, l), i = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= e, i = u.alternate, i !== null && (i.lanes |= e), Yn(
          u.return,
          e,
          l
        ), i = u.child, i = i !== null ? i.sibling : null) : i = u.child;
      if (i !== null) i.return = u;
      else
        for (i = u; i !== null; ) {
          if (i === l) {
            i = null;
            break;
          }
          if (u = i.sibling, u !== null) {
            u.return = i.return, i = u;
            break;
          }
          i = i.return;
        }
      u = i;
    }
  }
  function ca(l, t, e, a) {
    l = null;
    for (var u = t, n = !1; u !== null; ) {
      if (!n) {
        if ((u.flags & 524288) !== 0) n = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var i = u.alternate;
        if (i === null) throw Error(r(387));
        if (i = i.memoizedProps, i !== null) {
          var f = u.type;
          Et(u.pendingProps.value, i.value) || (l !== null ? l.push(f) : l = [f]);
        }
      } else if (u === on.current) {
        if (i = u.alternate, i === null) throw Error(r(387));
        i.memoizedState.memoizedState !== u.memoizedState.memoizedState && (l !== null ? l.push(su) : l = [su]);
      }
      u = u.return;
    }
    return l !== null && Oc(
      t,
      l,
      e,
      a
    ), t.flags |= 262144, l !== null;
  }
  function Bn(l) {
    for (l = l.firstContext; l !== null; ) {
      if (!Et(
        l.context._currentValue,
        l.memoizedValue
      ))
        return !0;
      l = l.next;
    }
    return !1;
  }
  function fa(l) {
    ia = l, me = null, l = l.dependencies, l !== null && (l.firstContext = null);
  }
  function Pl(l) {
    return wo(ia, l);
  }
  function Gn(l, t) {
    return ia === null && fa(l), wo(l, t);
  }
  function wo(l, t) {
    var e = t._currentValue;
    if (t = { context: t, memoizedValue: e, next: null }, me === null) {
      if (l === null) throw Error(r(308));
      me = t, l.dependencies = { lanes: 0, firstContext: t }, l.flags |= 524288;
    } else me = me.next = t;
    return e;
  }
  var _v = typeof AbortController < "u" ? AbortController : function() {
    var l = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(e, a) {
        l.push(a);
      }
    };
    this.abort = function() {
      t.aborted = !0, l.forEach(function(e) {
        return e();
      });
    };
  }, xv = T.unstable_scheduleCallback, zv = T.unstable_NormalPriority, Ql = {
    $$typeof: X,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Cc() {
    return {
      controller: new _v(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function pu(l) {
    l.refCount--, l.refCount === 0 && xv(zv, function() {
      l.controller.abort();
    });
  }
  function Zo(l, t) {
    if ((l.pendingLanes & 4194048) !== 0) {
      var e = l.transitionTypes;
      for (e === null && (e = l.transitionTypes = []), l = 0; l < t.length; l++) {
        var a = t[l];
        e.indexOf(a) === -1 && e.push(a);
      }
    }
  }
  var Du = null;
  function Av(l) {
    var t = l.transitionTypes;
    return l.transitionTypes = null, t;
  }
  var Uu = null, pc = 0, sa = 0, Ga = null;
  function Ov(l, t) {
    if (Uu === null) {
      var e = Uu = [];
      pc = 0, sa = Jf(), Ga = {
        status: "pending",
        value: void 0,
        then: function(a) {
          e.push(a);
        }
      };
    }
    return pc++, t.then(Vo, Vo), t;
  }
  function Vo() {
    if (--pc === 0 && (Du = null, Uu !== null)) {
      Ga !== null && (Ga.status = "fulfilled");
      var l = Uu;
      Uu = null, sa = 0, Ga = null;
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
  }
  function Cv(l, t) {
    var e = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(u) {
        e.push(u);
      }
    };
    return l.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var u = 0; u < e.length; u++) (0, e[u])(t);
      },
      function(u) {
        for (a.status = "rejected", a.reason = u, u = 0; u < e.length; u++)
          (0, e[u])(void 0);
      }
    ), a;
  }
  var Lo = J.S;
  J.S = function(l, t) {
    if (Yd = St(), typeof t == "object" && t !== null && typeof t.then == "function" && Ov(l, t), Du !== null)
      for (var e = au; e !== null; )
        Zo(e, Du), e = e.next;
    if (e = l.types, e !== null) {
      for (var a = au; a !== null; )
        Zo(a, e), a = a.next;
      if (sa !== 0) {
        a = Du, a === null && (a = Du = []);
        for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.indexOf(n) === -1 && a.push(n);
        }
      }
    }
    Lo !== null && Lo(l, t);
  };
  var oa = Kt(null);
  function Dc() {
    var l = oa.current;
    return l !== null ? l : zl.pooledCache;
  }
  function Xn(l, t) {
    t === null ? Al(oa, oa.current) : Al(oa, t.pool);
  }
  function Ko() {
    var l = Dc();
    return l === null ? null : { parent: Ql._currentValue, pool: l };
  }
  var Xa = Error(r(460)), Uc = Error(r(474)), Qn = Error(r(542)), wn = { then: function() {
  } };
  function Jo(l) {
    return l = l.status, l === "fulfilled" || l === "rejected";
  }
  function $o(l, t, e) {
    switch (e = l[e], e === void 0 ? l.push(t) : e !== t && (t.then($t, $t), t = e), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw l = t.reason, Wo(l), l === void 0 && !("reason" in t) ? Error(r(600)) : l;
      default:
        if (typeof t.status == "string") t.then($t, $t);
        else {
          if (l = zl, l !== null && 100 < l.shellSuspendCounter)
            throw Error(r(482));
          l = t, l.status = "pending", l.then(
            function(a) {
              if (t.status === "pending") {
                var u = t;
                u.status = "fulfilled", u.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var u = t;
                u.status = "rejected", u.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw l = t.reason, Wo(l), l;
        }
        throw da = t, Xa;
    }
  }
  function ra(l) {
    try {
      var t = l._init;
      return t(l._payload);
    } catch (e) {
      throw e !== null && typeof e == "object" && typeof e.then == "function" ? (da = e, Xa) : e;
    }
  }
  var da = null;
  function Fo() {
    if (da === null) throw Error(r(459));
    var l = da;
    return da = null, l;
  }
  function Wo(l) {
    if (l === Xa || l === Qn)
      throw Error(r(483));
  }
  var Qa = null, Mu = 0;
  function Zn(l) {
    var t = Mu;
    return Mu += 1, Qa === null && (Qa = []), $o(Qa, l, t);
  }
  function De(l, t) {
    t = t.props.ref, l.ref = t !== void 0 ? t : null;
  }
  function Vn(l, t) {
    throw t.$$typeof === ll ? Error(r(525)) : (l = Object.prototype.toString.call(t), Error(
      r(
        31,
        l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l
      )
    ));
  }
  function ko(l) {
    function t(v, o) {
      if (l) {
        var g = v.deletions;
        g === null ? (v.deletions = [o], v.flags |= 16) : g.push(o);
      }
    }
    function e(v, o) {
      if (!l) return null;
      for (; o !== null; )
        t(v, o), o = o.sibling;
      return null;
    }
    function a(v) {
      for (var o = /* @__PURE__ */ new Map(); v !== null; )
        v.key === null ? o.set(v.index, v) : o.set(v.key, v), v = v.sibling;
      return o;
    }
    function u(v, o) {
      return v = re(v, o), v.index = 0, v.sibling = null, v;
    }
    function n(v, o, g) {
      return v.index = g, l ? (g = v.alternate, g !== null ? (g = g.index, g < o ? (v.flags |= 2, o) : g) : (v.flags |= 134217730, o)) : (v.flags |= 1048576, o);
    }
    function i(v) {
      return l && v.alternate === null && (v.flags |= 134217730), v;
    }
    function f(v, o, g, N) {
      return o === null || o.tag !== 6 ? (o = Ec(g, v.mode, N), o.return = v, o) : (o = u(o, g), o.return = v, o);
    }
    function s(v, o, g, N) {
      var q = g.type;
      return q === Kl ? (v = b(
        v,
        o,
        g.props.children,
        N,
        g.key
      ), De(v, g), v) : o !== null && (o.elementType === q || typeof q == "object" && q !== null && q.$$typeof === B && ra(q) === o.type) ? (o = u(o, g.props), De(o, g), o.return = v, o) : (o = Mn(
        g.type,
        g.key,
        g.props,
        null,
        v.mode,
        N
      ), De(o, g), o.return = v, o);
    }
    function y(v, o, g, N) {
      return o === null || o.tag !== 4 || o.stateNode.containerInfo !== g.containerInfo || o.stateNode.implementation !== g.implementation ? (o = jc(g, v.mode, N), o.return = v, o) : (o = u(o, g.children || []), o.return = v, o);
    }
    function b(v, o, g, N, q) {
      return o === null || o.tag !== 7 ? (o = ua(
        g,
        v.mode,
        N,
        q
      ), o.return = v, o) : (o = u(o, g), o.return = v, o);
    }
    function E(v, o, g) {
      if (typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint")
        return o = Ec(
          "" + o,
          v.mode,
          g
        ), o.return = v, o;
      if (typeof o == "object" && o !== null) {
        switch (o.$$typeof) {
          case nt:
            return g = Mn(
              o.type,
              o.key,
              o.props,
              null,
              v.mode,
              g
            ), De(g, o), g.return = v, g;
          case Dl:
            return o = jc(
              o,
              v.mode,
              g
            ), o.return = v, o;
          case B:
            return o = ra(o), E(v, o, g);
        }
        if (Sl(o) || k(o))
          return o = ua(
            o,
            v.mode,
            g,
            null
          ), o.return = v, o;
        if (typeof o.then == "function")
          return E(v, Zn(o), g);
        if (o.$$typeof === X)
          return E(
            v,
            Gn(v, o),
            g
          );
        Vn(v, o);
      }
      return null;
    }
    function m(v, o, g, N) {
      var q = o !== null ? o.key : null;
      if (typeof g == "string" && g !== "" || typeof g == "number" || typeof g == "bigint")
        return q !== null ? null : f(v, o, "" + g, N);
      if (typeof g == "object" && g !== null) {
        switch (g.$$typeof) {
          case nt:
            return g.key === q ? s(v, o, g, N) : null;
          case Dl:
            return g.key === q ? y(v, o, g, N) : null;
          case B:
            return g = ra(g), m(v, o, g, N);
        }
        if (Sl(g) || k(g))
          return q !== null ? null : b(v, o, g, N, null);
        if (typeof g.then == "function")
          return m(
            v,
            o,
            Zn(g),
            N
          );
        if (g.$$typeof === X)
          return m(
            v,
            o,
            Gn(v, g),
            N
          );
        Vn(v, g);
      }
      return null;
    }
    function S(v, o, g, N, q) {
      if (typeof N == "string" && N !== "" || typeof N == "number" || typeof N == "bigint")
        return v = v.get(g) || null, f(o, v, "" + N, q);
      if (typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case nt:
            return v = v.get(
              N.key === null ? g : N.key
            ) || null, s(o, v, N, q);
          case Dl:
            return v = v.get(
              N.key === null ? g : N.key
            ) || null, y(o, v, N, q);
          case B:
            return N = ra(N), S(
              v,
              o,
              g,
              N,
              q
            );
        }
        if (Sl(N) || k(N))
          return v = v.get(g) || null, b(o, v, N, q, null);
        if (typeof N.then == "function")
          return S(
            v,
            o,
            g,
            Zn(N),
            q
          );
        if (N.$$typeof === X)
          return S(
            v,
            o,
            g,
            Gn(o, N),
            q
          );
        Vn(o, N);
      }
      return null;
    }
    function U(v, o, g, N) {
      for (var q = null, ol = null, $ = o, I = o = 0, Vl = null; $ !== null && I < g.length; I++) {
        $.index > I ? (Vl = $, $ = null) : Vl = $.sibling;
        var dl = m(
          v,
          $,
          g[I],
          N
        );
        if (dl === null) {
          $ === null && ($ = Vl);
          break;
        }
        l && $ && dl.alternate === null && t(v, $), o = n(dl, o, I), ol === null ? q = dl : ol.sibling = dl, ol = dl, $ = Vl;
      }
      if (I === g.length)
        return e(v, $), nl && de(v, I), q;
      if ($ === null) {
        for (; I < g.length; I++)
          $ = E(v, g[I], N), $ !== null && (o = n(
            $,
            o,
            I
          ), ol === null ? q = $ : ol.sibling = $, ol = $);
        return nl && de(v, I), q;
      }
      for ($ = a($); I < g.length; I++)
        Vl = S(
          $,
          v,
          I,
          g[I],
          N
        ), Vl !== null && (l && (dl = Vl.alternate, dl !== null && $.delete(dl.key === null ? I : dl.key)), o = n(
          Vl,
          o,
          I
        ), ol === null ? q = Vl : ol.sibling = Vl, ol = Vl);
      return l && $.forEach(function(We) {
        return t(v, We);
      }), nl && de(v, I), q;
    }
    function G(v, o, g, N) {
      if (g == null) throw Error(r(151));
      for (var q = null, ol = null, $ = o, I = o = 0, Vl = null, dl = g.next(); $ !== null && !dl.done; I++, dl = g.next()) {
        $.index > I ? (Vl = $, $ = null) : Vl = $.sibling;
        var We = m(v, $, dl.value, N);
        if (We === null) {
          $ === null && ($ = Vl);
          break;
        }
        l && $ && We.alternate === null && t(v, $), o = n(We, o, I), ol === null ? q = We : ol.sibling = We, ol = We, $ = Vl;
      }
      if (dl.done)
        return e(v, $), nl && de(v, I), q;
      if ($ === null) {
        for (; !dl.done; I++, dl = g.next())
          dl = E(v, dl.value, N), dl !== null && (o = n(dl, o, I), ol === null ? q = dl : ol.sibling = dl, ol = dl);
        return nl && de(v, I), q;
      }
      for ($ = a($); !dl.done; I++, dl = g.next())
        dl = S($, v, I, dl.value, N), dl !== null && (l && (Vl = dl.alternate, Vl !== null && $.delete(
          Vl.key === null ? I : Vl.key
        )), o = n(dl, o, I), ol === null ? q = dl : ol.sibling = dl, ol = dl);
      return l && $.forEach(function(sy) {
        return t(v, sy);
      }), nl && de(v, I), q;
    }
    function ul(v, o, g, N) {
      if (typeof g == "object" && g !== null && g.type === Kl && g.key === null && g.props.ref === void 0 && (g = g.props.children), typeof g == "object" && g !== null) {
        switch (g.$$typeof) {
          case nt:
            l: {
              for (var q = g.key; o !== null; ) {
                if (o.key === q) {
                  if (q = g.type, q === Kl) {
                    if (o.tag === 7) {
                      e(
                        v,
                        o.sibling
                      ), N = u(
                        o,
                        g.props.children
                      ), De(N, g), N.return = v, v = N;
                      break l;
                    }
                  } else if (o.elementType === q || typeof q == "object" && q !== null && q.$$typeof === B && ra(q) === o.type) {
                    e(
                      v,
                      o.sibling
                    ), N = u(o, g.props), De(N, g), N.return = v, v = N;
                    break l;
                  }
                  e(v, o);
                  break;
                } else t(v, o);
                o = o.sibling;
              }
              g.type === Kl ? (N = ua(
                g.props.children,
                v.mode,
                N,
                g.key
              ), De(N, g), N.return = v, v = N) : (N = Mn(
                g.type,
                g.key,
                g.props,
                null,
                v.mode,
                N
              ), De(N, g), N.return = v, v = N);
            }
            return i(v);
          case Dl:
            l: {
              for (q = g.key; o !== null; ) {
                if (o.key === q)
                  if (o.tag === 4 && o.stateNode.containerInfo === g.containerInfo && o.stateNode.implementation === g.implementation) {
                    e(
                      v,
                      o.sibling
                    ), N = u(o, g.children || []), N.return = v, v = N;
                    break l;
                  } else {
                    e(v, o);
                    break;
                  }
                else t(v, o);
                o = o.sibling;
              }
              N = jc(g, v.mode, N), N.return = v, v = N;
            }
            return i(v);
          case B:
            return g = ra(g), ul(
              v,
              o,
              g,
              N
            );
        }
        if (Sl(g))
          return U(
            v,
            o,
            g,
            N
          );
        if (k(g)) {
          if (q = k(g), typeof q != "function") throw Error(r(150));
          return g = q.call(g), G(
            v,
            o,
            g,
            N
          );
        }
        if (typeof g.then == "function")
          return ul(
            v,
            o,
            Zn(g),
            N
          );
        if (g.$$typeof === X)
          return ul(
            v,
            o,
            Gn(v, g),
            N
          );
        Vn(v, g);
      }
      return typeof g == "string" && g !== "" || typeof g == "number" || typeof g == "bigint" ? (g = "" + g, o !== null && o.tag === 6 ? (e(v, o.sibling), N = u(o, g), N.return = v, v = N) : (e(v, o), N = Ec(g, v.mode, N), N.return = v, v = N), i(v)) : e(v, o);
    }
    return function(v, o, g, N) {
      try {
        Mu = 0;
        var q = ul(
          v,
          o,
          g,
          N
        );
        return Qa = null, q;
      } catch ($) {
        if ($ === Xa || $ === Qn) throw $;
        var ol = mt(29, $, null, v.mode);
        return ol.lanes = N, ol.return = v, ol;
      }
    };
  }
  var ma = ko(!0), Io = ko(!1), Ue = !1;
  function Mc(l) {
    l.updateQueue = {
      baseState: l.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Rc(l, t) {
    l = l.updateQueue, t.updateQueue === l && (t.updateQueue = {
      baseState: l.baseState,
      firstBaseUpdate: l.firstBaseUpdate,
      lastBaseUpdate: l.lastBaseUpdate,
      shared: l.shared,
      callbacks: null
    });
  }
  function Me(l) {
    return { lane: l, tag: 0, payload: null, callback: null, next: null };
  }
  function Re(l, t, e) {
    var a = l.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (bl & 2) !== 0) {
      var u = a.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), a.pending = t, t = Un(l), Ho(l, null, e), t;
    }
    return Dn(l, a, t, e), Un(l);
  }
  function Ru(l, t, e) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (e & 4194048) !== 0)) {
      var a = t.lanes;
      a &= l.pendingLanes, e |= a, t.lanes = e, Bs(l, e);
    }
  }
  function Hc(l, t) {
    var e = l.updateQueue, a = l.alternate;
    if (a !== null && (a = a.updateQueue, e === a)) {
      var u = null, n = null;
      if (e = e.firstBaseUpdate, e !== null) {
        do {
          var i = {
            lane: e.lane,
            tag: e.tag,
            payload: e.payload,
            callback: null,
            next: null
          };
          n === null ? u = n = i : n = n.next = i, e = e.next;
        } while (e !== null);
        n === null ? u = n = t : n = n.next = t;
      } else u = n = t;
      e = {
        baseState: a.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: n,
        shared: a.shared,
        callbacks: a.callbacks
      }, l.updateQueue = e;
      return;
    }
    l = e.lastBaseUpdate, l === null ? e.firstBaseUpdate = t : l.next = t, e.lastBaseUpdate = t;
  }
  var qc = !1;
  function Hu() {
    if (qc) {
      var l = Ga;
      if (l !== null) throw l;
    }
  }
  function qu(l, t, e, a) {
    qc = !1;
    var u = l.updateQueue;
    Ue = !1;
    var n = u.firstBaseUpdate, i = u.lastBaseUpdate, f = u.shared.pending;
    if (f !== null) {
      u.shared.pending = null;
      var s = f, y = s.next;
      s.next = null, i === null ? n = y : i.next = y, i = s;
      var b = l.alternate;
      b !== null && (b = b.updateQueue, f = b.lastBaseUpdate, f !== i && (f === null ? b.firstBaseUpdate = y : f.next = y, b.lastBaseUpdate = s));
    }
    if (n !== null) {
      var E = u.baseState;
      i = 0, b = y = s = null, f = n;
      do {
        var m = f.lane & -536870913, S = m !== f.lane;
        if (S ? (sl & m) === m : (a & m) === m) {
          m !== 0 && m === sa && (qc = !0), b !== null && (b = b.next = {
            lane: 0,
            tag: f.tag,
            payload: f.payload,
            callback: null,
            next: null
          });
          l: {
            var U = l, G = f;
            m = t;
            var ul = e;
            switch (G.tag) {
              case 1:
                if (U = G.payload, typeof U == "function") {
                  E = U.call(ul, E, m);
                  break l;
                }
                E = U;
                break l;
              case 3:
                U.flags = U.flags & -65537 | 128;
              case 0:
                if (U = G.payload, m = typeof U == "function" ? U.call(ul, E, m) : U, m == null) break l;
                E = M({}, E, m);
                break l;
              case 2:
                Ue = !0;
            }
          }
          m = f.callback, m !== null && (l.flags |= 64, S && (l.flags |= 8192), S = u.callbacks, S === null ? u.callbacks = [m] : S.push(m));
        } else
          S = {
            lane: m,
            tag: f.tag,
            payload: f.payload,
            callback: f.callback,
            next: null
          }, b === null ? (y = b = S, s = E) : b = b.next = S, i |= m;
        if (f = f.next, f === null) {
          if (f = u.shared.pending, f === null)
            break;
          S = f, f = S.next, S.next = null, u.lastBaseUpdate = S, u.shared.pending = null;
        }
      } while (!0);
      b === null && (s = E), u.baseState = s, u.firstBaseUpdate = y, u.lastBaseUpdate = b, n === null && (u.shared.lanes = 0), Qe |= i, l.lanes = i, l.memoizedState = E;
    }
  }
  function Po(l, t) {
    if (typeof l != "function")
      throw Error(r(191, l));
    l.call(t);
  }
  function lr(l, t) {
    var e = l.callbacks;
    if (e !== null)
      for (l.callbacks = null, l = 0; l < e.length; l++)
        Po(e[l], t);
  }
  var He = Kt(null), Ln = Kt(0);
  function tr(l, t) {
    l = be, Al(Ln, l), Al(He, t), be = l | t.baseLanes;
  }
  function Yc() {
    Al(Ln, be), Al(He, He.current);
  }
  function Bc() {
    be = Ln.current, kl(He), kl(Ln);
  }
  var lt = Kt(null), it = null;
  function qe(l) {
    var t = l.alternate;
    Al(tt, tt.current & 1), Al(lt, l), it === null && (t === null || He.current !== null || t.memoizedState !== null) && (it = l);
  }
  function Gc(l) {
    Al(tt, tt.current), Al(lt, l), it === null && (it = l);
  }
  function er(l) {
    l.tag === 22 ? (Al(tt, tt.current), Al(lt, l), it === null && (it = l)) : Ye();
  }
  function Ye() {
    Al(tt, tt.current), Al(lt, lt.current);
  }
  function jt(l) {
    kl(lt), it === l && (it = null), kl(tt);
  }
  var tt = Kt(0);
  function Yu(l, t) {
    Al(lt, lt.current), Al(tt, t);
  }
  function Xc(l) {
    kl(tt), kl(lt), it === l && (it = null);
  }
  function Kn(l) {
    for (var t = l; t !== null; ) {
      if (t.tag === 13) {
        var e = t.memoizedState;
        if (e !== null && (e = e.dehydrated, e === null || ss(e) || os(e)))
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === l) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === l) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var ve = 0, al = null, _l = null, wl = null, Jn = !1, wa = !1, ha = !1, $n = 0, Bu = 0, Za = null, pv = 0;
  function ql() {
    throw Error(r(321));
  }
  function Qc(l, t) {
    if (t === null) return !1;
    for (var e = 0; e < t.length && e < l.length; e++)
      if (!Et(l[e], t[e])) return !1;
    return !0;
  }
  function wc(l, t, e, a, u, n) {
    return ve = n, al = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, J.H = l === null || l.memoizedState === null ? Gr : Xr, ha = !1, n = e(a, u), ha = !1, wa && (n = ur(
      t,
      e,
      a,
      u
    )), ar(l), n;
  }
  function ar(l) {
    J.H = ti;
    var t = _l !== null && _l.next !== null;
    if (ve = 0, wl = _l = al = null, Jn = !1, Bu = 0, Za = null, t) throw Error(r(300));
    l === null || Zl || (l = l.dependencies, l !== null && Bn(l) && (Zl = !0));
  }
  function ur(l, t, e, a) {
    al = l;
    var u = 0;
    do {
      if (wa && (Za = null), Bu = 0, wa = !1, 25 <= u) throw Error(r(301));
      if (u += 1, wl = _l = null, l.updateQueue != null) {
        var n = l.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      J.H = Bv, n = t(e, a);
    } while (wa);
    return n;
  }
  function Dv() {
    var l = J.H, t = l.useState()[0];
    return t = typeof t.then == "function" ? Gu(t) : t, l = l.useState()[0], (_l !== null ? _l.memoizedState : null) !== l && (al.flags |= 1024), t;
  }
  function Zc() {
    var l = $n !== 0;
    return $n = 0, l;
  }
  function Vc(l, t, e) {
    t.updateQueue = l.updateQueue, t.flags &= -2053, l.lanes &= ~e;
  }
  function Lc(l) {
    if (Jn) {
      for (l = l.memoizedState; l !== null; ) {
        var t = l.queue;
        t !== null && (t.pending = null), l = l.next;
      }
      Jn = !1;
    }
    ve = 0, wl = _l = al = null, wa = !1, Bu = $n = 0, Za = null;
  }
  function ft() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return wl === null ? al.memoizedState = wl = l : wl = wl.next = l, wl;
  }
  function Gl() {
    if (_l === null) {
      var l = al.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = _l.next;
    var t = wl === null ? al.memoizedState : wl.next;
    if (t !== null)
      wl = t, _l = l;
    else {
      if (l === null)
        throw al.alternate === null ? Error(r(467)) : Error(r(310));
      _l = l, l = {
        memoizedState: _l.memoizedState,
        baseState: _l.baseState,
        baseQueue: _l.baseQueue,
        queue: _l.queue,
        next: null
      }, wl === null ? al.memoizedState = wl = l : wl = wl.next = l;
    }
    return wl;
  }
  function Fn() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Gu(l) {
    var t = Bu;
    return Bu += 1, Za === null && (Za = []), l = $o(Za, l, t), t = al, (wl === null ? t.memoizedState : wl.next) === null && (t = t.alternate, J.H = t === null || t.memoizedState === null ? Gr : Xr), l;
  }
  function Wn(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return Gu(l);
      if (l.$$typeof === x) return;
      if (l.$$typeof === X) return Pl(l);
    }
    throw Error(r(438, String(l)));
  }
  function Kc(l) {
    var t = null, e = al.updateQueue;
    if (e !== null && (t = e.memoCache), t == null) {
      var a = al.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), e === null && (e = Fn(), al.updateQueue = e), e.memoCache = t, e = t.data[t.index], e === void 0)
      for (e = t.data[t.index] = Array(l), a = 0; a < l; a++)
        e[a] = Gt;
    return t.index++, e;
  }
  function ye(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function kn(l) {
    var t = Gl();
    return Jc(t, _l, l);
  }
  function Jc(l, t, e) {
    var a = l.queue;
    if (a === null) throw Error(r(311));
    a.lastRenderedReducer = e;
    var u = l.baseQueue, n = a.pending;
    if (n !== null) {
      if (u !== null) {
        var i = u.next;
        u.next = n.next, n.next = i;
      }
      t.baseQueue = u = n, a.pending = null;
    }
    if (n = l.baseState, u === null) l.memoizedState = n;
    else {
      t = u.next;
      var f = i = null, s = null, y = t, b = !1;
      do {
        var E = y.lane & -536870913;
        if (E !== y.lane ? (sl & E) === E : (ve & E) === E) {
          var m = y.revertLane;
          if (m === 0)
            s !== null && (s = s.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: y.action,
              hasEagerState: y.hasEagerState,
              eagerState: y.eagerState,
              next: null
            }), E === sa && (b = !0);
          else if ((ve & m) === m) {
            y = y.next, m === sa && (b = !0);
            continue;
          } else
            E = {
              lane: 0,
              revertLane: y.revertLane,
              gesture: null,
              action: y.action,
              hasEagerState: y.hasEagerState,
              eagerState: y.eagerState,
              next: null
            }, s === null ? (f = s = E, i = n) : s = s.next = E, al.lanes |= m, Qe |= m;
          E = y.action, ha && e(n, E), n = y.hasEagerState ? y.eagerState : e(n, E);
        } else
          m = {
            lane: E,
            revertLane: y.revertLane,
            gesture: y.gesture,
            action: y.action,
            hasEagerState: y.hasEagerState,
            eagerState: y.eagerState,
            next: null
          }, s === null ? (f = s = m, i = n) : s = s.next = m, al.lanes |= E, Qe |= E;
        y = y.next;
      } while (y !== null && y !== t);
      if (s === null ? i = n : s.next = f, !Et(n, l.memoizedState) && (Zl = !0, b && (e = Ga, e !== null)))
        throw e;
      l.memoizedState = n, l.baseState = i, l.baseQueue = s, a.lastRenderedState = n;
    }
    return u === null && (a.lanes = 0), [l.memoizedState, a.dispatch];
  }
  function $c(l) {
    var t = Gl(), e = t.queue;
    if (e === null) throw Error(r(311));
    e.lastRenderedReducer = l;
    var a = e.dispatch, u = e.pending, n = t.memoizedState;
    if (u !== null) {
      e.pending = null;
      var i = u = u.next;
      do
        n = l(n, i.action), i = i.next;
      while (i !== u);
      Et(n, t.memoizedState) || (Zl = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), e.lastRenderedState = n;
    }
    return [n, a];
  }
  function nr(l, t, e) {
    var a = al, u = Gl(), n = nl;
    if (n) {
      if (e === void 0) throw Error(r(407));
      e = e();
    } else e = t();
    var i = !Et(
      (_l || u).memoizedState,
      e
    );
    if (i && (u.memoizedState = e, Zl = !0), u = u.queue, kc(fr.bind(null, a, u, l), [
      l
    ]), l = u.getSnapshot !== t || i || wl !== null && (wl.memoizedState.tag & 1) !== 0, Va(
      l ? 9 : 8,
      { destroy: void 0 },
      cr.bind(null, a, u, e, t),
      null
    ), l) {
      if (a.flags |= 2048, zl === null) throw Error(r(349));
      n || (ve & 127) !== 0 || ir(a, t, e);
    }
    return e;
  }
  function ir(l, t, e) {
    l.flags |= 16384, l = { getSnapshot: t, value: e }, t = al.updateQueue, t === null ? (t = Fn(), al.updateQueue = t, t.stores = [l]) : (e = t.stores, e === null ? t.stores = [l] : e.push(l));
  }
  function cr(l, t, e, a) {
    t.value = e, t.getSnapshot = a, sr(t) && or(l);
  }
  function fr(l, t, e) {
    return e(function() {
      sr(t) && or(l);
    });
  }
  function sr(l) {
    var t = l.getSnapshot;
    l = l.value;
    try {
      var e = t();
      return !Et(l, e);
    } catch {
      return !0;
    }
  }
  function or(l) {
    var t = aa(l, 2);
    t !== null && gt(t, l, 2);
  }
  function Fc(l) {
    var t = ft();
    if (typeof l == "function") {
      var e = l;
      if (l = e(), ha) {
        _e(!0);
        try {
          e();
        } finally {
          _e(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = l, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ye,
      lastRenderedState: l
    }, t;
  }
  function rr(l, t, e, a) {
    return l.baseState = e, Jc(
      l,
      _l,
      typeof a == "function" ? a : ye
    );
  }
  function Uv(l, t, e, a, u) {
    if (li(l)) throw Error(r(485));
    if (l = t.action, l !== null) {
      var n = {
        payload: u,
        action: l,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(i) {
          n.listeners.push(i);
        }
      };
      J.T !== null ? e(!0) : n.isTransition = !1, a(n), e = t.pending, e === null ? (n.next = t.pending = n, dr(t, n)) : (n.next = e.next, t.pending = e.next = n);
    }
  }
  function dr(l, t) {
    var e = t.action, a = t.payload, u = l.state;
    if (t.isTransition) {
      var n = J.T, i = {};
      i.types = n !== null ? n.types : null, J.T = i;
      try {
        var f = e(u, a), s = J.S;
        s !== null && s(i, f), mr(l, t, f);
      } catch (y) {
        Wc(l, t, y);
      } finally {
        n !== null && i.types !== null && (n.types = i.types), J.T = n;
      }
    } else
      try {
        n = e(u, a), mr(l, t, n);
      } catch (y) {
        Wc(l, t, y);
      }
  }
  function mr(l, t, e) {
    e !== null && typeof e == "object" && typeof e.then == "function" ? e.then(
      function(a) {
        hr(l, t, a);
      },
      function(a) {
        return Wc(l, t, a);
      }
    ) : hr(l, t, e);
  }
  function hr(l, t, e) {
    t.status = "fulfilled", t.value = e, vr(t), l.state = e, t = l.pending, t !== null && (e = t.next, e === t ? l.pending = null : (e = e.next, t.next = e, dr(l, e)));
  }
  function Wc(l, t, e) {
    var a = l.pending;
    if (l.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = e, vr(t), t = t.next;
      while (t !== a);
    }
    l.action = null;
  }
  function vr(l) {
    l = l.listeners;
    for (var t = 0; t < l.length; t++) (0, l[t])();
  }
  function yr(l, t) {
    return t;
  }
  function gr(l, t) {
    if (nl) {
      var e = zl.formState;
      if (e !== null) {
        l: {
          var a = al;
          if (nl) {
            if (Ol) {
              t: {
                for (var u = Ol, n = Ht; u.nodeType !== 8; ) {
                  if (!n) {
                    u = null;
                    break t;
                  }
                  if (u = Yt(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break t;
                  }
                }
                n = u.data, u = n === "F!" || n === "F" ? u : null;
              }
              if (u) {
                Ol = Yt(
                  u.nextSibling
                ), a = u.data === "F!";
                break l;
              }
            }
            Ce(a);
          }
          a = !1;
        }
        a && (t = e[0]);
      }
    }
    return e = ft(), e.memoizedState = e.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: yr,
      lastRenderedState: t
    }, e.queue = a, e = qr.bind(
      null,
      al,
      a
    ), a.dispatch = e, a = Fc(!1), n = ef.bind(
      null,
      al,
      !1,
      a.queue
    ), a = ft(), u = {
      state: t,
      dispatch: null,
      action: l,
      pending: null
    }, a.queue = u, e = Uv.bind(
      null,
      al,
      u,
      n,
      e
    ), u.dispatch = e, a.memoizedState = l, [t, e, !1];
  }
  function Sr(l) {
    var t = Gl();
    return br(t, _l, l);
  }
  function br(l, t, e) {
    if (t = Jc(
      l,
      t,
      yr
    )[0], l = kn(ye)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Gu(t);
      } catch (i) {
        throw i === Xa ? Qn : i;
      }
    else a = t;
    t = Gl();
    var u = t.queue, n = u.dispatch;
    return e !== t.memoizedState && (al.flags |= 2048, Va(
      9,
      { destroy: void 0 },
      Mv.bind(null, u, e),
      null
    )), [a, n, l];
  }
  function Mv(l, t) {
    l.action = t;
  }
  function Tr(l) {
    var t = Gl(), e = _l;
    if (e !== null)
      return br(t, e, l);
    Gl(), t = t.memoizedState, e = Gl();
    var a = e.queue.dispatch;
    return e.memoizedState = l, [t, a, !1];
  }
  function Va(l, t, e, a) {
    return l = { tag: l, create: e, deps: a, inst: t, next: null }, t = al.updateQueue, t === null && (t = Fn(), al.updateQueue = t), e = t.lastEffect, e === null ? t.lastEffect = l.next = l : (a = e.next, e.next = l, l.next = a, t.lastEffect = l), l;
  }
  function Nr() {
    return Gl().memoizedState;
  }
  function In(l, t, e, a) {
    var u = ft();
    al.flags |= l, u.memoizedState = Va(
      1 | t,
      { destroy: void 0 },
      e,
      a === void 0 ? null : a
    );
  }
  function Pn(l, t, e, a) {
    var u = Gl();
    a = a === void 0 ? null : a;
    var n = u.memoizedState.inst;
    _l !== null && a !== null && Qc(a, _l.memoizedState.deps) ? u.memoizedState = Va(t, n, e, a) : (al.flags |= l, u.memoizedState = Va(
      1 | t,
      n,
      e,
      a
    ));
  }
  function Er(l, t) {
    In(8390656, 8, l, t);
  }
  function kc(l, t) {
    Pn(2048, 8, l, t);
  }
  function Rv(l) {
    al.flags |= 4;
    var t = al.updateQueue;
    if (t === null)
      t = Fn(), al.updateQueue = t, t.events = [l];
    else {
      var e = t.events;
      e === null ? t.events = [l] : e.push(l);
    }
  }
  function jr(l) {
    var t = Gl().memoizedState;
    return Rv({ ref: t, nextImpl: l }), function() {
      if ((bl & 2) !== 0) throw Error(r(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function _r(l, t) {
    return Pn(4, 2, l, t);
  }
  function xr(l, t) {
    return Pn(4, 4, l, t);
  }
  function zr(l, t) {
    if (typeof t == "function") {
      l = l();
      var e = t(l);
      return function() {
        typeof e == "function" ? e() : t(null);
      };
    }
    if (t != null)
      return l = l(), t.current = l, function() {
        t.current = null;
      };
  }
  function Ar(l, t, e) {
    e = e != null ? e.concat([l]) : null, Pn(4, 4, zr.bind(null, t, l), e);
  }
  function Ic() {
  }
  function Or(l, t) {
    var e = Gl();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    return t !== null && Qc(t, a[1]) ? a[0] : (e.memoizedState = [l, t], l);
  }
  function Cr(l, t) {
    var e = Gl();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    if (t !== null && Qc(t, a[1]))
      return a[0];
    if (a = l(), ha) {
      _e(!0);
      try {
        l();
      } finally {
        _e(!1);
      }
    }
    return e.memoizedState = [a, t], a;
  }
  function Pc(l, t, e) {
    return e === void 0 || (ve & 1073741824) !== 0 && (sl & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = e, l = Gd(), al.lanes |= l, Qe |= l, e);
  }
  function pr(l, t, e, a) {
    return Et(e, t) ? e : He.current !== null ? (l = Pc(l, e, a), Et(l, t) || (Zl = !0), l) : (ve & 106) === 0 || (ve & 1073741824) !== 0 && (sl & 261930) === 0 ? (Zl = !0, l.memoizedState = e) : (l = Gd(), al.lanes |= l, Qe |= l, t);
  }
  function Dr(l, t, e, a, u) {
    var n = tl.p;
    tl.p = n !== 0 && 8 > n ? n : 8;
    var i = J.T, f = {};
    f.types = i !== null ? i.types : null, J.T = f, ef(l, !1, t, e);
    try {
      var s = u(), y = J.S;
      if (y !== null && y(f, s), s !== null && typeof s == "object" && typeof s.then == "function") {
        var b = Cv(
          s,
          a
        );
        Xu(
          l,
          t,
          b,
          At(l)
        );
      } else
        Xu(
          l,
          t,
          a,
          At(l)
        );
    } catch (E) {
      Xu(
        l,
        t,
        { then: function() {
        }, status: "rejected", reason: E },
        At()
      );
    } finally {
      tl.p = n, i !== null && f.types !== null && (i.types = f.types), J.T = i;
    }
  }
  function Hv() {
  }
  function lf(l, t, e, a) {
    if (l.tag !== 5) throw Error(r(476));
    var u = Ur(l).queue;
    Dr(
      l,
      u,
      t,
      ne,
      e === null ? Hv : function() {
        return Mr(l), e(a);
      }
    );
  }
  function Ur(l) {
    var t = l.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: ne,
      baseState: ne,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ye,
        lastRenderedState: ne
      },
      next: null
    };
    var e = {};
    return t.next = {
      memoizedState: e,
      baseState: e,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ye,
        lastRenderedState: e
      },
      next: null
    }, l.memoizedState = t, l = l.alternate, l !== null && (l.memoizedState = t), t;
  }
  function Mr(l) {
    var t = Ur(l);
    t.next === null && (t = l.alternate.memoizedState), Xu(
      l,
      t.next.queue,
      {},
      At()
    );
  }
  function tf() {
    return Pl(su);
  }
  function Rr() {
    return Gl().memoizedState;
  }
  function Hr() {
    return Gl().memoizedState;
  }
  function qv(l) {
    for (var t = l.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var e = At();
          l = Me(e);
          var a = Re(t, l, e);
          a !== null && (gt(a, t, e), Ru(a, t, e)), t = { cache: Cc() }, l.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Yv(l, t, e) {
    var a = At();
    e = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, li(l) ? Yr(t, e) : (e = Tc(l, t, e, a), e !== null && (gt(e, l, a), Br(e, t, a)));
  }
  function qr(l, t, e) {
    var a = At();
    Xu(l, t, e, a);
  }
  function Xu(l, t, e, a) {
    var u = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (li(l)) Yr(t, u);
    else {
      var n = l.alternate;
      if (l.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var i = t.lastRenderedState, f = n(i, e);
          if (u.hasEagerState = !0, u.eagerState = f, Et(f, i))
            return Dn(l, t, u, 0), zl === null && pn(), !1;
        } catch {
        }
      if (e = Tc(l, t, u, a), e !== null)
        return gt(e, l, a), Br(e, t, a), !0;
    }
    return !1;
  }
  function ef(l, t, e, a) {
    if (a = {
      lane: 2,
      revertLane: Jf(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, li(l)) {
      if (t) throw Error(r(479));
    } else
      t = Tc(
        l,
        e,
        a,
        2
      ), t !== null && gt(t, l, 2);
  }
  function li(l) {
    var t = l.alternate;
    return l === al || t !== null && t === al;
  }
  function Yr(l, t) {
    wa = Jn = !0;
    var e = l.pending;
    e === null ? t.next = t : (t.next = e.next, e.next = t), l.pending = t;
  }
  function Br(l, t, e) {
    if ((e & 4194048) !== 0) {
      var a = t.lanes;
      a &= l.pendingLanes, e |= a, t.lanes = e, Bs(l, e);
    }
  }
  var ti = {
    readContext: Pl,
    use: Wn,
    useCallback: ql,
    useContext: ql,
    useEffect: ql,
    useImperativeHandle: ql,
    useLayoutEffect: ql,
    useInsertionEffect: ql,
    useMemo: ql,
    useReducer: ql,
    useRef: ql,
    useState: ql,
    useDebugValue: ql,
    useDeferredValue: ql,
    useTransition: ql,
    useSyncExternalStore: ql,
    useId: ql,
    useHostTransitionStatus: ql,
    useFormState: ql,
    useActionState: ql,
    useOptimistic: ql,
    useMemoCache: ql,
    useCacheRefresh: ql,
    useEffectEvent: ql
  }, Gr = {
    readContext: Pl,
    use: Wn,
    useCallback: function(l, t) {
      return ft().memoizedState = [
        l,
        t === void 0 ? null : t
      ], l;
    },
    useContext: Pl,
    useEffect: Er,
    useImperativeHandle: function(l, t, e) {
      e = e != null ? e.concat([l]) : null, In(
        4194308,
        4,
        zr.bind(null, t, l),
        e
      );
    },
    useLayoutEffect: function(l, t) {
      return In(4194308, 4, l, t);
    },
    useInsertionEffect: function(l, t) {
      In(4, 2, l, t);
    },
    useMemo: function(l, t) {
      var e = ft();
      t = t === void 0 ? null : t;
      var a = l();
      if (ha) {
        _e(!0);
        try {
          l();
        } finally {
          _e(!1);
        }
      }
      return e.memoizedState = [a, t], a;
    },
    useReducer: function(l, t, e) {
      var a = ft();
      if (e !== void 0) {
        var u = e(t);
        if (ha) {
          _e(!0);
          try {
            e(t);
          } finally {
            _e(!1);
          }
        }
      } else u = t;
      return a.memoizedState = a.baseState = u, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: l,
        lastRenderedState: u
      }, a.queue = l, l = l.dispatch = Yv.bind(
        null,
        al,
        l
      ), [a.memoizedState, l];
    },
    useRef: function(l) {
      var t = ft();
      return l = { current: l }, t.memoizedState = l;
    },
    useState: function(l) {
      l = Fc(l);
      var t = l.queue, e = qr.bind(null, al, t);
      return t.dispatch = e, [l.memoizedState, e];
    },
    useDebugValue: Ic,
    useDeferredValue: function(l, t) {
      var e = ft();
      return Pc(e, l, t);
    },
    useTransition: function() {
      var l = Fc(!1);
      return l = Dr.bind(
        null,
        al,
        l.queue,
        !0,
        !1
      ), ft().memoizedState = l, [!1, l];
    },
    useSyncExternalStore: function(l, t, e) {
      var a = al, u = ft();
      if (nl) {
        if (e === void 0)
          throw Error(r(407));
        e = e();
      } else {
        if (e = t(), zl === null)
          throw Error(r(349));
        (sl & 127) !== 0 || ir(a, t, e);
      }
      u.memoizedState = e;
      var n = { value: e, getSnapshot: t };
      return u.queue = n, Er(fr.bind(null, a, n, l), [
        l
      ]), a.flags |= 2048, Va(
        9,
        { destroy: void 0 },
        cr.bind(
          null,
          a,
          n,
          e,
          t
        ),
        null
      ), e;
    },
    useId: function() {
      var l = ft(), t = zl.identifierPrefix;
      if (nl) {
        var e = Wt, a = Ft;
        e = (a & ~(1 << 32 - Tt(a) - 1)).toString(32) + e, t = "_" + t + "R_" + e, e = $n++, 0 < e && (t += "H" + e.toString(32)), t += "_";
      } else
        e = pv++, t = "_" + t + "r_" + e.toString(32) + "_";
      return l.memoizedState = t;
    },
    useHostTransitionStatus: tf,
    useFormState: gr,
    useActionState: gr,
    useOptimistic: function(l) {
      var t = ft();
      t.memoizedState = t.baseState = l;
      var e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = e, t = ef.bind(
        null,
        al,
        !0,
        e
      ), e.dispatch = t, [l, t];
    },
    useMemoCache: Kc,
    useCacheRefresh: function() {
      return ft().memoizedState = qv.bind(
        null,
        al
      );
    },
    useEffectEvent: function(l) {
      var t = ft(), e = { impl: l };
      return t.memoizedState = e, function() {
        if ((bl & 2) !== 0)
          throw Error(r(440));
        return e.impl.apply(void 0, arguments);
      };
    }
  }, Xr = {
    readContext: Pl,
    use: Wn,
    useCallback: Or,
    useContext: Pl,
    useEffect: kc,
    useImperativeHandle: Ar,
    useInsertionEffect: _r,
    useLayoutEffect: xr,
    useMemo: Cr,
    useReducer: kn,
    useRef: Nr,
    useState: function() {
      return kn(ye);
    },
    useDebugValue: Ic,
    useDeferredValue: function(l, t) {
      var e = Gl();
      return pr(
        e,
        _l.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = kn(ye)[0], t = Gl().memoizedState;
      return [
        typeof l == "boolean" ? l : Gu(l),
        t
      ];
    },
    useSyncExternalStore: nr,
    useId: Rr,
    useHostTransitionStatus: tf,
    useFormState: Sr,
    useActionState: Sr,
    useOptimistic: function(l, t) {
      var e = Gl();
      return rr(e, _l, l, t);
    },
    useMemoCache: Kc,
    useCacheRefresh: Hr,
    useEffectEvent: jr
  }, Bv = {
    readContext: Pl,
    use: Wn,
    useCallback: Or,
    useContext: Pl,
    useEffect: kc,
    useImperativeHandle: Ar,
    useInsertionEffect: _r,
    useLayoutEffect: xr,
    useMemo: Cr,
    useReducer: $c,
    useRef: Nr,
    useState: function() {
      return $c(ye);
    },
    useDebugValue: Ic,
    useDeferredValue: function(l, t) {
      var e = Gl();
      return _l === null ? Pc(e, l, t) : pr(
        e,
        _l.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = $c(ye)[0], t = Gl().memoizedState;
      return [
        typeof l == "boolean" ? l : Gu(l),
        t
      ];
    },
    useSyncExternalStore: nr,
    useId: Rr,
    useHostTransitionStatus: tf,
    useFormState: Tr,
    useActionState: Tr,
    useOptimistic: function(l, t) {
      var e = Gl();
      return _l !== null ? rr(e, _l, l, t) : (e.baseState = l, [l, e.queue.dispatch]);
    },
    useMemoCache: Kc,
    useCacheRefresh: Hr,
    useEffectEvent: jr
  };
  function af(l, t, e, a) {
    t = l.memoizedState, e = e(a, t), e = e == null ? t : M({}, t, e), l.memoizedState = e, l.lanes === 0 && (l.updateQueue.baseState = e);
  }
  var uf = {
    enqueueSetState: function(l, t, e) {
      l = l._reactInternals;
      var a = At(), u = Me(a);
      u.payload = t, e != null && (u.callback = e), t = Re(l, u, a), t !== null && (gt(t, l, a), Ru(t, l, a));
    },
    enqueueReplaceState: function(l, t, e) {
      l = l._reactInternals;
      var a = At(), u = Me(a);
      u.tag = 1, u.payload = t, e != null && (u.callback = e), t = Re(l, u, a), t !== null && (gt(t, l, a), Ru(t, l, a));
    },
    enqueueForceUpdate: function(l, t) {
      l = l._reactInternals;
      var e = At(), a = Me(e);
      a.tag = 2, t != null && (a.callback = t), t = Re(l, a, e), t !== null && (gt(t, l, e), Ru(t, l, e));
    }
  };
  function Qr(l, t, e, a, u, n, i) {
    return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(a, n, i) : t.prototype && t.prototype.isPureReactComponent ? !zu(e, a) || !zu(u, n) : !0;
  }
  function wr(l, t, e, a) {
    l = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(e, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(e, a), t.state !== l && uf.enqueueReplaceState(t, t.state, null);
  }
  function va(l, t) {
    var e = t;
    if ("ref" in t) {
      e = {};
      for (var a in t)
        a !== "ref" && (e[a] = t[a]);
    }
    if (l = l.defaultProps) {
      e === t && (e = M({}, e));
      for (var u in l)
        e[u] === void 0 && (e[u] = l[u]);
    }
    return e;
  }
  function Zr(l) {
    Cn(l);
  }
  function Vr(l) {
    console.error(l);
  }
  function Lr(l) {
    Cn(l);
  }
  function ei(l, t) {
    try {
      var e = l.onUncaughtError;
      e(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Kr(l, t, e) {
    try {
      var a = l.onCaughtError;
      a(e.value, {
        componentStack: e.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function nf(l, t, e) {
    return e = Me(e), e.tag = 3, e.payload = { element: null }, e.callback = function() {
      ei(l, t);
    }, e;
  }
  function Jr(l) {
    return l = Me(l), l.tag = 3, l;
  }
  function $r(l, t, e, a) {
    var u = e.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var n = a.value;
      l.payload = function() {
        return u(n);
      }, l.callback = function() {
        Kr(t, e, a);
      };
    }
    var i = e.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (l.callback = function() {
      Kr(t, e, a), typeof u != "function" && (we === null ? we = /* @__PURE__ */ new Set([this]) : we.add(this));
      var f = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: f !== null ? f : ""
      });
    });
  }
  function Gv(l, t, e, a, u) {
    if (e.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = e.alternate, t !== null && ca(
        t,
        e,
        u,
        !0
      ), e = lt.current, e !== null) {
        switch (e.tag) {
          case 31:
          case 13:
          case 19:
            return it === null ? ji() : e.alternate === null && Yl === 0 && (Yl = 3), e.flags &= -257, e.flags |= 65536, e.lanes = u, a === wn ? e.flags |= 16384 : (t = e.updateQueue, t === null ? e.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), Vf(l, a, u)), !1;
          case 22:
            return e.flags |= 65536, a === wn ? e.flags |= 16384 : (t = e.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, e.updateQueue = t) : (e = t.retryQueue, e === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : e.add(a)), Vf(l, a, u)), !1;
        }
        throw Error(r(435, e.tag));
      }
      return Vf(l, a, u), ji(), !1;
    }
    if (nl)
      return t = lt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, a !== xc && (l = Error(r(422), { cause: a }), Cu(Ut(l, e)))) : (a !== xc && (t = Error(r(423), {
        cause: a
      }), Cu(
        Ut(t, e)
      )), l = l.current.alternate, l.flags |= 65536, u &= -u, l.lanes |= u, a = Ut(a, e), u = nf(
        l.stateNode,
        a,
        u
      ), Hc(l, u), Yl !== 4 && (Yl = 2)), !1;
    var n = Error(r(520), { cause: a });
    if (n = Ut(n, e), $u === null ? $u = [n] : $u.push(n), Yl !== 4 && (Yl = 2), t === null) return !0;
    a = Ut(a, e), e = t;
    do {
      switch (e.tag) {
        case 3:
          return e.flags |= 65536, l = u & -u, e.lanes |= l, l = nf(e.stateNode, a, l), Hc(e, l), !1;
        case 1:
          if (t = e.type, n = e.stateNode, (e.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (we === null || !we.has(n))))
            return e.flags |= 65536, u &= -u, e.lanes |= u, u = Jr(u), $r(
              u,
              l,
              e,
              a
            ), Hc(e, u), !1;
          break;
        case 22:
          if (e.memoizedState !== null)
            return e.flags |= 65536, !1;
      }
      e = e.return;
    } while (e !== null);
    return !1;
  }
  var cf = Error(r(461)), Zl = !1;
  function Ll(l, t, e, a) {
    t.child = l === null ? Io(t, null, e, a) : ma(
      t,
      l.child,
      e,
      a
    );
  }
  function Fr(l, t, e, a, u) {
    e = e.render;
    var n = t.ref;
    if ("ref" in a) {
      var i = {};
      for (var f in a)
        f !== "ref" && (i[f] = a[f]);
    } else i = a;
    return fa(t), a = wc(
      l,
      t,
      e,
      i,
      n,
      u
    ), f = Zc(), l !== null && !Zl ? (Vc(l, t, u), ge(l, t, u)) : (nl && f && Hn(t), t.flags |= 1, Ll(l, t, a, u), t.child);
  }
  function Wr(l, t, e, a, u) {
    if (l === null) {
      var n = e.type;
      return typeof n == "function" && !Nc(n) && n.defaultProps === void 0 && e.compare === null ? (t.tag = 15, t.type = n, kr(
        l,
        t,
        n,
        a,
        u
      )) : (l = Mn(
        e.type,
        null,
        a,
        t,
        t.mode,
        u
      ), l.ref = t.ref, l.return = t, t.child = l);
    }
    if (n = l.child, !vf(l, u)) {
      var i = n.memoizedProps;
      if (e = e.compare, e = e !== null ? e : zu, e(i, a) && l.ref === t.ref)
        return ge(l, t, u);
    }
    return t.flags |= 1, l = re(n, a), l.ref = t.ref, l.return = t, t.child = l;
  }
  function kr(l, t, e, a, u) {
    if (l !== null) {
      var n = l.memoizedProps;
      if (zu(n, a) && l.ref === t.ref)
        if (Zl = !1, t.pendingProps = a = n, vf(l, u))
          (l.flags & 131072) !== 0 && (Zl = !0);
        else
          return t.lanes = l.lanes, ge(l, t, u);
    }
    return ff(
      l,
      t,
      e,
      a,
      u
    );
  }
  function Ir(l, t, e, a) {
    var u = a.children, n = l !== null ? l.memoizedState : null;
    if (l === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (n = n !== null ? n.baseLanes | e : e, l !== null) {
          for (a = t.child = l.child, u = 0; a !== null; )
            u = u | a.lanes | a.childLanes, a = a.sibling;
          a = u & ~n;
        } else a = 0, t.child = null;
        return Pr(
          l,
          t,
          n,
          e,
          a
        );
      }
      if ((e & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, l !== null && Xn(
          t,
          n !== null ? n.cachePool : null
        ), n !== null ? tr(t, n) : Yc(), er(t);
      else
        return a = t.lanes = 536870912, Pr(
          l,
          t,
          n !== null ? n.baseLanes | e : e,
          e,
          a
        );
    } else
      n !== null ? (Xn(t, n.cachePool), tr(t, n), Ye(), t.memoizedState = null) : (l !== null && Xn(t, null), Yc(), Ye());
    return Ll(l, t, u, e), t.child;
  }
  function Qu(l, t) {
    return l !== null && l.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Pr(l, t, e, a, u) {
    var n = Dc();
    return n = n === null ? null : { parent: Ql._currentValue, pool: n }, t.memoizedState = {
      baseLanes: e,
      cachePool: n
    }, l !== null && Xn(t, null), Yc(), er(t), l !== null && ca(l, t, a, !0), t.childLanes = u, null;
  }
  function ai(l, t) {
    return t = ui(
      { mode: t.mode, children: t.children },
      l.mode
    ), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function ld(l, t, e) {
    return ma(t, l.child, null, e), l = ai(t, t.pendingProps), l.flags |= 2, jt(t), t.memoizedState = null, l;
  }
  function Xv(l, t, e) {
    var a = t.pendingProps, u = (t.flags & 128) !== 0;
    if (t.flags &= -129, l === null) {
      if (nl) {
        if (a.mode === "hidden")
          return l = ai(t, a), t.lanes = 536870912, l.memoizedState = { baseLanes: 0, cachePool: null }, Qu(null, l);
        if (Gc(t), (l = Ol) ? (l = zm(
          l,
          Ht
        ), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: Ae !== null ? { id: Ft, overflow: Wt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Yo(l), e.return = t, t.child = e, $l = t, Ol = null)) : l = null, l === null) throw Ce(t);
        return t.lanes = 536870912, null;
      }
      return ai(t, a);
    }
    var n = l.memoizedState;
    if (n !== null) {
      var i = n.dehydrated;
      if (Gc(t), u)
        if (t.flags & 256)
          t.flags &= -257, t = ld(
            l,
            t,
            e
          );
        else if (t.memoizedState !== null)
          t.child = l.child, t.flags |= 128, t = null;
        else throw Error(r(558));
      else if (Zl || ca(l, t, e, !1), u = (e & l.childLanes) !== 0, Zl || u) {
        if (He.current === null) {
          if (a = zl, a !== null && (i = Gs(a, e), i !== 0 && i !== n.retryLane))
            throw n.retryLane = i, aa(l, i), gt(a, l, i), cf;
          ji();
        }
        t = ld(
          l,
          t,
          e
        );
      } else
        l = n.treeContext, Ol = Yt(i.nextSibling), $l = t, nl = !0, Oe = null, Ht = !1, l !== null && Xo(t, l), t = ai(t, a), t.flags |= 134221824;
      return t;
    }
    return l = re(l.child, {
      mode: a.mode,
      children: a.children
    }), l.ref = t.ref, t.child = l, l.return = t, l;
  }
  function La(l, t) {
    var e = t.ref;
    if (e === null)
      l !== null && l.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof e != "function" && typeof e != "object")
        throw Error(r(284));
      (l === null || l.ref !== e) && (t.flags |= 4194816);
    }
  }
  function ff(l, t, e, a, u) {
    return fa(t), e = wc(
      l,
      t,
      e,
      a,
      void 0,
      u
    ), a = Zc(), l !== null && !Zl ? (Vc(l, t, u), ge(l, t, u)) : (nl && a && Hn(t), t.flags |= 1, Ll(l, t, e, u), t.child);
  }
  function td(l, t, e, a, u, n) {
    return fa(t), t.updateQueue = null, e = ur(
      t,
      a,
      e,
      u
    ), ar(l), a = Zc(), l !== null && !Zl ? (Vc(l, t, n), ge(l, t, n)) : (nl && a && Hn(t), t.flags |= 1, Ll(l, t, e, n), t.child);
  }
  function ed(l, t, e, a, u) {
    if (fa(t), t.stateNode === null) {
      var n = Ha, i = e.contextType;
      typeof i == "object" && i !== null && (n = Pl(i)), n = new e(a, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = uf, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = a, n.state = t.memoizedState, n.refs = {}, Mc(t), i = e.contextType, n.context = typeof i == "object" && i !== null ? Pl(i) : Ha, n.state = t.memoizedState, i = e.getDerivedStateFromProps, typeof i == "function" && (af(
        t,
        e,
        i,
        a
      ), n.state = t.memoizedState), typeof e.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (i = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), i !== n.state && uf.enqueueReplaceState(n, n.state, null), qu(t, a, n, u), Hu(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (l === null) {
      n = t.stateNode;
      var f = t.memoizedProps, s = va(e, f);
      n.props = s;
      var y = n.context, b = e.contextType;
      i = Ha, typeof b == "object" && b !== null && (i = Pl(b));
      var E = e.getDerivedStateFromProps;
      b = typeof E == "function" || typeof n.getSnapshotBeforeUpdate == "function", f = t.pendingProps !== f, b || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (f || y !== i) && wr(
        t,
        n,
        a,
        i
      ), Ue = !1;
      var m = t.memoizedState;
      n.state = m, qu(t, a, n, u), Hu(), y = t.memoizedState, f || m !== y || Ue ? (typeof E == "function" && (af(
        t,
        e,
        E,
        a
      ), y = t.memoizedState), (s = Ue || Qr(
        t,
        e,
        s,
        a,
        m,
        y,
        i
      )) ? (b || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = y), n.props = a, n.state = y, n.context = i, a = s) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      n = t.stateNode, Rc(l, t), i = t.memoizedProps, b = va(e, i), n.props = b, E = t.pendingProps, m = n.context, y = e.contextType, s = Ha, typeof y == "object" && y !== null && (s = Pl(y)), f = e.getDerivedStateFromProps, (y = typeof f == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i !== E || m !== s) && wr(
        t,
        n,
        a,
        s
      ), Ue = !1, m = t.memoizedState, n.state = m, qu(t, a, n, u), Hu();
      var S = t.memoizedState;
      i !== E || m !== S || Ue || l !== null && l.dependencies !== null && Bn(l.dependencies) ? (typeof f == "function" && (af(
        t,
        e,
        f,
        a
      ), S = t.memoizedState), (b = Ue || Qr(
        t,
        e,
        b,
        a,
        m,
        S,
        s
      ) || l !== null && l.dependencies !== null && Bn(l.dependencies)) ? (y || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(a, S, s), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        a,
        S,
        s
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && m === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && m === l.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = S), n.props = a, n.state = S, n.context = s, a = b) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && m === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && m === l.memoizedState || (t.flags |= 1024), a = !1);
    }
    return n = a, La(l, t), a = (t.flags & 128) !== 0, n || a ? (n = t.stateNode, e = a && typeof e.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, l !== null && a ? (t.child = ma(
      t,
      l.child,
      null,
      u
    ), t.child = ma(
      t,
      null,
      e,
      u
    )) : Ll(l, t, e, u), t.memoizedState = n.state, l = t.child) : l = ge(
      l,
      t,
      u
    ), l;
  }
  function ad(l, t, e, a) {
    return na(), t.flags |= 256, Ll(l, t, e, a), t.child;
  }
  var sf = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function of(l) {
    return { baseLanes: l, cachePool: Ko() };
  }
  function rf(l, t, e) {
    return l = l !== null ? l.childLanes & ~e : 0, t && (l |= zt), l;
  }
  function ud(l, t, e) {
    var a = t.pendingProps, u = !1, n = (t.flags & 128) !== 0, i;
    if ((i = n) || (i = l !== null && l.memoizedState === null ? !1 : (tt.current & 2) !== 0), i && (u = !0, t.flags &= -129), i = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
      if (nl) {
        if (u ? qe(t) : Ye(), (l = Ol) ? (l = zm(
          l,
          Ht
        ), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: Ae !== null ? { id: Ft, overflow: Wt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Yo(l), e.return = t, t.child = e, $l = t, Ol = null)) : l = null, l === null) throw Ce(t);
        return os(l) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return n = a.children, a = a.fallback, u ? (Ye(), u = t.mode, n = ui(
        { mode: "hidden", children: n },
        u
      ), a = ua(
        a,
        u,
        e,
        null
      ), n.return = t, a.return = t, n.sibling = a, t.child = n, a = t.child, a.memoizedState = of(e), a.childLanes = rf(
        l,
        i,
        e
      ), t.memoizedState = sf, Qu(null, a)) : (qe(t), df(t, n));
    }
    var f = l.memoizedState;
    if (f !== null) {
      var s = f.dehydrated;
      if (s !== null)
        return Qv(
          l,
          t,
          n,
          i,
          a,
          s,
          f,
          e
        );
    }
    return u ? (Ye(), u = a.fallback, n = t.mode, f = l.child, s = f.sibling, a = re(f, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = f.subtreeFlags & 1206910976, s !== null ? u = re(s, u) : (u = ua(
      u,
      n,
      e,
      null
    ), u.flags |= 2), u.return = t, a.return = t, a.sibling = u, t.child = a, Qu(null, a), a = t.child, u = l.child.memoizedState, u === null ? u = of(e) : (n = u.cachePool, n !== null ? (f = Ql._currentValue, n = n.parent !== f ? { parent: f, pool: f } : n) : n = Ko(), u = {
      baseLanes: u.baseLanes | e,
      cachePool: n
    }), a.memoizedState = u, a.childLanes = rf(
      l,
      i,
      e
    ), t.memoizedState = sf, Qu(l.child, a)) : (qe(t), e = l.child, l = e.sibling, e = re(e, {
      mode: "visible",
      children: a.children
    }), e.return = t, e.sibling = null, l !== null && (i = t.deletions, i === null ? (t.deletions = [l], t.flags |= 16) : i.push(l)), t.child = e, t.memoizedState = null, e);
  }
  function df(l, t) {
    return t = ui(
      { mode: "visible", children: t },
      l.mode
    ), t.return = l, l.child = t;
  }
  function ui(l, t) {
    return l = mt(22, l, null, t), l.lanes = 0, l;
  }
  function ni(l, t, e) {
    return ma(t, l.child, null, e), l = df(
      t,
      t.pendingProps.children
    ), l.flags |= 2, t.memoizedState = null, l;
  }
  function Qv(l, t, e, a, u, n, i, f) {
    if (e)
      return t.flags & 256 ? (qe(t), t.flags &= -257, ni(
        l,
        t,
        f
      )) : t.memoizedState !== null ? (Ye(), t.child = l.child, t.flags |= 128, null) : (Ye(), n = u.fallback, i = t.mode, u = ui(
        { mode: "visible", children: u.children },
        i
      ), n = ua(
        n,
        i,
        f,
        null
      ), n.flags |= 2, u.return = t, n.return = t, u.sibling = n, t.child = u, ma(t, l.child, null, f), u = t.child, u.memoizedState = of(f), u.childLanes = rf(
        l,
        a,
        f
      ), t.memoizedState = sf, Qu(null, u));
    if (qe(t), os(n)) {
      if (a = n.nextSibling && n.nextSibling.dataset, a) var s = a.dgst;
      return a = s, a !== "" && (u = Error(r(419)), u.stack = "", u.digest = a, Cu({ value: u, source: null, stack: null })), ni(
        l,
        t,
        f
      );
    }
    if (Zl || ca(l, t, f, !1), a = (f & l.childLanes) !== 0, Zl || a) {
      if (He.current !== null)
        return ni(
          l,
          t,
          f
        );
      if (a = zl, a !== null && (u = Gs(
        a,
        f
      ), u !== 0 && u !== i.retryLane))
        throw i.retryLane = u, aa(l, u), gt(a, l, u), cf;
      return ss(n) || ji(), ni(
        l,
        t,
        f
      );
    }
    return ss(n) ? (t.flags |= 192, t.child = l.child, null) : (l = i.treeContext, Ol = Yt(n.nextSibling), $l = t, nl = !0, Oe = null, Ht = !1, l !== null && Xo(t, l), t = df(
      t,
      u.children
    ), t.flags |= 134221824, t);
  }
  function nd(l, t, e) {
    l.lanes |= t;
    var a = l.alternate;
    a !== null && (a.lanes |= t), Yn(l.return, t, e);
  }
  function id(l) {
    for (var t = null; l !== null; ) {
      var e = l.alternate;
      e !== null && Kn(e) === null && (t = l), l = l.sibling;
    }
    return t;
  }
  function ii(l, t, e, a, u, n) {
    var i = l.memoizedState;
    i === null ? l.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: e,
      tailMode: u,
      treeForkCount: n
    } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = a, i.tail = e, i.tailMode = u, i.treeForkCount = n);
  }
  function mf(l) {
    var t = l.child;
    for (l.child = null; t !== null; ) {
      var e = t.sibling;
      t.sibling = l.child, l.child = t, t = e;
    }
  }
  function hf(l, t, e) {
    var a = t.pendingProps, u = a.revealOrder, n = a.tail;
    a = a.children;
    var i = tt.current;
    if (t.flags & 128)
      return Yu(t, i), null;
    var f = (i & 2) !== 0;
    if (f ? (i = i & 1 | 2, t.flags |= 128) : i &= 1, Yu(t, i), u === "backwards" && l !== null ? (mf(l), Ll(l, t, a, e), mf(l)) : Ll(l, t, a, e), a = nl ? Ou : 0, !f && l !== null && (l.flags & 128) !== 0)
      l: for (l = t.child; l !== null; ) {
        if (l.tag === 13)
          l.memoizedState !== null && nd(l, e, t);
        else if (l.tag === 19)
          nd(l, e, t);
        else if (l.child !== null) {
          l.child.return = l, l = l.child;
          continue;
        }
        if (l === t) break l;
        for (; l.sibling === null; ) {
          if (l.return === null || l.return === t)
            break l;
          l = l.return;
        }
        l.sibling.return = l.return, l = l.sibling;
      }
    switch (u) {
      case "backwards":
        e = id(t.child), e === null ? (u = t.child, t.child = null) : (u = e.sibling, e.sibling = null, mf(t)), ii(
          t,
          !0,
          u,
          null,
          n,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (e = null, u = t.child, t.child = null; u !== null; ) {
          if (l = u.alternate, l !== null && Kn(l) === null) {
            t.child = u;
            break;
          }
          l = u.sibling, u.sibling = e, e = u, u = l;
        }
        ii(
          t,
          !0,
          e,
          null,
          n,
          a
        );
        break;
      case "together":
        ii(
          t,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        e = id(t.child), e === null ? (u = t.child, t.child = null) : (u = e.sibling, e.sibling = null), ii(
          t,
          !1,
          u,
          e,
          n,
          a
        );
    }
    return t.child;
  }
  function cd(l, t, e) {
    var a = t.pendingProps;
    return pe(t, t.type, a.value), Ll(l, t, a.children, e), t.child;
  }
  function ge(l, t, e) {
    if (l !== null && (t.dependencies = l.dependencies), Qe |= t.lanes, (e & t.childLanes) === 0)
      if (l !== null) {
        if (ca(
          l,
          t,
          e,
          !1
        ), (e & t.childLanes) === 0)
          return null;
      } else return null;
    if (l !== null && t.child !== l.child)
      throw Error(r(153));
    if (t.child !== null) {
      for (l = t.child, e = re(l, l.pendingProps), t.child = e, e.return = t; l.sibling !== null; )
        l = l.sibling, e = e.sibling = re(l, l.pendingProps), e.return = t;
      e.sibling = null;
    }
    return t.child;
  }
  function vf(l, t) {
    return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && Bn(l)));
  }
  function wv(l, t, e) {
    switch (t.tag) {
      case 3:
        rn(t, t.stateNode.containerInfo), pe(t, Ql, l.memoizedState.cache), na();
        break;
      case 27:
      case 5:
        Qi(t);
        break;
      case 4:
        rn(t, t.stateNode.containerInfo);
        break;
      case 10:
        pe(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Gc(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return qe(t), t.flags |= 128, null;
          a = ca(
            l,
            t,
            e,
            !1
          );
          var u = t.child.childLanes;
          return a || (e & u) !== 0 ? ud(l, t, e) : (qe(t), l = ge(
            l,
            t,
            e
          ), l !== null ? l.sibling : null);
        }
        qe(t);
        break;
      case 19:
        if (t.flags & 128)
          return hf(
            l,
            t,
            e
          );
        if (u = (l.flags & 128) !== 0, a = (e & t.childLanes) !== 0, a || (ca(
          l,
          t,
          e,
          !1
        ), a = (e & t.childLanes) !== 0), u) {
          if (a)
            return hf(
              l,
              t,
              e
            );
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), Yu(t, tt.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, Ir(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        pe(t, Ql, l.memoizedState.cache);
    }
    return ge(l, t, e);
  }
  function fd(l, t, e) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps)
        Zl = !0;
      else {
        if (!vf(l, e) && (t.flags & 128) === 0)
          return Zl = !1, wv(
            l,
            t,
            e
          );
        Zl = (l.flags & 131072) !== 0;
      }
    else
      Zl = !1, nl && (t.flags & 1048576) !== 0 && Go(t, Ou, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        l: {
          var a = t.pendingProps;
          if (l = ra(t.elementType), t.type = l, typeof l == "function")
            Nc(l) ? (a = va(l, a), t.tag = 1, t = ed(
              null,
              t,
              l,
              a,
              e
            )) : (t.tag = 0, t = ff(
              null,
              t,
              l,
              a,
              e
            ));
          else {
            if (l != null) {
              var u = l.$$typeof;
              if (u === D) {
                t.tag = 11, t = Fr(
                  null,
                  t,
                  l,
                  a,
                  e
                );
                break l;
              } else if (u === gl) {
                t.tag = 14, t = Wr(
                  null,
                  t,
                  l,
                  a,
                  e
                );
                break l;
              } else if (u === X) {
                t.tag = 10, t.type = l, t = cd(
                  null,
                  t,
                  e
                );
                break l;
              }
            }
            throw t = vl(l) || l, Error(r(306, t, ""));
          }
        }
        return t;
      case 0:
        return ff(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 1:
        return a = t.type, u = va(
          a,
          t.pendingProps
        ), ed(
          l,
          t,
          a,
          u,
          e
        );
      case 3:
        l: {
          if (rn(
            t,
            t.stateNode.containerInfo
          ), l === null) throw Error(r(387));
          a = t.pendingProps;
          var n = t.memoizedState;
          u = n.element, Rc(l, t), qu(t, a, null, e);
          var i = t.memoizedState;
          if (a = i.cache, pe(t, Ql, a), a !== n.cache && Oc(
            t,
            [Ql],
            e,
            !0
          ), Hu(), a = i.element, n.isDehydrated)
            if (n = {
              element: a,
              isDehydrated: !1,
              cache: i.cache
            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = ad(
                l,
                t,
                a,
                e
              );
              break l;
            } else if (a !== u) {
              u = Ut(
                Error(r(424)),
                t
              ), Cu(u), t = ad(
                l,
                t,
                a,
                e
              );
              break l;
            } else
              for (l = t.stateNode.containerInfo, l.nodeType === 9 ? l = l.body : l = l.nodeName === "HTML" ? l.ownerDocument.body : l, Ol = Yt(l.firstChild), $l = t, nl = !0, Oe = null, Ht = !0, e = Io(
                t,
                null,
                a,
                e
              ), t.child = e; e; )
                e.flags = e.flags & -3 | 134221824, e = e.sibling;
          else {
            if (na(), a === u) {
              t = ge(
                l,
                t,
                e
              );
              break l;
            }
            Ll(l, t, a, e);
          }
          t = t.child;
        }
        return t;
      case 26:
        return La(l, t), l === null ? (e = Mm(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = e : nl || (t.stateNode = dm(
          t.type,
          t.pendingProps,
          Ee.current,
          t
        )) : t.memoizedState = Mm(
          t.type,
          l.memoizedProps,
          t.pendingProps,
          l.memoizedState
        ), null;
      case 27:
        return Qi(t), l === null && nl && (a = t.stateNode = Cm(
          t.type,
          t.pendingProps,
          Ee.current
        ), $l = t, Ht = !0, u = Ol, Le(t.type) ? (rs = u, Ol = Yt(a.firstChild)) : Ol = u), Ll(
          l,
          t,
          t.pendingProps.children,
          e
        ), La(l, t), l === null && (t.flags |= 4194304), t.child;
      case 5:
        return l === null && nl && ((u = a = Ol) && (a = q0(
          a,
          t.type,
          t.pendingProps,
          Ht
        ), a !== null ? (t.stateNode = a, $l = t, Ol = Yt(a.firstChild), Ht = !1, u = !0) : u = !1), u || Ce(t)), Qi(t), u = t.type, n = t.pendingProps, i = l !== null ? l.memoizedProps : null, a = n.children, es(u, n) ? a = null : i !== null && es(u, i) && (t.flags |= 32), t.memoizedState !== null && (u = wc(
          l,
          t,
          Dv,
          null,
          null,
          e
        ), su._currentValue = u), La(l, t), Ll(l, t, a, e), t.child;
      case 6:
        return l === null && nl && ((l = e = Ol) && (e = Y0(
          e,
          t.pendingProps,
          Ht
        ), e !== null ? (t.stateNode = e, $l = t, Ol = null, l = !0) : l = !1), l || Ce(t)), null;
      case 13:
        return ud(l, t, e);
      case 4:
        return rn(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, l === null ? t.child = ma(
          t,
          null,
          a,
          e
        ) : Ll(l, t, a, e), t.child;
      case 11:
        return Fr(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 7:
        return a = t.pendingProps, La(l, t), Ll(l, t, a, e), t.child;
      case 8:
        return Ll(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 12:
        return Ll(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 10:
        return cd(l, t, e);
      case 9:
        return u = t.type._context, a = t.pendingProps.children, fa(t), u = Pl(u), a = a(u), t.flags |= 1, Ll(l, t, a, e), t.child;
      case 14:
        return Wr(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 15:
        return kr(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 19:
        return hf(l, t, e);
      case 31:
        return Xv(l, t, e);
      case 22:
        return Ir(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        return fa(t), a = Pl(Ql), l === null ? (u = Dc(), u === null && (u = zl, n = Cc(), u.pooledCache = n, n.refCount++, n !== null && (u.pooledCacheLanes |= e), u = n), t.memoizedState = { parent: a, cache: u }, Mc(t), pe(t, Ql, u)) : ((l.lanes & e) !== 0 && (Rc(l, t), qu(t, null, null, e), Hu()), u = l.memoizedState, n = t.memoizedState, u.parent !== a ? (u = { parent: a, cache: a }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), pe(t, Ql, a)) : (a = n.cache, pe(t, Ql, a), a !== u.cache && Oc(
          t,
          [Ql],
          e,
          !0
        ))), Ll(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= l === null ? 18882560 : 18874368 : nl && Hn(t), l !== null && l.memoizedProps.name !== a.name ? t.flags |= 4194816 : La(l, t), Ll(l, t, a.children, e), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(r(156, t.tag));
  }
  function Se(l) {
    l.flags |= 4;
  }
  function yf(l, t, e, a, u) {
    var n;
    if ((n = (l.mode & 32) !== 0) && (n = e === null ? Ym(t, a) : Ym(t, a) && (a.src !== e.src || a.srcSet !== e.srcSet)), n) {
      if (l.flags |= 16777216, (u & 335544128) === u)
        if (l.stateNode.complete) l.flags |= 8192;
        else if (Zd()) l.flags |= 8192;
        else
          throw da = wn, Uc;
    } else l.flags &= -16777217;
  }
  function sd(l, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (l.flags |= 16777216, !Bm(t))
      if (Zd()) l.flags |= 8192;
      else
        throw da = wn, Uc;
  }
  function ci(l, t) {
    t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? qs() : 536870912, l.lanes |= t, Wa |= t);
  }
  function wu(l, t) {
    if (!nl)
      switch (l.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var e = l.tail, a = null; e !== null; )
            e.alternate !== null && (a = e), e = e.sibling;
          a === null ? t || l.tail === null ? l.tail = null : l.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (t = l.tail, e = null; t !== null; )
            t.alternate !== null && (e = t), t = t.sibling;
          e === null ? l.tail = null : e.sibling = null;
      }
  }
  function Cl(l) {
    var t = l.alternate !== null && l.alternate.child === l.child, e = 0, a = 0;
    if (t)
      for (var u = l.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags & 1206910976, a |= u.flags & 1206910976, u.return = l, u = u.sibling;
    else
      for (u = l.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags, a |= u.flags, u.return = l, u = u.sibling;
    return l.subtreeFlags |= a, l.childLanes = e, t;
  }
  function Zv(l, t, e) {
    var a = t.pendingProps;
    switch (_c(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Cl(t), null;
      case 1:
        return Cl(t), null;
      case 3:
        return e = t.stateNode, a = null, l !== null && (a = l.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), he(Ql), Ea(), e.pendingContext && (e.context = e.pendingContext, e.pendingContext = null), (l === null || l.child === null) && (Ba(t) ? Se(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, zc())), Cl(t), null;
      case 26:
        var u = t.type, n = t.memoizedState;
        return l === null ? (Se(t), n !== null ? (Cl(t), sd(t, n)) : (Cl(t), yf(
          t,
          u,
          null,
          a,
          e
        ))) : n ? n !== l.memoizedState ? (Se(t), Cl(t), sd(t, n)) : (Cl(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== a && Se(t), Cl(t), yf(
          t,
          u,
          l,
          a,
          e
        )), null;
      case 27:
        if (dn(t), e = Ee.current, u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && Se(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Cl(t), t.subtreeFlags &= -33554433, null;
          }
          l = Jt.current, Ba(t) ? Qo(t) : (l = Cm(u, a, e), t.stateNode = l, Se(t));
        }
        return Cl(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (dn(t), u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && Se(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Cl(t), t.subtreeFlags &= -33554433, null;
          }
          if (n = Jt.current, Ba(t))
            Qo(t);
          else {
            var i = Pu(
              Ee.current
            );
            switch (n) {
              case 1:
                n = i.createElementNS(
                  "http://www.w3.org/2000/svg",
                  u
                );
                break;
              case 2:
                n = i.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  u
                );
                break;
              default:
                switch (u) {
                  case "svg":
                    n = i.createElementNS(
                      "http://www.w3.org/2000/svg",
                      u
                    );
                    break;
                  case "math":
                    n = i.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u
                    );
                    break;
                  case "script":
                    n = i.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(
                      n.firstChild
                    );
                    break;
                  case "select":
                    n = typeof a.is == "string" ? i.createElement("select", {
                      is: a.is
                    }) : i.createElement("select"), a.multiple ? n.multiple = !0 : a.size && (n.size = a.size);
                    break;
                  default:
                    n = typeof a.is == "string" ? i.createElement(u, { is: a.is }) : i.createElement(u);
                }
            }
            n[Il] = t, n[dt] = a;
            l: for (i = t.child; i !== null; ) {
              if (i.tag === 5 || i.tag === 6)
                n.appendChild(i.stateNode);
              else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                i.child.return = i, i = i.child;
                continue;
              }
              if (i === t) break l;
              for (; i.sibling === null; ) {
                if (i.return === null || i.return === t)
                  break l;
                i = i.return;
              }
              i.sibling.return = i.return, i = i.sibling;
            }
            t.stateNode = n;
            l: switch (at(n, u, a), u) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break l;
              case "img":
                a = !0;
                break l;
              default:
                a = !1;
            }
            a && Se(t);
          }
        }
        return Cl(t), t.subtreeFlags &= -33554433, yf(
          t,
          t.type,
          l === null ? null : l.memoizedProps,
          t.pendingProps,
          e
        ), null;
      case 6:
        if (l && t.stateNode != null)
          l.memoizedProps !== a && Se(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(r(166));
          if (l = Ee.current, Ba(t)) {
            if (l = t.stateNode, e = t.memoizedProps, a = null, u = $l, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  a = u.memoizedProps;
              }
            l[Il] = t, l = !!(l.nodeValue === e || a !== null && a.suppressHydrationWarning === !0 || fm(l.nodeValue, e)), l || Ce(t, !0);
          } else
            l = Pu(l).createTextNode(
              a
            ), l[Il] = t, t.stateNode = l;
        }
        return Cl(t), null;
      case 31:
        if (e = t.memoizedState, l === null || l.memoizedState !== null) {
          if (a = Ba(t), e !== null) {
            if (l === null) {
              if (!a) throw Error(r(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(r(557));
              l[Il] = t;
            } else
              na(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Cl(t), l = !1;
          } else
            e = zc(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = e), l = !0;
          if (!l)
            return t.flags & 256 ? (jt(t), t) : (jt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(r(558));
        }
        return Cl(t), null;
      case 13:
        if (a = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
          if (u = Ba(t), a !== null && a.dehydrated !== null) {
            if (l === null) {
              if (!u) throw Error(r(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(r(317));
              u[Il] = t;
            } else
              na(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Cl(t), u = !1;
          } else
            u = zc(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return t.flags & 256 ? (jt(t), t) : (jt(t), null);
        }
        return jt(t), (t.flags & 128) !== 0 ? (t.lanes = e, t) : (e = a !== null, l = l !== null && l.memoizedState !== null, e && (a = t.child, u = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (u = a.alternate.memoizedState.cachePool.pool), n = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (n = a.memoizedState.cachePool.pool), n !== u && (a.flags |= 2048)), e !== l && e && (t.child.flags |= 8192), ci(t, t.updateQueue), Cl(t), null);
      case 4:
        return Ea(), l === null && kf(t.stateNode.containerInfo), t.flags |= 67108864, Cl(t), null;
      case 10:
        return he(t.type), Cl(t), null;
      case 19:
        if (Xc(t), a = t.memoizedState, a === null) return Cl(t), null;
        if (u = (t.flags & 128) !== 0, n = a.rendering, n === null)
          if (u) wu(a, !1);
          else {
            if (Yl !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = t.child; l !== null; ) {
                if (n = Kn(l), n !== null) {
                  for (t.flags |= 128, wu(a, !1), l = n.updateQueue, t.updateQueue = l, ci(t, l), t.subtreeFlags = 0, l = e, e = t.child; e !== null; )
                    qo(e, l), e = e.sibling;
                  return Yu(
                    t,
                    tt.current & 1 | 2
                  ), nl && de(t, a.treeForkCount), t.child;
                }
                l = l.sibling;
              }
            a.tail !== null && St() > bi && (t.flags |= 128, u = !0, wu(a, !1), t.lanes = 4194304);
          }
        else {
          if (!u)
            if (l = Kn(n), l !== null) {
              if (t.flags |= 128, u = !0, l = l.updateQueue, t.updateQueue = l, ci(t, l), wu(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !n.alternate && !nl)
                return Cl(t), null;
            } else
              2 * St() - a.renderingStartTime > bi && e !== 536870912 && (t.flags |= 128, u = !0, wu(a, !1), t.lanes = 4194304);
          a.isBackwards ? (n.sibling = t.child, t.child = n) : (l = a.last, l !== null ? l.sibling = n : t.child = n, a.last = n);
        }
        if (a.tail !== null) {
          l = a.tail;
          l: {
            for (e = l; e !== null; ) {
              if (e.alternate !== null) {
                e = !1;
                break l;
              }
              e = e.sibling;
            }
            e = !0;
          }
          return a.rendering = l, a.tail = l.sibling, a.renderingStartTime = St(), l.sibling = null, n = tt.current, n = u ? n & 1 | 2 : n & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !e || nl ? Yu(t, n) : (e = n, Al(lt, t), Al(tt, e), it === null && (it = t)), nl && de(t, a.treeForkCount), l;
        }
        return Cl(t), null;
      case 22:
      case 23:
        return jt(t), Bc(), a = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (e & 536870912) !== 0 && (t.flags & 128) === 0 && (Cl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Cl(t), e = t.updateQueue, e !== null && ci(t, e.retryQueue), e = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== e && (t.flags |= 2048), l !== null && kl(oa), null;
      case 24:
        return e = null, l !== null && (e = l.memoizedState.cache), t.memoizedState.cache !== e && (t.flags |= 2048), he(Ql), Cl(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Cl(t), null;
    }
    throw Error(r(156, t.tag));
  }
  function Vv(l, t) {
    switch (_c(t), t.tag) {
      case 1:
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 3:
        return he(Ql), Ea(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return dn(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (jt(t), t.alternate === null)
            throw Error(r(340));
          na();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 13:
        if (jt(t), l = t.memoizedState, l !== null && l.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(r(340));
          na();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 19:
        return Xc(t), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Ea(), null;
      case 10:
        return he(t.type), null;
      case 22:
      case 23:
        return jt(t), Bc(), l !== null && kl(oa), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 24:
        return he(Ql), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function od(l, t) {
    switch (_c(t), t.tag) {
      case 3:
        he(Ql), Ea();
        break;
      case 26:
      case 27:
      case 5:
        dn(t);
        break;
      case 4:
        Ea();
        break;
      case 31:
        t.memoizedState !== null && jt(t);
        break;
      case 13:
        jt(t);
        break;
      case 19:
        Xc(t);
        break;
      case 10:
        he(t.type);
        break;
      case 22:
      case 23:
        jt(t), Bc(), l !== null && kl(oa);
        break;
      case 24:
        he(Ql);
    }
  }
  function Zu(l, t) {
    try {
      var e = t.updateQueue, a = e !== null ? e.lastEffect : null;
      if (a !== null) {
        var u = a.next;
        e = u;
        do {
          if ((e.tag & l) === l) {
            a = void 0;
            var n = e.create, i = e.inst;
            a = n(), i.destroy = a;
          }
          e = e.next;
        } while (e !== u);
      }
    } catch (f) {
      El(t, t.return, f);
    }
  }
  function Be(l, t, e) {
    try {
      var a = t.updateQueue, u = a !== null ? a.lastEffect : null;
      if (u !== null) {
        var n = u.next;
        a = n;
        do {
          if ((a.tag & l) === l) {
            var i = a.inst, f = i.destroy;
            if (f !== void 0) {
              i.destroy = void 0, u = t;
              var s = e, y = f;
              try {
                y();
              } catch (b) {
                El(
                  u,
                  s,
                  b
                );
              }
            }
          }
          a = a.next;
        } while (a !== n);
      }
    } catch (b) {
      El(t, t.return, b);
    }
  }
  function rd(l) {
    var t = l.updateQueue;
    if (t !== null) {
      var e = l.stateNode;
      try {
        lr(t, e);
      } catch (a) {
        El(l, l.return, a);
      }
    }
  }
  function dd(l, t, e) {
    e.props = va(
      l.type,
      l.memoizedProps
    ), e.state = l.memoizedState;
    try {
      e.componentWillUnmount();
    } catch (a) {
      El(l, t, a);
    }
  }
  function kt(l, t) {
    try {
      var e = l.ref;
      if (e !== null) {
        switch (l.tag) {
          case 26:
          case 27:
          case 5:
            var a = l.stateNode;
            break;
          case 30:
            var u = l.stateNode, n = se(l.memoizedProps, u);
            (u.ref === null || u.ref.name !== n) && (u.ref = bm(n)), a = u.ref;
            break;
          case 7:
            if (l.stateNode === null) {
              var i = new Ot(l);
              h(
                l.child,
                !1,
                R0,
                i,
                void 0,
                void 0
              ), l.stateNode = i;
            }
            a = l.stateNode;
            break;
          default:
            a = l.stateNode;
        }
        typeof e == "function" ? l.refCleanup = e(a) : e.current = a;
      }
    } catch (f) {
      El(l, t, f);
    }
  }
  function et(l, t) {
    var e = l.ref, a = l.refCleanup;
    if (e !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (u) {
          El(l, t, u);
        } finally {
          l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
        }
      else if (typeof e == "function")
        try {
          e(null);
        } catch (u) {
          El(l, t, u);
        }
      else e.current = null;
  }
  function fi(l, t) {
    if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && l.alternate === null && t !== null)
      for (var e = 0; e < t.length; e++)
        xm(
          l.stateNode,
          t[e]
        );
  }
  function md(l) {
    for (var t = l.return; t !== null && (Sf(t) && xm(l.stateNode, t.stateNode), !gf(t)); )
      t = t.return;
  }
  function Vu(l) {
    for (var t = l.return; t !== null && (Sf(t) && H0(l.stateNode, t.stateNode), !gf(t)); )
      t = t.return;
  }
  function gf(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 27;
  }
  function Sf(l) {
    return l && l.tag === 7 && l.stateNode !== null;
  }
  function bf(l) {
    var t = l.type, e = l.memoizedProps, a = l.stateNode;
    try {
      l: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          e.autoFocus && a.focus();
          break l;
        case "img":
          e.src ? a.src = e.src : e.srcSet && (a.srcset = e.srcSet);
      }
    } catch (u) {
      El(l, l.return, u);
    }
  }
  function Tf(l, t, e) {
    try {
      var a = l.stateNode;
      y0(a, l.type, e, t), a[dt] = t;
    } catch (u) {
      El(l, l.return, u);
    }
  }
  function hd(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && Le(l.type) || l.tag === 4;
  }
  function Nf(l) {
    l: for (; ; ) {
      for (; l.sibling === null; ) {
        if (l.return === null || hd(l.return)) return null;
        l = l.return;
      }
      for (l.sibling.return = l.return, l = l.sibling; l.tag !== 5 && l.tag !== 6 && l.tag !== 18; ) {
        if (l.tag === 27 && Le(l.type) || l.flags & 2 || l.child === null || l.tag === 4) continue l;
        l.child.return = l, l = l.child;
      }
      if (!(l.flags & 2)) return l.stateNode;
    }
  }
  function Ef(l, t, e, a) {
    var u = l.tag;
    if (u === 5 || u === 6)
      u = l.stateNode, t ? (e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).insertBefore(u, t) : (t = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, t.appendChild(u), e = e._reactRootContainer, e != null || t.onclick !== null || (t.onclick = $t)), fi(l, a), yl = !0;
    else if (u !== 4 && (u === 27 && (fi(l, a), a = null, Le(l.type) && (e = l.stateNode, t = null)), l = l.child, l !== null))
      for (Ef(
        l,
        t,
        e,
        a
      ), l = l.sibling; l !== null; )
        Ef(
          l,
          t,
          e,
          a
        ), l = l.sibling;
  }
  function si(l, t, e, a) {
    var u = l.tag;
    if (u === 5 || u === 6)
      u = l.stateNode, t ? e.insertBefore(u, t) : e.appendChild(u), fi(l, a), yl = !0;
    else if (u !== 4 && (u === 27 && (fi(l, a), a = null, Le(l.type) && (e = l.stateNode)), l = l.child, l !== null))
      for (si(
        l,
        t,
        e,
        a
      ), l = l.sibling; l !== null; )
        si(
          l,
          t,
          e,
          a
        ), l = l.sibling;
  }
  function vd(l) {
    var t = l.stateNode, e = l.memoizedProps;
    try {
      for (var a = l.type, u = t.attributes; u.length; )
        t.removeAttributeNode(u[0]);
      at(t, a, e), t[Il] = l, t[dt] = e;
    } catch (n) {
      El(l, l.return, n);
    }
  }
  var oi = !1, _t = null;
  function yd(l) {
    (l.tag === 30 || (l.subtreeFlags & 33554432) !== 0) && (oi = !0);
  }
  var It = null;
  function gd() {
    var l = It;
    return It = null, l;
  }
  var ht = 0;
  function Ka(l, t, e, a, u) {
    return ht = 0, Sd(
      l.child,
      t,
      e,
      a,
      u
    );
  }
  function Sd(l, t, e, a, u) {
    for (var n = !1; l !== null; ) {
      if (l.tag === 5) {
        var i = l.stateNode;
        if (a !== null) {
          var f = ns(i);
          a.push(f), f.view && (n = !0);
        } else
          n || ns(i).view && (n = !0);
        oi = !0, gm(
          i,
          ht === 0 ? t : t + "_" + ht,
          e
        ), ht++;
      } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && u || Sd(
        l.child,
        t,
        e,
        a,
        u
      ) && (n = !0));
      l = l.sibling;
    }
    return n;
  }
  function Pt(l, t) {
    for (; l !== null; )
      l.tag === 5 ? Sm(l.stateNode, l.memoizedProps) : (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && t || Pt(
        l.child,
        t
      )), l = l.sibling;
  }
  function ri(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if ((l.tag !== 22 || l.memoizedState === null) && (ri(l), l.tag === 30 && (l.flags & 18874368) !== 0 && l.stateNode.paired)) {
          var t = l.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(r(544));
          var e = t.name;
          t = oe(t.default, t.share), t !== "none" && (Ka(
            l,
            e,
            t,
            null,
            !1
          ) || Pt(l.child, !1));
        }
        l = l.sibling;
      }
  }
  function jf(l, t) {
    if (l.tag === 30) {
      var e = l.stateNode, a = l.memoizedProps, u = se(a, e), n = oe(
        a.default,
        e.paired ? a.share : a.enter
      );
      n !== "none" ? Ka(l, u, n, null, !1) ? (ri(l), e.paired || t || lu(l, a.onEnter)) : Pt(l.child, !1) : ri(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        jf(l, t), l = l.sibling;
    else ri(l);
  }
  function _f(l) {
    if (_t !== null && _t.size !== 0) {
      var t = _t;
      if ((l.subtreeFlags & 18874368) !== 0)
        for (l = l.child; l !== null; ) {
          if (l.tag !== 22 || l.memoizedState === null) {
            if (l.tag === 30 && (l.flags & 18874368) !== 0) {
              var e = l.memoizedProps, a = e.name;
              if (a != null && a !== "auto") {
                var u = t.get(a);
                if (u !== void 0) {
                  var n = oe(
                    e.default,
                    e.share
                  );
                  if (n !== "none" && (Ka(
                    l,
                    a,
                    n,
                    null,
                    !1
                  ) ? (n = l.stateNode, u.paired = n, n.paired = u, lu(l, e.onShare)) : Pt(l.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            _f(l);
          }
          l = l.sibling;
        }
    }
  }
  function xf(l) {
    if (l.tag === 30) {
      var t = l.memoizedProps, e = se(t, l.stateNode), a = _t !== null ? _t.get(e) : void 0, u = oe(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      u !== "none" && (Ka(l, e, u, null, !1) ? a !== void 0 ? (u = l.stateNode, a.paired = u, u.paired = a, _t.delete(e), lu(l, t.onShare)) : lu(l, t.onExit) : Pt(l.child, !1)), _t !== null && _f(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        xf(l), l = l.sibling;
    else
      _t !== null && _f(l);
  }
  function bd(l) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var t = l.memoizedProps, e = se(t, l.stateNode);
        t = oe(t.default, t.update), l.flags &= -5, t !== "none" && Ka(
          l,
          e,
          t,
          l.memoizedState = [],
          !1
        );
      } else
        (l.subtreeFlags & 33554432) !== 0 && bd(l);
      l = l.sibling;
    }
  }
  function zf(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if (l.tag !== 22 || l.memoizedState === null) {
          if (l.tag === 30 && (l.flags & 18874368) !== 0) {
            var t = l.stateNode;
            t.paired !== null && (t.paired = null, Pt(l.child, !1));
          }
          zf(l);
        }
        l = l.sibling;
      }
  }
  function di(l) {
    if (l.tag === 30)
      l.stateNode.paired = null, Pt(l.child, !1), zf(l);
    else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        di(l), l = l.sibling;
    else zf(l);
  }
  function Td(l) {
    for (l = l.child; l !== null; )
      l.tag === 30 ? Pt(l.child, !1) : (l.subtreeFlags & 33554432) !== 0 && Td(l), l = l.sibling;
  }
  function Af(l, t, e, a, u, n, i) {
    for (var f = !1; t !== null; ) {
      if (t.tag === 5) {
        var s = t.stateNode;
        if (n !== null && ht < n.length) {
          var y = n[ht], b = ns(s);
          (y.view || b.view) && (f = !0);
          var E;
          if (E = (l.flags & 4) === 0)
            if (b.clip) E = !0;
            else {
              E = y.rect;
              var m = b.rect;
              E = E.y !== m.y || E.x !== m.x || E.height !== m.height || E.width !== m.width;
            }
          E && (l.flags |= 4), b.abs ? b = !y.abs : (y = y.rect, b = b.rect, b = y.height !== b.height || y.width !== b.width), b && (l.flags |= 32);
        } else l.flags |= 32;
        (l.flags & 4) !== 0 && gm(
          s,
          ht === 0 ? e : e + "_" + ht,
          u
        ), f && (l.flags & 4) !== 0 || (It === null && (It = []), It.push(
          s,
          ht === 0 ? a : a + "_" + ht,
          t.memoizedProps
        )), ht++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && i ? l.flags |= t.flags & 32 : Af(
        l,
        t.child,
        e,
        a,
        u,
        n,
        i
      ) && (f = !0));
      t = t.sibling;
    }
    return f;
  }
  function Nd(l, t) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var e = l.memoizedProps, a = l.stateNode, u = se(e, a), n = oe(e.default, e.update), i;
        i = l.memoizedState, l.memoizedState = null, a = l;
        var f = l.child;
        ht = 0, u = Af(
          a,
          f,
          u,
          u,
          n,
          i,
          !1
        ), (l.flags & 4) !== 0 && u && lu(l, e.onUpdate);
      } else
        (l.subtreeFlags & 33554432) !== 0 && Nd(l);
      l = l.sibling;
    }
  }
  var Fl = !1, Tl = !1, le = !1, Of = !1, Ed = typeof WeakSet == "function" ? WeakSet : Set, Wl = null, te = !1, Lu = !1, mi = !1, Cf = !1;
  function Lv(l, t, e) {
    if (l = l.containerInfo, ls = ou, l = zo(l), hc(l)) {
      if ("selectionStart" in l)
        var a = {
          start: l.selectionStart,
          end: l.selectionEnd
        };
      else
        l: {
          a = (a = l.ownerDocument) && a.defaultView || window;
          var u = a.getSelection && a.getSelection();
          if (u && u.rangeCount !== 0) {
            a = u.anchorNode;
            var n = u.anchorOffset, i = u.focusNode;
            u = u.focusOffset;
            try {
              a.nodeType, i.nodeType;
            } catch {
              a = null;
              break l;
            }
            var f = 0, s = -1, y = -1, b = 0, E = 0, m = l, S = null;
            t: for (; ; ) {
              for (var U; m !== a || n !== 0 && m.nodeType !== 3 || (s = f + n), m !== i || u !== 0 && m.nodeType !== 3 || (y = f + u), m.nodeType === 3 && (f += m.nodeValue.length), (U = m.firstChild) !== null; )
                S = m, m = U;
              for (; ; ) {
                if (m === l) break t;
                if (S === a && ++b === n && (s = f), S === i && ++E === u && (y = f), (U = m.nextSibling) !== null) break;
                m = S, S = m.parentNode;
              }
              m = U;
            }
            a = s === -1 || y === -1 ? null : { start: s, end: y };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (ts = { focusedElem: l, selectionRange: a }, ou = !1, e = (e & 335544064) === e, Wl = t, t = e ? 9270 : 1024; Wl !== null; ) {
      if (l = Wl, e && (a = l.deletions, a !== null))
        for (n = 0; n < a.length; n++)
          e && xf(a[n]);
      if (l.alternate === null && (l.flags & 2) !== 0)
        e && yd(l), hi(e);
      else {
        if (l.tag === 22) {
          if (a = l.alternate, l.memoizedState !== null) {
            a !== null && a.memoizedState === null && e && xf(a), hi(e);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            e && yd(l), hi(e);
            continue;
          }
        }
        a = l.child, (l.subtreeFlags & t) !== 0 && a !== null ? (a.return = l, Wl = a) : (e && bd(l), hi(e));
      }
    }
    _t = null;
  }
  function hi(l) {
    for (; Wl !== null; ) {
      var t = Wl, e = l, a = t.alternate, u = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((u & 1024) !== 0 && a !== null) {
            e = void 0, u = a.memoizedProps, a = a.memoizedState;
            var n = t.stateNode;
            try {
              var i = va(
                t.type,
                u
              );
              e = n.getSnapshotBeforeUpdate(
                i,
                a
              ), n.__reactInternalSnapshotBeforeUpdate = e;
            } catch (f) {
              El(t, t.return, f);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, e = a.nodeType, e === 9)
              fs(a);
            else if (e === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  fs(a);
                  break;
                default:
                  a.textContent = "";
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
        case 30:
          e && a !== null && (e = se(
            a.memoizedProps,
            a.stateNode
          ), u = t.memoizedProps, u = oe(u.default, u.update), u !== "none" && Ka(
            a,
            e,
            u,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((u & 1024) !== 0) throw Error(r(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, Wl = a;
        break;
      }
      Wl = t.return;
    }
  }
  function jd(l, t, e) {
    var a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        ee(l, e), a & 4 && Zu(5, e);
        break;
      case 1:
        if (ee(l, e), a & 4)
          if (l = e.stateNode, t === null)
            try {
              l.componentDidMount();
            } catch (i) {
              El(e, e.return, i);
            }
          else {
            var u = va(
              e.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              l.componentDidUpdate(
                u,
                t,
                l.__reactInternalSnapshotBeforeUpdate
              );
            } catch (i) {
              El(
                e,
                e.return,
                i
              );
            }
          }
        a & 64 && rd(e), a & 512 && kt(e, e.return);
        break;
      case 3:
        if (ee(l, e), a & 64 && (l = e.updateQueue, l !== null)) {
          if (t = null, e.child !== null)
            switch (e.child.tag) {
              case 27:
              case 5:
                t = e.child.stateNode;
                break;
              case 1:
                t = e.child.stateNode;
            }
          try {
            lr(l, t);
          } catch (i) {
            El(e, e.return, i);
          }
        }
        break;
      case 27:
        t === null && a & 4 && vd(e);
      case 26:
      case 5:
        ee(l, e), t === null && a & 4 && bf(e), a & 512 && kt(e, e.return);
        break;
      case 12:
        ee(l, e);
        break;
      case 31:
        ee(l, e), a & 4 && Ad(l, e);
        break;
      case 13:
        ee(l, e), a & 4 && Od(l, e), a & 64 && (l = e.memoizedState, l !== null && (l = l.dehydrated, l !== null && (e = a0.bind(
          null,
          e
        ), B0(l, e))));
        break;
      case 22:
        if (a = e.memoizedState !== null || Fl, !a) {
          var n = t !== null && t.memoizedState !== null || Tl;
          t = Fl, u = Tl, Fl = a, (Tl = n) && !u ? (a = 2, (e.subtreeFlags & 8772) !== 0 && (a |= 1), Zt(
            l,
            e,
            a
          )) : ee(l, e), Fl = t, Tl = u;
        }
        break;
      case 30:
        ee(l, e), a & 512 && kt(e, e.return);
        break;
      case 7:
        a & 512 && kt(e, e.return);
      default:
        ee(l, e);
    }
  }
  function pf(l, t) {
    for (l = l.child; l !== null; )
      _d(l, t), l = l.sibling;
  }
  function _d(l, t) {
    switch (l.tag) {
      case 5:
      case 26:
        try {
          var e = l.stateNode;
          if (t) {
            var a = e.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var u = l.stateNode, n = l.memoizedProps.style, i = n != null && n.hasOwnProperty("display") ? n.display : null;
            u.style.display = i == null || typeof i == "boolean" ? "" : ("" + i).trim();
          }
        } catch (s) {
          El(l, l.return, s);
        }
        Df(l, t);
        break;
      case 6:
        try {
          l.stateNode.nodeValue = t ? "" : l.memoizedProps, yl = !0;
        } catch (s) {
          El(l, l.return, s);
        }
        break;
      case 18:
        try {
          var f = l.stateNode;
          t ? ym(f, !0) : ym(l.stateNode, !1);
        } catch (s) {
          El(l, l.return, s);
        }
        break;
      case 22:
      case 23:
        l.memoizedState === null && pf(l, t);
        break;
      default:
        pf(l, t);
    }
  }
  function Df(l, t) {
    if (l.subtreeFlags & 67108864)
      for (l = l.child; l !== null; ) {
        l: {
          var e = l, a = t;
          switch (e.tag) {
            case 4:
              _d(e, a);
              break l;
            case 22:
              e.memoizedState === null && Df(e, a);
              break l;
            default:
              Df(e, a);
          }
        }
        l = l.sibling;
      }
  }
  function xd(l) {
    var t = l.alternate;
    t !== null && (l.alternate = null, xd(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && bn(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
  }
  var Ul = null, vt = !1;
  function Qt(l, t, e) {
    for (e = e.child; e !== null; )
      zd(l, t, e), e = e.sibling;
  }
  function zd(l, t, e) {
    if (bt && typeof bt.onCommitFiberUnmount == "function")
      try {
        bt.onCommitFiberUnmount(hu, e);
      } catch {
      }
    switch (e.tag) {
      case 26:
        Tl || et(e, t), Qt(
          l,
          t,
          e
        ), e.memoizedState ? e.memoizedState.count-- : e.stateNode && !Tl && (e = e.stateNode, e.parentNode.removeChild(e));
        break;
      case 27:
        Tl || et(e, t), Vu(e);
        var a = Ul, u = vt;
        Le(e.type) && (Ul = e.stateNode, vt = !1), Qt(
          l,
          t,
          e
        ), pm(
          e.stateNode,
          e.type,
          e.memoizedProps
        ), Ul = a, vt = u;
        break;
      case 5:
        Tl || et(e, t), Vu(e);
      case 6:
        if (e.tag === 6 && Vu(e), a = Ul, u = vt, Ul = null, Qt(
          l,
          t,
          e
        ), Ul = a, vt = u, Ul !== null)
          if (vt)
            try {
              (Ul.nodeType === 9 ? Ul.body : Ul.nodeName === "HTML" ? Ul.ownerDocument.body : Ul).removeChild(e.stateNode), yl = !0;
            } catch (n) {
              El(
                e,
                t,
                n
              );
            }
          else
            try {
              Ul.removeChild(e.stateNode), yl = !0;
            } catch (n) {
              El(
                e,
                t,
                n
              );
            }
        break;
      case 18:
        Ul !== null && (vt ? (l = Ul, vm(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          e.stateNode
        ), ru(l)) : vm(Ul, e.stateNode));
        break;
      case 4:
        a = Ul, u = vt, Ul = e.stateNode.containerInfo, vt = !0, Qt(
          l,
          t,
          e
        ), Ul = a, vt = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Be(2, e, t), Tl || Be(4, e, t), Qt(
          l,
          t,
          e
        );
        break;
      case 1:
        Tl || (et(e, t), a = e.stateNode, typeof a.componentWillUnmount == "function" && dd(
          e,
          t,
          a
        )), Qt(
          l,
          t,
          e
        );
        break;
      case 21:
        Qt(
          l,
          t,
          e
        );
        break;
      case 22:
        Tl = (a = Tl) || e.memoizedState !== null, Qt(
          l,
          t,
          e
        ), Tl = a;
        break;
      case 30:
        et(e, t), Qt(
          l,
          t,
          e
        );
        break;
      case 7:
        Tl || et(e, t), Qt(
          l,
          t,
          e
        );
        break;
      default:
        Qt(
          l,
          t,
          e
        );
    }
  }
  function Ad(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null))) {
      l = l.dehydrated;
      try {
        ru(l);
      } catch (e) {
        El(t, t.return, e);
      }
    }
  }
  function Od(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        ru(l);
      } catch (e) {
        El(t, t.return, e);
      }
  }
  function Kv(l) {
    switch (l.tag) {
      case 31:
      case 13:
      case 19:
        var t = l.stateNode;
        return t === null && (t = l.stateNode = new Ed()), t;
      case 22:
        return l = l.stateNode, t = l._retryCache, t === null && (t = l._retryCache = new Ed()), t;
      default:
        throw Error(r(435, l.tag));
    }
  }
  function vi(l, t) {
    var e = Kv(l);
    t.forEach(function(a) {
      if (!e.has(a)) {
        e.add(a);
        var u = u0.bind(null, l, a);
        a.then(u, u);
      }
    });
  }
  function st(l, t, e) {
    var a = t.deletions;
    if (a !== null)
      for (var u = 0; u < a.length; u++) {
        var n = a[u], i = l, f = t, s = f;
        l: for (; s !== null; ) {
          switch (s.tag) {
            case 27:
              if (Le(s.type)) {
                Ul = s.stateNode, vt = !1;
                break l;
              }
              break;
            case 5:
              Ul = s.stateNode, vt = !1;
              break l;
            case 3:
            case 4:
              Ul = s.stateNode.containerInfo, vt = !0;
              break l;
          }
          s = s.return;
        }
        if (Ul === null) throw Error(r(160));
        zd(i, f, n), Ul = null, vt = !1, i = n.alternate, i !== null && (i.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Cd(t, l, e), t = t.sibling;
  }
  var wt = null;
  function Cd(l, t, e) {
    var a = l.alternate, u = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (u & 4 && (a = l.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var n = 0; n < a.length; n++) {
            var i = a[n];
            i.ref.impl = i.nextImpl;
          }
        st(t, l, e), ot(l), u & 4 && (Be(3, l, l.return), Zu(3, l), Be(5, l, l.return));
        break;
      case 1:
        st(t, l, e), ot(l), u & 512 && (Tl || a === null || et(a, a.return)), u & 64 && Fl && (l = l.updateQueue, l !== null && (t = l.callbacks, t !== null && (e = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = e === null ? t : e.concat(t))));
        break;
      case 26:
        if (n = wt, st(t, l, e), ot(l), u & 512 && (Tl || a === null || et(a, a.return)), u & 4)
          if (u = a !== null ? a.memoizedState : null, e = l.memoizedState, a === null)
            if (e === null)
              if (l.stateNode === null)
                if (Fl)
                  l.stateNode = dm(
                    l.type,
                    l.memoizedProps,
                    t.containerInfo,
                    l
                  );
                else {
                  l: {
                    t = l.type, e = l.memoizedProps, u = n.ownerDocument || n;
                    t: switch (t) {
                      case "title":
                        a = u.getElementsByTagName("title")[0], (!a || a[gu] || a[Il] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = u.createElement(t), u.head.insertBefore(
                          a,
                          u.querySelector("head > title")
                        )), at(a, t, e), a[Il] = l, Jl(a), t = a;
                        break l;
                      case "link":
                        if (n = qm(
                          "link",
                          "href",
                          u
                        ).get(t + (e.href || ""))) {
                          for (i = 0; i < n.length; i++)
                            if (a = n[i], a.getAttribute("href") === (e.href == null || e.href === "" ? null : e.href) && a.getAttribute("rel") === (e.rel == null ? null : e.rel) && a.getAttribute("title") === (e.title == null ? null : e.title) && a.getAttribute("crossorigin") === (e.crossOrigin == null ? null : e.crossOrigin)) {
                              n.splice(i, 1);
                              break t;
                            }
                        }
                        a = u.createElement(t), at(a, t, e), u.head.appendChild(a);
                        break;
                      case "meta":
                        if (n = qm(
                          "meta",
                          "content",
                          u
                        ).get(t + (e.content || ""))) {
                          for (i = 0; i < n.length; i++)
                            if (a = n[i], a.getAttribute("content") === (e.content == null ? null : "" + e.content) && a.getAttribute("name") === (e.name == null ? null : e.name) && a.getAttribute("property") === (e.property == null ? null : e.property) && a.getAttribute("http-equiv") === (e.httpEquiv == null ? null : e.httpEquiv) && a.getAttribute("charset") === (e.charSet == null ? null : e.charSet)) {
                              n.splice(i, 1);
                              break t;
                            }
                        }
                        a = u.createElement(t), at(a, t, e), u.head.appendChild(a);
                        break;
                      default:
                        throw Error(r(468, t));
                    }
                    a[Il] = l, Jl(a), t = a;
                  }
                  l.stateNode = t;
                }
              else
                Fl || vs(n, l.type, l.stateNode);
            else
              l.stateNode = Hm(
                n,
                e,
                l.memoizedProps
              );
          else
            u !== e ? (u === null ? (t = a.stateNode, t === null || Tl || t.parentNode.removeChild(t)) : u.count--, e === null ? Fl || vs(n, l.type, l.stateNode) : Hm(n, e, l.memoizedProps)) : e === null && l.stateNode !== null && Tf(
              l,
              l.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        st(t, l, e), ot(l), u & 512 && (Tl || a === null || et(a, a.return)), a !== null && u & 4 && Tf(
          l,
          l.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (n = le, le = !1, st(t, l, e), le = n, ot(l), u & 512 && (Tl || a === null || et(a, a.return)), l.flags & 32) {
          t = l.stateNode;
          try {
            Oa(t, ""), yl = !0;
          } catch (b) {
            El(l, l.return, b);
          }
        }
        u & 4 && l.stateNode != null && (t = l.memoizedProps, Tf(
          l,
          t,
          a !== null ? a.memoizedProps : t
        )), u & 1024 && (Of = !0);
        break;
      case 6:
        if (st(t, l, e), ot(l), u & 4) {
          if (l.stateNode === null)
            throw Error(r(162));
          t = l.memoizedProps, e = l.stateNode;
          try {
            e.nodeValue = t, yl = !0;
          } catch (b) {
            El(l, l.return, b);
          }
        }
        break;
      case 3:
        if (yl = !1, pi = null, n = wt, wt = ln(t.containerInfo), st(t, l, e), wt = n, ot(l), u & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            ru(t.containerInfo);
          } catch (b) {
            El(l, l.return, b);
          }
        Of && (Of = !1, pd(l)), yl = !1;
        break;
      case 4:
        u = le, le = Fl, a = Fs(), n = wt, wt = ln(
          l.stateNode.containerInfo
        ), st(t, l, e), ot(l), wt = n, yl && Lu && (mi = !0), yl = a, le = u;
        break;
      case 12:
        st(t, l, e), ot(l);
        break;
      case 31:
        st(t, l, e), ot(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, vi(l, t)));
        break;
      case 13:
        st(t, l, e), ot(l), l.child.flags & 8192 && l.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Si = St()), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, vi(l, t)));
        break;
      case 22:
        n = l.memoizedState !== null, i = a !== null && a.memoizedState !== null;
        var f = Fl, s = Tl, y = le;
        Fl = f || n, le = y || n, Tl = s || i, st(t, l, e), Tl = s, le = y, Fl = f, ot(l), u & 8192 && (t = l.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, !n || a === null || i || Fl || Tl || (t = i || Tl, e = Fl, a = Tl, Fl = n || Fl, Tl = t, Ge(l, 2), Fl = e, Tl = a), !n && le || pf(l, n)), u & 4 && (t = l.updateQueue, t !== null && (e = t.retryQueue, e !== null && (t.retryQueue = null, vi(l, e))));
        break;
      case 19:
        st(t, l, e), ot(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, vi(l, t)));
        break;
      case 30:
        u & 512 && (Tl || a === null || et(a, a.return)), u = Fs(), n = Lu, i = (e & 335544064) === e, f = l.memoizedProps, Lu = i && oe(
          f.default,
          f.update
        ) !== "none", st(t, l, e), ot(l), i && a !== null && yl && (l.flags |= 4), Lu = n, yl = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (Tl || a === null || et(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = l);
      default:
        st(t, l, e), ot(l);
    }
  }
  function ot(l) {
    var t = l.flags;
    if (t & 2) {
      try {
        for (var e, a = l.return; a !== null; ) {
          if (hd(a)) {
            e = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var u = l.return; u !== null; ) {
          if (Sf(u)) {
            var n = u.stateNode;
            a === null ? a = [n] : a.push(n);
          }
          if (gf(u)) break;
          u = u.return;
        }
        var i = a;
        if (e == null) throw Error(r(160));
        switch (e.tag) {
          case 27:
            var f = e.stateNode, s = Nf(l);
            si(
              l,
              s,
              f,
              i
            );
            break;
          case 5:
            var y = e.stateNode;
            e.flags & 32 && (Oa(y, ""), e.flags &= -33);
            var b = Nf(l);
            si(
              l,
              b,
              y,
              i
            );
            break;
          case 3:
          case 4:
            var E = e.stateNode.containerInfo, m = Nf(l);
            Ef(
              l,
              m,
              E,
              i
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (S) {
        El(l, l.return, S);
      }
      l.flags &= -3;
    }
    t & 4096 && (l.flags &= -4097);
  }
  function pd(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var t = l;
        pd(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, ou = !0, t.reset(), ou = !1), l = l.sibling;
      }
  }
  function Ja(l, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Dd(t, l), t = t.sibling;
    else Nd(t);
  }
  function Dd(l, t) {
    var e = l.alternate;
    if (e === null) jf(l, !1);
    else
      switch (l.tag) {
        case 3:
          if (Cf = te = !1, gd(), Ja(t, l), !te && !mi) {
            if (l = It, l !== null)
              for (var a = 0; a < l.length; a += 3) {
                e = l[a];
                var u = l[a + 1];
                Sm(e, l[a + 2]), e = e.ownerDocument.documentElement, e !== null && e.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + u + ")"
                  }
                );
              }
            l = t.containerInfo, l = l.nodeType === 9 ? l.documentElement : l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "" && (l.style.viewTransitionName = "none", l.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), l.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), Cf = !0;
          }
          It = null;
          break;
        case 5:
          Ja(t, l);
          break;
        case 4:
          a = te, te = !1, Ja(t, l), te && (mi = !0), te = a;
          break;
        case 22:
          l.memoizedState === null && (e.memoizedState !== null ? jf(l, !1) : Ja(t, l));
          break;
        case 30:
          a = te, u = gd(), te = !1, Ja(t, l), te && (l.flags |= 4);
          var n = l.memoizedProps, i = l.stateNode;
          t = se(n, i), i = se(e.memoizedProps, i);
          var f = oe(n.default, n.update);
          f === "none" ? t = !1 : (n = e.memoizedState, e.memoizedState = null, e = l.child, ht = 0, t = Af(
            l,
            e,
            t,
            i,
            f,
            n,
            !0
          ), ht !== (n === null ? 0 : n.length) && (l.flags |= 32)), (l.flags & 4) !== 0 && t ? (lu(
            l,
            l.memoizedProps.onUpdate
          ), It = u) : u !== null && (u.push.apply(u, It), It = u), te = (l.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Ja(t, l);
      }
  }
  function ee(l, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        jd(l, t.alternate, t), t = t.sibling;
  }
  function Ge(l, t) {
    for (l = l.child; l !== null; ) {
      var e = l, a = t;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Be(4, e, e.return), Ge(
            e,
            a
          );
          break;
        case 1:
          et(e, e.return);
          var u = e.stateNode;
          typeof u.componentWillUnmount == "function" && dd(
            e,
            e.return,
            u
          ), Ge(
            e,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && pm(
            e.stateNode,
            e.type,
            e.memoizedProps
          );
        case 5:
          et(e, e.return), e.tag !== 5 && e.tag !== 27 || Vu(e), Ge(
            e,
            a
          );
          break;
        case 6:
          Vu(e);
          break;
        case 26:
          et(e, e.return), u = e.stateNode, e.memoizedState !== null || u === null || Tl || u.parentNode.removeChild(u), Ge(
            e,
            a
          );
          break;
        case 22:
          e.memoizedState === null && Ge(
            e,
            a
          );
          break;
        case 30:
          et(e, e.return), Ge(
            e,
            a
          );
          break;
        case 7:
          et(e, e.return);
        default:
          Ge(
            e,
            a
          );
      }
      l = l.sibling;
    }
  }
  function Zt(l, t, e) {
    for (e = (t.subtreeFlags & 8772) !== 0 ? e : e & -2, t = t.child; t !== null; ) {
      var a = t.alternate, u = l, n = t, i = n.flags, f = (e & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Zt(
            u,
            n,
            e
          ), Zu(4, n);
          break;
        case 1:
          if (Zt(
            u,
            n,
            e
          ), a = n, u = a.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (b) {
              El(a, a.return, b);
            }
          if (a = n, u = a.updateQueue, u !== null) {
            var s = a.stateNode;
            try {
              var y = u.shared.hiddenCallbacks;
              if (y !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < y.length; u++)
                  Po(y[u], s);
            } catch (b) {
              El(a, a.return, b);
            }
          }
          f && i & 64 && rd(n), kt(n, n.return);
          break;
        case 27:
          (e & 2) !== 0 && vd(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || md(n), Zt(
            u,
            n,
            e
          ), f && a === null && i & 4 && bf(n), kt(n, n.return);
          break;
        case 6:
          md(n);
          break;
        case 26:
          s = n.stateNode, n.memoizedState !== null || s === null || Fl || vs(
            ln(s.ownerDocument),
            n.type,
            s
          ), Zt(
            u,
            n,
            e
          ), f && a === null && i & 4 && bf(n), kt(n, n.return);
          break;
        case 12:
          Zt(
            u,
            n,
            e
          );
          break;
        case 31:
          Zt(
            u,
            n,
            e
          ), f && i & 4 && Ad(u, n);
          break;
        case 13:
          Zt(
            u,
            n,
            e
          ), f && i & 4 && Od(u, n);
          break;
        case 22:
          n.memoizedState === null && Zt(
            u,
            n,
            e
          ), kt(n, n.return);
          break;
        case 30:
          Zt(
            u,
            n,
            e
          ), kt(n, n.return);
          break;
        case 7:
          kt(n, n.return);
        default:
          Zt(
            u,
            n,
            e
          );
      }
      t = t.sibling;
    }
  }
  function Uf(l, t) {
    var e = null;
    l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== e && (l != null && l.refCount++, e != null && pu(e));
  }
  function Mf(l, t) {
    l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && pu(l));
  }
  function qt(l, t, e, a) {
    var u = (e & 335544064) === e;
    if (t.subtreeFlags & (u ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Ud(
          l,
          t,
          e,
          a
        ), t = t.sibling;
    else u && Td(t);
  }
  function Ud(l, t, e, a) {
    var u = (e & 335544064) === e;
    u && t.alternate === null && t.return !== null && t.return.alternate !== null && di(t);
    var n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        qt(
          l,
          t,
          e,
          a
        ), n & 2048 && Zu(9, t);
        break;
      case 1:
        qt(
          l,
          t,
          e,
          a
        );
        break;
      case 3:
        qt(
          l,
          t,
          e,
          a
        ), u && Cf && (l = l.containerInfo, l = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, l.style.viewTransitionName === "root" && (l.style.viewTransitionName = ""), l = l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "none" && (l.style.viewTransitionName = "")), n & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== n && (t.refCount++, n != null && pu(n)));
        break;
      case 12:
        if (n & 2048) {
          qt(
            l,
            t,
            e,
            a
          ), n = t.stateNode;
          try {
            var i = t.memoizedProps, f = i.id, s = i.onPostCommit;
            typeof s == "function" && s(
              f,
              t.alternate === null ? "mount" : "update",
              n.passiveEffectDuration,
              -0
            );
          } catch (y) {
            El(t, t.return, y);
          }
        } else
          qt(
            l,
            t,
            e,
            a
          );
        break;
      case 31:
        qt(
          l,
          t,
          e,
          a
        );
        break;
      case 13:
        qt(
          l,
          t,
          e,
          a
        );
        break;
      case 23:
        break;
      case 22:
        i = t.stateNode, f = t.alternate, t.memoizedState !== null ? (u && f !== null && f.memoizedState === null && di(f), i._visibility & 2 ? qt(
          l,
          t,
          e,
          a
        ) : Ku(
          l,
          t
        )) : (u && f !== null && f.memoizedState !== null && di(t), i._visibility & 2 ? qt(
          l,
          t,
          e,
          a
        ) : (i._visibility |= 2, $a(
          l,
          t,
          e,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), n & 2048 && Uf(f, t);
        break;
      case 24:
        qt(
          l,
          t,
          e,
          a
        ), n & 2048 && Mf(t.alternate, t);
        break;
      case 30:
        u && (n = t.alternate, n !== null && (Pt(n.child, !0), Pt(t.child, !0))), qt(
          l,
          t,
          e,
          a
        );
        break;
      default:
        qt(
          l,
          t,
          e,
          a
        );
    }
  }
  function $a(l, t, e, a, u) {
    for (u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = l, i = t, f = e, s = a, y = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          $a(
            n,
            i,
            f,
            s,
            u
          ), Zu(8, i);
          break;
        case 23:
          break;
        case 22:
          var b = i.stateNode;
          i.memoizedState !== null ? b._visibility & 2 ? $a(
            n,
            i,
            f,
            s,
            u
          ) : Ku(
            n,
            i
          ) : (b._visibility |= 2, $a(
            n,
            i,
            f,
            s,
            u
          )), u && y & 2048 && Uf(
            i.alternate,
            i
          );
          break;
        case 24:
          $a(
            n,
            i,
            f,
            s,
            u
          ), u && y & 2048 && Mf(i.alternate, i);
          break;
        default:
          $a(
            n,
            i,
            f,
            s,
            u
          );
      }
      t = t.sibling;
    }
  }
  function Ku(l, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var e = l, a = t, u = a.flags;
        switch (a.tag) {
          case 22:
            Ku(e, a), u & 2048 && Uf(
              a.alternate,
              a
            );
            break;
          case 24:
            Ku(e, a), u & 2048 && Mf(a.alternate, a);
            break;
          default:
            Ku(e, a);
        }
        t = t.sibling;
      }
  }
  var ya = 8192;
  function ga(l, t, e) {
    if (l.subtreeFlags & ya)
      for (l = l.child; l !== null; )
        Md(
          l,
          t,
          e
        ), l = l.sibling;
  }
  function Md(l, t, e) {
    switch (l.tag) {
      case 26:
        ga(
          l,
          t,
          e
        ), l.flags & ya && (l.memoizedState !== null ? I0(
          e,
          wt,
          l.memoizedState,
          l.memoizedProps
        ) : (l = l.stateNode, (t & 335544128) === t && Xm(e, l)));
        break;
      case 5:
        ga(
          l,
          t,
          e
        ), l.flags & ya && (l = l.stateNode, (t & 335544128) === t && Xm(e, l));
        break;
      case 3:
      case 4:
        var a = wt;
        wt = ln(l.stateNode.containerInfo), ga(
          l,
          t,
          e
        ), wt = a;
        break;
      case 22:
        l.memoizedState === null && (a = l.alternate, a !== null && a.memoizedState !== null ? (a = ya, ya = 16777216, ga(
          l,
          t,
          e
        ), ya = a) : ga(
          l,
          t,
          e
        ));
        break;
      case 30:
        if ((l.flags & ya) !== 0 && (a = l.memoizedProps.name, a != null && a !== "auto")) {
          var u = l.stateNode;
          u.paired = null, _t === null && (_t = /* @__PURE__ */ new Map()), _t.set(a, u);
        }
        ga(
          l,
          t,
          e
        );
        break;
      default:
        ga(
          l,
          t,
          e
        );
    }
  }
  function Rd(l) {
    var t = l.alternate;
    if (t !== null && (l = t.child, l !== null)) {
      t.child = null;
      do
        t = l.sibling, l.sibling = null, l = t;
      while (l !== null);
    }
  }
  function Ju(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var e = 0; e < t.length; e++) {
          var a = t[e];
          Wl = a, qd(
            a,
            l
          );
        }
      Rd(l);
    }
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; )
        Hd(l), l = l.sibling;
  }
  function Hd(l) {
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Ju(l), l.flags & 2048 && Be(9, l, l.return);
        break;
      case 3:
        Ju(l);
        break;
      case 12:
        Ju(l);
        break;
      case 22:
        var t = l.stateNode;
        l.memoizedState !== null && t._visibility & 2 && (l.return === null || l.return.tag !== 13) ? (t._visibility &= -3, yi(l)) : Ju(l);
        break;
      default:
        Ju(l);
    }
  }
  function yi(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var e = 0; e < t.length; e++) {
          var a = t[e];
          Wl = a, qd(
            a,
            l
          );
        }
      Rd(l);
    }
    for (l = l.child; l !== null; ) {
      switch (t = l, t.tag) {
        case 0:
        case 11:
        case 15:
          Be(8, t, t.return), yi(t);
          break;
        case 22:
          e = t.stateNode, e._visibility & 2 && (e._visibility &= -3, yi(t));
          break;
        default:
          yi(t);
      }
      l = l.sibling;
    }
  }
  function qd(l, t) {
    for (; Wl !== null; ) {
      var e = Wl;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          Be(8, e, t);
          break;
        case 23:
        case 22:
          if (e.memoizedState !== null && e.memoizedState.cachePool !== null) {
            var a = e.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          pu(e.memoizedState.cache);
      }
      if (a = e.child, a !== null) a.return = e, Wl = a;
      else
        l: for (e = l; Wl !== null; ) {
          a = Wl;
          var u = a.sibling, n = a.return;
          if (xd(a), a === e) {
            Wl = null;
            break l;
          }
          if (u !== null) {
            u.return = n, Wl = u;
            break l;
          }
          Wl = n;
        }
    }
  }
  var Jv = {
    getCacheForType: function(l) {
      var t = Pl(Ql), e = t.data.get(l);
      return e === void 0 && (e = l(), t.data.set(l, e)), e;
    },
    cacheSignal: function() {
      return Pl(Ql).controller.signal;
    }
  }, $v = typeof WeakMap == "function" ? WeakMap : Map, bl = 0, zl = null, cl = null, sl = 0, Nl = 0, xt = null, Xe = !1, Fa = !1, Rf = !1, be = 0, Yl = 0, Qe = 0, Sa = 0, gi = 0, zt = 0, Wa = 0, $u = null, yt = null, Hf = !1, Si = 0, Yd = 0, bi = 1 / 0, Ti = null, we = null, Ml = 0, Vt = null, ba = null, ae = 0, qf = 0, Yf = null, Bd = null, ka = null, Ia = null, Pa = null, Fu = 0, Ni = null;
  function At() {
    return (bl & 2) !== 0 && sl !== 0 ? sl & -sl : J.T !== null ? Jf() : Xs();
  }
  function Gd() {
    if (zt === 0)
      if ((sl & 536870912) === 0 || nl) {
        var l = vn;
        vn <<= 1, (vn & 3932160) === 0 && (vn = 262144), zt = l;
      } else zt = 536870912;
    return l = lt.current, l !== null && (l.flags |= 32), zt;
  }
  function lu(l, t) {
    if (t != null) {
      var e = l.stateNode, a = e.ref;
      a === null && (a = e.ref = bm(
        se(l.memoizedProps, e)
      )), Ia === null && (Ia = []), Ia.push(t.bind(null, a));
    }
  }
  function gt(l, t, e) {
    (l === zl && (Nl === 2 || Nl === 9) || l.cancelPendingCommit !== null) && (tu(l, 0), Ze(
      l,
      sl,
      zt,
      !1
    )), yu(l, e), ((bl & 2) === 0 || l !== zl) && (l === zl && ((bl & 2) === 0 && (Sa |= e), Yl === 4 && Ze(
      l,
      sl,
      zt,
      !1
    )), ue(l));
  }
  function Xd(l, t, e) {
    if ((bl & 6) !== 0) throw Error(r(327));
    var a = !e && (t & 127) === 0 && (t & l.expiredLanes) === 0 || vu(l, t), u = a ? kv(l, t) : Gf(l, t, !0), n = a;
    do {
      if (u === 0) {
        Fa && !a && Ze(l, t, 0, !1);
        break;
      } else {
        if (e = l.current.alternate, n && !Fv(e)) {
          u = Gf(l, t, !1), n = !1;
          continue;
        }
        if (u === 2) {
          if (n = t, l.errorRecoveryDisabledLanes & n)
            var i = 0;
          else
            i = l.pendingLanes & -536870913, i = i !== 0 ? i : i & 536870912 ? 536870912 : 0;
          if (i !== 0) {
            t = i;
            l: {
              var f = l;
              u = $u;
              var s = f.current.memoizedState.isDehydrated;
              if (s && (tu(f, i).flags |= 256), i = Gf(
                f,
                i,
                !1
              ), i !== 2 && i !== 6) {
                if (Rf && !s) {
                  f.errorRecoveryDisabledLanes |= n, Sa |= n, u = 4;
                  break l;
                }
                n = yt, yt = u, n !== null && (yt === null ? yt = n : yt.push.apply(
                  yt,
                  n
                ));
              }
              u = i;
            }
            if (n = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          tu(l, 0), Ze(l, t, 0, !0);
          break;
        }
        l: {
          switch (a = l, n = u, n) {
            case 0:
            case 1:
              throw Error(r(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Ze(
                a,
                t,
                zt,
                !Xe
              );
              break l;
            case 2:
              yt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((t & 62914560) === t && (u = Si + 300 - St(), 10 < u)) {
            if (Ze(
              a,
              t,
              zt,
              !Xe
            ), gn(a, 0, !0) !== 0) break l;
            ae = t, a.timeoutHandle = us(
              Qd.bind(
                null,
                a,
                e,
                yt,
                Ti,
                Hf,
                t,
                zt,
                Sa,
                Wa,
                Xe,
                n,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break l;
          }
          Qd(
            a,
            e,
            yt,
            Ti,
            Hf,
            t,
            zt,
            Sa,
            Wa,
            Xe,
            n,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    ue(l);
  }
  function Qd(l, t, e, a, u, n, i, f, s, y, b, E, m, S) {
    l.timeoutHandle = -1;
    var U = t.subtreeFlags, G = (n & 335544064) === n;
    if (E = null, (G || U & 8192 || (U & 16785408) === 16785408) && (E = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: $t
    }, _t = null, Md(
      t,
      n,
      E
    ), G && (U = E, G = l.containerInfo, G = (G.nodeType === 9 ? G : G.ownerDocument).__reactViewTransition, G != null && (U.count++, U.waitingForViewTransition = !0, U = an.bind(U), G.finished.then(U, U))), U = (n & 62914560) === n ? Si - St() : (n & 4194048) === n ? Yd - St() : 0, U = P0(
      E,
      U
    ), U !== null)) {
      ae = n, l.cancelPendingCommit = U(
        Fd.bind(
          null,
          l,
          t,
          n,
          e,
          a,
          u,
          i,
          f,
          s,
          y,
          b,
          E,
          null,
          m,
          S
        )
      ), Ze(l, n, i, !y);
      return;
    }
    Fd(
      l,
      t,
      n,
      e,
      a,
      u,
      i,
      f,
      s,
      y,
      b,
      E
    );
  }
  function Fv(l) {
    for (var t = l; ; ) {
      var e = t.tag;
      if ((e === 0 || e === 11 || e === 15) && t.flags & 16384 && (e = t.updateQueue, e !== null && (e = e.stores, e !== null)))
        for (var a = 0; a < e.length; a++) {
          var u = e[a], n = u.getSnapshot;
          u = u.value;
          try {
            if (!Et(n(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (e = t.child, t.subtreeFlags & 16384 && e !== null)
        e.return = t, t = e;
      else {
        if (t === l) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === l) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Ze(l, t, e, a) {
    t = Hs(l, t), t &= ~gi, t &= ~Sa, l.suspendedLanes |= t, l.pingedLanes &= ~t, a && (l.warmLanes |= t), a = l.expirationTimes;
    for (var u = t; 0 < u; ) {
      var n = 31 - Tt(u), i = 1 << n;
      a[n] = -1, u &= ~i;
    }
    e !== 0 && Ys(l, e, t);
  }
  function Ei() {
    return (bl & 6) === 0 ? (Wu(0), !1) : !0;
  }
  function Bf() {
    if (cl !== null) {
      if (Nl === 0)
        var l = cl.return;
      else
        l = cl, me = ia = null, Lc(l), Qa = null, Mu = 0, l = cl;
      for (; l !== null; )
        od(l.alternate, l), l = l.return;
      cl = null;
    }
  }
  function tu(l, t) {
    var e = l.timeoutHandle;
    return e !== -1 && (l.timeoutHandle = -1, b0(e)), e = l.cancelPendingCommit, e !== null && (l.cancelPendingCommit = null, e()), ae = 0, Bf(), zl = l, cl = e = re(l.current, null), sl = t, Nl = 0, xt = null, Xe = !1, Fa = vu(l, t), Rf = !1, Wa = zt = gi = Sa = Qe = Yl = 0, yt = $u = null, Hf = !1, be = Hs(l, t), pn(), e;
  }
  function wd(l, t) {
    al = null, J.H = ti, t === Xa || t === Qn ? (t = Fo(), Nl = 3) : t === Uc ? (t = Fo(), Nl = 4) : Nl = t === cf ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, xt = t, cl === null && (Yl = 1, ei(
      l,
      Ut(t, l.current)
    ));
  }
  function Zd() {
    var l = lt.current;
    return l === null ? !0 : (sl & 4194048) === sl ? it === null : (sl & 62914560) === sl || (sl & 536870912) !== 0 ? l === it : !1;
  }
  function Vd() {
    var l = J.H;
    return J.H = ti, l === null ? ti : l;
  }
  function Ld() {
    var l = J.A;
    return J.A = Jv, l;
  }
  function ji() {
    Yl = 4, Xe || (sl & 4194048) !== sl && lt.current !== null || (Fa = !0), (Qe & 134217727) === 0 && (Sa & 134217727) === 0 || zl === null || Ze(
      zl,
      sl,
      zt,
      !1
    );
  }
  function Gf(l, t, e) {
    var a = bl;
    bl |= 2;
    var u = Vd(), n = Ld();
    (zl !== l || sl !== t) && (Ti = null, tu(l, t)), t = !1;
    var i = Yl;
    l: do
      try {
        if (Nl !== 0 && cl !== null) {
          var f = cl, s = xt;
          switch (Nl) {
            case 8:
              Bf(), i = 6;
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              lt.current === null && (t = !0);
              var y = Nl;
              if (Nl = 0, xt = null, eu(l, f, s, y), e && Fa) {
                i = 0;
                break l;
              }
              break;
            default:
              y = Nl, Nl = 0, xt = null, eu(l, f, s, y);
          }
        }
        Wv(), i = Yl;
        break;
      } catch (b) {
        wd(l, b);
      }
    while (!0);
    return t && l.shellSuspendCounter++, me = ia = null, bl = a, J.H = u, J.A = n, cl === null && (zl = null, sl = 0, pn()), i;
  }
  function Wv() {
    for (; cl !== null; ) Kd(cl);
  }
  function kv(l, t) {
    var e = bl;
    bl |= 2;
    var a = Vd(), u = Ld();
    zl !== l || sl !== t ? (Ti = null, bi = St() + 500, tu(l, t)) : Fa = vu(
      l,
      t
    );
    l: do
      try {
        if (Nl !== 0 && cl !== null) {
          t = cl;
          var n = xt;
          t: switch (Nl) {
            case 1:
              Nl = 0, xt = null, eu(l, t, n, 1);
              break;
            case 2:
            case 9:
              if (Jo(n)) {
                Nl = 0, xt = null, Jd(t);
                break;
              }
              t = function() {
                Nl !== 2 && Nl !== 9 || zl !== l || (Nl = 7), ue(l);
              }, n.then(t, t);
              break l;
            case 3:
              Nl = 7;
              break l;
            case 4:
              Nl = 5;
              break l;
            case 7:
              Jo(n) ? (Nl = 0, xt = null, Jd(t)) : (Nl = 0, xt = null, eu(l, t, n, 7));
              break;
            case 5:
              var i = null;
              switch (cl.tag) {
                case 26:
                  i = cl.memoizedState;
                case 5:
                case 27:
                  var f = cl;
                  if (i ? Bm(i) : f.stateNode.complete) {
                    Nl = 0, xt = null;
                    var s = f.sibling;
                    if (s !== null) cl = s;
                    else {
                      var y = f.return;
                      y !== null ? (cl = y, _i(y)) : cl = null;
                    }
                    break t;
                  }
              }
              Nl = 0, xt = null, eu(l, t, n, 5);
              break;
            case 6:
              Nl = 0, xt = null, eu(l, t, n, 6);
              break;
            case 8:
              Bf(), Yl = 6;
              break l;
            default:
              throw Error(r(462));
          }
        }
        Iv();
        break;
      } catch (b) {
        wd(l, b);
      }
    while (!0);
    return me = ia = null, J.H = a, J.A = u, bl = e, cl !== null ? 0 : (zl = null, sl = 0, pn(), Yl);
  }
  function Iv() {
    for (; cl !== null && !vh(); )
      Kd(cl);
  }
  function Kd(l) {
    var t = fd(l.alternate, l, be);
    l.memoizedProps = l.pendingProps, t === null ? _i(l) : cl = t;
  }
  function Jd(l) {
    var t = l, e = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = td(
          e,
          t,
          t.pendingProps,
          t.type,
          void 0,
          sl
        );
        break;
      case 11:
        t = td(
          e,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          sl
        );
        break;
      case 5:
        Lc(t);
        var a = t;
        a === $l && (nl ? (qn(a), a.tag === 5 && a.stateNode != null && (Ol = a.stateNode)) : (qn(a), nl = !0));
      default:
        od(e, t), t = cl = qo(t, be), t = fd(e, t, be);
    }
    l.memoizedProps = l.pendingProps, t === null ? _i(l) : cl = t;
  }
  function eu(l, t, e, a) {
    me = ia = null, Lc(t), Qa = null, Mu = 0;
    var u = t.return;
    try {
      if (Gv(
        l,
        u,
        t,
        e,
        sl
      )) {
        Yl = 1, ei(
          l,
          Ut(e, l.current)
        ), cl = null;
        return;
      }
    } catch (n) {
      if (u !== null) throw cl = u, n;
      Yl = 1, ei(
        l,
        Ut(e, l.current)
      ), cl = null;
      return;
    }
    t.flags & 32768 ? (nl || a === 1 ? l = !0 : Fa || (sl & 536870912) !== 0 ? l = !1 : (Xe = l = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = lt.current, a !== null && a.tag === 13 && (a.flags |= 16384))), $d(t, l)) : _i(t);
  }
  function _i(l) {
    var t = l;
    do {
      if ((t.flags & 32768) !== 0) {
        $d(
          t,
          Xe
        );
        return;
      }
      l = t.return;
      var e = Zv(
        t.alternate,
        t,
        be
      );
      if (e !== null) {
        cl = e;
        return;
      }
      if (t = t.sibling, t !== null) {
        cl = t;
        return;
      }
      cl = t = l;
    } while (t !== null);
    Yl === 0 && (Yl = 5);
  }
  function $d(l, t) {
    do {
      var e = Vv(l.alternate, l);
      if (e !== null) {
        e.flags &= 32767, cl = e;
        return;
      }
      if (e = l.return, e !== null && (e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null), !t && (l = l.sibling, l !== null)) {
        cl = l;
        return;
      }
      cl = l = e;
    } while (l !== null);
    Yl = 6, cl = null;
  }
  function Fd(l, t, e, a, u, n, i, f, s, y, b, E) {
    l.cancelPendingCommit = null;
    do
      xi();
    while (Ml !== 0);
    if ((bl & 6) !== 0) throw Error(r(327));
    if (t !== null) {
      if (t === l.current) throw Error(r(177));
      l === zl && (cl = zl = null, sl = 0), ba = t, Vt = l, ae = e, Yf = u, Bd = a, Pv(
        l,
        t,
        e,
        i,
        f,
        s,
        E
      );
    }
  }
  function Pv(l, t, e, a, u, n, i) {
    var f = t.lanes | t.childLanes;
    if (qf = f, f |= bc, xh(
      l,
      e,
      f,
      a,
      u,
      n
    ), Ia = null, (e & 335544064) === e ? (Pa = Av(l), a = 10262) : (Pa = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, n0(mn, function() {
      return Zf(), null;
    })) : (l.callbackNode = null, l.callbackPriority = 0), oi = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = J.T, J.T = null, u = tl.p, tl.p = 2, n = bl, bl |= 4;
      try {
        Lv(l, t, e);
      } finally {
        bl = n, tl.p = u, J.T = a;
      }
    }
    Ml = 1, oi ? ka = x0(
      i,
      l.containerInfo,
      Pa,
      Xf,
      Qf,
      t0,
      wf,
      Zf,
      l0
    ) : (Xf(), Qf(), wf());
  }
  function l0(l) {
    if (Ml !== 0) {
      var t = Vt.onRecoverableError;
      t(l, { componentStack: null });
    }
  }
  function t0() {
    Ml === 3 && (Ml = 0, Dd(ba, Vt), Ml = 4);
  }
  function Xf() {
    if (Ml === 1) {
      Ml = 0;
      var l = Vt, t = ba, e = ae, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = J.T, J.T = null;
        var u = tl.p;
        tl.p = 2;
        var n = bl;
        bl |= 4;
        try {
          Lu = mi = !1, Cd(t, l, e), e = ts;
          var i = zo(l.containerInfo), f = e.focusedElem, s = e.selectionRange;
          if (i !== f && f && f.ownerDocument && xo(
            f.ownerDocument.documentElement,
            f
          )) {
            if (s !== null && hc(f)) {
              var y = s.start, b = s.end;
              if (b === void 0 && (b = y), "selectionStart" in f)
                f.selectionStart = y, f.selectionEnd = Math.min(
                  b,
                  f.value.length
                );
              else {
                var E = f.ownerDocument || document, m = E && E.defaultView || window;
                if (m.getSelection) {
                  var S = m.getSelection(), U = f.textContent.length, G = Math.min(s.start, U), ul = s.end === void 0 ? G : Math.min(s.end, U);
                  !S.extend && G > ul && (i = ul, ul = G, G = i);
                  var v = _o(
                    f,
                    G
                  ), o = _o(
                    f,
                    ul
                  );
                  if (v && o && (S.rangeCount !== 1 || S.anchorNode !== v.node || S.anchorOffset !== v.offset || S.focusNode !== o.node || S.focusOffset !== o.offset)) {
                    var g = E.createRange();
                    g.setStart(v.node, v.offset), S.removeAllRanges(), G > ul ? (S.addRange(g), S.extend(o.node, o.offset)) : (g.setEnd(o.node, o.offset), S.addRange(g));
                  }
                }
              }
            }
            for (E = [], S = f; S = S.parentNode; )
              S.nodeType === 1 && E.push({
                element: S,
                left: S.scrollLeft,
                top: S.scrollTop
              });
            for (typeof f.focus == "function" && f.focus(), f = 0; f < E.length; f++) {
              var N = E[f];
              N.element.scrollLeft = N.left, N.element.scrollTop = N.top;
            }
          }
          ou = !!ls, ts = ls = null;
        } finally {
          bl = n, tl.p = u, J.T = a;
        }
      }
      l.current = t, Ml = 2;
    }
  }
  function Qf() {
    if (Ml === 2) {
      Ml = 0;
      var l = Vt, t = ba, e = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || e) {
        e = J.T, J.T = null;
        var a = tl.p;
        tl.p = 2;
        var u = bl;
        bl |= 4;
        try {
          jd(l, t.alternate, t);
        } finally {
          bl = u, tl.p = a, J.T = e;
        }
      }
      Ml = 3;
    }
  }
  function wf() {
    if (Ml === 4 || Ml === 3) {
      Ml = 0;
      var l = ka;
      ka = null, yh();
      var t = Vt, e = ba, a = ae, u = Bd, n = (a & 335544064) === a ? 10262 : 10256;
      if ((e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? Ml = 5 : (Ml = 0, ba = Vt = null, Wd(t, t.pendingLanes)), n = t.pendingLanes, n === 0 && (we = null), Wi(a), e = e.stateNode, bt && typeof bt.onCommitFiberRoot == "function")
        try {
          bt.onCommitFiberRoot(
            hu,
            e,
            void 0,
            (e.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        e = J.T, n = tl.p, tl.p = 2, J.T = null;
        try {
          for (var i = t.onRecoverableError, f = 0; f < u.length; f++) {
            var s = u[f];
            i(s.value, {
              componentStack: s.stack
            });
          }
        } finally {
          J.T = e, tl.p = n;
        }
      }
      if (u = Ia, i = Pa, Pa = null, u !== null && (Ia = null, i === null && (i = []), l !== null))
        for (s = 0; s < u.length; s++)
          e = (0, u[s])(
            i
          ), e !== void 0 && l.finished.finally(e);
      (ae & 3) !== 0 && xi(), ue(t), n = t.pendingLanes, (a & 261930) !== 0 && (n & 42) !== 0 ? t === Ni ? Fu++ : (Fu = 0, Ni = t) : (Fu = 0, Ni = null), Wu(0);
    }
  }
  function Wd(l, t) {
    (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, pu(t)));
  }
  function xi() {
    return ka !== null && (ka.skipTransition(), ka = null), Xf(), Qf(), wf(), Zf();
  }
  function Zf() {
    if (Ml !== 5) return !1;
    var l = Vt, t = qf;
    qf = 0;
    var e = Wi(ae), a = J.T, u = tl.p;
    try {
      tl.p = 32 > e ? 32 : e, J.T = null, e = Yf, Yf = null;
      var n = Vt, i = ae;
      if (Ml = 0, ba = Vt = null, ae = 0, (bl & 6) !== 0) throw Error(r(331));
      var f = bl;
      if (bl |= 4, Hd(n.current), Ud(
        n,
        n.current,
        i,
        e
      ), bl = f, Wu(0, !1), bt && typeof bt.onPostCommitFiberRoot == "function")
        try {
          bt.onPostCommitFiberRoot(hu, n);
        } catch {
        }
      return !0;
    } finally {
      tl.p = u, J.T = a, Wd(l, t);
    }
  }
  function kd(l, t, e) {
    t = Ut(e, t), t = nf(l.stateNode, t, 2), l = Re(l, t, 2), l !== null && (yu(l, 2), ue(l));
  }
  function El(l, t, e) {
    if (l.tag === 3)
      kd(l, l, e);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          kd(
            t,
            l,
            e
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (we === null || !we.has(a))) {
            l = Ut(e, l), e = Jr(2), a = Re(t, e, 2), a !== null && ($r(
              e,
              a,
              t,
              l
            ), yu(a, 2), ue(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function Vf(l, t, e) {
    var a = l.pingCache;
    if (a === null) {
      a = l.pingCache = new $v();
      var u = /* @__PURE__ */ new Set();
      a.set(t, u);
    } else
      u = a.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), a.set(t, u));
    u.has(e) || (Rf = !0, u.add(e), l = e0.bind(null, l, t, e), t.then(l, l));
  }
  function e0(l, t, e) {
    var a = l.pingCache;
    a !== null && a.delete(t), l.pingedLanes |= l.suspendedLanes & e, l.warmLanes &= ~e, zl === l && (sl & e) === e && ((Yl === 4 || Yl === 3 && (sl & 62914560) === sl && 300 > St() - Si) && (bl & 2) === 0 ? tu(l, 0) : gi |= e, Wa === sl && (Wa = 0)), ue(l);
  }
  function Id(l, t) {
    t === 0 && (t = qs()), l = aa(l, t), l !== null && (yu(l, t), ue(l));
  }
  function a0(l) {
    var t = l.memoizedState, e = 0;
    t !== null && (e = t.retryLane), Id(l, e);
  }
  function u0(l, t) {
    var e = 0;
    switch (l.tag) {
      case 31:
      case 13:
        var a = l.stateNode, u = l.memoizedState;
        u !== null && (e = u.retryLane);
        break;
      case 19:
        a = l.stateNode;
        break;
      case 22:
        a = l.stateNode._retryCache;
        break;
      default:
        throw Error(r(314));
    }
    a !== null && a.delete(t), Id(l, e);
  }
  function n0(l, t) {
    return Ki(l, t);
  }
  var au = null, uu = null, Lf = !1, zi = !1, Kf = !1, Ve = 0;
  function ue(l) {
    l !== uu && l.next === null && (uu === null ? au = uu = l : uu = uu.next = l), zi = !0, Lf || (Lf = !0, c0());
  }
  function Wu(l, t) {
    if (!Kf && zi) {
      Kf = !0;
      do
        for (var e = !1, a = au; a !== null; ) {
          if (l !== 0) {
            var u = a.pendingLanes;
            if (u === 0) var n = 0;
            else {
              var i = a.suspendedLanes, f = a.pingedLanes;
              n = (1 << 31 - Tt(42 | l) + 1) - 1, n &= u & ~(i & ~f), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (e = !0, em(a, n));
          } else
            n = sl, n = gn(
              a,
              a === zl ? n : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (n & 3) === 0 || vu(a, n) || (e = !0, em(a, n));
          a = a.next;
        }
      while (e);
      Kf = !1;
    }
  }
  function i0() {
    Pd();
  }
  function Pd() {
    zi = Lf = !1;
    var l = 0;
    Ve !== 0 && S0() && (l = Ve);
    for (var t = St(), e = null, a = au; a !== null; ) {
      var u = a.next, n = lm(a, t);
      n === 0 ? (a.next = null, e === null ? au = u : e.next = u, u === null && (uu = e)) : (e = a, (l !== 0 || (n & 3) !== 0) && (zi = !0)), a = u;
    }
    Ml !== 0 && Ml !== 5 || Wu(l), Ve !== 0 && (Ve = 0);
  }
  function lm(l, t) {
    for (var e = l.suspendedLanes, a = l.pingedLanes, u = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n; ) {
      var i = 31 - Tt(n), f = 1 << i, s = u[i];
      s === -1 ? ((f & e) === 0 || (f & a) !== 0) && (u[i] = _h(f, t)) : s <= t && (l.expiredLanes |= f), n &= ~f;
    }
    if (t = zl, e = sl, e = gn(
      l,
      l === t ? e : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a = l.callbackNode, e === 0 || l === t && (Nl === 2 || Nl === 9) || l.cancelPendingCommit !== null)
      return a !== null && a !== null && Ji(a), l.callbackNode = null, l.callbackPriority = 0;
    if ((e & 3) === 0 || vu(l, e)) {
      if (t = e & -e, t === l.callbackPriority) return t;
      switch (a !== null && Ji(a), Wi(e)) {
        case 2:
        case 8:
          e = Ms;
          break;
        case 32:
          e = mn;
          break;
        case 268435456:
          e = Rs;
          break;
        default:
          e = mn;
      }
      return a = tm.bind(null, l), e = Ki(e, a), l.callbackPriority = t, l.callbackNode = e, t;
    }
    return a !== null && a !== null && Ji(a), l.callbackPriority = 2, l.callbackNode = null, 2;
  }
  function tm(l, t) {
    if (Ml !== 0 && Ml !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var e = l.callbackNode;
    if (xi() && l.callbackNode !== e)
      return null;
    var a = sl;
    return a = gn(
      l,
      l === zl ? a : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a === 0 ? null : (Xd(l, a, t), lm(l, St()), l.callbackNode != null && l.callbackNode === e ? tm.bind(null, l) : null);
  }
  function em(l, t) {
    if (xi()) return null;
    Xd(l, t, !0);
  }
  function c0() {
    T0(function() {
      (bl & 6) !== 0 ? Ki(
        Us,
        i0
      ) : Pd();
    });
  }
  function Jf() {
    if (Ve === 0) {
      var l = sa;
      l === 0 && (l = hn, hn <<= 1, (hn & 261888) === 0 && (hn = 256)), Ve = l;
    }
    return Ve;
  }
  function am(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : En(l);
  }
  function f0(l, t, e, a, u) {
    if (t === "submit" && e && e.stateNode === u) {
      var n = am(
        (u[dt] || null).action
      ), i = a.submitter;
      i && (t = (t = i[dt] || null) ? am(t.formAction) : i.getAttribute("formAction"), t !== null && (n = t, i = null));
      var f = new zn(
        "action",
        "action",
        null,
        a,
        u
      );
      l.push({
        event: f,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Ve !== 0) {
                  var s = new FormData(u, i);
                  lf(
                    e,
                    {
                      pending: !0,
                      data: s,
                      method: u.method,
                      action: n
                    },
                    null,
                    s
                  );
                }
              } else
                typeof n == "function" && (f.preventDefault(), s = new FormData(u, i), lf(
                  e,
                  {
                    pending: !0,
                    data: s,
                    method: u.method,
                    action: n
                  },
                  n,
                  s
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var $f = 0; $f < Sc.length; $f++) {
    var Ff = Sc[$f], s0 = Ff.toLowerCase(), o0 = Ff[0].toUpperCase() + Ff.slice(1);
    Xt(
      s0,
      "on" + o0
    );
  }
  Xt(Co, "onAnimationEnd"), Xt(po, "onAnimationIteration"), Xt(Do, "onAnimationStart"), Xt("dblclick", "onDoubleClick"), Xt("focusin", "onFocus"), Xt("focusout", "onBlur"), Xt(bv, "onTransitionRun"), Xt(Tv, "onTransitionStart"), Xt(Nv, "onTransitionCancel"), Xt(Uo, "onTransitionEnd"), za("onMouseEnter", ["mouseout", "mouseover"]), za("onMouseLeave", ["mouseout", "mouseover"]), za("onPointerEnter", ["pointerout", "pointerover"]), za("onPointerLeave", ["pointerout", "pointerover"]), la(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), la(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), la("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), la(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), la(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), la(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var ku = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), r0 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ku)
  );
  function um(l, t) {
    t = (t & 4) !== 0;
    for (var e = 0; e < l.length; e++) {
      var a = l[e], u = a.event;
      a = a.listeners;
      l: {
        var n = void 0;
        if (t)
          for (var i = a.length - 1; 0 <= i; i--) {
            var f = a[i], s = f.instance, y = f.currentTarget;
            if (f = f.listener, s !== n && u.isPropagationStopped())
              break l;
            n = f, u.currentTarget = y;
            try {
              n(u);
            } catch (b) {
              Cn(b);
            }
            u.currentTarget = null, n = s;
          }
        else
          for (i = 0; i < a.length; i++) {
            if (f = a[i], s = f.instance, y = f.currentTarget, f = f.listener, s !== n && u.isPropagationStopped())
              break l;
            n = f, u.currentTarget = y;
            try {
              n(u);
            } catch (b) {
              Cn(b);
            }
            u.currentTarget = null, n = s;
          }
      }
    }
  }
  function fl(l, t) {
    var e = t[ws];
    e === void 0 && (e = t[ws] = /* @__PURE__ */ new Set());
    var a = l + "__bubble";
    e.has(a) || (nm(t, l, 2, !1), e.add(a));
  }
  function Wf(l, t, e) {
    var a = 0;
    t && (a |= 4), nm(
      e,
      l,
      a,
      t
    );
  }
  var Ai = "_reactListening" + Math.random().toString(36).slice(2);
  function kf(l) {
    if (!l[Ai]) {
      l[Ai] = !0, Ls.forEach(function(e) {
        e !== "selectionchange" && (r0.has(e) || Wf(e, !1, l), Wf(e, !0, l));
      });
      var t = l.nodeType === 9 ? l : l.ownerDocument;
      t === null || t[Ai] || (t[Ai] = !0, Wf("selectionchange", !1, t));
    }
  }
  function nm(l, t, e, a) {
    switch ($m(t)) {
      case 2:
        var u = ay;
        break;
      case 8:
        u = uy;
        break;
      default:
        u = gs;
    }
    e = u.bind(
      null,
      t,
      e,
      l
    ), u = void 0, !uc || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), a ? u !== void 0 ? l.addEventListener(t, e, {
      capture: !0,
      passive: u
    }) : l.addEventListener(t, e, !0) : u !== void 0 ? l.addEventListener(t, e, {
      passive: u
    }) : l.addEventListener(t, e, !1);
  }
  function If(l, t, e, a, u) {
    var n = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      l: for (; ; ) {
        if (a === null) return;
        var i = a.tag;
        if (i === 3 || i === 4) {
          var f = a.stateNode.containerInfo;
          if (f === u) break;
          if (i === 4)
            for (i = a.return; i !== null; ) {
              var s = i.tag;
              if ((s === 3 || s === 4) && i.stateNode.containerInfo === u)
                return;
              i = i.return;
            }
          for (; f !== null; ) {
            if (i = Pe(f), i === null) return;
            if (s = i.tag, s === 5 || s === 6 || s === 26 || s === 27) {
              a = n = i;
              continue l;
            }
            f = f.parentNode;
          }
        }
        a = a.return;
      }
    uo(function() {
      var y = n, b = ec(e), E = [];
      l: {
        var m = Mo.get(l);
        if (m !== void 0) {
          var S = zn, U = l;
          switch (l) {
            case "keypress":
              if (_n(e) === 0) break l;
            case "keydown":
            case "keyup":
              S = Fh;
              break;
            case "focusin":
              U = "focus", S = fc;
              break;
            case "focusout":
              U = "blur", S = fc;
              break;
            case "beforeblur":
            case "afterblur":
              S = fc;
              break;
            case "click":
              if (e.button === 2) break l;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              S = co;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              S = Yh;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              S = lv;
              break;
            case Co:
            case po:
            case Do:
              S = Xh;
              break;
            case Uo:
              S = ev;
              break;
            case "scroll":
            case "scrollend":
              S = Hh;
              break;
            case "wheel":
              S = uv;
              break;
            case "copy":
            case "cut":
            case "paste":
              S = wh;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              S = so;
              break;
            case "submit":
              S = Ih;
              break;
            case "toggle":
            case "beforetoggle":
              S = iv;
          }
          var G = (t & 4) !== 0, ul = !G && (l === "scroll" || l === "scrollend"), v = G ? m !== null ? m + "Capture" : null : m;
          G = [];
          for (var o = y, g; o !== null; ) {
            var N = o;
            if (g = N.stateNode, N = N.tag, N !== 5 && N !== 26 && N !== 27 || g === null || v === null || (N = bu(o, v), N != null && G.push(
              Iu(o, N, g)
            )), ul) break;
            o = o.return;
          }
          0 < G.length && (m = new S(
            m,
            U,
            null,
            e,
            b
          ), E.push({ event: m, listeners: G }));
        }
      }
      if ((t & 7) === 0) {
        l: {
          if (S = l === "mouseover" || l === "pointerover", m = l === "mouseout" || l === "pointerout", S && e !== tc && (U = e.relatedTarget || e.fromElement) && (Pe(U) || U[ja]))
            break l;
          (m || S) && (U = b.window === b ? b : (S = b.ownerDocument) ? S.defaultView || S.parentWindow : window, m ? (S = e.relatedTarget || e.toElement, m = y, S = S ? Pe(S) : null, S !== null && (ul = A(S), G = S.tag, S !== ul || G !== 5 && G !== 27 && G !== 6) && (S = null)) : (m = null, S = y), m !== S && (G = co, N = "onMouseLeave", v = "onMouseEnter", o = "mouse", (l === "pointerout" || l === "pointerover") && (G = so, N = "onPointerLeave", v = "onPointerEnter", o = "pointer"), ul = m == null ? U : Su(m), g = S == null ? U : Su(S), U = new G(
            N,
            o + "leave",
            m,
            e,
            b
          ), U.target = ul, U.relatedTarget = g, N = null, Pe(b) === y && (G = new G(
            v,
            o + "enter",
            S,
            e,
            b
          ), G.target = g, G.relatedTarget = ul, N = G), ul = N, G = m && S ? Z(
            m,
            S,
            d0
          ) : null, m !== null && im(
            E,
            U,
            m,
            G,
            !1
          ), S !== null && ul !== null && im(
            E,
            ul,
            S,
            G,
            !0
          )));
        }
        l: {
          if (m = y ? Su(y) : window, S = m.nodeName && m.nodeName.toLowerCase(), S === "select" || S === "input" && m.type === "file")
            var q = So;
          else if (yo(m))
            if (bo)
              q = yv;
            else {
              q = hv;
              var ol = mv;
            }
          else
            S = m.nodeName, !S || S.toLowerCase() !== "input" || m.type !== "checkbox" && m.type !== "radio" ? y && lc(y.elementType) && (q = So) : q = vv;
          if (q && (q = q(l, y))) {
            go(
              E,
              q,
              e,
              b
            );
            break l;
          }
          ol && ol(l, m, y);
        }
        switch (ol = y ? Su(y) : window, l) {
          case "focusin":
            (yo(ol) || ol.contentEditable === "true") && (Ua = ol, vc = y, Au = null);
            break;
          case "focusout":
            Au = vc = Ua = null;
            break;
          case "mousedown":
            yc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            yc = !1, Ao(E, e, b);
            break;
          case "selectionchange":
            if (Sv) break;
          case "keydown":
          case "keyup":
            Ao(E, e, b);
        }
        var $;
        if (oc)
          l: {
            switch (l) {
              case "compositionstart":
                var I = "onCompositionStart";
                break l;
              case "compositionend":
                I = "onCompositionEnd";
                break l;
              case "compositionupdate":
                I = "onCompositionUpdate";
                break l;
            }
            I = void 0;
          }
        else
          Da ? ho(l, e) && (I = "onCompositionEnd") : l === "keydown" && e.keyCode === 229 && (I = "onCompositionStart");
        I && (oo && e.locale !== "ko" && (Da || I !== "onCompositionStart" ? I === "onCompositionEnd" && Da && ($ = no()) : (xe = b, nc = "value" in xe ? xe.value : xe.textContent, Da = !0)), ol = Oi(y, I), 0 < ol.length && (I = new fo(
          I,
          l,
          null,
          e,
          b
        ), E.push({ event: I, listeners: ol }), $ ? I.data = $ : ($ = vo(e), $ !== null && (I.data = $)))), ($ = fv ? sv(l, e) : ov(l, e)) && (I = Oi(y, "onBeforeInput"), 0 < I.length && (ol = new fo(
          "onBeforeInput",
          "beforeinput",
          null,
          e,
          b
        ), E.push({
          event: ol,
          listeners: I
        }), ol.data = $)), f0(
          E,
          l,
          y,
          e,
          b
        );
      }
      um(E, t);
    });
  }
  function Iu(l, t, e) {
    return {
      instance: l,
      listener: t,
      currentTarget: e
    };
  }
  function Oi(l, t) {
    for (var e = t + "Capture", a = []; l !== null; ) {
      var u = l, n = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || n === null || (u = bu(l, e), u != null && a.unshift(
        Iu(l, u, n)
      ), u = bu(l, t), u != null && a.push(
        Iu(l, u, n)
      )), l.tag === 3) return a;
      l = l.return;
    }
    return [];
  }
  function d0(l) {
    if (l === null) return null;
    do
      l = l.return;
    while (l && l.tag !== 5 && l.tag !== 27);
    return l || null;
  }
  function im(l, t, e, a, u) {
    for (var n = t._reactName, i = []; e !== null && e !== a; ) {
      var f = e, s = f.alternate, y = f.stateNode;
      if (f = f.tag, s !== null && s === a) break;
      f !== 5 && f !== 26 && f !== 27 || y === null || (s = y, u ? (y = bu(e, n), y != null && i.unshift(
        Iu(e, y, s)
      )) : u || (y = bu(e, n), y != null && i.push(
        Iu(e, y, s)
      ))), e = e.return;
    }
    i.length !== 0 && l.push({ event: t, listeners: i });
  }
  var m0 = /\r\n?/g, h0 = /\u0000|\uFFFD/g;
  function cm(l) {
    return (typeof l == "string" ? l : "" + l).replace(m0, `
`).replace(h0, "");
  }
  function fm(l, t) {
    return t = cm(t), cm(l) === t;
  }
  function jl(l, t, e, a, u, n) {
    switch (e) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || Oa(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && Oa(l, "" + a);
        else return;
        break;
      case "className":
        Nn(l, "class", a);
        break;
      case "tabIndex":
        Nn(l, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Nn(l, e, a);
        break;
      case "style":
        eo(l, a, n);
        return;
      case "data":
        if (t !== "object") {
          Nn(l, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || e !== "href")) {
          l.removeAttribute(e);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(e);
          break;
        }
        a = En(a), l.setAttribute(e, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          l.setAttribute(
            e,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof n == "function" && (e === "formAction" ? (t !== "input" && jl(l, t, "name", u.name, u, null), jl(
            l,
            t,
            "formEncType",
            u.formEncType,
            u,
            null
          ), jl(
            l,
            t,
            "formMethod",
            u.formMethod,
            u,
            null
          ), jl(
            l,
            t,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (jl(l, t, "encType", u.encType, u, null), jl(l, t, "method", u.method, u, null), jl(l, t, "target", u.target, u, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(e);
          break;
        }
        a = En(a), l.setAttribute(e, a);
        break;
      case "onClick":
        a != null && (l.onclick = $t);
        return;
      case "onScroll":
        a != null && fl("scroll", l);
        return;
      case "onScrollEnd":
        a != null && fl("scrollend", l);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(r(61));
          if (e = a.__html, e != null) {
            if (u.children != null) throw Error(r(60));
            n?.__html !== e && (l.innerHTML = e);
          }
        }
        break;
      case "multiple":
        l.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        l.muted = a && typeof a != "function" && typeof a != "symbol";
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
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          l.removeAttribute("xlink:href");
          break;
        }
        e = En(a), l.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          e
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(e, a) : l.removeAttribute(e);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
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
        a && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(e, "") : l.removeAttribute(e);
        break;
      case "capture":
      case "download":
        a === !0 ? l.setAttribute(e, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(e, a) : l.removeAttribute(e);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? l.setAttribute(e, a) : l.removeAttribute(e);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? l.removeAttribute(e) : l.setAttribute(e, a);
        break;
      case "popover":
        fl("beforetoggle", l), fl("toggle", l), Tn(l, "popover", a);
        break;
      case "xlinkActuate":
        ce(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        ce(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        ce(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        ce(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        ce(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        ce(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        ce(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        ce(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        ce(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        Tn(l, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < e.length) || e[0] !== "o" && e[0] !== "O" || e[1] !== "n" && e[1] !== "N")
          e = Mh.get(e) || e, Tn(l, e, a);
        else return;
    }
    yl = !0;
  }
  function Pf(l, t, e, a, u, n) {
    switch (e) {
      case "style":
        eo(l, a, n);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(r(61));
          if (e = a.__html, e != null) {
            if (u.children != null) throw Error(r(60));
            n?.__html !== e && (l.innerHTML = e);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Oa(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Oa(l, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && fl("scroll", l);
        return;
      case "onScrollEnd":
        a != null && fl("scrollend", l);
        return;
      case "onClick":
        a != null && (l.onclick = $t);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!Ks.hasOwnProperty(e))
          l: {
            if (e[0] === "o" && e[1] === "n" && (u = e.endsWith("Capture"), n = e.slice(2, u ? e.length - 7 : void 0), t = l[dt] || null, t = t != null ? t[e] : null, typeof t == "function" && l.removeEventListener(n, t, u), typeof a == "function")) {
              typeof t != "function" && t !== null && (e in l ? l[e] = null : l.hasAttribute(e) && l.removeAttribute(e)), l.addEventListener(n, a, u);
              break l;
            }
            yl = !0, e in l ? l[e] = a : a === !0 ? l.setAttribute(e, "") : Tn(l, e, a);
          }
        return;
    }
    yl = !0;
  }
  function at(l, t, e) {
    switch (t) {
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
        fl("error", l), fl("load", l);
        var a = !1, u = !1, n;
        for (n in e)
          if (e.hasOwnProperty(n)) {
            var i = e[n];
            if (i != null)
              switch (n) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(r(137, t));
                default:
                  jl(l, t, n, i, e, null);
              }
          }
        u && jl(l, t, "srcSet", e.srcSet, e, null), a && jl(l, t, "src", e.src, e, null);
        return;
      case "input":
        fl("invalid", l);
        var f = n = i = u = null, s = null, y = null;
        for (a in e)
          if (e.hasOwnProperty(a)) {
            var b = e[a];
            if (b != null)
              switch (a) {
                case "name":
                  u = b;
                  break;
                case "type":
                  i = b;
                  break;
                case "checked":
                  s = b;
                  break;
                case "defaultChecked":
                  y = b;
                  break;
                case "value":
                  n = b;
                  break;
                case "defaultValue":
                  f = b;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (b != null)
                    throw Error(r(137, t));
                  break;
                default:
                  jl(l, t, a, b, e, null);
              }
          }
        Is(
          l,
          n,
          f,
          s,
          y,
          i,
          u,
          !1
        );
        return;
      case "select":
        fl("invalid", l), a = i = n = null;
        for (u in e)
          if (e.hasOwnProperty(u) && (f = e[u], f != null))
            switch (u) {
              case "value":
                n = f;
                break;
              case "defaultValue":
                i = f;
                break;
              case "multiple":
                a = f;
              default:
                jl(l, t, u, f, e, null);
            }
        t = n, e = i, l.multiple = !!a, t != null ? Aa(l, !!a, t, !1) : e != null && Aa(l, !!a, e, !0);
        return;
      case "textarea":
        fl("invalid", l), n = u = a = null;
        for (i in e)
          if (e.hasOwnProperty(i) && (f = e[i], f != null))
            switch (i) {
              case "value":
                a = f;
                break;
              case "defaultValue":
                u = f;
                break;
              case "children":
                n = f;
                break;
              case "dangerouslySetInnerHTML":
                if (f != null) throw Error(r(91));
                break;
              default:
                jl(l, t, i, f, e, null);
            }
        lo(l, a, u, n);
        return;
      case "option":
        for (s in e)
          e.hasOwnProperty(s) && (a = e[s], a != null) && (s === "selected" ? l.selected = a && typeof a != "function" && typeof a != "symbol" : jl(l, t, s, a, e, null));
        return;
      case "dialog":
        fl("beforetoggle", l), fl("toggle", l), fl("cancel", l), fl("close", l);
        break;
      case "iframe":
      case "object":
        fl("load", l);
        break;
      case "video":
      case "audio":
        for (a = 0; a < ku.length; a++)
          fl(ku[a], l);
        break;
      case "image":
        fl("error", l), fl("load", l);
        break;
      case "details":
        fl("toggle", l);
        break;
      case "embed":
      case "source":
      case "link":
        fl("error", l), fl("load", l);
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
        for (y in e)
          if (e.hasOwnProperty(y) && (a = e[y], a != null))
            switch (y) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, t));
              default:
                jl(l, t, y, a, e, null);
            }
        return;
      default:
        if (lc(t)) {
          for (b in e)
            e.hasOwnProperty(b) && (a = e[b], a !== void 0 && Pf(
              l,
              t,
              b,
              a,
              e,
              void 0
            ));
          return;
        }
    }
    for (f in e)
      e.hasOwnProperty(f) && (a = e[f], a != null && jl(l, t, f, a, e, null));
  }
  var v0 = {};
  function y0(l, t, e, a) {
    switch (t) {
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
        var u = null, n = null, i = null, f = null, s = null, y = null, b = null;
        for (S in e) {
          var E = e[S];
          if (e.hasOwnProperty(S) && E != null)
            switch (S) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                s = E;
              default:
                a.hasOwnProperty(S) || jl(l, t, S, null, a, E);
            }
        }
        for (var m in a) {
          var S = a[m];
          if (E = e[m], a.hasOwnProperty(m) && (S != null || E != null))
            switch (m) {
              case "type":
                S !== E && (yl = !0), n = S;
                break;
              case "name":
                S !== E && (yl = !0), u = S;
                break;
              case "checked":
                S !== E && (yl = !0), y = S;
                break;
              case "defaultChecked":
                S !== E && (yl = !0), b = S;
                break;
              case "value":
                S !== E && (yl = !0), i = S;
                break;
              case "defaultValue":
                S !== E && (yl = !0), f = S;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (S != null)
                  throw Error(r(137, t));
                break;
              default:
                S !== E && jl(
                  l,
                  t,
                  m,
                  S,
                  a,
                  E
                );
            }
        }
        Ii(
          l,
          i,
          f,
          s,
          y,
          b,
          n,
          u
        );
        return;
      case "select":
        S = i = f = m = null;
        for (n in e)
          if (s = e[n], e.hasOwnProperty(n) && s != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                S = s;
              default:
                a.hasOwnProperty(n) || jl(
                  l,
                  t,
                  n,
                  null,
                  a,
                  s
                );
            }
        for (u in a)
          if (n = a[u], s = e[u], a.hasOwnProperty(u) && (n != null || s != null))
            switch (u) {
              case "value":
                n !== s && (yl = !0), m = n;
                break;
              case "defaultValue":
                n !== s && (yl = !0), f = n;
                break;
              case "multiple":
                n !== s && (yl = !0), i = n;
              default:
                n !== s && jl(
                  l,
                  t,
                  u,
                  n,
                  a,
                  s
                );
            }
        t = f, e = i, a = S, m != null ? Aa(l, !!e, m, !1) : !!a != !!e && (t != null ? Aa(l, !!e, t, !0) : Aa(l, !!e, e ? [] : "", !1));
        return;
      case "textarea":
        S = m = null;
        for (f in e)
          if (u = e[f], e.hasOwnProperty(f) && u != null && !a.hasOwnProperty(f))
            switch (f) {
              case "value":
                break;
              case "children":
                break;
              default:
                jl(l, t, f, null, a, u);
            }
        for (i in a)
          if (u = a[i], n = e[i], a.hasOwnProperty(i) && (u != null || n != null))
            switch (i) {
              case "value":
                u !== n && (yl = !0), m = u;
                break;
              case "defaultValue":
                u !== n && (yl = !0), S = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(r(91));
                break;
              default:
                u !== n && jl(l, t, i, u, a, n);
            }
        Ps(l, m, S);
        return;
      case "option":
        for (var U in e)
          m = e[U], e.hasOwnProperty(U) && m != null && !a.hasOwnProperty(U) && (U === "selected" ? l.selected = !1 : jl(
            l,
            t,
            U,
            null,
            a,
            m
          ));
        for (s in a)
          m = a[s], S = e[s], a.hasOwnProperty(s) && m !== S && (m != null || S != null) && (s === "selected" ? (m !== S && (yl = !0), l.selected = m && typeof m != "function" && typeof m != "symbol") : jl(
            l,
            t,
            s,
            m,
            a,
            S
          ));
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
        for (var G in e)
          m = e[G], e.hasOwnProperty(G) && m != null && !a.hasOwnProperty(G) && jl(l, t, G, null, a, m);
        for (y in a)
          if (m = a[y], S = e[y], a.hasOwnProperty(y) && m !== S && (m != null || S != null))
            switch (y) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (m != null)
                  throw Error(r(137, t));
                break;
              default:
                jl(
                  l,
                  t,
                  y,
                  m,
                  a,
                  S
                );
            }
        return;
      default:
        if (lc(t)) {
          for (var ul in e)
            m = e[ul], e.hasOwnProperty(ul) && m !== void 0 && !a.hasOwnProperty(ul) && Pf(
              l,
              t,
              ul,
              void 0,
              a,
              m
            );
          for (b in a)
            m = a[b], S = e[b], !a.hasOwnProperty(b) || m === S || m === void 0 && S === void 0 || Pf(
              l,
              t,
              b,
              m,
              a,
              S
            );
          return;
        }
    }
    for (var v in e)
      m = e[v], e.hasOwnProperty(v) && m != null && !a.hasOwnProperty(v) && jl(l, t, v, null, a, m);
    for (E in a)
      m = a[E], S = e[E], !a.hasOwnProperty(E) || m === S || m == null && S == null || jl(l, t, E, m, a, S);
  }
  function sm(l) {
    switch (l) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function g0() {
    if (typeof performance.getEntriesByType == "function") {
      for (var l = 0, t = 0, e = performance.getEntriesByType("resource"), a = 0; a < e.length; a++) {
        var u = e[a], n = u.transferSize, i = u.initiatorType, f = u.duration;
        if (n && f && sm(i)) {
          for (i = 0, f = u.responseEnd, a += 1; a < e.length; a++) {
            var s = e[a], y = s.startTime;
            if (y > f) break;
            var b = s.transferSize, E = s.initiatorType;
            b && sm(E) && (s = s.responseEnd, i += b * (s < f ? 1 : (f - y) / (s - y)));
          }
          if (--a, t += 8 * (n + i) / (u.duration / 1e3), l++, 10 < l) break;
        }
      }
      if (0 < l) return t / l / 1e6;
    }
    return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5;
  }
  var ls = null, ts = null;
  function Pu(l) {
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  function om(l) {
    switch (l) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function rm(l, t) {
    if (l === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return l === 1 && t === "foreignObject" ? 0 : l;
  }
  function dm(l, t, e, a) {
    return e = Pu(
      e
    ).createElement(l), e[Il] = a, e[dt] = t, at(e, l, t), Jl(e), e;
  }
  function es(l, t) {
    return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var as = null;
  function S0() {
    var l = window.event;
    return l && l.type === "popstate" ? l === as ? !1 : (as = l, !0) : (as = null, !1);
  }
  var us = typeof setTimeout == "function" ? setTimeout : void 0, b0 = typeof clearTimeout == "function" ? clearTimeout : void 0, mm = typeof Promise == "function" ? Promise : void 0, hm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : us, T0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof mm < "u" ? function(l) {
    return mm.resolve(null).then(l).catch(N0);
  } : us;
  function N0(l) {
    setTimeout(function() {
      throw l;
    });
  }
  function Le(l) {
    return l === "head";
  }
  function vm(l, t) {
    var e = t, a = 0;
    do {
      var u = e.nextSibling;
      if (l.removeChild(e), u && u.nodeType === 8)
        if (e = u.data, e === "/$" || e === "/&") {
          if (a === 0) {
            l.removeChild(u), ru(t);
            return;
          }
          a--;
        } else if (e === "$" || e === "$?" || e === "$~" || e === "$!" || e === "&")
          a++;
        else if (e === "html")
          ds(
            l.ownerDocument.documentElement
          );
        else if (e === "head") {
          e = l.ownerDocument.head, ds(e);
          for (var n = e.firstChild; n; ) {
            var i = n.nextSibling, f = n.nodeName;
            n[gu] || f === "SCRIPT" || f === "STYLE" || f === "LINK" && n.rel.toLowerCase() === "stylesheet" || e.removeChild(n), n = i;
          }
        } else
          e === "body" && ds(l.ownerDocument.body);
      e = u;
    } while (e);
    ru(t);
  }
  function ym(l, t) {
    var e = l;
    l = 0;
    do {
      var a = e.nextSibling;
      if (e.nodeType === 1 ? t ? (e._stashedDisplay = e.style.display, e.style.display = "none") : (e.style.display = e._stashedDisplay || "", e.getAttribute("style") === "" && e.removeAttribute("style")) : e.nodeType === 3 && (t ? (e._stashedText = e.nodeValue, e.nodeValue = "") : e.nodeValue = e._stashedText || ""), a && a.nodeType === 8)
        if (e = a.data, e === "/$") {
          if (l === 0) break;
          l--;
        } else
          e !== "$" && e !== "$?" && e !== "$~" && e !== "$!" || l++;
      e = a;
    } while (e);
  }
  function gm(l, t, e) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, l.style.viewTransitionName = t, e != null && (l.style.viewTransitionClass = e), e = getComputedStyle(l), e.display === "inline") {
      if (t = l.getClientRects(), t.length === 1) var a = 1;
      else
        for (var u = a = 0; u < t.length; u++) {
          var n = t[u];
          0 < n.width && 0 < n.height && a++;
        }
      a === 1 && (l = l.style, l.display = t.length === 1 ? "inline-block" : "block", l.marginTop = "-" + e.paddingTop, l.marginBottom = "-" + e.paddingBottom);
    }
  }
  function Sm(l, t) {
    l = l.style, t = t.style;
    var e = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    l.viewTransitionName = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), e = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, l.viewTransitionClass = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), l.display === "inline-block" && (t == null ? l.display = l.margin = "" : (e = t.display, l.display = e == null || typeof e == "boolean" ? "" : e, e = t.margin, e != null ? l.margin = e : (e = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], l.marginTop = e == null || typeof e == "boolean" ? "" : e, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], l.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function E0(l, t, e) {
    return e = e.ownerDocument.defaultView, {
      rect: l,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= l.bottom && 0 <= l.right && l.top <= e.innerHeight && l.left <= e.innerWidth
    };
  }
  function ns(l) {
    var t = l.getBoundingClientRect(), e = getComputedStyle(l);
    return E0(t, e, l);
  }
  function j0(l) {
    return l.documentElement.clientHeight;
  }
  function _0(l) {
    this.addEventListener("load", l), this.addEventListener("error", l);
  }
  function x0(l, t, e, a, u, n, i, f, s) {
    var y = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var b = y.startViewTransition({
        update: function() {
          var m = y.defaultView, S = m.navigation && m.navigation.transition, U = y.fonts.status;
          a();
          var G = [];
          if (U === "loaded" && (j0(y), y.fonts.status === "loading" && G.push(y.fonts.ready)), U = G.length, l !== null)
            for (var ul = l.suspenseyImages, v = 0, o = 0; o < ul.length; o++) {
              var g = ul[o];
              if (!g.complete) {
                var N = g.getBoundingClientRect();
                if (0 < N.bottom && 0 < N.right && N.top < m.innerHeight && N.left < m.innerWidth) {
                  if (v += Gm(g), v > Di) {
                    G.length = U;
                    break;
                  }
                  g = new Promise(
                    _0.bind(g)
                  ), G.push(g);
                }
              }
            }
          if (0 < G.length)
            return m = Promise.race([
              Promise.all(G),
              new Promise(function(q) {
                return setTimeout(q, 500);
              })
            ]).then(u, u), (S ? Promise.allSettled([S.finished, m]) : m).then(n, n);
          if (u(), S)
            return S.finished.then(
              n,
              n
            );
          n();
        },
        types: e
      });
      y.__reactViewTransition = b;
      var E = [];
      return b.ready.then(
        function() {
          for (var m = y.documentElement.getAnimations({
            subtree: !0
          }), S = 0; S < m.length; S++) {
            var U = m[S], G = U.effect, ul = G.pseudoElement;
            if (ul != null && ul.startsWith("::view-transition")) {
              E.push(U), U = G.getKeyframes();
              for (var v = ul = void 0, o = !0, g = 0; g < U.length; g++) {
                var N = U[g], q = N.width;
                if (ul === void 0) ul = q;
                else if (ul !== q) {
                  o = !1;
                  break;
                }
                if (q = N.height, v === void 0) v = q;
                else if (v !== q) {
                  o = !1;
                  break;
                }
                delete N.width, delete N.height, N.transform === "none" && delete N.transform;
              }
              o && ul !== void 0 && v !== void 0 && (G.setKeyframes(U), o = getComputedStyle(
                G.target,
                G.pseudoElement
              ), o.width !== ul || o.height !== v) && (o = U[0], o.width = ul, o.height = v, o = U[U.length - 1], o.width = ul, o.height = v, G.setKeyframes(U));
            }
          }
          i();
        },
        function(m) {
          y.__reactViewTransition === b && (y.__reactViewTransition = null);
          try {
            typeof m == "object" && m !== null && m.name === "InvalidStateError" && (m.message === "View transition was skipped because document visibility state is hidden." || m.message === "Skipping view transition because document visibility state has become hidden." || m.message === "Skipping view transition because viewport size changed." || m.message === "Transition was aborted because of invalid state") && (m = null), m !== null && s(m);
          } finally {
            a(), u(), i();
          }
        }
      ), b.finished.finally(function() {
        for (var m = 0; m < E.length; m++)
          E[m].cancel();
        y.__reactViewTransition === b && (y.__reactViewTransition = null), f();
      }), b;
    } catch {
      return a(), u(), i(), null;
    }
  }
  function Ta(l, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + l + "(" + t + ")";
  }
  Ta.prototype.animate = function(l, t) {
    return t = typeof t == "number" ? { duration: t } : M({}, t), t.pseudoElement = this._selector, this._scope.animate(l, t);
  }, Ta.prototype.getAnimations = function() {
    for (var l = this._scope, t = this._selector, e = l.getAnimations({ subtree: !0 }), a = [], u = 0; u < e.length; u++) {
      var n = e[u].effect;
      n !== null && n.target === l && n.pseudoElement === t && a.push(e[u]);
    }
    return a;
  }, Ta.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function bm(l) {
    return {
      name: l,
      group: new Ta("group", l),
      imagePair: new Ta("image-pair", l),
      old: new Ta("old", l),
      new: new Ta("new", l)
    };
  }
  function Ot(l) {
    this._fragmentFiber = l, this._observers = this._eventListeners = null;
  }
  Ot.prototype.addEventListener = function(l, t, e) {
    var a = null, u = null;
    if (!(e != null && typeof e != "boolean" && (a = e.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (Nm(n, l, t, e) === -1) {
        var i = this, f = t;
        e != null && typeof e != "boolean" && e.once === !0 && (f = function(s) {
          i.removeEventListener(
            l,
            t,
            e
          ), typeof t == "function" ? t.call(this, s) : t.handleEvent(s);
        }), a !== null && (u = i.removeEventListener.bind(
          i,
          l,
          t,
          e
        ), a.addEventListener("abort", u, { once: !0 }), u = a.removeEventListener.bind(a, "abort", u)), a = nu(e), n.push({
          type: l,
          listener: t,
          optionsOrUseCapture: e,
          attachedListener: f,
          cleanup: u
        }), h(
          this._fragmentFiber.child,
          !1,
          z0,
          l,
          f,
          a
        );
      }
      this._eventListeners = n;
    }
  };
  function z0(l, t, e, a) {
    return il(l).addEventListener(
      t,
      e,
      a
    ), !1;
  }
  Ot.prototype.removeEventListener = function(l, t, e) {
    var a = this._eventListeners;
    if (a !== null && (t = Nm(
      a,
      l,
      t,
      e
    ), t !== -1)) {
      var u = a[t];
      e = u.attachedListener;
      var n = u.cleanup;
      u = nu(u.optionsOrUseCapture), h(
        this._fragmentFiber.child,
        !1,
        A0,
        l,
        e,
        u
      ), a.splice(t, 1), n !== null && n();
    }
  };
  function A0(l, t, e, a) {
    return il(l).removeEventListener(
      t,
      e,
      a
    ), !1;
  }
  function nu(l) {
    return l != null && typeof l != "boolean" && (l.once === !0 || l.signal instanceof AbortSignal) ? { capture: l.capture, passive: l.passive } : l;
  }
  function Tm(l) {
    return l == null ? "c=0" : typeof l == "boolean" ? "c=" + (l ? "1" : "0") : "c=" + (l.capture ? "1" : "0");
  }
  function Nm(l, t, e, a) {
    if (l.length === 0) return -1;
    a = Tm(a);
    for (var u = 0; u < l.length; u++) {
      var n = l[u];
      if (n.type === t && n.listener === e && Tm(n.optionsOrUseCapture) === a)
        return u;
    }
    return -1;
  }
  Ot.prototype.dispatchEvent = function(l) {
    var t = _(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = il(t);
    var e = this._eventListeners;
    if (e !== null && 0 < e.length || !l.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (e)
        for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.addEventListener(
            n.type,
            n.attachedListener,
            nu(n.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), l = a.dispatchEvent(l), e)
        for (u = 0; u < e.length; u++)
          n = e[u], a.removeEventListener(
            n.type,
            n.attachedListener,
            nu(n.optionsOrUseCapture)
          );
      return t.removeChild(a), l;
    }
    return t.dispatchEvent(l);
  }, Ot.prototype.focus = function(l) {
    h(
      this._fragmentFiber.child,
      !0,
      Em,
      l,
      void 0,
      void 0
    );
  };
  function Em(l, t) {
    return l.tag === 6 ? !1 : (l = il(l), G0(l, t));
  }
  Ot.prototype.focusLast = function(l) {
    var t = [];
    h(
      this._fragmentFiber.child,
      !0,
      is,
      t,
      void 0,
      void 0
    );
    for (var e = t.length - 1; 0 <= e && !Em(t[e], l); e--) ;
  };
  function is(l, t) {
    return t.push(l), !1;
  }
  Ot.prototype.blur = function() {
    var l = _(
      this._fragmentFiber
    );
    l !== null && (l = il(l), l = Pu(l).activeElement, l !== null && h(
      this._fragmentFiber.child,
      !1,
      O0,
      l,
      void 0,
      void 0
    ));
  };
  function O0(l, t) {
    return l.tag === 6 ? !1 : (l = il(l), l === t || l.contains(t) ? (t.blur(), !0) : !1);
  }
  Ot.prototype.observeUsing = function(l) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(l), h(
      this._fragmentFiber.child,
      !1,
      C0,
      l,
      void 0,
      void 0
    );
  };
  function C0(l, t) {
    return l.tag === 6 || (l = il(l), t.observe(l)), !1;
  }
  Ot.prototype.unobserveUsing = function(l) {
    var t = this._observers;
    if (t !== null && t.has(l)) {
      t.delete(l), h(
        this._fragmentFiber.child,
        !1,
        p0,
        l,
        void 0,
        void 0
      );
      for (var e = t = 0; e < Lt.length; e++) {
        var a = Lt[e];
        a.fragmentInstance === this && a.observer === l ? l.unobserve(a.instance) : Lt[t++] = a;
      }
      Lt.length = t;
    }
  };
  function p0(l, t) {
    return l.tag === 6 || (l = il(l), t.unobserve(l)), !1;
  }
  var Lt = [], cs = !1;
  function D0(l, t, e) {
    Lt.push({
      fragmentInstance: l,
      observer: t,
      instance: e
    }), cs || (cs = !0, X0(function() {
      cs = !1;
      var a = Lt;
      Lt = [];
      for (var u = 0; u < a.length; u++) {
        var n = a[u];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  Ot.prototype.getClientRects = function() {
    var l = [];
    return h(
      this._fragmentFiber.child,
      !1,
      U0,
      l,
      void 0,
      void 0
    ), l;
  };
  function U0(l, t) {
    if (l.tag === 6) {
      l = l.stateNode;
      var e = l.ownerDocument.createRange();
      e.selectNodeContents(l), t.push.apply(t, e.getClientRects());
    } else
      l = il(l), t.push.apply(t, l.getClientRects());
    return !1;
  }
  Ot.prototype.getRootNode = function(l) {
    var t = _(
      this._fragmentFiber
    );
    return t === null ? this : il(t).getRootNode(l);
  }, Ot.prototype.compareDocumentPosition = function(l) {
    var t = _(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var e = [];
    h(
      this._fragmentFiber.child,
      !1,
      is,
      e,
      void 0,
      void 0
    );
    var a = il(t);
    if (e.length === 0) {
      if (e = a, L(this._fragmentFiber)) {
        l: {
          for (t = this._fragmentFiber.return; t !== null; ) {
            if (t.tag === 4) {
              t = t.stateNode.containerInfo;
              break l;
            }
            if (t.tag === 3 || t.tag === 5 || t.tag === 27)
              break;
            t = t.return;
          }
          t = null;
        }
        t != null && (e = t);
      }
      t = this._fragmentFiber;
      var u = a = e.compareDocumentPosition(l);
      return e === l ? u = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (e = K(t)[1], e === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (l = il(e).compareDocumentPosition(
        l
      ), u = l === 0 || l & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = il(e[0]), u = il(e[e.length - 1]);
    var n = L(this._fragmentFiber) ? t.parentElement : a;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var i = t.compareDocumentPosition(l), f = u.compareDocumentPosition(l), s = i & Node.DOCUMENT_POSITION_CONTAINED_BY || f & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return f = a && n && i & Node.DOCUMENT_POSITION_FOLLOWING && f & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === l || n && u === l || s || f ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === l || !n && u === l ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : i, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || M0(
      t,
      this._fragmentFiber,
      e[0],
      e[e.length - 1],
      l
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function M0(l, t, e, a, u) {
    var n = Pe(u);
    if (l & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (e = !!n)
        l: {
          for (; n !== null; ) {
            if (n.tag === 7 && (n === t || n.alternate === t)) {
              e = !0;
              break l;
            }
            n = n.return;
          }
          e = !1;
        }
      return e;
    }
    if (l & Node.DOCUMENT_POSITION_CONTAINS) {
      if (n === null)
        return n = u.ownerDocument, u === n || u === n.documentElement || u === n.body;
      l: {
        for (n = t, t = _(t); n !== null; ) {
          if (!(n.tag !== 5 && n.tag !== 3 && n.tag !== 27 || n !== t && n.alternate !== t)) {
            n = !0;
            break l;
          }
          n = n.return;
        }
        n = !1;
      }
      return n;
    }
    return l & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!n) && !(t = n === e) && (t = Z(
      e,
      n,
      p
    ), t === null ? t = !1 : (h(
      t,
      !0,
      Xl,
      n,
      e
    ), n = Q, Q = null, t = n !== null)), t) : l & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!n) && !(t = n === a) && (t = Z(
      a,
      n,
      p
    ), t === null ? t = !1 : (h(
      t,
      !0,
      Rl,
      n,
      a
    ), n = Q, rl = Q = null, t = n !== null)), t) : !1;
  }
  function jm(l, t) {
    var e = l.ownerDocument.createRange();
    e.selectNodeContents(l), l = e.getBoundingClientRect(), window.scrollTo(
      window.scrollX + l.left,
      t ? window.scrollY + l.top : window.scrollY + l.bottom - window.innerHeight
    );
  }
  Ot.prototype.scrollIntoView = function(l) {
    if (typeof l == "object") throw Error(r(566));
    var t = [];
    h(
      this._fragmentFiber.child,
      !1,
      is,
      t,
      void 0,
      void 0
    );
    var e = l !== !1;
    if (t.length === 0) {
      var a = K(
        this._fragmentFiber
      );
      if (a = e ? a[1] || a[0] || _(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        l = il(a), jm(l, e);
        return;
      }
      if (a = il(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          e = "host" in a ? a.host : null, e !== null && e.scrollIntoView(l);
          return;
        }
        a.scrollIntoView(l);
      }
    }
    for (a = e ? t.length - 1 : 0; a !== (e ? -1 : t.length); ) {
      var u = t[a];
      u.tag === 6 ? (u = il(u), jm(u, e)) : il(u).scrollIntoView(l), a += e ? -1 : 1;
    }
  };
  function R0(l, t) {
    return l = il(l), _m(l, t), !1;
  }
  function _m(l, t) {
    l.reactFragments == null && (l.reactFragments = /* @__PURE__ */ new Set()), l.reactFragments.add(t);
  }
  function xm(l, t) {
    var e = t._eventListeners;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = e[a];
        l.addEventListener(
          u.type,
          u.attachedListener,
          nu(u.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (e = t._observers, e !== null && e.forEach(function(n) {
      for (var i = 0, f = 0; f < Lt.length; f++) {
        var s = Lt[f];
        (s.fragmentInstance !== t || s.observer !== n || s.instance !== l) && (Lt[i++] = s);
      }
      Lt.length = i, n.observe(l);
    }), _m(l, t));
  }
  function H0(l, t) {
    var e = t._eventListeners;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = e[a];
        l.removeEventListener(
          u.type,
          u.attachedListener,
          nu(u.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (e = t._observers, e !== null && e.forEach(function(n) {
      typeof n.rootMargin == "string" ? D0(
        t,
        n,
        l
      ) : n.unobserve(l);
    }), l.reactFragments != null && l.reactFragments.delete(t));
  }
  function fs(l) {
    var t = l.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var e = t;
      switch (t = t.nextSibling, e.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          fs(e), bn(e);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (e.rel.toLowerCase() === "stylesheet") continue;
      }
      l.removeChild(e);
    }
  }
  function q0(l, t, e, a) {
    for (; l.nodeType === 1; ) {
      var u = e;
      if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (l.nodeName !== "INPUT" || l.type !== "hidden"))
          break;
      } else if (a) {
        if (!l[gu])
          switch (t) {
            case "meta":
              if (!l.hasAttribute("itemprop")) break;
              return l;
            case "link":
              if (n = l.getAttribute("rel"), n === "stylesheet" && l.hasAttribute("data-precedence"))
                break;
              if (n !== u.rel || l.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || l.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || l.getAttribute("title") !== (u.title == null ? null : u.title))
                break;
              return l;
            case "style":
              if (l.hasAttribute("data-precedence")) break;
              return l;
            case "script":
              if (n = l.getAttribute("src"), (n !== (u.src == null ? null : u.src) || l.getAttribute("type") !== (u.type == null ? null : u.type) || l.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && n && l.hasAttribute("async") && !l.hasAttribute("itemprop"))
                break;
              return l;
            default:
              return l;
          }
      } else if (t === "input" && l.type === "hidden") {
        var n = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && l.getAttribute("name") === n)
          return l;
      } else return l;
      if (l = Yt(l.nextSibling), l === null) break;
    }
    return null;
  }
  function Y0(l, t, e) {
    if (t === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !e || (l = Yt(l.nextSibling), l === null)) return null;
    return l;
  }
  function zm(l, t) {
    for (; l.nodeType !== 8; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = Yt(l.nextSibling), l === null)) return null;
    return l;
  }
  function ss(l) {
    return l.data === "$?" || l.data === "$~";
  }
  function os(l) {
    return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading";
  }
  function B0(l, t) {
    var e = l.ownerDocument;
    if (l.data === "$~") l._reactRetry = t;
    else if (l.data !== "$?" || e.readyState !== "loading")
      t();
    else {
      var a = function() {
        t(), e.removeEventListener("DOMContentLoaded", a);
      };
      e.addEventListener("DOMContentLoaded", a), l._reactRetry = a;
    }
  }
  function Yt(l) {
    for (; l != null; l = l.nextSibling) {
      var t = l.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = l.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return l;
  }
  var rs = null;
  function Am(l) {
    l = l.nextSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var e = l.data;
        if (e === "/$" || e === "/&") {
          if (t === 0)
            return Yt(l.nextSibling);
          t--;
        } else
          e !== "$" && e !== "$!" && e !== "$?" && e !== "$~" && e !== "&" || t++;
      }
      l = l.nextSibling;
    }
    return null;
  }
  function Om(l) {
    l = l.previousSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var e = l.data;
        if (e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&") {
          if (t === 0) return l;
          t--;
        } else e !== "/$" && e !== "/&" || t++;
      }
      l = l.previousSibling;
    }
    return null;
  }
  function G0(l, t) {
    function e() {
      a = !0;
    }
    if (l.ownerDocument.activeElement === l) return !0;
    var a = !1;
    try {
      l.ownerDocument.addEventListener("focus", e, !0), (l.focus || HTMLElement.prototype.focus).call(l, t);
    } finally {
      l.ownerDocument.removeEventListener("focus", e, !0);
    }
    return a;
  }
  function X0(l) {
    hm(function() {
      hm(function(t) {
        return l(t);
      });
    });
  }
  function Cm(l, t, e) {
    switch (t = Pu(e), l) {
      case "html":
        if (l = t.documentElement, !l) throw Error(r(452));
        return l;
      case "head":
        if (l = t.head, !l) throw Error(r(453));
        return l;
      case "body":
        if (l = t.body, !l) throw Error(r(454));
        return l;
      default:
        throw Error(r(451));
    }
  }
  function pm(l, t, e) {
    for (var a in e) {
      var u = e[a];
      e.hasOwnProperty(a) && u != null && jl(l, t, a, null, v0, u);
    }
    e.dangerouslySetInnerHTML != null && (l.textContent = ""), l.onclick === $t && (l.onclick = null), bn(l);
  }
  function ds(l) {
    for (var t = l.attributes; t.length; )
      l.removeAttributeNode(t[0]);
    bn(l);
  }
  var Bt = /* @__PURE__ */ new Map(), Dm = /* @__PURE__ */ new Set();
  function ln(l) {
    if (typeof l.getRootNode == "function") {
      var t = l.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  var Te = tl.d;
  tl.d = {
    f: Q0,
    r: w0,
    D: Z0,
    C: V0,
    L: L0,
    m: K0,
    X: $0,
    S: J0,
    M: F0
  };
  function Q0() {
    var l = Te.f(), t = Ei();
    return l || t;
  }
  function w0(l) {
    var t = _a(l);
    t !== null && t.tag === 5 && t.type === "form" ? Mr(t) : Te.r(l);
  }
  var iu = typeof document > "u" ? null : document;
  function Um(l, t, e) {
    var a = iu;
    if (a && typeof t == "string" && t) {
      var u = pt(t);
      u = 'link[rel="' + l + '"][href="' + u + '"]', typeof e == "string" && (u += '[crossorigin="' + e + '"]'), Dm.has(u) || (Dm.add(u), l = { rel: l, crossOrigin: e, href: t }, a.querySelector(u) === null && (t = a.createElement("link"), at(t, "link", l), Jl(t), a.head.appendChild(t)));
    }
  }
  function Z0(l) {
    Te.D(l), Um("dns-prefetch", l, null);
  }
  function V0(l, t) {
    Te.C(l, t), Um("preconnect", l, t);
  }
  function L0(l, t, e) {
    Te.L(l, t, e);
    var a = iu;
    if (a && l && t) {
      var u = 'link[rel="preload"][as="' + pt(t) + '"]';
      t === "image" && e && e.imageSrcSet ? (u += '[imagesrcset="' + pt(
        e.imageSrcSet
      ) + '"]', typeof e.imageSizes == "string" && (u += '[imagesizes="' + pt(
        e.imageSizes
      ) + '"]')) : u += '[href="' + pt(l) + '"]';
      var n = u;
      switch (t) {
        case "style":
          n = cu(l);
          break;
        case "script":
          n = fu(l);
      }
      if (!(Bt.has(n) || (l = M(
        {
          rel: "preload",
          href: t === "image" && e && e.imageSrcSet ? void 0 : l,
          as: t
        },
        e
      ), Bt.set(n, l), a.querySelector(u) !== null || t === "style" && a.querySelector(tn(n)) || t === "script" && a.querySelector(en(n))))) {
        var i = a.createElement("link");
        at(i, "link", l), t === "style" && (i[Sn] = !0, i.onload = i.onerror = function() {
          Vs(i);
        }), Jl(i), a.head.appendChild(i);
      }
    }
  }
  function K0(l, t) {
    Te.m(l, t);
    var e = iu;
    if (e && l) {
      var a = t && typeof t.as == "string" ? t.as : "script", u = 'link[rel="modulepreload"][as="' + pt(a) + '"][href="' + pt(l) + '"]', n = u;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = fu(l);
      }
      if (!Bt.has(n) && (l = M({ rel: "modulepreload", href: l }, t), Bt.set(n, l), e.querySelector(u) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (e.querySelector(en(n)))
              return;
        }
        a = e.createElement("link"), at(a, "link", l), Jl(a), e.head.appendChild(a);
      }
    }
  }
  function J0(l, t, e) {
    Te.S(l, t, e);
    var a = iu;
    if (a && l) {
      var u = xa(a).hoistableStyles, n = cu(l);
      t = t || "default";
      var i = u.get(n);
      if (!i) {
        var f = { loading: 0, preload: null };
        if (i = a.querySelector(
          tn(n)
        ))
          f.loading = 5;
        else {
          l = M(
            { rel: "stylesheet", href: l, "data-precedence": t },
            e
          ), (e = Bt.get(n)) && ms(l, e);
          var s = i = a.createElement("link");
          Jl(s), at(s, "link", l), s._p = new Promise(function(y, b) {
            s.onload = y, s.onerror = b;
          }), s.addEventListener("load", function() {
            f.loading |= 1;
          }), s.addEventListener("error", function() {
            f.loading |= 2;
          }), f.loading |= 4, Ci(i, t, a);
        }
        i = {
          type: "stylesheet",
          instance: i,
          count: 1,
          state: f
        }, u.set(n, i);
      }
    }
  }
  function $0(l, t) {
    Te.X(l, t);
    var e = iu;
    if (e && l) {
      var a = xa(e).hoistableScripts, u = fu(l), n = a.get(u);
      n || (n = e.querySelector(en(u)), n || (l = M({ src: l, async: !0 }, t), (t = Bt.get(u)) && hs(l, t), n = e.createElement("script"), Jl(n), at(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function F0(l, t) {
    Te.M(l, t);
    var e = iu;
    if (e && l) {
      var a = xa(e).hoistableScripts, u = fu(l), n = a.get(u);
      n || (n = e.querySelector(en(u)), n || (l = M({ src: l, async: !0, type: "module" }, t), (t = Bt.get(u)) && hs(l, t), n = e.createElement("script"), Jl(n), at(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function Mm(l, t, e, a) {
    var u = (u = Ee.current) ? ln(u) : null;
    if (!u) throw Error(r(446));
    switch (l) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof e.precedence == "string" && typeof e.href == "string" ? (e = cu(e.href), t = xa(
          u
        ).hoistableStyles, a = t.get(e), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (e.rel === "stylesheet" && typeof e.href == "string" && typeof e.precedence == "string") {
          l = cu(e.href);
          var n = xa(
            u
          ).hoistableStyles, i = n.get(l);
          if (i || (u = u.ownerDocument || u, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(l, i), (n = u.querySelector(
            tn(l)
          )) ? n._p || (i.instance = n, i.state.loading = 5) : (n = Bt.get(l), n || (n = {
            rel: "preload",
            as: "style",
            href: e.href,
            crossOrigin: e.crossOrigin,
            integrity: e.integrity,
            media: e.media,
            hrefLang: e.hrefLang,
            referrerPolicy: e.referrerPolicy
          }, Bt.set(l, n)), W0(
            u,
            l,
            n,
            i.state
          ))), t && a === null)
            throw Error(r(528, ""));
          return i;
        }
        if (t && a !== null)
          throw Error(r(529, ""));
        return null;
      case "script":
        return t = e.async, e = e.src, typeof e == "string" && t && typeof t != "function" && typeof t != "symbol" ? (e = fu(e), t = xa(
          u
        ).hoistableScripts, a = t.get(e), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(r(444, l));
    }
  }
  function cu(l) {
    return 'href="' + pt(l) + '"';
  }
  function tn(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function Rm(l) {
    return M({}, l, {
      "data-precedence": l.precedence,
      precedence: null
    });
  }
  function W0(l, t, e, a) {
    if (t = l.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[Sn] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = l.createElement("link"), t[Sn] = !0, t.onload = t.onerror = Vs.bind(null, t), at(t, "link", e), Jl(t), l.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function fu(l) {
    return '[src="' + pt(l) + '"]';
  }
  function en(l) {
    return "script[async]" + l;
  }
  function Hm(l, t, e) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = l.querySelector(
            'style[data-href~="' + pt(e.href) + '"]'
          );
          if (a)
            return t.instance = a, Jl(a), a;
          var u = M({}, e, {
            "data-href": e.href,
            "data-precedence": e.precedence,
            href: null,
            precedence: null
          });
          return a = (l.ownerDocument || l).createElement(
            "style"
          ), Jl(a), at(a, "style", u), Ci(a, e.precedence, l), t.instance = a;
        case "stylesheet":
          u = cu(e.href);
          var n = l.querySelector(
            tn(u)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, Jl(n), n;
          a = Rm(e), (u = Bt.get(u)) && ms(a, u), n = (l.ownerDocument || l).createElement("link"), Jl(n);
          var i = n;
          return i._p = new Promise(function(f, s) {
            i.onload = f, i.onerror = s;
          }), at(n, "link", a), t.state.loading |= 4, Ci(n, e.precedence, l), t.instance = n;
        case "script":
          return n = fu(e.src), (u = l.querySelector(
            en(n)
          )) ? (t.instance = u, Jl(u), u) : (a = e, (u = Bt.get(n)) && (a = M({}, e), hs(a, u)), l = l.ownerDocument || l, u = l.createElement("script"), Jl(u), at(u, "link", a), l.head.appendChild(u), t.instance = u);
        case "void":
          return null;
        default:
          throw Error(r(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, Ci(a, e.precedence, l));
    return t.instance;
  }
  function Ci(l, t, e) {
    for (var a = e.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = a.length ? a[a.length - 1] : null, n = u, i = 0; i < a.length; i++) {
      var f = a[i];
      if (f.dataset.precedence === t) n = f;
      else if (n !== u) break;
    }
    n ? n.parentNode.insertBefore(l, n.nextSibling) : (t = e.nodeType === 9 ? e.head : e, t.insertBefore(l, t.firstChild));
  }
  function ms(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.title == null && (l.title = t.title);
  }
  function hs(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.integrity == null && (l.integrity = t.integrity);
  }
  var pi = null;
  function qm(l, t, e) {
    if (pi === null) {
      var a = /* @__PURE__ */ new Map(), u = pi = /* @__PURE__ */ new Map();
      u.set(e, a);
    } else
      u = pi, a = u.get(e), a || (a = /* @__PURE__ */ new Map(), u.set(e, a));
    if (a.has(l)) return a;
    for (a.set(l, null), e = e.getElementsByTagName(l), u = 0; u < e.length; u++) {
      var n = e[u];
      if (!(n[gu] || n[Il] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = n.getAttribute(t) || "";
        i = l + i;
        var f = a.get(i);
        f ? f.push(n) : a.set(i, [n]);
      }
    }
    return a;
  }
  function vs(l, t, e) {
    l = l.ownerDocument || l, l.head.insertBefore(
      e,
      t === "title" ? l.querySelector("head > title") : null
    );
  }
  function k0(l, t, e) {
    if (e === 1 || t.itemProp != null) return !1;
    switch (l) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        return t.rel === "stylesheet" ? (l = t.disabled, typeof t.precedence == "string" && l == null) : !0;
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function Ym(l, t) {
    return l === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Bm(l) {
    return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
  }
  function Gm(l) {
    return (l.width || 100) * (l.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Xm(l, t) {
    typeof t.decode == "function" && (l.imgCount++, t.complete || (l.imgBytes += Gm(t), l.suspenseyImages.push(t)), l = ly.bind(l), t.decode().then(l, l));
  }
  function I0(l, t, e, a) {
    if (e.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (e.state.loading & 4) === 0) {
      if (e.instance === null) {
        var u = cu(a.href), n = t.querySelector(
          tn(u)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = an.bind(l), t.then(l, l)), e.state.loading |= 4, e.instance = n, Jl(n);
          return;
        }
        n = t.ownerDocument || t, a = Rm(a), (u = Bt.get(u)) && ms(a, u), n = n.createElement("link"), Jl(n);
        var i = n;
        i._p = new Promise(function(f, s) {
          i.onload = f, i.onerror = s;
        }), at(n, "link", a), e.instance = n;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(e, t), (t = e.state.preload) && (e.state.loading & 3) === 0 && (l.count++, e = an.bind(l), t.addEventListener("load", e), t.addEventListener("error", e));
    }
  }
  var Di = 0;
  function P0(l, t) {
    return l.stylesheets && l.count === 0 && Mi(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(e) {
      var a = setTimeout(function() {
        if (l.stylesheets && Mi(l, l.stylesheets), l.unsuspend) {
          var n = l.unsuspend;
          l.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < l.imgBytes && Di === 0 && (Di = 62500 * g0());
      var u = setTimeout(
        function() {
          if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && Mi(l, l.stylesheets), l.unsuspend)) {
            var n = l.unsuspend;
            l.unsuspend = null, n();
          }
        },
        (l.imgBytes > Di ? 50 : 800) + t
      );
      return l.unsuspend = e, function() {
        l.unsuspend = null, clearTimeout(a), clearTimeout(u);
      };
    } : null;
  }
  function Qm(l) {
    if (l.count === 0 && (l.imgCount === 0 || !l.waitingForImages)) {
      if (l.stylesheets) Mi(l, l.stylesheets);
      else if (l.unsuspend) {
        var t = l.unsuspend;
        l.unsuspend = null, t();
      }
    }
  }
  function an() {
    this.count--, Qm(this);
  }
  function ly() {
    this.imgCount--, Qm(this);
  }
  var Ui = null;
  function Mi(l, t) {
    l.stylesheets = null, l.unsuspend !== null && (l.count++, Ui = /* @__PURE__ */ new Map(), t.forEach(ty, l), Ui = null, an.call(l));
  }
  function ty(l, t) {
    if (!(t.state.loading & 4)) {
      var e = Ui.get(l);
      if (e) var a = e.get(null);
      else {
        e = /* @__PURE__ */ new Map(), Ui.set(l, e);
        for (var u = l.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < u.length; n++) {
          var i = u[n];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (e.set(i.dataset.precedence, i), a = i);
        }
        a && e.set(null, a);
      }
      u = t.instance, i = u.getAttribute("data-precedence"), n = e.get(i) || a, n === a && e.set(null, u), e.set(i, u), this.count++, a = an.bind(this), u.addEventListener("load", a), u.addEventListener("error", a), n ? n.parentNode.insertBefore(u, n.nextSibling) : (l = l.nodeType === 9 ? l.head : l, l.insertBefore(u, l.firstChild)), t.state.loading |= 4;
    }
  }
  var su = {
    $$typeof: X,
    Provider: null,
    Consumer: null,
    _currentValue: ne,
    _currentValue2: ne,
    _threadCount: 0
  };
  function ey(l, t, e, a, u, n, i, f, s) {
    this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = $i(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = $i(0), this.hiddenUpdates = $i(null), this.identifierPrefix = a, this.onUncaughtError = u, this.onCaughtError = n, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = s, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function wm(l, t, e, a, u, n, i, f, s, y, b, E) {
    return l = new ey(
      l,
      t,
      e,
      i,
      s,
      y,
      b,
      E,
      f
    ), t = 1, n === !0 && (t |= 24), n = mt(3, null, null, t), l.current = n, n.stateNode = l, t = Cc(), t.refCount++, l.pooledCache = t, t.refCount++, n.memoizedState = {
      element: a,
      isDehydrated: e,
      cache: t
    }, Mc(n), l;
  }
  function Zm(l) {
    return l ? (l = Ha, l) : Ha;
  }
  function Vm(l, t, e, a, u, n) {
    u = Zm(u), a.context === null ? a.context = u : a.pendingContext = u, a = Me(t), a.payload = { element: e }, n = n === void 0 ? null : n, n !== null && (a.callback = n), e = Re(l, a, t), e !== null && (gt(e, l, t), Ru(e, l, t));
  }
  function Lm(l, t) {
    if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
      var e = l.retryLane;
      l.retryLane = e !== 0 && e < t ? e : t;
    }
  }
  function ys(l, t) {
    Lm(l, t), (l = l.alternate) && Lm(l, t);
  }
  function Km(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = aa(l, 67108864);
      t !== null && gt(t, l, 67108864), ys(l, 67108864);
    }
  }
  function Jm(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = At();
      t = Fi(t);
      var e = aa(l, t);
      e !== null && gt(e, l, t), ys(l, t);
    }
  }
  var ou = !0;
  function ay(l, t, e, a) {
    var u = J.T;
    J.T = null;
    var n = tl.p;
    try {
      tl.p = 2, gs(l, t, e, a);
    } finally {
      tl.p = n, J.T = u;
    }
  }
  function uy(l, t, e, a) {
    var u = J.T;
    J.T = null;
    var n = tl.p;
    try {
      tl.p = 8, gs(l, t, e, a);
    } finally {
      tl.p = n, J.T = u;
    }
  }
  function gs(l, t, e, a) {
    if (ou) {
      var u = Ss(a);
      if (u === null)
        If(
          l,
          t,
          a,
          Ri,
          e
        ), Fm(l, a);
      else if (iy(
        u,
        l,
        t,
        e,
        a
      ))
        a.stopPropagation();
      else if (Fm(l, a), t & 4 && -1 < ny.indexOf(l)) {
        for (; u !== null; ) {
          var n = _a(u);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var i = Ie(n.pendingLanes);
                  if (i !== 0) {
                    var f = n;
                    for (f.pendingLanes |= 2, f.entangledLanes |= 2; i; ) {
                      var s = 1 << 31 - Tt(i);
                      f.entanglements[1] |= s, i &= ~s;
                    }
                    ue(n), (bl & 6) === 0 && (bi = St() + 500, Wu(0));
                  }
                }
                break;
              case 31:
              case 13:
                f = aa(n, 2), f !== null && gt(f, n, 2), Ei(), ys(n, 2);
            }
          if (n = Ss(a), n === null && If(
            l,
            t,
            a,
            Ri,
            e
          ), n === u) break;
          u = n;
        }
        u !== null && a.stopPropagation();
      } else
        If(
          l,
          t,
          a,
          null,
          e
        );
    }
  }
  function Ss(l) {
    return l = ec(l), bs(l);
  }
  var Ri = null;
  function bs(l) {
    if (Ri = null, l = Pe(l), l !== null) {
      var t = A(l);
      if (t === null) l = null;
      else {
        var e = t.tag;
        if (e === 13) {
          if (l = H(t), l !== null) return l;
          l = null;
        } else if (e === 31) {
          if (l = C(t), l !== null) return l;
          l = null;
        } else if (e === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          l = null;
        } else t !== l && (l = null);
      }
    }
    return Ri = l, null;
  }
  function $m(l) {
    switch (l) {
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
      case "fullscreenerror":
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
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (gh()) {
          case Us:
            return 2;
          case Ms:
            return 8;
          case mn:
          case Sh:
            return 32;
          case Rs:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Ts = !1, Ke = null, Je = null, $e = null, un = /* @__PURE__ */ new Map(), nn = /* @__PURE__ */ new Map(), Fe = [], ny = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Fm(l, t) {
    switch (l) {
      case "focusin":
      case "focusout":
        Ke = null;
        break;
      case "dragenter":
      case "dragleave":
        Je = null;
        break;
      case "mouseover":
      case "mouseout":
        $e = null;
        break;
      case "pointerover":
      case "pointerout":
        un.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        nn.delete(t.pointerId);
    }
  }
  function cn(l, t, e, a, u, n) {
    return l === null || l.nativeEvent !== n ? (l = {
      blockedOn: t,
      domEventName: e,
      eventSystemFlags: a,
      nativeEvent: n,
      targetContainers: [u]
    }, t !== null && (t = _a(t), t !== null && Km(t)), l) : (l.eventSystemFlags |= a, t = l.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), l);
  }
  function iy(l, t, e, a, u) {
    switch (t) {
      case "focusin":
        return Ke = cn(
          Ke,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "dragenter":
        return Je = cn(
          Je,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "mouseover":
        return $e = cn(
          $e,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "pointerover":
        var n = u.pointerId;
        return un.set(
          n,
          cn(
            un.get(n) || null,
            l,
            t,
            e,
            a,
            u
          )
        ), !0;
      case "gotpointercapture":
        return n = u.pointerId, nn.set(
          n,
          cn(
            nn.get(n) || null,
            l,
            t,
            e,
            a,
            u
          )
        ), !0;
    }
    return !1;
  }
  function Wm(l) {
    var t = Pe(l.target);
    if (t !== null) {
      var e = A(t);
      if (e !== null) {
        if (t = e.tag, t === 13) {
          if (t = H(e), t !== null) {
            l.blockedOn = t, Qs(l.priority, function() {
              Jm(e);
            });
            return;
          }
        } else if (t === 31) {
          if (t = C(e), t !== null) {
            l.blockedOn = t, Qs(l.priority, function() {
              Jm(e);
            });
            return;
          }
        } else if (t === 3 && e.stateNode.current.memoizedState.isDehydrated) {
          l.blockedOn = e.tag === 3 ? e.stateNode.containerInfo : null;
          return;
        }
      }
    }
    l.blockedOn = null;
  }
  function Hi(l) {
    if (l.blockedOn !== null) return !1;
    for (var t = l.targetContainers; 0 < t.length; ) {
      var e = Ss(l.nativeEvent);
      if (e === null) {
        e = l.nativeEvent;
        var a = new e.constructor(
          e.type,
          e
        );
        tc = a, e.target.dispatchEvent(a), tc = null;
      } else
        return t = _a(e), t !== null && Km(t), l.blockedOn = e, !1;
      t.shift();
    }
    return !0;
  }
  function km(l, t, e) {
    Hi(l) && e.delete(t);
  }
  function cy() {
    Ts = !1, Ke !== null && Hi(Ke) && (Ke = null), Je !== null && Hi(Je) && (Je = null), $e !== null && Hi($e) && ($e = null), un.forEach(km), nn.forEach(km);
  }
  function qi(l, t) {
    l.blockedOn === t && (l.blockedOn = null, Ts || (Ts = !0, T.unstable_scheduleCallback(
      T.unstable_NormalPriority,
      cy
    )));
  }
  var Yi = null;
  function Im(l) {
    Yi !== l && (Yi = l, T.unstable_scheduleCallback(
      T.unstable_NormalPriority,
      function() {
        Yi === l && (Yi = null);
        for (var t = 0; t < l.length; t += 3) {
          var e = l[t], a = l[t + 1], u = l[t + 2];
          if (typeof a != "function") {
            if (bs(a || e) === null)
              continue;
            break;
          }
          var n = _a(e);
          n !== null && (l.splice(t, 3), t -= 3, lf(
            n,
            {
              pending: !0,
              data: u,
              method: e.method,
              action: a
            },
            a,
            u
          ));
        }
      }
    ));
  }
  function ru(l) {
    function t(s) {
      return qi(s, l);
    }
    Ke !== null && qi(Ke, l), Je !== null && qi(Je, l), $e !== null && qi($e, l), un.forEach(t), nn.forEach(t);
    for (var e = 0; e < Fe.length; e++) {
      var a = Fe[e];
      a.blockedOn === l && (a.blockedOn = null);
    }
    for (; 0 < Fe.length && (e = Fe[0], e.blockedOn === null); )
      Wm(e), e.blockedOn === null && Fe.shift();
    if (e = (l.ownerDocument || l).$$reactFormReplay, e != null)
      for (a = 0; a < e.length; a += 3) {
        var u = e[a], n = e[a + 1], i = u[dt] || null;
        if (typeof n == "function")
          i || Im(e);
        else if (i) {
          var f = null;
          if (n && n.hasAttribute("formAction")) {
            if (u = n, i = n[dt] || null)
              f = i.formAction;
            else if (bs(u) !== null) continue;
          } else f = i.action;
          typeof f == "function" ? e[a + 1] = f : (e.splice(a, 3), a -= 3), Im(e);
        }
      }
  }
  function Pm() {
    function l(n) {
      n.canIntercept && n.info === "react-transition" && n.intercept({
        handler: function() {
          return new Promise(function(i) {
            return u = i;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      u !== null && (u(), u = null), a || setTimeout(e, 20);
    }
    function e() {
      if (!a && !navigation.transition) {
        var n = navigation.currentEntry;
        n && n.url != null && navigation.navigate(n.url, {
          state: n.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, u = null;
      return navigation.addEventListener("navigate", l), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(e, 100), function() {
        a = !0, navigation.removeEventListener("navigate", l), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), u !== null && (u(), u = null);
      };
    }
  }
  function Ns(l) {
    this._internalRoot = l;
  }
  Bi.prototype.render = Ns.prototype.render = function(l) {
    var t = this._internalRoot;
    if (t === null) throw Error(r(409));
    var e = t.current, a = At();
    Vm(e, a, l, t, null, null);
  }, Bi.prototype.unmount = Ns.prototype.unmount = function() {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var t = l.containerInfo;
      Vm(l.current, 2, null, l, null, null), Ei(), t[ja] = null;
    }
  };
  function Bi(l) {
    this._internalRoot = l;
  }
  Bi.prototype.unstable_scheduleHydration = function(l) {
    if (l) {
      var t = Xs();
      l = { blockedOn: null, target: l, priority: t };
      for (var e = 0; e < Fe.length && t !== 0 && t < Fe[e].priority; e++) ;
      Fe.splice(e, 0, l), e === 0 && Wm(l);
    }
  };
  var lh = O.version;
  if (lh !== "19.3.1")
    throw Error(
      r(
        527,
        lh,
        "19.3.1"
      )
    );
  tl.findDOMNode = function(l) {
    var t = l._reactInternals;
    if (t === void 0)
      throw typeof l.render == "function" ? Error(r(188)) : (l = Object.keys(l).join(","), Error(r(268, l)));
    return l = P(t), l = l !== null ? j(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var fy = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: J,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Gi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Gi.isDisabled && Gi.supportsFiber)
      try {
        hu = Gi.inject(
          fy
        ), bt = Gi;
      } catch {
      }
  }
  return sn.createRoot = function(l, t) {
    if (!Y(l)) throw Error(r(299));
    var e = !1, a = "", u = Zr, n = Vr, i = Lr;
    return t != null && (t.unstable_strictMode === !0 && (e = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = wm(
      l,
      1,
      !1,
      null,
      null,
      e,
      a,
      null,
      u,
      n,
      i,
      Pm
    ), l[ja] = t.current, kf(l), new Ns(t);
  }, sn.hydrateRoot = function(l, t, e) {
    if (!Y(l)) throw Error(r(299));
    var a = !1, u = "", n = Zr, i = Vr, f = Lr, s = null;
    return e != null && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (u = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (f = e.onRecoverableError), e.formState !== void 0 && (s = e.formState)), t = wm(
      l,
      1,
      !0,
      t,
      e ?? null,
      a,
      u,
      s,
      n,
      i,
      f,
      Pm
    ), t.context = Zm(null), e = t.current, a = At(), a = Fi(a), u = Me(a), u.callback = null, Re(e, u, a), e = a, t.current.lanes = e, yu(t, e), ue(t), l[ja] = t.current, kf(l), new Bi(t);
  }, sn.version = "19.3.1", sn;
}
var oh;
function Sy() {
  if (oh) return _s.exports;
  oh = 1;
  function T() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(T);
      } catch (O) {
        console.error(O);
      }
  }
  return T(), _s.exports = gy(), _s.exports;
}
var by = Sy();
const xl = async (T, O = {}) => {
  const z = new Headers(O.headers || {});
  z.set("Accept", "application/json"), O.body && !(O.body instanceof FormData) && z.set("Content-Type", "application/json"), ["GET", "HEAD"].includes((O.method || "GET").toUpperCase()) || z.set("X-CSRFToken", Ty("csrftoken"));
  const r = await fetch(`/api${T}`, {
    credentials: "same-origin",
    ...O,
    headers: z
  }), Y = r.status === 204 ? null : await r.json().catch(() => null);
  if (!r.ok) {
    const A = (H) => typeof H == "string" ? H : Array.isArray(H) ? H.map(A).join("; ") : H && typeof H == "object" ? Object.entries(H).map(([C, w]) => `${C}: ${A(w)}`).join("; ") : "Request failed.";
    throw new Error(A(Y?.detail || Y));
  }
  return Y;
};
function Ty(T) {
  return document.cookie.split("; ").find((O) => O.startsWith(`${T}=`))?.split("=").slice(1).join("=");
}
const Ny = {
  overview: "dashboard.view",
  assets: "assets.view",
  readers: "readers.view",
  alerts: "alerts.view",
  reports: "reports.view",
  users: "users.manage",
  roles: "roles.manage",
  audit: "audit.view"
};
function rh() {
  return window.location.hash.replace(/^#\/?/, "") || "overview";
}
function Ey() {
  return /* @__PURE__ */ c.jsxs("section", { className: "panel access-denied", role: "alert", children: [
    /* @__PURE__ */ c.jsx("p", { className: "eyebrow", children: "ACCESS CONTROL" }),
    /* @__PURE__ */ c.jsx("h1", { children: "Access denied" }),
    /* @__PURE__ */ c.jsx("p", { className: "muted", children: "Your account does not have permission to view this page." })
  ] });
}
function jy() {
  const [T, O] = R.useState(null), [z, r] = R.useState(!0);
  return R.useEffect(() => {
    xl("/me/").then(O).catch(() => O(null)).finally(() => r(!1));
  }, []), z ? /* @__PURE__ */ c.jsx("main", { className: "centered", children: "Loading your workspace…" }) : T ? T.must_reset_password ? /* @__PURE__ */ c.jsx(xy, { onComplete: O }) : /* @__PURE__ */ c.jsx(zy, { user: T, onLogout: () => O(null) }) : /* @__PURE__ */ c.jsx(_y, { onLogin: O });
}
function _y({ onLogin: T }) {
  const [O, z] = R.useState(""), [r, Y] = R.useState(""), [A, H] = R.useState(""), [C, w] = R.useState(!1);
  async function P(j) {
    j.preventDefault(), H(""), w(!0);
    try {
      await xl("/auth/csrf/");
      const h = await xl("/auth/login/", {
        method: "POST",
        body: JSON.stringify({ username: O, password: r })
      });
      T(h);
    } catch (h) {
      H(h.message);
    } finally {
      w(!1);
    }
  }
  return /* @__PURE__ */ c.jsx("main", { className: "login-shell", children: /* @__PURE__ */ c.jsxs("form", { className: "login-card", onSubmit: P, children: [
    /* @__PURE__ */ c.jsx("div", { className: "brand-mark", children: "FT" }),
    /* @__PURE__ */ c.jsx("p", { className: "eyebrow", children: "FACTORY OPERATIONS" }),
    /* @__PURE__ */ c.jsx("h1", { children: "Welcome back" }),
    /* @__PURE__ */ c.jsx("p", { className: "muted", children: "Sign in to view your zone and track assets." }),
    A && /* @__PURE__ */ c.jsx("div", { className: "notice error", role: "alert", children: A }),
    /* @__PURE__ */ c.jsxs("label", { children: [
      "Username",
      /* @__PURE__ */ c.jsx("input", { autoComplete: "username", required: !0, value: O, onChange: (j) => z(j.target.value) })
    ] }),
    /* @__PURE__ */ c.jsxs("label", { children: [
      "Password",
      /* @__PURE__ */ c.jsx("input", { autoComplete: "current-password", required: !0, type: "password", value: r, onChange: (j) => Y(j.target.value) })
    ] }),
    /* @__PURE__ */ c.jsx("button", { className: "primary full-width", disabled: C, children: C ? "Signing in…" : "Sign in" })
  ] }) });
}
function xy({ onComplete: T }) {
  const [O, z] = R.useState(""), [r, Y] = R.useState(""), [A, H] = R.useState(""), [C, w] = R.useState(!1);
  async function P(j) {
    j.preventDefault(), H(""), w(!0);
    try {
      const h = await xl("/me/password/", {
        method: "POST",
        body: JSON.stringify({ current_password: O, new_password: r })
      });
      T(h);
    } catch (h) {
      H(h.message);
    } finally {
      w(!1);
    }
  }
  return /* @__PURE__ */ c.jsx("main", { className: "login-shell", children: /* @__PURE__ */ c.jsxs("form", { className: "login-card", onSubmit: P, children: [
    /* @__PURE__ */ c.jsx("p", { className: "eyebrow", children: "ACCOUNT SECURITY" }),
    /* @__PURE__ */ c.jsx("h1", { children: "Reset your password" }),
    /* @__PURE__ */ c.jsx("p", { className: "muted", children: "An administrator has required a password change before you continue." }),
    A && /* @__PURE__ */ c.jsx("div", { className: "notice error", role: "alert", children: A }),
    /* @__PURE__ */ c.jsxs("label", { children: [
      "Current password",
      /* @__PURE__ */ c.jsx("input", { autoComplete: "current-password", type: "password", value: O, onChange: (j) => z(j.target.value) })
    ] }),
    /* @__PURE__ */ c.jsxs("label", { children: [
      "New password",
      /* @__PURE__ */ c.jsx("input", { required: !0, autoComplete: "new-password", type: "password", value: r, onChange: (j) => Y(j.target.value) })
    ] }),
    /* @__PURE__ */ c.jsx("button", { className: "primary full-width", disabled: C, children: C ? "Updating…" : "Update password" })
  ] }) });
}
function zy({ user: T, onLogout: O }) {
  const [z, r] = R.useState(rh), [Y, A] = R.useState(null), [H, C] = R.useState({ zones: [], readers: [], alerts: [], reports: [] }), [w, P] = R.useState("connecting"), [j, h] = R.useState(""), [_, L] = R.useState(0), K = R.useCallback(
    (X) => (T.permissions || []).includes(X),
    [T.permissions]
  ), ml = K("users.manage"), il = K("roles.manage"), Q = K("assets.edit"), rl = K("assets.create"), Xl = K("assets.check_in"), Rl = K("assets.check_out"), p = K("alerts.acknowledge"), Z = Array.from(
    new Map([...T.zones || [], ...H.zones].map((X) => [X.id, X])).values()
  );
  R.useEffect(() => {
    const X = () => r(rh());
    return window.addEventListener("popstate", X), window.addEventListener("hashchange", X), () => {
      window.removeEventListener("popstate", X), window.removeEventListener("hashchange", X);
    };
  }, []);
  function M(X) {
    r(X), window.location.hash !== `#/${X}` && window.history.pushState(null, "", `#/${X}`);
  }
  const ll = R.useCallback(async () => {
    try {
      const [X, D, V, F] = await Promise.all([
        K("zones.view") ? xl("/zones/summary/") : [],
        K("readers.view") ? xl("/readers/") : [],
        K("alerts.view") ? xl("/alerts/") : [],
        K("reports.view") ? xl("/reports/") : []
      ]);
      C({
        zones: X.results || X,
        readers: D.results || D,
        alerts: V.results || V,
        reports: F.results || F
      }), h("");
    } catch (X) {
      h(X.message);
    }
  }, [K]);
  R.useEffect(() => {
    ll();
  }, [ll, _]), R.useEffect(() => {
    if (!T || !K("dashboard.view")) {
      P("offline");
      return;
    }
    let X, D, V = !1;
    const F = () => {
      if (V) return;
      const gl = window.location.protocol === "https:" ? "wss:" : "ws:";
      X = new WebSocket(`${gl}//${window.location.host}/ws/dashboard/`), X.onopen = () => P("live"), X.onmessage = () => ll(), X.onerror = () => X.close(), X.onclose = () => {
        P("reconnecting"), V || (D = window.setTimeout(F, 2e3));
      };
    };
    return F(), () => {
      V = !0, window.clearTimeout(D), X?.close();
    };
  }, [K, ll, T]);
  async function nt() {
    try {
      await xl("/auth/logout/", { method: "POST" }), O();
    } catch (X) {
      h(X.message);
    }
  }
  function Dl() {
    L((X) => X + 1), A(null);
  }
  async function Kl(X) {
    h("");
    try {
      await xl(`/assets/${X.id}/acknowledge-alert/`, { method: "POST" }), Dl();
    } catch (D) {
      h(D.message);
    }
  }
  function Hl(X) {
    return p && X.last_zone && Z.some((D) => D.id === X.last_zone.id);
  }
  const rt = Ny[z], pl = rt && K(rt);
  return /* @__PURE__ */ c.jsxs("div", { className: "app-shell", children: [
    /* @__PURE__ */ c.jsxs("aside", { className: "sidebar", children: [
      /* @__PURE__ */ c.jsxs("a", { className: "brand", href: "/dashboard/", onClick: (X) => {
        X.preventDefault(), r("overview");
      }, children: [
        /* @__PURE__ */ c.jsx("span", { className: "brand-mark small", children: "FT" }),
        /* @__PURE__ */ c.jsx("span", { children: "Factory tracker" })
      ] }),
      /* @__PURE__ */ c.jsx("div", { className: "sidebar-label", children: "WORKSPACE" }),
      /* @__PURE__ */ c.jsxs("nav", { "aria-label": "Main navigation", children: [
        K("dashboard.view") && /* @__PURE__ */ c.jsx(ke, { active: z === "overview", onClick: () => {
          A(null), M("overview");
        }, children: "Overview" }),
        K("assets.view") && /* @__PURE__ */ c.jsx(ke, { active: z === "assets", onClick: () => {
          A(null), M("assets");
        }, children: "Assets" }),
        K("readers.view") && /* @__PURE__ */ c.jsx(ke, { active: z === "readers", onClick: () => {
          A(null), M("readers");
        }, children: "Readers" }),
        K("alerts.view") && /* @__PURE__ */ c.jsxs(ke, { active: z === "alerts", onClick: () => {
          A(null), M("alerts");
        }, children: [
          "Alerts ",
          /* @__PURE__ */ c.jsx("span", { className: "nav-count", children: H.alerts.length })
        ] }),
        K("reports.view") && /* @__PURE__ */ c.jsx(ke, { active: z === "reports", onClick: () => {
          A(null), M("reports");
        }, children: "Reports" }),
        ml && /* @__PURE__ */ c.jsx(ke, { active: z === "users", onClick: () => {
          A(null), M("users");
        }, children: "Users" }),
        il && /* @__PURE__ */ c.jsx(ke, { active: z === "roles", onClick: () => {
          A(null), M("roles");
        }, children: "Roles" }),
        K("audit.view") && /* @__PURE__ */ c.jsx(ke, { active: z === "audit", onClick: () => {
          A(null), M("audit");
        }, children: "Audit log" })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "sidebar-footer", children: [
        /* @__PURE__ */ c.jsx("span", { className: `connection-dot ${w}` }),
        /* @__PURE__ */ c.jsx("span", { children: w === "live" ? "Live updates" : "Reconnecting…" })
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "main-column", children: [
      /* @__PURE__ */ c.jsxs("header", { className: "topbar", children: [
        /* @__PURE__ */ c.jsxs("div", { className: "mobile-brand", children: [
          /* @__PURE__ */ c.jsx("span", { className: "brand-mark small", children: "FT" }),
          " Factory tracker"
        ] }),
        /* @__PURE__ */ c.jsxs("div", { className: "user-menu", children: [
          /* @__PURE__ */ c.jsx("span", { className: "avatar", children: T.username.slice(0, 1).toUpperCase() }),
          /* @__PURE__ */ c.jsxs("span", { className: "user-label", children: [
            /* @__PURE__ */ c.jsx("strong", { children: T.username }),
            /* @__PURE__ */ c.jsx("small", { children: T.role.toLowerCase() })
          ] }),
          /* @__PURE__ */ c.jsx("button", { className: "quiet-button", onClick: nt, children: "Sign out" })
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("main", { className: "content", children: [
        j && /* @__PURE__ */ c.jsx("div", { className: "notice error", role: "alert", children: j }),
        !pl && /* @__PURE__ */ c.jsx(Ey, {}),
        pl && z === "overview" && /* @__PURE__ */ c.jsx(Ay, { snapshot: H, canViewAssets: K("assets.view"), canViewReaders: K("readers.view"), canViewAlerts: K("alerts.view"), onOpenAssets: () => M("assets"), onSelectAsset: (X) => {
          M("assets"), A(X);
        }, canAcknowledge: Hl, onAcknowledge: Kl }),
        pl && z === "assets" && Y ? /* @__PURE__ */ c.jsx(Ry, { asset: Y, zones: Z, canCheckIn: Xl, canCheckOut: Rl, canAcknowledge: Hl, onBack: () => A(null), onChanged: Dl }) : pl && z === "assets" && /* @__PURE__ */ c.jsx(Dy, { user: T, canCreate: rl, canEdit: Q, canDeactivate: K("assets.deactivate"), canImport: K("assets.import"), canViewInactive: K("assets.view_inactive"), zones: Z, onSelect: A, onChanged: Dl }),
        pl && z === "readers" && /* @__PURE__ */ c.jsx(Oy, { readers: H.readers }),
        pl && z === "alerts" && /* @__PURE__ */ c.jsx(py, { alerts: H.alerts, canAcknowledge: Hl, onAcknowledge: Kl, onSelect: (X) => {
          M("assets"), A(X);
        } }),
        pl && z === "reports" && /* @__PURE__ */ c.jsx(By, { reports: H.reports, canDownload: K("reports.download"), canGenerateReports: K("reports.generate"), onChanged: Dl }),
        pl && z === "users" && /* @__PURE__ */ c.jsx(Hy, { user: T, zones: Z, onChanged: Dl }),
        pl && z === "roles" && /* @__PURE__ */ c.jsx(qy, { permissions: T.permission_options || [], onChanged: Dl }),
        pl && z === "audit" && /* @__PURE__ */ c.jsx(Yy, {})
      ] })
    ] })
  ] });
}
function ke({ active: T, onClick: O, children: z }) {
  return /* @__PURE__ */ c.jsx("button", { className: `nav-button${T ? " active" : ""}`, onClick: O, children: z });
}
function Ne({ eyebrow: T, title: O, description: z, action: r }) {
  return /* @__PURE__ */ c.jsxs("div", { className: "page-heading", children: [
    /* @__PURE__ */ c.jsxs("div", { children: [
      /* @__PURE__ */ c.jsx("p", { className: "eyebrow", children: T }),
      /* @__PURE__ */ c.jsx("h1", { children: O }),
      /* @__PURE__ */ c.jsx("p", { className: "muted", children: z })
    ] }),
    r
  ] });
}
function Ay({ snapshot: T, canViewAssets: O, canViewReaders: z, canViewAlerts: r, onOpenAssets: Y, onSelectAsset: A, canAcknowledge: H, onAcknowledge: C }) {
  const w = T.zones.reduce((j, h) => j + h.asset_count, 0), P = T.readers.filter((j) => j.status !== "online").length;
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(Ne, { eyebrow: "FACTORY OVERVIEW", title: "Zone board", description: "A live view of assets, readers, and alerts across your assigned zones." }),
    O && /* @__PURE__ */ c.jsxs("div", { className: "stat-grid", children: [
      /* @__PURE__ */ c.jsx(Os, { label: "Active assets", value: w, detail: "Across visible zones" }),
      z && /* @__PURE__ */ c.jsx(Os, { label: "Readers online", value: `${T.readers.length - P}/${T.readers.length}`, detail: "Heartbeat status" }),
      r && /* @__PURE__ */ c.jsx(Os, { label: "Needs attention", value: T.alerts.length, detail: "Assets past the unseen window", warn: T.alerts.length > 0 })
    ] }),
    O && /* @__PURE__ */ c.jsxs("section", { className: "section-block", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "section-heading", children: [
        /* @__PURE__ */ c.jsxs("div", { children: [
          /* @__PURE__ */ c.jsx("h2", { children: "Zones" }),
          /* @__PURE__ */ c.jsx("p", { className: "muted", children: "Select an asset to see its movement history." })
        ] }),
        /* @__PURE__ */ c.jsx("button", { className: "text-button", onClick: Y, children: "All assets →" })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "zone-grid", children: [
        T.zones.map((j) => /* @__PURE__ */ c.jsxs("article", { className: "zone-card", children: [
          /* @__PURE__ */ c.jsxs("div", { className: "zone-card-heading", children: [
            /* @__PURE__ */ c.jsxs("div", { children: [
              /* @__PURE__ */ c.jsx("span", { className: "zone-code", children: j.code }),
              /* @__PURE__ */ c.jsx("h3", { children: j.name })
            ] }),
            /* @__PURE__ */ c.jsx("span", { className: "zone-total", children: j.asset_count })
          ] }),
          /* @__PURE__ */ c.jsxs("p", { className: "muted small-text", children: [
            j.readers_online,
            "/",
            j.reader_count,
            " readers online"
          ] }),
          /* @__PURE__ */ c.jsxs("div", { className: "zone-assets", children: [
            j.assets.length ? j.assets.map((h) => O ? /* @__PURE__ */ c.jsxs("button", { className: "asset-chip", onClick: () => A(h), children: [
              h.name,
              /* @__PURE__ */ c.jsx("span", { children: h.tag_id })
            ] }, h.id) : /* @__PURE__ */ c.jsxs("span", { className: "asset-chip", children: [
              h.name,
              /* @__PURE__ */ c.jsx("span", { children: h.tag_id })
            ] }, h.id)) : /* @__PURE__ */ c.jsx("span", { className: "muted small-text", children: "No active assets in this zone." }),
            j.asset_count > j.assets.length && /* @__PURE__ */ c.jsxs("span", { className: "muted small-text", children: [
              "+",
              j.asset_count - j.assets.length,
              " more"
            ] })
          ] })
        ] }, j.id)),
        !T.zones.length && /* @__PURE__ */ c.jsx("div", { className: "empty-state", children: "No zones are assigned to your account." })
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "overview-lower", children: [
      z && /* @__PURE__ */ c.jsxs("section", { className: "panel", children: [
        /* @__PURE__ */ c.jsx("div", { className: "section-heading", children: /* @__PURE__ */ c.jsxs("div", { children: [
          /* @__PURE__ */ c.jsx("h2", { children: "Reader status" }),
          /* @__PURE__ */ c.jsx("p", { className: "muted", children: "Current heartbeat state" })
        ] }) }),
        /* @__PURE__ */ c.jsx(dh, { readers: T.readers.slice(0, 5) })
      ] }),
      r && /* @__PURE__ */ c.jsxs("section", { className: "panel", children: [
        /* @__PURE__ */ c.jsx("div", { className: "section-heading", children: /* @__PURE__ */ c.jsxs("div", { children: [
          /* @__PURE__ */ c.jsx("h2", { children: "Unseen alerts" }),
          /* @__PURE__ */ c.jsx("p", { className: "muted", children: "Assets requiring a check" })
        ] }) }),
        /* @__PURE__ */ c.jsx(mh, { alerts: T.alerts.slice(0, 5), canViewAssets: O, canAcknowledge: H, onAcknowledge: C, onSelect: A })
      ] })
    ] })
  ] });
}
function Os({ label: T, value: O, detail: z, warn: r }) {
  return /* @__PURE__ */ c.jsxs("article", { className: `stat-card${r ? " warning" : ""}`, children: [
    /* @__PURE__ */ c.jsx("span", { children: T }),
    /* @__PURE__ */ c.jsx("strong", { children: O }),
    /* @__PURE__ */ c.jsx("small", { children: z })
  ] });
}
function Oy({ readers: T }) {
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(Ne, { eyebrow: "EQUIPMENT", title: "Readers", description: "Reader connectivity and last reported heartbeat." }),
    /* @__PURE__ */ c.jsx("section", { className: "panel", children: /* @__PURE__ */ c.jsx(dh, { readers: T }) })
  ] });
}
function dh({ readers: T }) {
  return T.length ? /* @__PURE__ */ c.jsx("div", { className: "table-scroll", children: /* @__PURE__ */ c.jsxs("table", { children: [
    /* @__PURE__ */ c.jsx("thead", { children: /* @__PURE__ */ c.jsxs("tr", { children: [
      /* @__PURE__ */ c.jsx("th", { children: "Reader" }),
      /* @__PURE__ */ c.jsx("th", { children: "Zone" }),
      /* @__PURE__ */ c.jsx("th", { children: "Status" }),
      /* @__PURE__ */ c.jsx("th", { children: "Last heartbeat" })
    ] }) }),
    /* @__PURE__ */ c.jsx("tbody", { children: T.map((O) => /* @__PURE__ */ c.jsxs("tr", { children: [
      /* @__PURE__ */ c.jsxs("td", { "data-label": "Reader", children: [
        /* @__PURE__ */ c.jsx("strong", { children: O.name || O.reader_id }),
        /* @__PURE__ */ c.jsx("small", { children: O.reader_id })
      ] }),
      /* @__PURE__ */ c.jsx("td", { "data-label": "Zone", children: O.zone.code }),
      /* @__PURE__ */ c.jsx("td", { "data-label": "Status", children: /* @__PURE__ */ c.jsx(Cy, { status: O.status }) }),
      /* @__PURE__ */ c.jsx("td", { "data-label": "Last heartbeat", children: O.last_heartbeat ? du(O.last_heartbeat) : "Never" })
    ] }, O.id)) })
  ] }) }) : /* @__PURE__ */ c.jsx("div", { className: "empty-state", children: "No readers found in your zone scope." });
}
function Cy({ status: T }) {
  return /* @__PURE__ */ c.jsxs("span", { className: `status-pill ${T === "online" ? "online" : "offline"}`, children: [
    /* @__PURE__ */ c.jsx("i", {}),
    T
  ] });
}
function py({ alerts: T, canViewAssets: O, canAcknowledge: z, onAcknowledge: r, onSelect: Y }) {
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(Ne, { eyebrow: "ATTENTION", title: "Unseen assets", description: "Active assets that have not been scanned within the configured threshold." }),
    /* @__PURE__ */ c.jsx("section", { className: "panel", children: /* @__PURE__ */ c.jsx(mh, { alerts: T, canViewAssets: O, canAcknowledge: z, onAcknowledge: r, onSelect: Y }) })
  ] });
}
function mh({ alerts: T, canViewAssets: O, canAcknowledge: z, onAcknowledge: r, onSelect: Y }) {
  return T.length ? /* @__PURE__ */ c.jsx("div", { className: "alert-list", children: T.map((A) => /* @__PURE__ */ c.jsxs("div", { className: "alert-item", children: [
    O ? /* @__PURE__ */ c.jsxs("button", { className: "alert-row", onClick: () => Y(A), children: [
      /* @__PURE__ */ c.jsx("span", { className: "alert-icon", children: "!" }),
      /* @__PURE__ */ c.jsxs("span", { className: "alert-description", children: [
        /* @__PURE__ */ c.jsx("strong", { children: A.name }),
        /* @__PURE__ */ c.jsxs("small", { children: [
          A.tag_id,
          " · ",
          A.last_zone?.name || "No zone",
          " · Last seen ",
          A.last_seen_at ? du(A.last_seen_at) : "never"
        ] })
      ] }),
      /* @__PURE__ */ c.jsx("span", { className: "alert-arrow", children: "→" })
    ] }) : /* @__PURE__ */ c.jsxs("div", { className: "alert-row", children: [
      /* @__PURE__ */ c.jsx("span", { className: "alert-icon", children: "!" }),
      /* @__PURE__ */ c.jsxs("span", { className: "alert-description", children: [
        /* @__PURE__ */ c.jsx("strong", { children: A.name }),
        /* @__PURE__ */ c.jsxs("small", { children: [
          A.tag_id,
          " · ",
          A.last_zone?.name || "No zone"
        ] })
      ] })
    ] }),
    z(A) && /* @__PURE__ */ c.jsx("button", { className: "text-button alert-ack", onClick: () => r(A), children: "Acknowledge" })
  ] }, A.id)) }) : /* @__PURE__ */ c.jsx("div", { className: "empty-state", children: "All active assets are within the unseen window." });
}
function Dy({ user: T, canCreate: O, canEdit: z, canDeactivate: r, canImport: Y, canViewInactive: A, zones: H, onSelect: C, onChanged: w }) {
  const [P, j] = R.useState([]), [h, _] = R.useState(0), [L, K] = R.useState(""), [ml, il] = R.useState(""), [Q, rl] = R.useState(""), [Xl, Rl] = R.useState(""), [p, Z] = R.useState(!1), [M, ll] = R.useState(1), [nt, Dl] = R.useState(null), [Kl, Hl] = R.useState(""), [rt, pl] = R.useState(""), [X, D] = R.useState(!1);
  R.useEffect(() => {
    const B = window.setTimeout(() => {
      il(L.trim()), ll(1);
    }, 250);
    return () => window.clearTimeout(B);
  }, [L]);
  const V = R.useCallback(async () => {
    const B = new URLSearchParams({ page: String(M) });
    ml && B.set("search", ml), Q && B.set("zone", Q), Xl && B.set("category", Xl), A && p && B.set("include_inactive", "true");
    try {
      const Bl = await xl(`/assets/?${B}`);
      j(Bl.results), _(Bl.count), pl("");
    } catch (Bl) {
      pl(Bl.message);
    }
  }, [M, ml, Q, Xl, A, p]);
  R.useEffect(() => {
    V();
  }, [V]);
  async function F(B) {
    if (window.confirm(`Deactivate ${B.name}? It will no longer appear in active tracking.`)) {
      pl(""), Hl("");
      try {
        await xl(`/assets/${B.id}/deactivate/`, { method: "POST" }), Hl(`${B.name} was deactivated.`), await V(), w();
      } catch (Bl) {
        pl(Bl.message);
      }
    }
  }
  async function gl(B) {
    const Bl = B.target.files?.[0];
    if (B.target.value = "", !Bl) return;
    const Ct = new FormData();
    Ct.append("file", Bl), D(!0), pl(""), Hl("");
    try {
      const Gt = await xl("/assets/import/", { method: "POST", body: Ct });
      Hl(`Imported ${Gt.created} assets.`), w(), await V();
    } catch (Gt) {
      pl(Gt.message);
    } finally {
      D(!1);
    }
  }
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(
      Ne,
      {
        eyebrow: "INVENTORY",
        title: "Assets",
        description: "Search and filter tracked assets, then open an item to view its movement timeline.",
        action: (O || Y) && /* @__PURE__ */ c.jsxs("div", { className: "heading-actions", children: [
          Y && /* @__PURE__ */ c.jsxs("label", { className: "button secondary upload-button", children: [
            X ? "Importing…" : "Import CSV",
            /* @__PURE__ */ c.jsx("input", { type: "file", accept: ".csv,text/csv", onChange: gl, disabled: X })
          ] }),
          O && /* @__PURE__ */ c.jsx("button", { className: "primary", onClick: () => Dl({}), children: "Add asset" })
        ] })
      }
    ),
    rt && /* @__PURE__ */ c.jsx("div", { className: "notice error", role: "alert", children: rt }),
    Kl && /* @__PURE__ */ c.jsx("div", { className: "notice success", role: "status", children: Kl }),
    /* @__PURE__ */ c.jsxs("section", { className: "panel", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "filters", children: [
        /* @__PURE__ */ c.jsxs("label", { className: "search-field", children: [
          /* @__PURE__ */ c.jsx("span", { className: "sr-only", children: "Search assets" }),
          /* @__PURE__ */ c.jsx("input", { placeholder: "Search name, tag, or assignee…", value: L, onChange: (B) => K(B.target.value) })
        ] }),
        /* @__PURE__ */ c.jsxs("select", { "aria-label": "Filter by zone", value: Q, onChange: (B) => {
          rl(B.target.value), ll(1);
        }, children: [
          /* @__PURE__ */ c.jsx("option", { value: "", children: "All zones" }),
          H.map((B) => /* @__PURE__ */ c.jsx("option", { value: B.code, children: B.name }, B.id))
        ] }),
        /* @__PURE__ */ c.jsxs("select", { "aria-label": "Filter by category", value: Xl, onChange: (B) => {
          Rl(B.target.value), ll(1);
        }, children: [
          /* @__PURE__ */ c.jsx("option", { value: "", children: "All categories" }),
          ["RAW", "WIP", "FG", "TOOL"].map((B) => /* @__PURE__ */ c.jsx("option", { value: B, children: B }, B))
        ] }),
        A && /* @__PURE__ */ c.jsxs("label", { className: "checkbox-filter", children: [
          /* @__PURE__ */ c.jsx("input", { type: "checkbox", checked: p, onChange: (B) => Z(B.target.checked) }),
          " Include inactive"
        ] })
      ] }),
      /* @__PURE__ */ c.jsx(Uy, { assets: P, canEdit: z, canDeactivate: r, onSelect: C, onEdit: Dl, onDeactivate: F }),
      /* @__PURE__ */ c.jsxs("div", { className: "pagination", children: [
        /* @__PURE__ */ c.jsxs("span", { children: [
          h,
          " result",
          h === 1 ? "" : "s"
        ] }),
        /* @__PURE__ */ c.jsxs("div", { children: [
          /* @__PURE__ */ c.jsx("button", { className: "secondary", disabled: M <= 1, onClick: () => ll((B) => B - 1), children: "Previous" }),
          /* @__PURE__ */ c.jsxs("span", { children: [
            "Page ",
            M,
            " of ",
            Math.max(1, Math.ceil(h / 20))
          ] }),
          /* @__PURE__ */ c.jsx("button", { className: "secondary", disabled: M * 20 >= h, onClick: () => ll((B) => B + 1), children: "Next" })
        ] })
      ] })
    ] }),
    nt && /* @__PURE__ */ c.jsx(My, { asset: nt.id ? nt : null, zones: H, requireZone: !T.permissions?.includes("plants.manage"), onClose: () => Dl(null), onSaved: () => {
      Dl(null), w(), V();
    } })
  ] });
}
function Uy({ assets: T, canEdit: O, canDeactivate: z, onSelect: r, onEdit: Y, onDeactivate: A }) {
  return T.length ? /* @__PURE__ */ c.jsx("div", { className: "table-scroll", children: /* @__PURE__ */ c.jsxs("table", { className: "asset-table", children: [
    /* @__PURE__ */ c.jsx("thead", { children: /* @__PURE__ */ c.jsxs("tr", { children: [
      /* @__PURE__ */ c.jsx("th", { children: "Asset" }),
      /* @__PURE__ */ c.jsx("th", { children: "Tag" }),
      /* @__PURE__ */ c.jsx("th", { children: "Category" }),
      /* @__PURE__ */ c.jsx("th", { children: "Zone" }),
      /* @__PURE__ */ c.jsx("th", { children: "Assigned to" }),
      /* @__PURE__ */ c.jsx("th", { children: "Status" }),
      (O || z) && /* @__PURE__ */ c.jsx("th", { children: "Actions" })
    ] }) }),
    /* @__PURE__ */ c.jsx("tbody", { children: T.map((H) => /* @__PURE__ */ c.jsxs("tr", { children: [
      /* @__PURE__ */ c.jsx("td", { "data-label": "Asset", children: /* @__PURE__ */ c.jsx("button", { className: "table-link", onClick: () => r(H), children: H.name }) }),
      /* @__PURE__ */ c.jsx("td", { "data-label": "Tag", children: H.tag_id }),
      /* @__PURE__ */ c.jsx("td", { "data-label": "Category", children: H.category_label }),
      /* @__PURE__ */ c.jsx("td", { "data-label": "Zone", children: H.last_zone?.name || "—" }),
      /* @__PURE__ */ c.jsx("td", { "data-label": "Assigned to", children: H.assigned_to || "—" }),
      /* @__PURE__ */ c.jsx("td", { "data-label": "Status", children: H.is_checked_out ? /* @__PURE__ */ c.jsxs("span", { className: "status-pill inactive", children: [
        /* @__PURE__ */ c.jsx("i", {}),
        "Checked out"
      ] }) : H.is_active ? H.unseen_alert ? /* @__PURE__ */ c.jsxs("span", { className: "status-pill offline", children: [
        /* @__PURE__ */ c.jsx("i", {}),
        "Unseen"
      ] }) : /* @__PURE__ */ c.jsxs("span", { className: "status-pill online", children: [
        /* @__PURE__ */ c.jsx("i", {}),
        "Active"
      ] }) : /* @__PURE__ */ c.jsxs("span", { className: "status-pill inactive", children: [
        /* @__PURE__ */ c.jsx("i", {}),
        "Inactive"
      ] }) }),
      (O || z) && /* @__PURE__ */ c.jsx("td", { "data-label": "Actions", children: /* @__PURE__ */ c.jsxs("div", { className: "table-actions", children: [
        O && /* @__PURE__ */ c.jsx("button", { className: "text-button", onClick: () => Y(H), children: "Edit" }),
        z && H.is_active && /* @__PURE__ */ c.jsx("button", { className: "text-button danger-text", onClick: () => A(H), children: "Deactivate" })
      ] }) })
    ] }, H.id)) })
  ] }) }) : /* @__PURE__ */ c.jsx("div", { className: "empty-state", children: "No assets match your filters." });
}
function My({ asset: T, zones: O, requireZone: z, onClose: r, onSaved: Y }) {
  const [A, H] = R.useState({
    name: T?.name || "",
    tag_id: T?.tag_id || "",
    category: T?.category || "RAW",
    assigned_to: T?.assigned_to || "",
    last_zone_id: T?.last_zone?.id || ""
  }), [C, w] = R.useState(""), [P, j] = R.useState(!1);
  function h(L) {
    H((K) => ({ ...K, [L.target.name]: L.target.value }));
  }
  async function _(L) {
    L.preventDefault(), j(!0), w("");
    const K = { ...A };
    T?.is_checked_out ? delete K.last_zone_id : K.last_zone_id = A.last_zone_id || null;
    try {
      await xl(T ? `/assets/${T.id}/` : "/assets/", {
        method: T ? "PATCH" : "POST",
        body: JSON.stringify(K)
      }), Y();
    } catch (ml) {
      w(ml.message);
    } finally {
      j(!1);
    }
  }
  return /* @__PURE__ */ c.jsx("div", { className: "modal-backdrop", role: "presentation", onMouseDown: (L) => {
    L.target === L.currentTarget && r();
  }, children: /* @__PURE__ */ c.jsxs("section", { className: "modal", role: "dialog", "aria-modal": "true", "aria-labelledby": "asset-form-title", children: [
    /* @__PURE__ */ c.jsxs("div", { className: "section-heading", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("p", { className: "eyebrow", children: "INVENTORY" }),
        /* @__PURE__ */ c.jsx("h2", { id: "asset-form-title", children: T ? "Edit asset" : "Add asset" })
      ] }),
      /* @__PURE__ */ c.jsx("button", { className: "icon-button", onClick: r, "aria-label": "Close", children: "×" })
    ] }),
    C && /* @__PURE__ */ c.jsx("div", { className: "notice error", children: C }),
    /* @__PURE__ */ c.jsxs("form", { className: "form-grid", onSubmit: _, children: [
      /* @__PURE__ */ c.jsxs("label", { children: [
        "Asset name",
        /* @__PURE__ */ c.jsx("input", { required: !0, maxLength: "120", name: "name", value: A.name, onChange: h })
      ] }),
      /* @__PURE__ */ c.jsxs("label", { children: [
        "Tag ID",
        /* @__PURE__ */ c.jsx("input", { required: !0, maxLength: "64", name: "tag_id", value: A.tag_id, onChange: h })
      ] }),
      /* @__PURE__ */ c.jsxs("label", { children: [
        "Category",
        /* @__PURE__ */ c.jsxs("select", { name: "category", value: A.category, onChange: h, children: [
          /* @__PURE__ */ c.jsx("option", { value: "RAW", children: "Raw material" }),
          /* @__PURE__ */ c.jsx("option", { value: "WIP", children: "Work in progress" }),
          /* @__PURE__ */ c.jsx("option", { value: "FG", children: "Finished goods" }),
          /* @__PURE__ */ c.jsx("option", { value: "TOOL", children: "Tool" })
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("label", { children: [
        "Assigned to",
        /* @__PURE__ */ c.jsx("input", { maxLength: "120", name: "assigned_to", value: A.assigned_to, onChange: h })
      ] }),
      T?.is_checked_out ? /* @__PURE__ */ c.jsx("p", { className: "muted", children: "This asset is checked out. Use Check in to select its zone." }) : /* @__PURE__ */ c.jsxs("label", { children: [
        "Last known zone",
        /* @__PURE__ */ c.jsxs("select", { required: z, name: "last_zone_id", value: A.last_zone_id, onChange: h, children: [
          /* @__PURE__ */ c.jsx("option", { value: "", disabled: z, children: z ? "Select an assigned zone" : "No zone" }),
          O.map((L) => /* @__PURE__ */ c.jsx("option", { value: L.id, children: L.name }, L.id))
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "form-actions", children: [
        /* @__PURE__ */ c.jsx("button", { type: "button", className: "secondary", onClick: r, children: "Cancel" }),
        /* @__PURE__ */ c.jsx("button", { className: "primary", disabled: P, children: P ? "Saving…" : "Save asset" })
      ] })
    ] })
  ] }) });
}
function Ry({ asset: T, zones: O, canCheckIn: z, canCheckOut: r, canAcknowledge: Y, onBack: A, onChanged: H }) {
  const [C, w] = R.useState(T), [P, j] = R.useState([]), [h, _] = R.useState(""), [L, K] = R.useState(""), [ml, il] = R.useState(!1), [Q, rl] = R.useState(T.last_zone?.id || "");
  R.useEffect(() => {
    Promise.all([xl(`/assets/${T.id}/`), xl(`/assets/${T.id}/movements/`)]).then(([Z, M]) => {
      w(Z), j(M.results || M);
    }).catch((Z) => _(Z.message));
  }, [T.id]);
  const Xl = !C.last_zone || O.some((Z) => Z.id === C.last_zone.id), Rl = C.last_zone && O.some((Z) => Z.id === C.last_zone.id);
  async function p(Z, M) {
    il(!0), K("");
    try {
      await xl(`/assets/${C.id}/${Z}/`, {
        method: "POST",
        ...M ? { body: JSON.stringify(M) } : {}
      }), H();
    } catch (ll) {
      K(ll.message);
    } finally {
      il(!1);
    }
  }
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("button", { className: "back-link", onClick: A, children: "← Back to assets" }),
    /* @__PURE__ */ c.jsx(Ne, { eyebrow: C.tag_id, title: C.name, description: `${C.category_label || C.category} · ${C.assigned_to || "Unassigned"} · ${C.last_zone?.name || "No zone"}` }),
    /* @__PURE__ */ c.jsxs("div", { className: "detail-grid", children: [
      /* @__PURE__ */ c.jsxs("section", { className: "panel detail-summary", children: [
        /* @__PURE__ */ c.jsx("p", { className: "eyebrow", children: "CURRENT STATUS" }),
        /* @__PURE__ */ c.jsx("h2", { children: C.is_checked_out ? "Checked out" : C.is_active === !1 ? "Inactive" : C.unseen_alert ? "Unseen alert" : "Active" }),
        /* @__PURE__ */ c.jsxs("p", { className: "muted", children: [
          "Last seen: ",
          C.last_seen_at ? du(C.last_seen_at) : "Never"
        ] }),
        /* @__PURE__ */ c.jsxs("p", { className: "muted", children: [
          "Tag: ",
          C.tag_id
        ] }),
        (z || r || Y(C)) && Xl && /* @__PURE__ */ c.jsxs("div", { className: "asset-operations", children: [
          z && O.length > 0 && /* @__PURE__ */ c.jsxs("div", { className: "check-in-controls", children: [
            /* @__PURE__ */ c.jsxs("label", { children: [
              "Check in to",
              /* @__PURE__ */ c.jsxs("select", { value: Q, onChange: (Z) => rl(Z.target.value), children: [
                /* @__PURE__ */ c.jsx("option", { value: "", children: "Select a zone" }),
                O.map((Z) => /* @__PURE__ */ c.jsx("option", { value: Z.id, children: Z.name }, Z.id))
              ] })
            ] }),
            /* @__PURE__ */ c.jsx("button", { className: "secondary", disabled: !Q || ml, onClick: () => p("check-in", { zone_id: Number(Q) }), children: "Check in" })
          ] }),
          r && Rl && !C.is_checked_out && /* @__PURE__ */ c.jsx("button", { className: "secondary", disabled: ml, onClick: () => p("check-out"), children: "Check out" }),
          C.unseen_alert && Y(C) && /* @__PURE__ */ c.jsx("button", { className: "secondary", disabled: ml, onClick: () => p("acknowledge-alert"), children: "Acknowledge alert" })
        ] }),
        L && /* @__PURE__ */ c.jsx("div", { className: "notice error", role: "alert", children: L })
      ] }),
      /* @__PURE__ */ c.jsxs("section", { className: "panel", children: [
        /* @__PURE__ */ c.jsx("div", { className: "section-heading", children: /* @__PURE__ */ c.jsxs("div", { children: [
          /* @__PURE__ */ c.jsx("p", { className: "eyebrow", children: "HISTORY" }),
          /* @__PURE__ */ c.jsx("h2", { children: "Movement timeline" })
        ] }) }),
        h && /* @__PURE__ */ c.jsx("div", { className: "notice error", children: h }),
        !h && !P.length && /* @__PURE__ */ c.jsx("div", { className: "empty-state", children: "No movement history recorded for this asset." }),
        /* @__PURE__ */ c.jsx("ol", { className: "timeline", children: P.map((Z) => /* @__PURE__ */ c.jsxs("li", { children: [
          /* @__PURE__ */ c.jsx("span", { className: "timeline-dot" }),
          /* @__PURE__ */ c.jsxs("div", { children: [
            /* @__PURE__ */ c.jsxs("strong", { children: [
              Z.from_zone.name,
              " ",
              /* @__PURE__ */ c.jsx("span", { className: "muted", children: "→" }),
              " ",
              Z.to_zone.name
            ] }),
            /* @__PURE__ */ c.jsx("small", { children: du(Z.moved_at) })
          ] })
        ] }, Z.id)) })
      ] })
    ] })
  ] });
}
function Hy({ user: T, zones: O, onChanged: z }) {
  const [r, Y] = R.useState([]), [A, H] = R.useState([]), [C, w] = R.useState(null), [P, j] = R.useState(""), [h, _] = R.useState(""), [L, K] = R.useState(!1);
  async function ml() {
    try {
      const [p, Z] = await Promise.all([xl("/users/"), xl("/roles/")]);
      Y(p.results || p), H(Z.results || Z), j("");
    } catch (p) {
      j(p.message);
    }
  }
  R.useEffect(() => {
    ml();
  }, []);
  function il(p = null) {
    w(p ? {
      id: p.id,
      username: p.username,
      password: "",
      role: p.role,
      custom_role: p.custom_role || "",
      zones: (p.zones || []).map(String)
    } : { username: "", password: "", role: "VIEWER", custom_role: "", zones: [] });
  }
  function Q(p) {
    const { name: Z, value: M } = p.target;
    w((ll) => ({ ...ll, [Z]: M }));
  }
  async function rl(p) {
    if (p.preventDefault(), !C) return;
    K(!0), j(""), _("");
    const Z = {
      username: C.username,
      role: C.role,
      zones: C.zones.map(Number),
      custom_role: C.role === "CUSTOM" ? Number(C.custom_role) : null
    };
    C.password && (Z.password = C.password);
    try {
      await xl(C.id ? `/users/${C.id}/` : "/users/", {
        method: C.id ? "PATCH" : "POST",
        body: JSON.stringify(Z)
      }), w(null), _(C.id ? "User updated." : "User created."), await ml(), z();
    } catch (M) {
      j(M.message);
    } finally {
      K(!1);
    }
  }
  async function Xl(p) {
    if (p.id === T.id) {
      j("You cannot delete the account you are currently using.");
      return;
    }
    if (window.confirm(`Delete user ${p.username}?`)) {
      j(""), _("");
      try {
        await xl(`/users/${p.id}/`, { method: "DELETE" }), _(`${p.username} was deleted.`), await ml(), z();
      } catch (Z) {
        j(Z.message);
      }
    }
  }
  async function Rl(p, Z) {
    j(""), _("");
    try {
      Z === "active" ? (await xl(`/users/${p.id}/`, {
        method: "PATCH",
        body: JSON.stringify({ is_active: !p.is_active })
      }), _(p.is_active ? `${p.username} was deactivated.` : `${p.username} was activated.`)) : (await xl(`/users/${p.id}/${Z}/`, { method: "POST" }), _(Z === "unlock" ? `${p.username} was unlocked.` : `${p.username} must reset their password.`)), await ml(), z();
    } catch (M) {
      j(M.message);
    }
  }
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(
      Ne,
      {
        eyebrow: "ACCESS CONTROL",
        title: "Users",
        description: "Manage accounts and assign roles within your plant.",
        action: /* @__PURE__ */ c.jsx("button", { className: "primary", onClick: () => il(), children: "Add user" })
      }
    ),
    P && /* @__PURE__ */ c.jsx("div", { className: "notice error", role: "alert", children: P }),
    h && /* @__PURE__ */ c.jsx("div", { className: "notice success", role: "status", children: h }),
    /* @__PURE__ */ c.jsxs("section", { className: "panel", children: [
      /* @__PURE__ */ c.jsx("div", { className: "table-scroll", children: /* @__PURE__ */ c.jsxs("table", { children: [
        /* @__PURE__ */ c.jsx("thead", { children: /* @__PURE__ */ c.jsxs("tr", { children: [
          /* @__PURE__ */ c.jsx("th", { children: "User" }),
          /* @__PURE__ */ c.jsx("th", { children: "Role" }),
          /* @__PURE__ */ c.jsx("th", { children: "Assigned zones" }),
          /* @__PURE__ */ c.jsx("th", { children: "Account" }),
          /* @__PURE__ */ c.jsx("th", { children: "Actions" })
        ] }) }),
        /* @__PURE__ */ c.jsx("tbody", { children: r.map((p) => {
          const Z = (p.zones || []).map((M) => O.find((ll) => ll.id === M)?.name).filter(Boolean);
          return /* @__PURE__ */ c.jsxs("tr", { children: [
            /* @__PURE__ */ c.jsx("td", { "data-label": "User", children: /* @__PURE__ */ c.jsx("strong", { children: p.username }) }),
            /* @__PURE__ */ c.jsx("td", { "data-label": "Role", children: p.role === "CUSTOM" ? A.find((M) => M.id === p.custom_role)?.name || "Custom role" : p.role.replaceAll("_", " ") }),
            /* @__PURE__ */ c.jsx("td", { "data-label": "Assigned zones", children: Z.join(", ") || "None" }),
            /* @__PURE__ */ c.jsx("td", { "data-label": "Account", children: p.is_active ? p.is_locked ? "Locked" : p.must_reset_password ? "Password reset required" : "Active" : "Inactive" }),
            /* @__PURE__ */ c.jsx("td", { "data-label": "Actions", children: /* @__PURE__ */ c.jsxs("div", { className: "table-actions", children: [
              /* @__PURE__ */ c.jsx("button", { className: "text-button", onClick: () => il(p), children: "Edit" }),
              p.is_locked && /* @__PURE__ */ c.jsx("button", { className: "text-button", onClick: () => Rl(p, "unlock"), children: "Unlock" }),
              /* @__PURE__ */ c.jsx("button", { className: "text-button", onClick: () => Rl(p, "force-password-reset"), children: "Force password reset" }),
              /* @__PURE__ */ c.jsx("button", { className: "text-button", onClick: () => Rl(p, "active"), children: p.is_active ? "Deactivate" : "Activate" }),
              /* @__PURE__ */ c.jsx("button", { className: "text-button danger-text", onClick: () => Xl(p), children: "Delete" })
            ] }) })
          ] }, p.id);
        }) })
      ] }) }),
      !r.length && /* @__PURE__ */ c.jsx("div", { className: "empty-state", children: "No users are assigned to this plant." })
    ] }),
    C && /* @__PURE__ */ c.jsx("div", { className: "modal-backdrop", role: "presentation", onMouseDown: (p) => {
      p.target === p.currentTarget && w(null);
    }, children: /* @__PURE__ */ c.jsxs("section", { className: "modal", role: "dialog", "aria-modal": "true", "aria-labelledby": "user-form-title", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "section-heading", children: [
        /* @__PURE__ */ c.jsxs("div", { children: [
          /* @__PURE__ */ c.jsx("p", { className: "eyebrow", children: "ACCESS CONTROL" }),
          /* @__PURE__ */ c.jsx("h2", { id: "user-form-title", children: C.id ? "Edit user" : "Add user" })
        ] }),
        /* @__PURE__ */ c.jsx("button", { className: "icon-button", onClick: () => w(null), "aria-label": "Close", children: "×" })
      ] }),
      /* @__PURE__ */ c.jsxs("form", { className: "form-grid", onSubmit: rl, children: [
        /* @__PURE__ */ c.jsxs("label", { children: [
          "Username",
          /* @__PURE__ */ c.jsx("input", { required: !0, maxLength: "150", name: "username", value: C.username, onChange: Q })
        ] }),
        /* @__PURE__ */ c.jsxs("label", { children: [
          C.id ? "New password (optional)" : "Password",
          /* @__PURE__ */ c.jsx("input", { required: !C.id, type: "password", autoComplete: "new-password", name: "password", value: C.password, onChange: Q })
        ] }),
        /* @__PURE__ */ c.jsxs("label", { children: [
          "Role",
          /* @__PURE__ */ c.jsx("select", { required: !0, name: "role", value: C.role, onChange: (p) => w((Z) => ({ ...Z, role: p.target.value, custom_role: "" })), children: ["PLANT_ADMIN", "ZONE_MANAGER", "OPERATOR", "VIEWER", "CUSTOM"].map((p) => /* @__PURE__ */ c.jsx("option", { value: p, children: p.replaceAll("_", " ") }, p)) })
        ] }),
        C.role === "CUSTOM" && /* @__PURE__ */ c.jsxs("label", { children: [
          "Custom role",
          /* @__PURE__ */ c.jsxs("select", { required: !0, name: "custom_role", value: C.custom_role, onChange: Q, children: [
            /* @__PURE__ */ c.jsx("option", { value: "", children: "Select a role" }),
            A.map((p) => /* @__PURE__ */ c.jsx("option", { value: p.id, children: p.name }, p.id))
          ] })
        ] }),
        /* @__PURE__ */ c.jsxs("label", { className: "span-two", children: [
          "Assigned zones",
          /* @__PURE__ */ c.jsx("select", { multiple: !0, size: Math.min(Math.max(O.length, 2), 6), name: "zones", value: C.zones, onChange: (p) => w((Z) => ({ ...Z, zones: Array.from(p.target.selectedOptions, (M) => M.value) })), children: O.map((p) => /* @__PURE__ */ c.jsx("option", { value: p.id, children: p.name }, p.id)) }),
          /* @__PURE__ */ c.jsx("small", { className: "muted", children: "Use Ctrl or Command to select multiple zones." })
        ] }),
        /* @__PURE__ */ c.jsxs("div", { className: "form-actions", children: [
          /* @__PURE__ */ c.jsx("button", { type: "button", className: "secondary", onClick: () => w(null), children: "Cancel" }),
          /* @__PURE__ */ c.jsx("button", { className: "primary", disabled: L, children: L ? "Saving…" : "Save user" })
        ] })
      ] })
    ] }) })
  ] });
}
function qy({ permissions: T, onChanged: O }) {
  const [z, r] = R.useState([]), [Y, A] = R.useState(null), [H, C] = R.useState(""), [w, P] = R.useState(""), [j, h] = R.useState(!1);
  async function _() {
    try {
      const Q = await xl("/roles/");
      r(Q.results || Q), C("");
    } catch (Q) {
      C(Q.message);
    }
  }
  R.useEffect(() => {
    _();
  }, []);
  function L(Q = null) {
    A(Q ? { id: Q.id, name: Q.name, permissions: Q.permissions || [] } : { name: "", permissions: [] });
  }
  function K(Q) {
    A((rl) => {
      const Xl = rl.permissions.includes(Q);
      return {
        ...rl,
        permissions: Xl ? rl.permissions.filter((Rl) => Rl !== Q) : [...rl.permissions, Q]
      };
    });
  }
  async function ml(Q) {
    Q.preventDefault(), h(!0), C(""), P("");
    try {
      await xl(Y.id ? `/roles/${Y.id}/` : "/roles/", {
        method: Y.id ? "PATCH" : "POST",
        body: JSON.stringify({ name: Y.name, permissions: Y.permissions })
      }), A(null), P(Y.id ? "Role updated." : "Role created."), await _(), O();
    } catch (rl) {
      C(rl.message);
    } finally {
      h(!1);
    }
  }
  async function il(Q) {
    if (window.confirm(`Delete the ${Q.name} role?`)) {
      C(""), P("");
      try {
        await xl(`/roles/${Q.id}/`, { method: "DELETE" }), P(`${Q.name} was deleted.`), await _(), O();
      } catch (rl) {
        C(rl.message);
      }
    }
  }
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(
      Ne,
      {
        eyebrow: "ACCESS CONTROL",
        title: "Custom roles",
        description: "Create plant-scoped roles using only supported, non-Super Admin permissions.",
        action: /* @__PURE__ */ c.jsx("button", { className: "primary", onClick: () => L(), children: "Create role" })
      }
    ),
    H && /* @__PURE__ */ c.jsx("div", { className: "notice error", role: "alert", children: H }),
    w && /* @__PURE__ */ c.jsx("div", { className: "notice success", role: "status", children: w }),
    /* @__PURE__ */ c.jsxs("section", { className: "panel", children: [
      /* @__PURE__ */ c.jsx("div", { className: "table-scroll", children: /* @__PURE__ */ c.jsxs("table", { children: [
        /* @__PURE__ */ c.jsx("thead", { children: /* @__PURE__ */ c.jsxs("tr", { children: [
          /* @__PURE__ */ c.jsx("th", { children: "Role" }),
          /* @__PURE__ */ c.jsx("th", { children: "Permissions" }),
          /* @__PURE__ */ c.jsx("th", { children: "Actions" })
        ] }) }),
        /* @__PURE__ */ c.jsx("tbody", { children: z.map((Q) => /* @__PURE__ */ c.jsxs("tr", { children: [
          /* @__PURE__ */ c.jsx("td", { "data-label": "Role", children: /* @__PURE__ */ c.jsx("strong", { children: Q.name }) }),
          /* @__PURE__ */ c.jsx("td", { "data-label": "Permissions", children: Q.permissions.length }),
          /* @__PURE__ */ c.jsx("td", { "data-label": "Actions", children: /* @__PURE__ */ c.jsxs("div", { className: "table-actions", children: [
            /* @__PURE__ */ c.jsx("button", { className: "text-button", onClick: () => L(Q), children: "Edit" }),
            /* @__PURE__ */ c.jsx("button", { className: "text-button danger-text", onClick: () => il(Q), children: "Delete" })
          ] }) })
        ] }, Q.id)) })
      ] }) }),
      !z.length && /* @__PURE__ */ c.jsx("div", { className: "empty-state", children: "No custom roles have been created for this plant." })
    ] }),
    Y && /* @__PURE__ */ c.jsx("div", { className: "modal-backdrop", role: "presentation", onMouseDown: (Q) => {
      Q.target === Q.currentTarget && A(null);
    }, children: /* @__PURE__ */ c.jsxs("section", { className: "modal role-modal", role: "dialog", "aria-modal": "true", "aria-labelledby": "role-form-title", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "section-heading", children: [
        /* @__PURE__ */ c.jsxs("div", { children: [
          /* @__PURE__ */ c.jsx("p", { className: "eyebrow", children: "ACCESS CONTROL" }),
          /* @__PURE__ */ c.jsx("h2", { id: "role-form-title", children: Y.id ? "Edit role" : "Create role" })
        ] }),
        /* @__PURE__ */ c.jsx("button", { className: "icon-button", onClick: () => A(null), "aria-label": "Close", children: "×" })
      ] }),
      /* @__PURE__ */ c.jsxs("form", { onSubmit: ml, children: [
        /* @__PURE__ */ c.jsxs("label", { className: "role-name", children: [
          "Role name",
          /* @__PURE__ */ c.jsx("input", { required: !0, maxLength: "80", value: Y.name, onChange: (Q) => A((rl) => ({ ...rl, name: Q.target.value })) })
        ] }),
        /* @__PURE__ */ c.jsxs("fieldset", { className: "permission-list", children: [
          /* @__PURE__ */ c.jsx("legend", { children: "Permissions" }),
          T.map(({ code: Q, label: rl }) => /* @__PURE__ */ c.jsxs("label", { children: [
            /* @__PURE__ */ c.jsx("input", { type: "checkbox", checked: Y.permissions.includes(Q), onChange: () => K(Q) }),
            /* @__PURE__ */ c.jsx("span", { children: rl })
          ] }, Q))
        ] }),
        /* @__PURE__ */ c.jsxs("div", { className: "form-actions", children: [
          /* @__PURE__ */ c.jsx("button", { type: "button", className: "secondary", onClick: () => A(null), children: "Cancel" }),
          /* @__PURE__ */ c.jsx("button", { className: "primary", disabled: j, children: j ? "Saving…" : "Save role" })
        ] })
      ] })
    ] }) })
  ] });
}
function Yy() {
  const [T, O] = R.useState([]), [z, r] = R.useState(1), [Y, A] = R.useState(!1), [H, C] = R.useState(!1), [w, P] = R.useState(""), [j, h] = R.useState({ action: "", actor: "", after: "", before: "" });
  return R.useEffect(() => {
    const _ = new URLSearchParams({ page: String(z) });
    j.action && _.set("action", j.action), j.actor && _.set("actor__username", j.actor), j.after && _.set("created_after", j.after), j.before && _.set("created_before", j.before), xl(`/audit-logs/?${_}`).then((L) => {
      O(L.results || L), A(!!L.next), C(!!L.previous), P("");
    }).catch((L) => P(L.message));
  }, [z, j]), /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(Ne, { eyebrow: "GOVERNANCE", title: "Audit log", description: "Review recent changes and actions recorded for your plant." }),
    w && /* @__PURE__ */ c.jsx("div", { className: "notice error", role: "alert", children: w }),
    /* @__PURE__ */ c.jsxs("section", { className: "panel", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "filters", children: [
        /* @__PURE__ */ c.jsx("input", { "aria-label": "Filter by action", placeholder: "Action", value: j.action, onChange: (_) => {
          h((L) => ({ ...L, action: _.target.value })), r(1);
        } }),
        /* @__PURE__ */ c.jsx("input", { "aria-label": "Filter by actor", placeholder: "Actor username", value: j.actor, onChange: (_) => {
          h((L) => ({ ...L, actor: _.target.value })), r(1);
        } }),
        /* @__PURE__ */ c.jsxs("label", { children: [
          "From",
          /* @__PURE__ */ c.jsx("input", { type: "date", value: j.after, onChange: (_) => {
            h((L) => ({ ...L, after: _.target.value })), r(1);
          } })
        ] }),
        /* @__PURE__ */ c.jsxs("label", { children: [
          "To",
          /* @__PURE__ */ c.jsx("input", { type: "date", value: j.before, onChange: (_) => {
            h((L) => ({ ...L, before: _.target.value })), r(1);
          } })
        ] })
      ] }),
      /* @__PURE__ */ c.jsx("div", { className: "table-scroll", children: /* @__PURE__ */ c.jsxs("table", { children: [
        /* @__PURE__ */ c.jsx("thead", { children: /* @__PURE__ */ c.jsxs("tr", { children: [
          /* @__PURE__ */ c.jsx("th", { children: "Time" }),
          /* @__PURE__ */ c.jsx("th", { children: "Actor" }),
          /* @__PURE__ */ c.jsx("th", { children: "Action" }),
          /* @__PURE__ */ c.jsx("th", { children: "Object" }),
          /* @__PURE__ */ c.jsx("th", { children: "Zone" }),
          /* @__PURE__ */ c.jsx("th", { children: "IP address" }),
          /* @__PURE__ */ c.jsx("th", { children: "Before / after" })
        ] }) }),
        /* @__PURE__ */ c.jsx("tbody", { children: T.map((_) => /* @__PURE__ */ c.jsxs("tr", { children: [
          /* @__PURE__ */ c.jsx("td", { "data-label": "Time", children: du(_.created_at) }),
          /* @__PURE__ */ c.jsx("td", { "data-label": "Actor", children: _.actor_username || "System" }),
          /* @__PURE__ */ c.jsx("td", { "data-label": "Action", children: _.action }),
          /* @__PURE__ */ c.jsxs("td", { "data-label": "Object", children: [
            _.object_type,
            " · ",
            _.object_id
          ] }),
          /* @__PURE__ */ c.jsx("td", { "data-label": "Zone", children: _.zone_code || "Plant-wide" }),
          /* @__PURE__ */ c.jsx("td", { "data-label": "IP address", children: _.ip_address || "—" }),
          /* @__PURE__ */ c.jsx("td", { "data-label": "Before / after", children: /* @__PURE__ */ c.jsx("code", { children: JSON.stringify({ before: _.details?.before, after: _.details?.after }) }) })
        ] }, _.id)) })
      ] }) }),
      !T.length && !w && /* @__PURE__ */ c.jsx("div", { className: "empty-state", children: "No audit activity has been recorded yet." }),
      /* @__PURE__ */ c.jsxs("div", { className: "pagination", children: [
        /* @__PURE__ */ c.jsxs("span", { children: [
          "Page ",
          z
        ] }),
        /* @__PURE__ */ c.jsxs("div", { children: [
          /* @__PURE__ */ c.jsx("button", { className: "secondary", disabled: !H, onClick: () => r((_) => _ - 1), children: "Previous" }),
          /* @__PURE__ */ c.jsx("button", { className: "secondary", disabled: !Y, onClick: () => r((_) => _ + 1), children: "Next" })
        ] })
      ] })
    ] })
  ] });
}
function By({ reports: T, canDownload: O, canGenerateReports: z, onChanged: r }) {
  const [Y, A] = R.useState(""), [H, C] = R.useState(""), [w, P] = R.useState("");
  async function j(h) {
    h.preventDefault(), C(""), P("");
    try {
      const _ = await xl("/reports/generate/", {
        method: "POST",
        body: JSON.stringify(Y ? { date: Y } : {})
      });
      P(`Report for ${_.report_date} is ready.`), r();
    } catch (_) {
      C(_.message);
    }
  }
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(Ne, { eyebrow: "EXPORTS", title: "Movement reports", description: "Download generated movement reports for your zone scope." }),
    H && /* @__PURE__ */ c.jsx("div", { className: "notice error", children: H }),
    w && /* @__PURE__ */ c.jsx("div", { className: "notice success", children: w }),
    z && /* @__PURE__ */ c.jsxs("form", { className: "panel report-form", onSubmit: j, children: [
      /* @__PURE__ */ c.jsxs("label", { children: [
        "Report date (leave blank for today)",
        /* @__PURE__ */ c.jsx("input", { type: "date", value: Y, onChange: (h) => A(h.target.value) })
      ] }),
      /* @__PURE__ */ c.jsx("button", { className: "primary", children: "Generate report" })
    ] }),
    /* @__PURE__ */ c.jsxs("section", { className: "panel", children: [
      /* @__PURE__ */ c.jsx("div", { className: "table-scroll", children: /* @__PURE__ */ c.jsxs("table", { children: [
        /* @__PURE__ */ c.jsx("thead", { children: /* @__PURE__ */ c.jsxs("tr", { children: [
          /* @__PURE__ */ c.jsx("th", { children: "Date" }),
          /* @__PURE__ */ c.jsx("th", { children: "Movements" }),
          /* @__PURE__ */ c.jsx("th", { children: "Created" }),
          O && /* @__PURE__ */ c.jsx("th", { children: "Download" })
        ] }) }),
        /* @__PURE__ */ c.jsx("tbody", { children: T.map((h) => /* @__PURE__ */ c.jsxs("tr", { children: [
          /* @__PURE__ */ c.jsx("td", { "data-label": "Date", children: h.report_date }),
          /* @__PURE__ */ c.jsx("td", { "data-label": "Movements", children: h.row_count }),
          /* @__PURE__ */ c.jsx("td", { "data-label": "Created", children: du(h.created_at) }),
          O && /* @__PURE__ */ c.jsx("td", { "data-label": "Download", children: /* @__PURE__ */ c.jsx("a", { className: "text-button", href: `/api/reports/${h.id}/download/`, children: "Download" }) })
        ] }, h.id)) })
      ] }) }),
      !T.length && /* @__PURE__ */ c.jsx("div", { className: "empty-state", children: "No movement reports have been generated yet." })
    ] })
  ] });
}
function du(T) {
  return T ? new Intl.DateTimeFormat(void 0, { dateStyle: "medium", timeStyle: "short" }).format(new Date(T)) : "—";
}
by.createRoot(document.getElementById("root")).render(/* @__PURE__ */ c.jsx(jy, {}));
