var Ns = { exports: {} }, fn = {};
var th;
function sy() {
  if (th) return fn;
  th = 1;
  var T = /* @__PURE__ */ Symbol.for("react.transitional.element"), C = /* @__PURE__ */ Symbol.for("react.fragment");
  function x(r, B, H) {
    var A = null;
    if (H !== void 0 && (A = "" + H), B.key !== void 0 && (A = "" + B.key), "key" in B) {
      H = {};
      for (var M in B)
        M !== "key" && (H[M] = B[M]);
    } else H = B;
    return B = H.ref, {
      $$typeof: T,
      type: r,
      key: A,
      ref: B !== void 0 ? B : null,
      props: H
    };
  }
  return fn.Fragment = C, fn.jsx = x, fn.jsxs = x, fn;
}
var eh;
function oy() {
  return eh || (eh = 1, Ns.exports = sy()), Ns.exports;
}
var c = oy(), _s = { exports: {} }, W = {};
var ah;
function ry() {
  if (ah) return W;
  ah = 1;
  var T = /* @__PURE__ */ Symbol.for("react.transitional.element"), C = /* @__PURE__ */ Symbol.for("react.portal"), x = /* @__PURE__ */ Symbol.for("react.fragment"), r = /* @__PURE__ */ Symbol.for("react.strict_mode"), B = /* @__PURE__ */ Symbol.for("react.profiler"), H = /* @__PURE__ */ Symbol.for("react.consumer"), A = /* @__PURE__ */ Symbol.for("react.context"), M = /* @__PURE__ */ Symbol.for("react.forward_ref"), Y = /* @__PURE__ */ Symbol.for("react.suspense"), P = /* @__PURE__ */ Symbol.for("react.memo"), _ = /* @__PURE__ */ Symbol.for("react.lazy"), b = /* @__PURE__ */ Symbol.for("react.activity"), R = /* @__PURE__ */ Symbol.for("react.view_transition"), k = Symbol.iterator;
  function al(d) {
    return d === null || typeof d != "object" ? null : (d = k && d[k] || d["@@iterator"], typeof d == "function" ? d : null);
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
  }, j = Object.assign, I = {};
  function jl(d, z, K) {
    this.props = d, this.context = z, this.refs = I, this.updater = K || ml;
  }
  jl.prototype.isReactComponent = {}, jl.prototype.setState = function(d, z) {
    if (typeof d != "object" && typeof d != "function" && d != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, d, z, "setState");
  }, jl.prototype.forceUpdate = function(d) {
    this.updater.enqueueForceUpdate(this, d, "forceUpdate");
  };
  function Vl() {
  }
  Vl.prototype = jl.prototype;
  function p(d, z, K) {
    this.props = d, this.context = z, this.refs = I, this.updater = K || ml;
  }
  var Z = p.prototype = new Vl();
  Z.constructor = p, j(Z, jl.prototype), Z.isPureReactComponent = !0;
  var ol = Array.isArray;
  function w() {
  }
  var nl = { H: null, A: null, T: null, S: null }, Ll = Object.prototype.hasOwnProperty;
  function ll(d, z, K) {
    var J = K.ref;
    return {
      $$typeof: T,
      type: d,
      key: z,
      ref: J !== void 0 ? J : null,
      props: K
    };
  }
  function El(d, z) {
    return ll(d.type, z, d.props);
  }
  function pl(d) {
    return typeof d == "object" && d !== null && d.$$typeof === T;
  }
  function Wl(d) {
    var z = { "=": "=0", ":": "=2" };
    return "$" + d.replace(/[=:]/g, function(K) {
      return z[K];
    });
  }
  var it = /\/+/g;
  function Bl(d, z) {
    return typeof d == "object" && d !== null && d.key != null ? Wl("" + d.key) : z.toString(36);
  }
  function U(d) {
    switch (d.status) {
      case "fulfilled":
        return d.value;
      case "rejected":
        throw d.reason;
      default:
        switch (typeof d.status == "string" ? d.then(w, w) : (d.status = "pending", d.then(
          function(z) {
            d.status === "pending" && (d.status = "fulfilled", d.value = z);
          },
          function(z) {
            d.status === "pending" && (d.status = "rejected", d.reason = z);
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
  function O(d, z, K, J, hl) {
    var vl = typeof d;
    (vl === "undefined" || vl === "boolean") && (d = null);
    var gl = !1;
    if (d === null) gl = !0;
    else
      switch (vl) {
        case "bigint":
        case "string":
        case "number":
          gl = !0;
          break;
        case "object":
          switch (d.$$typeof) {
            case T:
            case C:
              gl = !0;
              break;
            case _:
              return gl = d._init, O(
                gl(d._payload),
                z,
                K,
                J,
                hl
              );
          }
      }
    if (gl)
      return hl = hl(d), gl = J === "" ? "." + Bl(d, 0) : J, ol(hl) ? (K = "", gl != null && (K = gl.replace(it, "$&/") + "/"), O(hl, z, K, "", function(ue) {
        return ue;
      })) : hl != null && (pl(hl) && (hl = El(
        hl,
        K + (hl.key == null || d && d.key === hl.key ? "" : ("" + hl.key).replace(
          it,
          "$&/"
        ) + "/") + gl
      )), z.push(hl)), 1;
    gl = 0;
    var Q = J === "" ? "." : J + ":";
    if (ol(d))
      for (var F = 0; F < d.length; F++)
        J = d[F], vl = Q + Bl(J, F), gl += O(
          J,
          z,
          K,
          vl,
          hl
        );
    else if (F = al(d), typeof F == "function")
      for (d = F.call(d), F = 0; !(J = d.next()).done; )
        J = J.value, vl = Q + Bl(J, F++), gl += O(
          J,
          z,
          K,
          vl,
          hl
        );
    else if (vl === "object") {
      if (typeof d.then == "function")
        return O(
          U(d),
          z,
          K,
          J,
          hl
        );
      throw z = String(d), Error(
        "Objects are not valid as a React child (found: " + (z === "[object Object]" ? "object with keys {" + Object.keys(d).join(", ") + "}" : z) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return gl;
  }
  function V(d, z, K) {
    if (d == null) return d;
    var J = [], hl = 0;
    return O(d, J, "", "", function(vl) {
      return z.call(K, vl, hl++);
    }), J;
  }
  function bl(d) {
    if (d._status === -1) {
      var z = d._result, K = z();
      K.then(
        function(J) {
          (d._status === 0 || d._status === -1) && (d._status = 1, d._result = J, K.status === void 0 && (K.status = "fulfilled", K.value = J));
        },
        function(J) {
          (d._status === 0 || d._status === -1) && (d._status = 2, d._result = J, K.status === void 0 && (K.status = "rejected", K.reason = J));
        }
      ), d._status === -1 && (d._status = 0, d._result = K);
    }
    if (d._status === 1) return d._result.default;
    throw d._result;
  }
  var rl = typeof reportError == "function" ? reportError : function(d) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var z = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof d == "object" && d !== null && typeof d.message == "string" ? String(d.message) : String(d),
        error: d
      });
      if (!window.dispatchEvent(z)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", d);
      return;
    }
    console.error(d);
  };
  function Yt(d) {
    var z = nl.T, K = {};
    K.types = z !== null ? z.types : null, nl.T = K;
    try {
      var J = d(), hl = nl.S;
      hl !== null && hl(K, J), typeof J == "object" && J !== null && typeof J.then == "function" && J.then(w, rl);
    } catch (vl) {
      rl(vl);
    } finally {
      z !== null && K.types !== null && (z.types = K.types), nl.T = z;
    }
  }
  function ae(d) {
    var z = nl.T;
    if (z !== null) {
      var K = z.types;
      K === null ? z.types = [d] : K.indexOf(d) === -1 && K.push(d);
    } else Yt(ae.bind(null, d));
  }
  var ke = {
    map: V,
    forEach: function(d, z, K) {
      V(
        d,
        function() {
          z.apply(this, arguments);
        },
        K
      );
    },
    count: function(d) {
      var z = 0;
      return V(d, function() {
        z++;
      }), z;
    },
    toArray: function(d) {
      return V(d, function(z) {
        return z;
      }) || [];
    },
    only: function(d) {
      if (!pl(d))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return d;
    }
  };
  return W.Activity = b, W.Children = ke, W.Component = jl, W.Fragment = x, W.Profiler = B, W.PureComponent = p, W.StrictMode = r, W.Suspense = Y, W.ViewTransition = R, W.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = nl, W.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(d) {
      return nl.H.useMemoCache(d);
    }
  }, W.addTransitionType = ae, W.cache = function(d) {
    return function() {
      return d.apply(null, arguments);
    };
  }, W.cacheSignal = function() {
    return null;
  }, W.cloneElement = function(d, z, K) {
    if (d == null)
      throw Error(
        "The argument must be a React element, but you passed " + d + "."
      );
    var J = j({}, d.props), hl = d.key;
    if (z != null)
      for (vl in z.key !== void 0 && (hl = "" + z.key), z)
        !Ll.call(z, vl) || vl === "key" || vl === "__self" || vl === "__source" || vl === "ref" && z.ref === void 0 || (J[vl] = z[vl]);
    var vl = arguments.length - 2;
    if (vl === 1) J.children = K;
    else if (1 < vl) {
      for (var gl = Array(vl), Q = 0; Q < vl; Q++)
        gl[Q] = arguments[Q + 2];
      J.children = gl;
    }
    return ll(d.type, hl, J);
  }, W.createContext = function(d) {
    return d = {
      $$typeof: A,
      _currentValue: d,
      _currentValue2: d,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, d.Provider = d, d.Consumer = {
      $$typeof: H,
      _context: d
    }, d;
  }, W.createElement = function(d, z, K) {
    var J, hl = {}, vl = null;
    if (z != null)
      for (J in z.key !== void 0 && (vl = "" + z.key), z)
        Ll.call(z, J) && J !== "key" && J !== "__self" && J !== "__source" && (hl[J] = z[J]);
    var gl = arguments.length - 2;
    if (gl === 1) hl.children = K;
    else if (1 < gl) {
      for (var Q = Array(gl), F = 0; F < gl; F++)
        Q[F] = arguments[F + 2];
      hl.children = Q;
    }
    if (d && d.defaultProps)
      for (J in gl = d.defaultProps, gl)
        hl[J] === void 0 && (hl[J] = gl[J]);
    return ll(d, vl, hl);
  }, W.createRef = function() {
    return { current: null };
  }, W.forwardRef = function(d) {
    return { $$typeof: M, render: d };
  }, W.isValidElement = pl, W.lazy = function(d) {
    return {
      $$typeof: _,
      _payload: { _status: -1, _result: d },
      _init: bl
    };
  }, W.memo = function(d, z) {
    return {
      $$typeof: P,
      type: d,
      compare: z === void 0 ? null : z
    };
  }, W.startTransition = Yt, W.unstable_useCacheRefresh = function() {
    return nl.H.useCacheRefresh();
  }, W.use = function(d) {
    return nl.H.use(d);
  }, W.useActionState = function(d, z, K) {
    return nl.H.useActionState(d, z, K);
  }, W.useCallback = function(d, z) {
    return nl.H.useCallback(d, z);
  }, W.useContext = function(d) {
    return nl.H.useContext(d);
  }, W.useDebugValue = function() {
  }, W.useDeferredValue = function(d, z) {
    return nl.H.useDeferredValue(d, z);
  }, W.useEffect = function(d, z) {
    return nl.H.useEffect(d, z);
  }, W.useEffectEvent = function(d) {
    return nl.H.useEffectEvent(d);
  }, W.useId = function() {
    return nl.H.useId();
  }, W.useImperativeHandle = function(d, z, K) {
    return nl.H.useImperativeHandle(d, z, K);
  }, W.useInsertionEffect = function(d, z) {
    return nl.H.useInsertionEffect(d, z);
  }, W.useLayoutEffect = function(d, z) {
    return nl.H.useLayoutEffect(d, z);
  }, W.useMemo = function(d, z) {
    return nl.H.useMemo(d, z);
  }, W.useOptimistic = function(d, z) {
    return nl.H.useOptimistic(d, z);
  }, W.useReducer = function(d, z, K) {
    return nl.H.useReducer(d, z, K);
  }, W.useRef = function(d) {
    return nl.H.useRef(d);
  }, W.useState = function(d) {
    return nl.H.useState(d);
  }, W.useSyncExternalStore = function(d, z, K) {
    return nl.H.useSyncExternalStore(
      d,
      z,
      K
    );
  }, W.useTransition = function() {
    return nl.H.useTransition();
  }, W.version = "19.3.1", W;
}
var uh;
function Cs() {
  return uh || (uh = 1, _s.exports = ry()), _s.exports;
}
var G = Cs(), zs = { exports: {} }, sn = {}, js = { exports: {} }, xs = {};
var nh;
function dy() {
  return nh || (nh = 1, (function(T) {
    function C(U, O) {
      var V = U.length;
      U.push(O);
      l: for (; 0 < V; ) {
        var bl = V - 1 >>> 1, rl = U[bl];
        if (0 < B(rl, O))
          U[bl] = O, U[V] = rl, V = bl;
        else break l;
      }
    }
    function x(U) {
      return U.length === 0 ? null : U[0];
    }
    function r(U) {
      if (U.length === 0) return null;
      var O = U[0], V = U.pop();
      if (V !== O) {
        U[0] = V;
        l: for (var bl = 0, rl = U.length, Yt = rl >>> 1; bl < Yt; ) {
          var ae = 2 * (bl + 1) - 1, ke = U[ae], d = ae + 1, z = U[d];
          if (0 > B(ke, V))
            d < rl && 0 > B(z, ke) ? (U[bl] = z, U[d] = V, bl = d) : (U[bl] = ke, U[ae] = V, bl = ae);
          else if (d < rl && 0 > B(z, V))
            U[bl] = z, U[d] = V, bl = d;
          else break l;
        }
      }
      return O;
    }
    function B(U, O) {
      var V = U.sortIndex - O.sortIndex;
      return V !== 0 ? V : U.id - O.id;
    }
    if (T.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var H = performance;
      T.unstable_now = function() {
        return H.now();
      };
    } else {
      var A = Date, M = A.now();
      T.unstable_now = function() {
        return A.now() - M;
      };
    }
    var Y = [], P = [], _ = 1, b = null, R = 3, k = !1, al = !1, ml = !1, j = !1, I = typeof setTimeout == "function" ? setTimeout : null, jl = typeof clearTimeout == "function" ? clearTimeout : null, Vl = typeof setImmediate < "u" ? setImmediate : null;
    function p(U) {
      for (var O = x(P); O !== null; ) {
        if (O.callback === null) r(P);
        else if (O.startTime <= U)
          r(P), O.sortIndex = O.expirationTime, C(Y, O);
        else break;
        O = x(P);
      }
    }
    function Z(U) {
      if (ml = !1, p(U), !al)
        if (x(Y) !== null)
          al = !0, ol || (ol = !0, pl());
        else {
          var O = x(P);
          O !== null && Bl(Z, O.startTime - U);
        }
    }
    var ol = !1, w = -1, nl = 5, Ll = -1;
    function ll() {
      return j ? !0 : !(T.unstable_now() - Ll < nl);
    }
    function El() {
      if (j = !1, ol) {
        var U = T.unstable_now();
        Ll = U;
        var O = !0;
        try {
          l: {
            al = !1, ml && (ml = !1, jl(w), w = -1), k = !0;
            var V = R;
            try {
              t: {
                for (p(U), b = x(Y); b !== null && !(b.expirationTime > U && ll()); ) {
                  var bl = b.callback;
                  if (typeof bl == "function") {
                    b.callback = null, R = b.priorityLevel;
                    var rl = bl(
                      b.expirationTime <= U
                    );
                    if (U = T.unstable_now(), typeof rl == "function") {
                      b.callback = rl, p(U), O = !0;
                      break t;
                    }
                    b === x(Y) && r(Y), p(U);
                  } else r(Y);
                  b = x(Y);
                }
                if (b !== null) O = !0;
                else {
                  var Yt = x(P);
                  Yt !== null && Bl(
                    Z,
                    Yt.startTime - U
                  ), O = !1;
                }
              }
              break l;
            } finally {
              b = null, R = V, k = !1;
            }
            O = void 0;
          }
        } finally {
          O ? pl() : ol = !1;
        }
      }
    }
    var pl;
    if (typeof Vl == "function")
      pl = function() {
        Vl(El);
      };
    else if (typeof MessageChannel < "u") {
      var Wl = new MessageChannel(), it = Wl.port2;
      Wl.port1.onmessage = El, pl = function() {
        it.postMessage(null);
      };
    } else
      pl = function() {
        I(El, 0);
      };
    function Bl(U, O) {
      w = I(function() {
        U(T.unstable_now());
      }, O);
    }
    T.unstable_IdlePriority = 5, T.unstable_ImmediatePriority = 1, T.unstable_LowPriority = 4, T.unstable_NormalPriority = 3, T.unstable_Profiling = null, T.unstable_UserBlockingPriority = 2, T.unstable_cancelCallback = function(U) {
      U.callback = null;
    }, T.unstable_forceFrameRate = function(U) {
      0 > U || 125 < U ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : nl = 0 < U ? Math.floor(1e3 / U) : 5;
    }, T.unstable_getCurrentPriorityLevel = function() {
      return R;
    }, T.unstable_next = function(U) {
      switch (R) {
        case 1:
        case 2:
        case 3:
          var O = 3;
          break;
        default:
          O = R;
      }
      var V = R;
      R = O;
      try {
        return U();
      } finally {
        R = V;
      }
    }, T.unstable_requestPaint = function() {
      j = !0;
    }, T.unstable_runWithPriority = function(U, O) {
      switch (U) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          U = 3;
      }
      var V = R;
      R = U;
      try {
        return O();
      } finally {
        R = V;
      }
    }, T.unstable_scheduleCallback = function(U, O, V) {
      var bl = T.unstable_now();
      switch (typeof V == "object" && V !== null ? (V = V.delay, V = typeof V == "number" && 0 < V ? bl + V : bl) : V = bl, U) {
        case 1:
          var rl = -1;
          break;
        case 2:
          rl = 250;
          break;
        case 5:
          rl = 1073741823;
          break;
        case 4:
          rl = 1e4;
          break;
        default:
          rl = 5e3;
      }
      return rl = V + rl, U = {
        id: _++,
        callback: O,
        priorityLevel: U,
        startTime: V,
        expirationTime: rl,
        sortIndex: -1
      }, V > bl ? (U.sortIndex = V, C(P, U), x(Y) === null && U === x(P) && (ml ? (jl(w), w = -1) : ml = !0, Bl(Z, V - bl))) : (U.sortIndex = rl, C(Y, U), al || k || (al = !0, ol || (ol = !0, pl()))), U;
    }, T.unstable_shouldYield = ll, T.unstable_wrapCallback = function(U) {
      var O = R;
      return function() {
        var V = R;
        R = O;
        try {
          return U.apply(this, arguments);
        } finally {
          R = V;
        }
      };
    };
  })(xs)), xs;
}
var ih;
function my() {
  return ih || (ih = 1, js.exports = dy()), js.exports;
}
var As = { exports: {} }, ut = {};
var ch;
function hy() {
  if (ch) return ut;
  ch = 1;
  var T = Cs();
  function C(_) {
    var b = "https://react.dev/errors/" + _;
    if (1 < arguments.length) {
      b += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var R = 2; R < arguments.length; R++)
        b += "&args[]=" + encodeURIComponent(arguments[R]);
    }
    return "Minified React error #" + _ + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function x() {
  }
  var r = {
    d: {
      f: x,
      r: function() {
        throw Error(C(522));
      },
      D: x,
      C: x,
      L: x,
      m: x,
      X: x,
      S: x,
      M: x
    },
    p: 0,
    findDOMNode: null
  }, B = /* @__PURE__ */ Symbol.for("react.portal"), H = /* @__PURE__ */ Symbol.for("react.recoverable"), A = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function M(_, b, R) {
    var k = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: B,
      key: k == null ? null : k === A ? A : "" + k,
      children: _,
      containerInfo: b,
      implementation: R
    };
  }
  var Y = T.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function P(_, b) {
    if (_ === "font") return "";
    if (typeof b == "string")
      return b === "use-credentials" ? b : "";
  }
  return ut.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, ut.browser = function(_) {
    return { $$typeof: H, _reason: _ };
  }, ut.createPortal = function(_, b) {
    var R = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!b || b.nodeType !== 1 && b.nodeType !== 9 && b.nodeType !== 11)
      throw Error(C(299));
    return M(_, b, null, R);
  }, ut.flushSync = function(_) {
    var b = Y.T, R = r.p;
    try {
      if (Y.T = null, r.p = 2, _) return _();
    } finally {
      Y.T = b, r.p = R, r.d.f();
    }
  }, ut.preconnect = function(_, b) {
    typeof _ == "string" && (b ? (b = b.crossOrigin, b = typeof b == "string" ? b === "use-credentials" ? b : "" : void 0) : b = null, r.d.C(_, b));
  }, ut.prefetchDNS = function(_) {
    typeof _ == "string" && r.d.D(_);
  }, ut.preinit = function(_, b) {
    if (typeof _ == "string" && b && typeof b.as == "string") {
      var R = b.as, k = P(R, b.crossOrigin), al = typeof b.integrity == "string" ? b.integrity : void 0, ml = typeof b.fetchPriority == "string" ? b.fetchPriority : void 0;
      R === "style" ? r.d.S(
        _,
        typeof b.precedence == "string" ? b.precedence : void 0,
        {
          crossOrigin: k,
          integrity: al,
          fetchPriority: ml
        }
      ) : R === "script" && r.d.X(_, {
        crossOrigin: k,
        integrity: al,
        fetchPriority: ml,
        nonce: typeof b.nonce == "string" ? b.nonce : void 0
      });
    }
  }, ut.preinitModule = function(_, b) {
    if (typeof _ == "string")
      if (typeof b == "object" && b !== null) {
        if (b.as == null || b.as === "script") {
          var R = P(
            b.as,
            b.crossOrigin
          );
          r.d.M(_, {
            crossOrigin: R,
            integrity: typeof b.integrity == "string" ? b.integrity : void 0,
            nonce: typeof b.nonce == "string" ? b.nonce : void 0,
            fetchPriority: typeof b.fetchPriority == "string" ? b.fetchPriority : void 0
          });
        }
      } else b == null && r.d.M(_);
  }, ut.preload = function(_, b) {
    if (typeof _ == "string" && typeof b == "object" && b !== null && typeof b.as == "string") {
      var R = b.as, k = P(R, b.crossOrigin);
      r.d.L(_, R, {
        crossOrigin: k,
        integrity: typeof b.integrity == "string" ? b.integrity : void 0,
        nonce: typeof b.nonce == "string" ? b.nonce : void 0,
        type: typeof b.type == "string" ? b.type : void 0,
        fetchPriority: typeof b.fetchPriority == "string" ? b.fetchPriority : void 0,
        referrerPolicy: typeof b.referrerPolicy == "string" ? b.referrerPolicy : void 0,
        imageSrcSet: typeof b.imageSrcSet == "string" ? b.imageSrcSet : void 0,
        imageSizes: typeof b.imageSizes == "string" ? b.imageSizes : void 0,
        media: typeof b.media == "string" ? b.media : void 0
      });
    }
  }, ut.preloadModule = function(_, b) {
    if (typeof _ == "string")
      if (b) {
        var R = P(b.as, b.crossOrigin);
        r.d.m(_, {
          as: typeof b.as == "string" && b.as !== "script" ? b.as : void 0,
          crossOrigin: R,
          integrity: typeof b.integrity == "string" ? b.integrity : void 0,
          nonce: typeof b.nonce == "string" ? b.nonce : void 0,
          fetchPriority: typeof b.fetchPriority == "string" ? b.fetchPriority : void 0
        });
      } else r.d.m(_);
  }, ut.requestFormReset = function(_) {
    r.d.r(_);
  }, ut.unstable_batchedUpdates = function(_, b) {
    return _(b);
  }, ut.useFormState = function(_, b, R) {
    return Y.H.useFormState(_, b, R);
  }, ut.useFormStatus = function() {
    return Y.H.useHostTransitionStatus();
  }, ut.version = "19.3.1", ut;
}
var fh;
function vy() {
  if (fh) return As.exports;
  fh = 1;
  function T() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(T);
      } catch (C) {
        console.error(C);
      }
  }
  return T(), As.exports = hy(), As.exports;
}
var sh;
function yy() {
  if (sh) return sn;
  sh = 1;
  var T = my(), C = Cs(), x = vy();
  function r(l) {
    var t = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var e = 2; e < arguments.length; e++)
        t += "&args[]=" + encodeURIComponent(arguments[e]);
    }
    return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function B(l) {
    return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
  }
  function H(l) {
    for (var t = l, e = t; e && !e.alternate; )
      t = e, (t.flags & 4098) !== 0 && (l = t.return), e = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? l : null;
  }
  function A(l) {
    if (l.tag === 13) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function M(l) {
    if (l.tag === 31) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Y(l) {
    if (H(l) !== l)
      throw Error(r(188));
  }
  function P(l) {
    var t = l.alternate;
    if (!t) {
      if (t = H(l), t === null) throw Error(r(188));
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
          if (n === e) return Y(u), l;
          if (n === a) return Y(u), t;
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
  function _(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l;
    for (l = l.child; l !== null; ) {
      if (t = _(l), t !== null) return t;
      l = l.sibling;
    }
    return null;
  }
  function b(l, t, e, a, u, n) {
    for (; l !== null; ) {
      if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && e(l, a, u, n) || (l.tag !== 22 || l.memoizedState === null) && (t || l.tag !== 5 && l.tag !== 27) && b(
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
  function R(l) {
    for (l = l.return; l !== null; ) {
      if (l.tag === 3 || l.tag === 5 || l.tag === 27) return l;
      l = l.return;
    }
    return null;
  }
  function k(l) {
    var t = !1;
    for (l = l.return; l !== null && (l.tag === 4 && (t = !0), !(l.tag === 3 || l.tag === 5 || l.tag === 27)); )
      l = l.return;
    return t;
  }
  function al(l) {
    var t = [null, null], e = R(l);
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
  function j(l) {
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
  var I = null, jl = null;
  function Vl(l, t, e) {
    return l === e ? !0 : l === t ? (I = l, !0) : !1;
  }
  function p(l, t, e) {
    return l === e ? (jl = l, !1) : l === t ? (jl !== null && (I = l), !0) : !1;
  }
  function Z(l) {
    if (l === null) return null;
    do
      l = l === null ? null : l.return;
    while (l && l.tag !== 5 && l.tag !== 27 && l.tag !== 3);
    return l || null;
  }
  function ol(l, t, e) {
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
  var w = Object.assign, nl = /* @__PURE__ */ Symbol.for("react.element"), Ll = /* @__PURE__ */ Symbol.for("react.transitional.element"), ll = /* @__PURE__ */ Symbol.for("react.portal"), El = /* @__PURE__ */ Symbol.for("react.fragment"), pl = /* @__PURE__ */ Symbol.for("react.strict_mode"), Wl = /* @__PURE__ */ Symbol.for("react.profiler"), it = /* @__PURE__ */ Symbol.for("react.consumer"), Bl = /* @__PURE__ */ Symbol.for("react.context"), U = /* @__PURE__ */ Symbol.for("react.forward_ref"), O = /* @__PURE__ */ Symbol.for("react.suspense"), V = /* @__PURE__ */ Symbol.for("react.suspense_list"), bl = /* @__PURE__ */ Symbol.for("react.memo"), rl = /* @__PURE__ */ Symbol.for("react.lazy"), Yt = /* @__PURE__ */ Symbol.for("react.activity"), ae = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), ke = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), d = /* @__PURE__ */ Symbol.for("react.view_transition"), z = /* @__PURE__ */ Symbol.for("react.recoverable"), K = Symbol.iterator;
  function J(l) {
    return l === null || typeof l != "object" ? null : (l = K && l[K] || l["@@iterator"], typeof l == "function" ? l : null);
  }
  var hl = /* @__PURE__ */ Symbol.for("react.client.reference");
  function vl(l) {
    if (l == null) return null;
    if (typeof l == "function")
      return l.$$typeof === hl ? null : l.displayName || l.name || null;
    if (typeof l == "string") return l;
    switch (l) {
      case El:
        return "Fragment";
      case Wl:
        return "Profiler";
      case pl:
        return "StrictMode";
      case O:
        return "Suspense";
      case V:
        return "SuspenseList";
      case Yt:
        return "Activity";
      case d:
        return "ViewTransition";
    }
    if (typeof l == "object")
      switch (l.$$typeof) {
        case ll:
          return "Portal";
        case Bl:
          return l.displayName || "Context";
        case it:
          return (l._context.displayName || "Context") + ".Consumer";
        case U:
          var t = l.render;
          return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case bl:
          return t = l.displayName || null, t !== null ? t : vl(l.type) || "Memo";
        case rl:
          t = l._payload, l = l._init;
          try {
            return vl(l(t));
          } catch {
          }
      }
    return null;
  }
  var gl = Array.isArray, Q = C.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, F = x.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ue = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Xi = [], Ea = -1;
  function Lt(l) {
    return { current: l };
  }
  function kl(l) {
    0 > Ea || (l.current = Xi[Ea], Xi[Ea] = null, Ea--);
  }
  function Ol(l, t) {
    Ea++, Xi[Ea] = l.current, l.current = t;
  }
  var wt = Lt(null), mu = Lt(null), Ee = Lt(null), on = Lt(null);
  function rn(l, t) {
    switch (Ol(Ee, t), Ol(mu, l), Ol(wt, null), t.nodeType) {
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
    kl(wt), Ol(wt, l);
  }
  function Na() {
    kl(wt), kl(mu), kl(Ee);
  }
  function Qi(l) {
    var t = l.memoizedState;
    t !== null && (su._currentValue = t.memoizedState, Ol(on, l)), t = wt.current;
    var e = rm(t, l.type);
    t !== e && (Ol(mu, l), Ol(wt, e));
  }
  function dn(l) {
    mu.current === l && (kl(wt), kl(mu)), on.current === l && (kl(on), su._currentValue = ue);
  }
  var Zi, Ds;
  function Ne(l) {
    if (Zi === void 0)
      try {
        throw Error();
      } catch (e) {
        var t = e.stack.trim().match(/\n( *(at )?)/);
        Zi = t && t[1] || "", Ds = -1 < e.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Zi + l + Ds;
  }
  var Vi = !1;
  function Li(l, t) {
    if (!l || Vi) return "";
    Vi = !0;
    var e = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var N = function() {
                throw Error();
              };
              if (Object.defineProperty(N.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(N, []);
                } catch (D) {
                  var m = D;
                }
                Reflect.construct(l, [], N);
              } else {
                try {
                  N.call();
                } catch (D) {
                  m = D;
                }
                N = !1;
                try {
                  var g = Object.getOwnPropertyDescriptor(
                    l.prototype,
                    "props"
                  );
                  Object.defineProperty(l.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), N = !0, new l();
                } finally {
                  N && (g !== void 0 ? Object.defineProperty(l.prototype, "props", g) : delete l.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (D) {
                m = D;
              }
              (N = l()) && typeof N.catch == "function" && N.catch(function() {
              });
            }
          } catch (D) {
            if (D && m && typeof D.stack == "string")
              return [D.stack, m.stack];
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
`), v = f.split(`
`);
        for (u = a = 0; a < s.length && !s[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; u < v.length && !v[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (a === s.length || u === v.length)
          for (a = s.length - 1, u = v.length - 1; 1 <= a && 0 <= u && s[a] !== v[u]; )
            u--;
        for (; 1 <= a && 0 <= u; a--, u--)
          if (s[a] !== v[u]) {
            if (a !== 1 || u !== 1)
              do
                if (a--, u--, 0 > u || s[a] !== v[u]) {
                  var S = `
` + s[a].replace(" at new ", " at ");
                  return l.displayName && S.includes("<anonymous>") && (S = S.replace("<anonymous>", l.displayName)), S;
                }
              while (1 <= a && 0 <= u);
            break;
          }
      }
    } finally {
      Vi = !1, Error.prepareStackTrace = e;
    }
    return (e = l ? l.displayName || l.name : "") ? Ne(e) : "";
  }
  function mh(l, t) {
    switch (l.tag) {
      case 26:
      case 27:
      case 5:
        return Ne(l.type);
      case 16:
        return Ne("Lazy");
      case 13:
        return l.child !== t && t !== null ? Ne("Suspense Fallback") : Ne("Suspense");
      case 19:
        return Ne("SuspenseList");
      case 0:
      case 15:
        return Li(l.type, !1);
      case 11:
        return Li(l.type.render, !1);
      case 1:
        return Li(l.type, !0);
      case 31:
        return Ne("Activity");
      case 30:
        return Ne("ViewTransition");
      default:
        return "";
    }
  }
  function Ms(l) {
    try {
      var t = "", e = null;
      do
        t += mh(l, e), e = l, l = l.return;
      while (l);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var wi = Object.prototype.hasOwnProperty, Ki = T.unstable_scheduleCallback, Ji = T.unstable_cancelCallback, hh = T.unstable_shouldYield, vh = T.unstable_requestPaint, gt = T.unstable_now, yh = T.unstable_getCurrentPriorityLevel, Us = T.unstable_ImmediatePriority, ps = T.unstable_UserBlockingPriority, mn = T.unstable_NormalPriority, gh = T.unstable_LowPriority, Rs = T.unstable_IdlePriority, Sh = T.log, bh = T.unstable_setDisableYieldValue, hu = null, St = null;
  function _e(l) {
    if (typeof Sh == "function" && bh(l), St && typeof St.setStrictMode == "function")
      try {
        St.setStrictMode(hu, l);
      } catch {
      }
  }
  var bt = Math.clz32 ? Math.clz32 : Nh, Th = Math.log, Eh = Math.LN2;
  function Nh(l) {
    return l >>>= 0, l === 0 ? 32 : 31 - (Th(l) / Eh | 0) | 0;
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
        var a = 31 - bt(e), u = 1 << a;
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
  function zh(l, t, e, a, u, n) {
    var i = l.pendingLanes;
    l.pendingLanes = e, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= e, l.entangledLanes &= e, l.errorRecoveryDisabledLanes &= e, l.shellSuspendCounter = 0;
    var f = l.entanglements, s = l.expirationTimes, v = l.hiddenUpdates;
    for (e = i & ~e; 0 < e; ) {
      var S = 31 - bt(e), N = 1 << S;
      f[S] = 0, s[S] = -1;
      var m = v[S];
      if (m !== null)
        for (v[S] = null, S = 0; S < m.length; S++) {
          var g = m[S];
          g !== null && (g.lane &= -536870913);
        }
      e &= ~N;
    }
    a !== 0 && Ys(l, a, 0), n !== 0 && u === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(i & ~t));
  }
  function Ys(l, t, e) {
    l.pendingLanes |= t, l.suspendedLanes &= ~t;
    var a = 31 - bt(t);
    l.entangledLanes |= t, l.entanglements[a] = l.entanglements[a] | 1073741824 | e & 261930;
  }
  function Bs(l, t) {
    var e = l.entangledLanes |= t;
    for (l = l.entanglements; e; ) {
      var a = 31 - bt(e), u = 1 << a;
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
    var l = F.p;
    return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : $m(l.type));
  }
  function Qs(l, t) {
    var e = F.p;
    try {
      return F.p = l, t();
    } finally {
      F.p = e;
    }
  }
  var ne = Math.random().toString(36).slice(2), Il = "__reactFiber$" + ne, rt = "__reactProps$" + ne, _a = "__reactContainer$" + ne, Zs = "__reactEvents$" + ne, jh = "__reactListeners$" + ne, xh = "__reactHandles$" + ne, Vs = "__reactResources$" + ne, gu = "__reactMarker$" + ne, Sn = "__reactLoad$" + ne;
  function bn(l) {
    delete l[Il], delete l[rt], delete l[jh], delete l[xh];
  }
  function Pe(l) {
    var t;
    if (t = l[Il]) return t;
    for (var e = l.parentNode; e; ) {
      if (t = e[_a] || e[Il]) {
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
  function za(l) {
    if (l = l[Il] || l[_a]) {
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
  function ja(l) {
    var t = l[Vs];
    return t || (t = l[Vs] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Kl(l) {
    l[gu] = !0;
  }
  function Ls(l) {
    l[Sn] = void 0;
  }
  var ws = /* @__PURE__ */ new Set(), Ks = {};
  function la(l, t) {
    xa(l, t), xa(l + "Capture", t);
  }
  function xa(l, t) {
    for (Ks[l] = t, l = 0; l < t.length; l++)
      ws.add(t[l]);
  }
  var Ah = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Js = {}, $s = {};
  function Oh(l) {
    return wi.call($s, l) ? !0 : wi.call(Js, l) ? !1 : Ah.test(l) ? $s[l] = !0 : (Js[l] = !0, !1);
  }
  var yl = !1;
  function Fs() {
    var l = yl;
    return yl = !1, l;
  }
  function Tn(l, t, e) {
    if (Oh(t))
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
  function En(l, t, e) {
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
  function ie(l, t, e, a) {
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
  function Tt(l) {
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
  function Ch(l, t, e) {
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
      l._valueTracker = Ch(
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
  function Ot(l) {
    return l.replace(
      Dh,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Ii(l, t, e, a, u, n, i, f) {
    l.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? l.type = i : l.removeAttribute("type"), t != null ? i === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + Tt(t)) : l.value !== "" + Tt(t) && (l.value = "" + Tt(t)) : i !== "submit" && i !== "reset" || l.removeAttribute("value"), t != null ? i === "number" && l.value == t ? Pi(l, Tt(l.value)) : Pi(l, Tt(t)) : e != null ? Pi(l, Tt(e)) : a != null && l.removeAttribute("value"), u == null && n != null && (l.defaultChecked = !!n), u != null && (l.checked = u && typeof u != "function" && typeof u != "symbol"), f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? l.name = "" + Tt(f) : l.removeAttribute("name");
  }
  function Is(l, t, e, a, u, n, i, f) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || e != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        ki(l);
        return;
      }
      e = e != null ? "" + Tt(e) : "", t = t != null ? "" + Tt(t) : e, f || t === l.value || (l.value = t), l.defaultValue = t;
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
      for (e = "" + Tt(e), t = null, u = 0; u < l.length; u++) {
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
    if (t != null && (t = "" + Tt(t), t !== l.value && (l.value = t), e == null)) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = e != null ? "" + Tt(e) : "";
  }
  function lo(l, t, e, a) {
    if (t == null) {
      if (a != null) {
        if (e != null) throw Error(r(92));
        if (gl(a)) {
          if (1 < a.length) throw Error(r(93));
          a = a[0];
        }
        e = a;
      }
      e == null && (e = ""), t = e;
    }
    e = Tt(t), l.defaultValue = e, a = l.textContent, a === e && a !== "" && a !== null && (l.value = a), ki(l);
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
  var Mh = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function to(l, t, e) {
    var a = t.indexOf("--") === 0;
    e == null || typeof e == "boolean" || e === "" ? a ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : a ? l.setProperty(t, e) : typeof e != "number" || e === 0 || Mh.has(t) ? t === "float" ? l.cssFloat = e : l[t] = ("" + e).trim() : l[t] = e + "px";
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
  var Uh = /* @__PURE__ */ new Map([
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
  ]), ph = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Nn(l) {
    return ph.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
  }
  function Kt() {
  }
  var tc = null;
  function ec(l) {
    return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
  }
  var Ca = null, Da = null;
  function ao(l) {
    var t = za(l);
    if (t && (l = t.stateNode)) {
      var e = l[rt] || null;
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
              'input[name="' + Ot(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < e.length; t++) {
              var a = e[t];
              if (a !== l && a.form === l.form) {
                var u = a[rt] || null;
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
      if (ac = !1, (Ca !== null || Da !== null) && (Ni(), Ca && (t = Ca, l = Da, Da = Ca = null, ao(t), l)))
        for (t = 0; t < l.length; t++) ao(l[t]);
    }
  }
  function bu(l, t) {
    var e = l.stateNode;
    if (e === null) return null;
    var a = e[rt] || null;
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
  var ce = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), uc = !1;
  if (ce)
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
  var ze = null, nc = null, _n = null;
  function no() {
    if (_n) return _n;
    var l, t = nc, e = t.length, a, u = "value" in ze ? ze.value : ze.textContent, n = u.length;
    for (l = 0; l < e && t[l] === u[l]; l++) ;
    var i = e - l;
    for (a = 1; a <= i && t[e - a] === u[n - a]; a++) ;
    return _n = u.slice(l, 1 < a ? 1 - a : void 0);
  }
  function zn(l) {
    var t = l.keyCode;
    return "charCode" in l ? (l = l.charCode, l === 0 && t === 13 && (l = 13)) : l = t, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0;
  }
  function jn() {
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
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? jn : io, this.isPropagationStopped = io, this;
    }
    return w(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var e = this.nativeEvent;
        e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = jn);
      },
      stopPropagation: function() {
        var e = this.nativeEvent;
        e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = jn);
      },
      persist: function() {
      },
      isPersistent: jn
    }), t;
  }
  var je = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(l) {
      return l.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, xn = ct(je), Eu = w({}, je, { view: 0, detail: 0 }), Rh = ct(Eu), ic, cc, Nu, An = w({}, Eu, {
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
      return "movementX" in l ? l.movementX : (l !== Nu && (Nu && l.type === "mousemove" ? (ic = l.screenX - Nu.screenX, cc = l.screenY - Nu.screenY) : cc = ic = 0, Nu = l), ic);
    },
    movementY: function(l) {
      return "movementY" in l ? l.movementY : cc;
    }
  }), co = ct(An), Hh = w({}, An, { dataTransfer: 0 }), qh = ct(Hh), Yh = w({}, Eu, { relatedTarget: 0 }), fc = ct(Yh), Bh = w({}, je, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Gh = ct(Bh), Xh = w({}, je, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), Qh = ct(Xh), Zh = w({}, je, { data: 0 }), fo = ct(Zh), Vh = {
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
  }, wh = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Kh(l) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(l) : (l = wh[l]) ? !!t[l] : !1;
  }
  function sc() {
    return Kh;
  }
  var Jh = w({}, Eu, {
    key: function(l) {
      if (l.key) {
        var t = Vh[l.key] || l.key;
        if (t !== "Unidentified") return t;
      }
      return l.type === "keypress" ? (l = zn(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? Lh[l.keyCode] || "Unidentified" : "";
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
      return l.type === "keypress" ? zn(l) : 0;
    },
    keyCode: function(l) {
      return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    },
    which: function(l) {
      return l.type === "keypress" ? zn(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    }
  }), $h = ct(Jh), Fh = w({}, An, {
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
  }), so = ct(Fh), Wh = w({}, je, { submitter: 0 }), kh = ct(Wh), Ih = w({}, Eu, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: sc
  }), Ph = ct(Ih), lv = w({}, je, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), tv = ct(lv), ev = w({}, An, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), av = ct(ev), uv = w({}, je, {
    newState: 0,
    oldState: 0,
    source: 0
  }), nv = ct(uv), iv = [9, 13, 27, 32], oc = ce && "CompositionEvent" in window, _u = null;
  ce && "documentMode" in document && (_u = document.documentMode);
  var cv = ce && "TextEvent" in window && !_u, oo = ce && (!oc || _u && 8 < _u && 11 >= _u), ro = " ", mo = !1;
  function ho(l, t) {
    switch (l) {
      case "keyup":
        return iv.indexOf(t.keyCode) !== -1;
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
  var Ma = !1;
  function fv(l, t) {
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
  function sv(l, t) {
    if (Ma)
      return l === "compositionend" || !oc && ho(l, t) ? (l = no(), _n = nc = ze = null, Ma = !1, l) : null;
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
  var ov = {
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
    return t === "input" ? !!ov[l.type] : t === "textarea";
  }
  function go(l, t, e, a) {
    Ca ? Da ? Da.push(a) : Da = [a] : Ca = a, t = Oi(t, "onChange"), 0 < t.length && (e = new xn(
      "onChange",
      "change",
      null,
      e,
      a
    ), l.push({ event: e, listeners: t }));
  }
  var zu = null, ju = null;
  function rv(l) {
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
  if (ce) {
    var rc;
    if (ce) {
      var dc = "oninput" in document;
      if (!dc) {
        var To = document.createElement("div");
        To.setAttribute("oninput", "return;"), dc = typeof To.oninput == "function";
      }
      rc = dc;
    } else rc = !1;
    bo = rc && (!document.documentMode || 9 < document.documentMode);
  }
  function Eo() {
    zu && (zu.detachEvent("onpropertychange", No), ju = zu = null);
  }
  function No(l) {
    if (l.propertyName === "value" && On(ju)) {
      var t = [];
      go(
        t,
        ju,
        l,
        ec(l)
      ), uo(rv, t);
    }
  }
  function dv(l, t, e) {
    l === "focusin" ? (Eo(), zu = t, ju = e, zu.attachEvent("onpropertychange", No)) : l === "focusout" && Eo();
  }
  function mv(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return On(ju);
  }
  function hv(l, t) {
    if (l === "click") return On(t);
  }
  function vv(l, t) {
    if (l === "input" || l === "change")
      return On(t);
  }
  function yv(l, t) {
    return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t;
  }
  var Et = typeof Object.is == "function" ? Object.is : yv;
  function xu(l, t) {
    if (Et(l, t)) return !0;
    if (typeof l != "object" || l === null || typeof t != "object" || t === null)
      return !1;
    var e = Object.keys(l), a = Object.keys(t);
    if (e.length !== a.length) return !1;
    for (a = 0; a < e.length; a++) {
      var u = e[a];
      if (!wi.call(t, u) || !Et(l[u], t[u]))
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
  function _o(l) {
    for (; l && l.firstChild; ) l = l.firstChild;
    return l;
  }
  function zo(l, t) {
    var e = _o(l);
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
      e = _o(e);
    }
  }
  function jo(l, t) {
    return l && t ? l === t ? !0 : l && l.nodeType === 3 ? !1 : t && t.nodeType === 3 ? jo(l, t.parentNode) : "contains" in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function xo(l) {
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
  var gv = ce && "documentMode" in document && 11 >= document.documentMode, Ua = null, vc = null, Au = null, yc = !1;
  function Ao(l, t, e) {
    var a = e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
    yc || Ua == null || Ua !== mc(a) || (a = Ua, "selectionStart" in a && hc(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Au && xu(Au, a) || (Au = a, a = Oi(vc, "onSelect"), 0 < a.length && (t = new xn(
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
  var pa = {
    animationend: ta("Animation", "AnimationEnd"),
    animationiteration: ta("Animation", "AnimationIteration"),
    animationstart: ta("Animation", "AnimationStart"),
    transitionrun: ta("Transition", "TransitionRun"),
    transitionstart: ta("Transition", "TransitionStart"),
    transitioncancel: ta("Transition", "TransitionCancel"),
    transitionend: ta("Transition", "TransitionEnd")
  }, gc = {}, Oo = {};
  ce && (Oo = document.createElement("div").style, "AnimationEvent" in window || (delete pa.animationend.animation, delete pa.animationiteration.animation, delete pa.animationstart.animation), "TransitionEvent" in window || delete pa.transitionend.transition);
  function ea(l) {
    if (gc[l]) return gc[l];
    if (!pa[l]) return l;
    var t = pa[l], e;
    for (e in t)
      if (t.hasOwnProperty(e) && e in Oo)
        return gc[l] = t[e];
    return l;
  }
  var Co = ea("animationend"), Do = ea("animationiteration"), Mo = ea("animationstart"), Sv = ea("transitionrun"), bv = ea("transitionstart"), Tv = ea("transitioncancel"), Uo = ea("transitionend"), po = /* @__PURE__ */ new Map(), Sc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Sc.push("scrollEnd");
  function Bt(l, t) {
    po.set(l, t), la(t, [l]);
  }
  var Ev = 0;
  function fe(l, t) {
    if (l.name != null && l.name !== "auto") return l.name;
    if (t.autoName !== null) return t.autoName;
    l = Zt.identifierPrefix;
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
  function se(l, t) {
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
  }, Ct = [], Ra = 0, bc = 0;
  function Dn() {
    for (var l = Ra, t = bc = Ra = 0; t < l; ) {
      var e = Ct[t];
      Ct[t++] = null;
      var a = Ct[t];
      Ct[t++] = null;
      var u = Ct[t];
      Ct[t++] = null;
      var n = Ct[t];
      if (Ct[t++] = null, a !== null && u !== null) {
        var i = a.pending;
        i === null ? u.next = u : (u.next = i.next, i.next = u), a.pending = u;
      }
      n !== 0 && Ho(e, u, n);
    }
  }
  function Mn(l, t, e, a) {
    Ct[Ra++] = l, Ct[Ra++] = t, Ct[Ra++] = e, Ct[Ra++] = a, bc |= a, l.lanes |= a, l = l.alternate, l !== null && (l.lanes |= a);
  }
  function Tc(l, t, e, a) {
    return Mn(l, t, e, a), Un(l);
  }
  function aa(l, t) {
    return Mn(l, null, null, t), Un(l);
  }
  function Ho(l, t, e) {
    l.lanes |= e;
    var a = l.alternate;
    a !== null && (a.lanes |= e);
    for (var u = !1, n = l.return; n !== null; )
      n.childLanes |= e, a = n.alternate, a !== null && (a.childLanes |= e), n.tag === 22 && (l = n.stateNode, l === null || l._visibility & 1 || (u = !0)), l = n, n = n.return;
    return l.tag === 3 ? (n = l.stateNode, u && t !== null && (u = 31 - bt(e), l = n.hiddenUpdates, a = l[u], a === null ? l[u] = [t] : a.push(t), t.lane = e | 536870912), n) : null;
  }
  function Un(l) {
    if (50 < Fu)
      throw Fu = 0, Ei = null, Error(r(185));
    for (var t = l.return; t !== null; )
      l = t, t = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var Ha = {};
  function Nv(l, t, e, a) {
    this.tag = l, this.key = e, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function dt(l, t, e, a) {
    return new Nv(l, t, e, a);
  }
  function Ec(l) {
    return l = l.prototype, !(!l || !l.isReactComponent);
  }
  function oe(l, t) {
    var e = l.alternate;
    return e === null ? (e = dt(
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
  function pn(l, t, e, a, u, n) {
    var i = 0;
    if (a = l, typeof a == "function") Ec(a) && (i = 1);
    else if (typeof a == "string")
      i = W0(
        l,
        e,
        wt.current
      ) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
    else
      l: switch (a) {
        case Yt:
          return l = dt(31, e, t, u), l.elementType = Yt, l.lanes = n, l;
        case El:
          return ua(e.children, u, n, t);
        case pl:
          i = 8, u |= 24;
          break;
        case Wl:
          return l = dt(12, e, t, u | 2), l.elementType = Wl, l.lanes = n, l;
        case O:
          return l = dt(13, e, t, u), l.elementType = O, l.lanes = n, l;
        case V:
          return l = dt(19, e, t, u), l.elementType = V, l.lanes = n, l;
        case ae:
        case d:
          return l = u | 32, l = dt(30, e, t, l), l.elementType = d, l.lanes = n, l.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, l;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case Bl:
                i = 10;
                break l;
              case it:
                i = 9;
                break l;
              case U:
                i = 11;
                break l;
              case bl:
                i = 14;
                break l;
              case rl:
                i = 16, a = null;
                break l;
            }
          i = 29, e = Error(
            r(130, l === null ? "null" : typeof l, "")
          ), a = null;
      }
    return t = dt(i, e, t, u), t.elementType = l, t.type = a, t.lanes = n, t;
  }
  function ua(l, t, e, a) {
    return l = dt(7, l, a, t), l.lanes = e, l;
  }
  function Nc(l, t, e) {
    return l = dt(6, l, null, t), l.lanes = e, l;
  }
  function Yo(l) {
    var t = dt(18, null, null, 0);
    return t.stateNode = l, t;
  }
  function _c(l, t, e) {
    return t = dt(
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
  function Dt(l, t) {
    if (typeof l == "object" && l !== null) {
      var e = Bo.get(l);
      return e !== void 0 ? e : (t = {
        value: l,
        source: t,
        stack: Ms(t)
      }, Bo.set(l, t), t);
    }
    return {
      value: l,
      source: t,
      stack: Ms(t)
    };
  }
  var qa = [], Ya = 0, Rn = null, Ou = 0, Mt = [], Ut = 0, xe = null, Jt = 1, $t = "";
  function re(l, t) {
    qa[Ya++] = Ou, qa[Ya++] = Rn, Rn = l, Ou = t;
  }
  function Go(l, t, e) {
    Mt[Ut++] = Jt, Mt[Ut++] = $t, Mt[Ut++] = xe, xe = l;
    var a = Jt;
    l = $t;
    var u = 32 - bt(a) - 1;
    a &= ~(1 << u), e += 1;
    var n = 32 - bt(t) + u;
    if (30 < n) {
      var i = u - u % 5;
      n = (a & (1 << i) - 1).toString(32), a >>= i, u -= i, Jt = 1 << 32 - bt(t) + u | e << u | a, $t = n + l;
    } else
      Jt = 1 << n | e << u | a, $t = l;
  }
  function Hn(l) {
    l.return !== null && (re(l, 1), Go(l, 1, 0));
  }
  function zc(l) {
    for (; l === Rn; )
      Rn = qa[--Ya], qa[Ya] = null, Ou = qa[--Ya], qa[Ya] = null;
    for (; l === xe; )
      xe = Mt[--Ut], Mt[Ut] = null, $t = Mt[--Ut], Mt[Ut] = null, Jt = Mt[--Ut], Mt[Ut] = null;
  }
  function Xo(l, t) {
    Mt[Ut++] = Jt, Mt[Ut++] = $t, Mt[Ut++] = xe, Jt = t.id, $t = t.overflow, xe = l;
  }
  var Jl = null, Cl = null, ul = !1, Ae = null, pt = !1, jc = Error(r(519));
  function Oe(l) {
    var t = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Cu(Dt(t, l)), jc;
  }
  function Qo(l) {
    var t = l.stateNode, e = l.type, a = l.memoizedProps;
    switch (t[Il] = l, t[rt] = a, e) {
      case "dialog":
        cl("cancel", t), cl("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        cl("load", t);
        break;
      case "video":
      case "audio":
        for (e = 0; e < ku.length; e++)
          cl(ku[e], t);
        break;
      case "source":
        cl("error", t);
        break;
      case "img":
      case "image":
      case "link":
        cl("error", t), cl("load", t);
        break;
      case "details":
        cl("toggle", t);
        break;
      case "input":
        cl("invalid", t), Is(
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
        cl("invalid", t);
        break;
      case "textarea":
        cl("invalid", t), lo(t, a.value, a.defaultValue, a.children);
    }
    e = a.children, typeof e != "string" && typeof e != "number" && typeof e != "bigint" || t.textContent === "" + e || a.suppressHydrationWarning === !0 || fm(t.textContent, e) ? (a.popover != null && (cl("beforetoggle", t), cl("toggle", t)), a.onScroll != null && cl("scroll", t), a.onScrollEnd != null && cl("scrollend", t), a.onClick != null && (t.onclick = Kt), t = !0) : t = !1, t || Oe(l, !0);
  }
  function qn(l) {
    for (Jl = l.return; Jl; )
      switch (Jl.tag) {
        case 5:
        case 31:
        case 13:
          pt = !1;
          return;
        case 27:
        case 3:
          pt = !0;
          return;
        default:
          Jl = Jl.return;
      }
  }
  function Ba(l) {
    if (l !== Jl) return !1;
    if (!ul) return qn(l), ul = !0, !1;
    var t = l.tag, e;
    if ((e = t !== 3 && t !== 27) && ((e = t === 5) && (e = l.type, e = !(e !== "form" && e !== "button") || es(l.type, l.memoizedProps)), e = !e), e && Cl && Oe(l), qn(l), t === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(r(317));
      Cl = Am(l);
    } else if (t === 31) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(r(317));
      Cl = Am(l);
    } else
      t === 27 ? (t = Cl, Le(l.type) ? (l = rs, rs = null, Cl = l) : Cl = t) : Cl = Jl ? Ht(l.stateNode.nextSibling) : null;
    return !0;
  }
  function na() {
    Cl = Jl = null, ul = !1;
  }
  function xc() {
    var l = Ae;
    return l !== null && (vt === null ? vt = l : vt.push.apply(
      vt,
      l
    ), Ae = null), l;
  }
  function Cu(l) {
    Ae === null ? Ae = [l] : Ae.push(l);
  }
  var Ac = Lt(null), ia = null, de = null;
  function Ce(l, t, e) {
    Ol(Ac, t._currentValue), t._currentValue = e;
  }
  function me(l) {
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
    ia = l, de = null, l = l.dependencies, l !== null && (l.firstContext = null);
  }
  function Pl(l) {
    return Zo(ia, l);
  }
  function Gn(l, t) {
    return ia === null && fa(l), Zo(l, t);
  }
  function Zo(l, t) {
    var e = t._currentValue;
    if (t = { context: t, memoizedValue: e, next: null }, de === null) {
      if (l === null) throw Error(r(308));
      de = t, l.dependencies = { lanes: 0, firstContext: t }, l.flags |= 524288;
    } else de = de.next = t;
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
  }, zv = T.unstable_scheduleCallback, jv = T.unstable_NormalPriority, Gl = {
    $$typeof: Bl,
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
  function Du(l) {
    l.refCount--, l.refCount === 0 && zv(jv, function() {
      l.controller.abort();
    });
  }
  function Vo(l, t) {
    if ((l.pendingLanes & 4194048) !== 0) {
      var e = l.transitionTypes;
      for (e === null && (e = l.transitionTypes = []), l = 0; l < t.length; l++) {
        var a = t[l];
        e.indexOf(a) === -1 && e.push(a);
      }
    }
  }
  var Mu = null;
  function xv(l) {
    var t = l.transitionTypes;
    return l.transitionTypes = null, t;
  }
  var Uu = null, Dc = 0, sa = 0, Ga = null;
  function Av(l, t) {
    if (Uu === null) {
      var e = Uu = [];
      Dc = 0, sa = Jf(), Ga = {
        status: "pending",
        value: void 0,
        then: function(a) {
          e.push(a);
        }
      };
    }
    return Dc++, t.then(Lo, Lo), t;
  }
  function Lo() {
    if (--Dc === 0 && (Mu = null, Uu !== null)) {
      Ga !== null && (Ga.status = "fulfilled");
      var l = Uu;
      Uu = null, sa = 0, Ga = null;
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
  }
  function Ov(l, t) {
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
  var wo = Q.S;
  Q.S = function(l, t) {
    if (Yd = gt(), typeof t == "object" && t !== null && typeof t.then == "function" && Av(l, t), Mu !== null)
      for (var e = au; e !== null; )
        Vo(e, Mu), e = e.next;
    if (e = l.types, e !== null) {
      for (var a = au; a !== null; )
        Vo(a, e), a = a.next;
      if (sa !== 0) {
        a = Mu, a === null && (a = Mu = []);
        for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.indexOf(n) === -1 && a.push(n);
        }
      }
    }
    wo !== null && wo(l, t);
  };
  var oa = Lt(null);
  function Mc() {
    var l = oa.current;
    return l !== null ? l : Al.pooledCache;
  }
  function Xn(l, t) {
    t === null ? Ol(oa, oa.current) : Ol(oa, t.pool);
  }
  function Ko() {
    var l = Mc();
    return l === null ? null : { parent: Gl._currentValue, pool: l };
  }
  var Xa = Error(r(460)), Uc = Error(r(474)), Qn = Error(r(542)), Zn = { then: function() {
  } };
  function Jo(l) {
    return l = l.status, l === "fulfilled" || l === "rejected";
  }
  function $o(l, t, e) {
    switch (e = l[e], e === void 0 ? l.push(t) : e !== t && (t.then(Kt, Kt), t = e), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw l = t.reason, Wo(l), l === void 0 && !("reason" in t) ? Error(r(600)) : l;
      default:
        if (typeof t.status == "string") t.then(Kt, Kt);
        else {
          if (l = Al, l !== null && 100 < l.shellSuspendCounter)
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
  var Qa = null, pu = 0;
  function Vn(l) {
    var t = pu;
    return pu += 1, Qa === null && (Qa = []), $o(Qa, l, t);
  }
  function De(l, t) {
    t = t.props.ref, l.ref = t !== void 0 ? t : null;
  }
  function Ln(l, t) {
    throw t.$$typeof === nl ? Error(r(525)) : (l = Object.prototype.toString.call(t), Error(
      r(
        31,
        l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l
      )
    ));
  }
  function ko(l) {
    function t(h, o) {
      if (l) {
        var y = h.deletions;
        y === null ? (h.deletions = [o], h.flags |= 16) : y.push(o);
      }
    }
    function e(h, o) {
      if (!l) return null;
      for (; o !== null; )
        t(h, o), o = o.sibling;
      return null;
    }
    function a(h) {
      for (var o = /* @__PURE__ */ new Map(); h !== null; )
        h.key === null ? o.set(h.index, h) : o.set(h.key, h), h = h.sibling;
      return o;
    }
    function u(h, o) {
      return h = oe(h, o), h.index = 0, h.sibling = null, h;
    }
    function n(h, o, y) {
      return h.index = y, l ? (y = h.alternate, y !== null ? (y = y.index, y < o ? (h.flags |= 2, o) : y) : (h.flags |= 134217730, o)) : (h.flags |= 1048576, o);
    }
    function i(h) {
      return l && h.alternate === null && (h.flags |= 134217730), h;
    }
    function f(h, o, y, E) {
      return o === null || o.tag !== 6 ? (o = Nc(y, h.mode, E), o.return = h, o) : (o = u(o, y), o.return = h, o);
    }
    function s(h, o, y, E) {
      var q = y.type;
      return q === El ? (h = S(
        h,
        o,
        y.props.children,
        E,
        y.key
      ), De(h, y), h) : o !== null && (o.elementType === q || typeof q == "object" && q !== null && q.$$typeof === rl && ra(q) === o.type) ? (o = u(o, y.props), De(o, y), o.return = h, o) : (o = pn(
        y.type,
        y.key,
        y.props,
        null,
        h.mode,
        E
      ), De(o, y), o.return = h, o);
    }
    function v(h, o, y, E) {
      return o === null || o.tag !== 4 || o.stateNode.containerInfo !== y.containerInfo || o.stateNode.implementation !== y.implementation ? (o = _c(y, h.mode, E), o.return = h, o) : (o = u(o, y.children || []), o.return = h, o);
    }
    function S(h, o, y, E, q) {
      return o === null || o.tag !== 7 ? (o = ua(
        y,
        h.mode,
        E,
        q
      ), o.return = h, o) : (o = u(o, y), o.return = h, o);
    }
    function N(h, o, y) {
      if (typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint")
        return o = Nc(
          "" + o,
          h.mode,
          y
        ), o.return = h, o;
      if (typeof o == "object" && o !== null) {
        switch (o.$$typeof) {
          case Ll:
            return y = pn(
              o.type,
              o.key,
              o.props,
              null,
              h.mode,
              y
            ), De(y, o), y.return = h, y;
          case ll:
            return o = _c(
              o,
              h.mode,
              y
            ), o.return = h, o;
          case rl:
            return o = ra(o), N(h, o, y);
        }
        if (gl(o) || J(o))
          return o = ua(
            o,
            h.mode,
            y,
            null
          ), o.return = h, o;
        if (typeof o.then == "function")
          return N(h, Vn(o), y);
        if (o.$$typeof === Bl)
          return N(
            h,
            Gn(h, o),
            y
          );
        Ln(h, o);
      }
      return null;
    }
    function m(h, o, y, E) {
      var q = o !== null ? o.key : null;
      if (typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint")
        return q !== null ? null : f(h, o, "" + y, E);
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case Ll:
            return y.key === q ? s(h, o, y, E) : null;
          case ll:
            return y.key === q ? v(h, o, y, E) : null;
          case rl:
            return y = ra(y), m(h, o, y, E);
        }
        if (gl(y) || J(y))
          return q !== null ? null : S(h, o, y, E, null);
        if (typeof y.then == "function")
          return m(
            h,
            o,
            Vn(y),
            E
          );
        if (y.$$typeof === Bl)
          return m(
            h,
            o,
            Gn(h, y),
            E
          );
        Ln(h, y);
      }
      return null;
    }
    function g(h, o, y, E, q) {
      if (typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint")
        return h = h.get(y) || null, f(o, h, "" + E, q);
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case Ll:
            return h = h.get(
              E.key === null ? y : E.key
            ) || null, s(o, h, E, q);
          case ll:
            return h = h.get(
              E.key === null ? y : E.key
            ) || null, v(o, h, E, q);
          case rl:
            return E = ra(E), g(
              h,
              o,
              y,
              E,
              q
            );
        }
        if (gl(E) || J(E))
          return h = h.get(y) || null, S(o, h, E, q, null);
        if (typeof E.then == "function")
          return g(
            h,
            o,
            y,
            Vn(E),
            q
          );
        if (E.$$typeof === Bl)
          return g(
            h,
            o,
            y,
            Gn(o, E),
            q
          );
        Ln(o, E);
      }
      return null;
    }
    function D(h, o, y, E) {
      for (var q = null, sl = null, L = o, $ = o = 0, Zl = null; L !== null && $ < y.length; $++) {
        L.index > $ ? (Zl = L, L = null) : Zl = L.sibling;
        var dl = m(
          h,
          L,
          y[$],
          E
        );
        if (dl === null) {
          L === null && (L = Zl);
          break;
        }
        l && L && dl.alternate === null && t(h, L), o = n(dl, o, $), sl === null ? q = dl : sl.sibling = dl, sl = dl, L = Zl;
      }
      if ($ === y.length)
        return e(h, L), ul && re(h, $), q;
      if (L === null) {
        for (; $ < y.length; $++)
          L = N(h, y[$], E), L !== null && (o = n(
            L,
            o,
            $
          ), sl === null ? q = L : sl.sibling = L, sl = L);
        return ul && re(h, $), q;
      }
      for (L = a(L); $ < y.length; $++)
        Zl = g(
          L,
          h,
          $,
          y[$],
          E
        ), Zl !== null && (l && (dl = Zl.alternate, dl !== null && L.delete(dl.key === null ? $ : dl.key)), o = n(
          Zl,
          o,
          $
        ), sl === null ? q = Zl : sl.sibling = Zl, sl = Zl);
      return l && L.forEach(function(Fe) {
        return t(h, Fe);
      }), ul && re(h, $), q;
    }
    function X(h, o, y, E) {
      if (y == null) throw Error(r(151));
      for (var q = null, sl = null, L = o, $ = o = 0, Zl = null, dl = y.next(); L !== null && !dl.done; $++, dl = y.next()) {
        L.index > $ ? (Zl = L, L = null) : Zl = L.sibling;
        var Fe = m(h, L, dl.value, E);
        if (Fe === null) {
          L === null && (L = Zl);
          break;
        }
        l && L && Fe.alternate === null && t(h, L), o = n(Fe, o, $), sl === null ? q = Fe : sl.sibling = Fe, sl = Fe, L = Zl;
      }
      if (dl.done)
        return e(h, L), ul && re(h, $), q;
      if (L === null) {
        for (; !dl.done; $++, dl = y.next())
          dl = N(h, dl.value, E), dl !== null && (o = n(dl, o, $), sl === null ? q = dl : sl.sibling = dl, sl = dl);
        return ul && re(h, $), q;
      }
      for (L = a(L); !dl.done; $++, dl = y.next())
        dl = g(L, h, $, dl.value, E), dl !== null && (l && (Zl = dl.alternate, Zl !== null && L.delete(
          Zl.key === null ? $ : Zl.key
        )), o = n(dl, o, $), sl === null ? q = dl : sl.sibling = dl, sl = dl);
      return l && L.forEach(function(fy) {
        return t(h, fy);
      }), ul && re(h, $), q;
    }
    function el(h, o, y, E) {
      if (typeof y == "object" && y !== null && y.type === El && y.key === null && y.props.ref === void 0 && (y = y.props.children), typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case Ll:
            l: {
              for (var q = y.key; o !== null; ) {
                if (o.key === q) {
                  if (q = y.type, q === El) {
                    if (o.tag === 7) {
                      e(
                        h,
                        o.sibling
                      ), E = u(
                        o,
                        y.props.children
                      ), De(E, y), E.return = h, h = E;
                      break l;
                    }
                  } else if (o.elementType === q || typeof q == "object" && q !== null && q.$$typeof === rl && ra(q) === o.type) {
                    e(
                      h,
                      o.sibling
                    ), E = u(o, y.props), De(E, y), E.return = h, h = E;
                    break l;
                  }
                  e(h, o);
                  break;
                } else t(h, o);
                o = o.sibling;
              }
              y.type === El ? (E = ua(
                y.props.children,
                h.mode,
                E,
                y.key
              ), De(E, y), E.return = h, h = E) : (E = pn(
                y.type,
                y.key,
                y.props,
                null,
                h.mode,
                E
              ), De(E, y), E.return = h, h = E);
            }
            return i(h);
          case ll:
            l: {
              for (q = y.key; o !== null; ) {
                if (o.key === q)
                  if (o.tag === 4 && o.stateNode.containerInfo === y.containerInfo && o.stateNode.implementation === y.implementation) {
                    e(
                      h,
                      o.sibling
                    ), E = u(o, y.children || []), E.return = h, h = E;
                    break l;
                  } else {
                    e(h, o);
                    break;
                  }
                else t(h, o);
                o = o.sibling;
              }
              E = _c(y, h.mode, E), E.return = h, h = E;
            }
            return i(h);
          case rl:
            return y = ra(y), el(
              h,
              o,
              y,
              E
            );
        }
        if (gl(y))
          return D(
            h,
            o,
            y,
            E
          );
        if (J(y)) {
          if (q = J(y), typeof q != "function") throw Error(r(150));
          return y = q.call(y), X(
            h,
            o,
            y,
            E
          );
        }
        if (typeof y.then == "function")
          return el(
            h,
            o,
            Vn(y),
            E
          );
        if (y.$$typeof === Bl)
          return el(
            h,
            o,
            Gn(h, y),
            E
          );
        Ln(h, y);
      }
      return typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint" ? (y = "" + y, o !== null && o.tag === 6 ? (e(h, o.sibling), E = u(o, y), E.return = h, h = E) : (e(h, o), E = Nc(y, h.mode, E), E.return = h, h = E), i(h)) : e(h, o);
    }
    return function(h, o, y, E) {
      try {
        pu = 0;
        var q = el(
          h,
          o,
          y,
          E
        );
        return Qa = null, q;
      } catch (L) {
        if (L === Xa || L === Qn) throw L;
        var sl = dt(29, L, null, h.mode);
        return sl.lanes = E, sl.return = h, sl;
      }
    };
  }
  var ma = ko(!0), Io = ko(!1), Me = !1;
  function pc(l) {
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
  function Ue(l) {
    return { lane: l, tag: 0, payload: null, callback: null, next: null };
  }
  function pe(l, t, e) {
    var a = l.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Sl & 2) !== 0) {
      var u = a.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), a.pending = t, t = Un(l), Ho(l, null, e), t;
    }
    return Mn(l, a, t, e), Un(l);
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
    Me = !1;
    var n = u.firstBaseUpdate, i = u.lastBaseUpdate, f = u.shared.pending;
    if (f !== null) {
      u.shared.pending = null;
      var s = f, v = s.next;
      s.next = null, i === null ? n = v : i.next = v, i = s;
      var S = l.alternate;
      S !== null && (S = S.updateQueue, f = S.lastBaseUpdate, f !== i && (f === null ? S.firstBaseUpdate = v : f.next = v, S.lastBaseUpdate = s));
    }
    if (n !== null) {
      var N = u.baseState;
      i = 0, S = v = s = null, f = n;
      do {
        var m = f.lane & -536870913, g = m !== f.lane;
        if (g ? (fl & m) === m : (a & m) === m) {
          m !== 0 && m === sa && (qc = !0), S !== null && (S = S.next = {
            lane: 0,
            tag: f.tag,
            payload: f.payload,
            callback: null,
            next: null
          });
          l: {
            var D = l, X = f;
            m = t;
            var el = e;
            switch (X.tag) {
              case 1:
                if (D = X.payload, typeof D == "function") {
                  N = D.call(el, N, m);
                  break l;
                }
                N = D;
                break l;
              case 3:
                D.flags = D.flags & -65537 | 128;
              case 0:
                if (D = X.payload, m = typeof D == "function" ? D.call(el, N, m) : D, m == null) break l;
                N = w({}, N, m);
                break l;
              case 2:
                Me = !0;
            }
          }
          m = f.callback, m !== null && (l.flags |= 64, g && (l.flags |= 8192), g = u.callbacks, g === null ? u.callbacks = [m] : g.push(m));
        } else
          g = {
            lane: m,
            tag: f.tag,
            payload: f.payload,
            callback: f.callback,
            next: null
          }, S === null ? (v = S = g, s = N) : S = S.next = g, i |= m;
        if (f = f.next, f === null) {
          if (f = u.shared.pending, f === null)
            break;
          g = f, f = g.next, g.next = null, u.lastBaseUpdate = g, u.shared.pending = null;
        }
      } while (!0);
      S === null && (s = N), u.baseState = s, u.firstBaseUpdate = v, u.lastBaseUpdate = S, n === null && (u.shared.lanes = 0), Xe |= i, l.lanes = i, l.memoizedState = N;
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
  var Re = Lt(null), wn = Lt(0);
  function tr(l, t) {
    l = Se, Ol(wn, l), Ol(Re, t), Se = l | t.baseLanes;
  }
  function Yc() {
    Ol(wn, Se), Ol(Re, Re.current);
  }
  function Bc() {
    Se = wn.current, kl(Re), kl(wn);
  }
  var lt = Lt(null), nt = null;
  function He(l) {
    var t = l.alternate;
    Ol(tt, tt.current & 1), Ol(lt, l), nt === null && (t === null || Re.current !== null || t.memoizedState !== null) && (nt = l);
  }
  function Gc(l) {
    Ol(tt, tt.current), Ol(lt, l), nt === null && (nt = l);
  }
  function er(l) {
    l.tag === 22 ? (Ol(tt, tt.current), Ol(lt, l), nt === null && (nt = l)) : qe();
  }
  function qe() {
    Ol(tt, tt.current), Ol(lt, lt.current);
  }
  function Nt(l) {
    kl(lt), nt === l && (nt = null), kl(tt);
  }
  var tt = Lt(0);
  function Yu(l, t) {
    Ol(lt, lt.current), Ol(tt, t);
  }
  function Xc(l) {
    kl(tt), kl(lt), nt === l && (nt = null);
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
  var he = 0, tl = null, xl = null, Xl = null, Jn = !1, Za = !1, ha = !1, $n = 0, Bu = 0, Va = null, Cv = 0;
  function Hl() {
    throw Error(r(321));
  }
  function Qc(l, t) {
    if (t === null) return !1;
    for (var e = 0; e < t.length && e < l.length; e++)
      if (!Et(l[e], t[e])) return !1;
    return !0;
  }
  function Zc(l, t, e, a, u, n) {
    return he = n, tl = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Q.H = l === null || l.memoizedState === null ? Gr : Xr, ha = !1, n = e(a, u), ha = !1, Za && (n = ur(
      t,
      e,
      a,
      u
    )), ar(l), n;
  }
  function ar(l) {
    Q.H = ti;
    var t = xl !== null && xl.next !== null;
    if (he = 0, Xl = xl = tl = null, Jn = !1, Bu = 0, Va = null, t) throw Error(r(300));
    l === null || Ql || (l = l.dependencies, l !== null && Bn(l) && (Ql = !0));
  }
  function ur(l, t, e, a) {
    tl = l;
    var u = 0;
    do {
      if (Za && (Va = null), Bu = 0, Za = !1, 25 <= u) throw Error(r(301));
      if (u += 1, Xl = xl = null, l.updateQueue != null) {
        var n = l.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      Q.H = Yv, n = t(e, a);
    } while (Za);
    return n;
  }
  function Dv() {
    var l = Q.H, t = l.useState()[0];
    return t = typeof t.then == "function" ? Gu(t) : t, l = l.useState()[0], (xl !== null ? xl.memoizedState : null) !== l && (tl.flags |= 1024), t;
  }
  function Vc() {
    var l = $n !== 0;
    return $n = 0, l;
  }
  function Lc(l, t, e) {
    t.updateQueue = l.updateQueue, t.flags &= -2053, l.lanes &= ~e;
  }
  function wc(l) {
    if (Jn) {
      for (l = l.memoizedState; l !== null; ) {
        var t = l.queue;
        t !== null && (t.pending = null), l = l.next;
      }
      Jn = !1;
    }
    he = 0, Xl = xl = tl = null, Za = !1, Bu = $n = 0, Va = null;
  }
  function ft() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Xl === null ? tl.memoizedState = Xl = l : Xl = Xl.next = l, Xl;
  }
  function Yl() {
    if (xl === null) {
      var l = tl.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = xl.next;
    var t = Xl === null ? tl.memoizedState : Xl.next;
    if (t !== null)
      Xl = t, xl = l;
    else {
      if (l === null)
        throw tl.alternate === null ? Error(r(467)) : Error(r(310));
      xl = l, l = {
        memoizedState: xl.memoizedState,
        baseState: xl.baseState,
        baseQueue: xl.baseQueue,
        queue: xl.queue,
        next: null
      }, Xl === null ? tl.memoizedState = Xl = l : Xl = Xl.next = l;
    }
    return Xl;
  }
  function Fn() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Gu(l) {
    var t = Bu;
    return Bu += 1, Va === null && (Va = []), l = $o(Va, l, t), t = tl, (Xl === null ? t.memoizedState : Xl.next) === null && (t = t.alternate, Q.H = t === null || t.memoizedState === null ? Gr : Xr), l;
  }
  function Wn(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return Gu(l);
      if (l.$$typeof === z) return;
      if (l.$$typeof === Bl) return Pl(l);
    }
    throw Error(r(438, String(l)));
  }
  function Kc(l) {
    var t = null, e = tl.updateQueue;
    if (e !== null && (t = e.memoCache), t == null) {
      var a = tl.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), e === null && (e = Fn(), tl.updateQueue = e), e.memoCache = t, e = t.data[t.index], e === void 0)
      for (e = t.data[t.index] = Array(l), a = 0; a < l; a++)
        e[a] = ke;
    return t.index++, e;
  }
  function ve(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function kn(l) {
    var t = Yl();
    return Jc(t, xl, l);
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
      var f = i = null, s = null, v = t, S = !1;
      do {
        var N = v.lane & -536870913;
        if (N !== v.lane ? (fl & N) === N : (he & N) === N) {
          var m = v.revertLane;
          if (m === 0)
            s !== null && (s = s.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: v.action,
              hasEagerState: v.hasEagerState,
              eagerState: v.eagerState,
              next: null
            }), N === sa && (S = !0);
          else if ((he & m) === m) {
            v = v.next, m === sa && (S = !0);
            continue;
          } else
            N = {
              lane: 0,
              revertLane: v.revertLane,
              gesture: null,
              action: v.action,
              hasEagerState: v.hasEagerState,
              eagerState: v.eagerState,
              next: null
            }, s === null ? (f = s = N, i = n) : s = s.next = N, tl.lanes |= m, Xe |= m;
          N = v.action, ha && e(n, N), n = v.hasEagerState ? v.eagerState : e(n, N);
        } else
          m = {
            lane: N,
            revertLane: v.revertLane,
            gesture: v.gesture,
            action: v.action,
            hasEagerState: v.hasEagerState,
            eagerState: v.eagerState,
            next: null
          }, s === null ? (f = s = m, i = n) : s = s.next = m, tl.lanes |= N, Xe |= N;
        v = v.next;
      } while (v !== null && v !== t);
      if (s === null ? i = n : s.next = f, !Et(n, l.memoizedState) && (Ql = !0, S && (e = Ga, e !== null)))
        throw e;
      l.memoizedState = n, l.baseState = i, l.baseQueue = s, a.lastRenderedState = n;
    }
    return u === null && (a.lanes = 0), [l.memoizedState, a.dispatch];
  }
  function $c(l) {
    var t = Yl(), e = t.queue;
    if (e === null) throw Error(r(311));
    e.lastRenderedReducer = l;
    var a = e.dispatch, u = e.pending, n = t.memoizedState;
    if (u !== null) {
      e.pending = null;
      var i = u = u.next;
      do
        n = l(n, i.action), i = i.next;
      while (i !== u);
      Et(n, t.memoizedState) || (Ql = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), e.lastRenderedState = n;
    }
    return [n, a];
  }
  function nr(l, t, e) {
    var a = tl, u = Yl(), n = ul;
    if (n) {
      if (e === void 0) throw Error(r(407));
      e = e();
    } else e = t();
    var i = !Et(
      (xl || u).memoizedState,
      e
    );
    if (i && (u.memoizedState = e, Ql = !0), u = u.queue, kc(fr.bind(null, a, u, l), [
      l
    ]), l = u.getSnapshot !== t || i || Xl !== null && (Xl.memoizedState.tag & 1) !== 0, La(
      l ? 9 : 8,
      { destroy: void 0 },
      cr.bind(null, a, u, e, t),
      null
    ), l) {
      if (a.flags |= 2048, Al === null) throw Error(r(349));
      n || (he & 127) !== 0 || ir(a, t, e);
    }
    return e;
  }
  function ir(l, t, e) {
    l.flags |= 16384, l = { getSnapshot: t, value: e }, t = tl.updateQueue, t === null ? (t = Fn(), tl.updateQueue = t, t.stores = [l]) : (e = t.stores, e === null ? t.stores = [l] : e.push(l));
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
    t !== null && yt(t, l, 2);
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
      lastRenderedReducer: ve,
      lastRenderedState: l
    }, t;
  }
  function rr(l, t, e, a) {
    return l.baseState = e, Jc(
      l,
      xl,
      typeof a == "function" ? a : ve
    );
  }
  function Mv(l, t, e, a, u) {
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
      Q.T !== null ? e(!0) : n.isTransition = !1, a(n), e = t.pending, e === null ? (n.next = t.pending = n, dr(t, n)) : (n.next = e.next, t.pending = e.next = n);
    }
  }
  function dr(l, t) {
    var e = t.action, a = t.payload, u = l.state;
    if (t.isTransition) {
      var n = Q.T, i = {};
      i.types = n !== null ? n.types : null, Q.T = i;
      try {
        var f = e(u, a), s = Q.S;
        s !== null && s(i, f), mr(l, t, f);
      } catch (v) {
        Wc(l, t, v);
      } finally {
        n !== null && i.types !== null && (n.types = i.types), Q.T = n;
      }
    } else
      try {
        n = e(u, a), mr(l, t, n);
      } catch (v) {
        Wc(l, t, v);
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
    if (ul) {
      var e = Al.formState;
      if (e !== null) {
        l: {
          var a = tl;
          if (ul) {
            if (Cl) {
              t: {
                for (var u = Cl, n = pt; u.nodeType !== 8; ) {
                  if (!n) {
                    u = null;
                    break t;
                  }
                  if (u = Ht(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break t;
                  }
                }
                n = u.data, u = n === "F!" || n === "F" ? u : null;
              }
              if (u) {
                Cl = Ht(
                  u.nextSibling
                ), a = u.data === "F!";
                break l;
              }
            }
            Oe(a);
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
      tl,
      a
    ), a.dispatch = e, a = Fc(!1), n = ef.bind(
      null,
      tl,
      !1,
      a.queue
    ), a = ft(), u = {
      state: t,
      dispatch: null,
      action: l,
      pending: null
    }, a.queue = u, e = Mv.bind(
      null,
      tl,
      u,
      n,
      e
    ), u.dispatch = e, a.memoizedState = l, [t, e, !1];
  }
  function Sr(l) {
    var t = Yl();
    return br(t, xl, l);
  }
  function br(l, t, e) {
    if (t = Jc(
      l,
      t,
      yr
    )[0], l = kn(ve)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Gu(t);
      } catch (i) {
        throw i === Xa ? Qn : i;
      }
    else a = t;
    t = Yl();
    var u = t.queue, n = u.dispatch;
    return e !== t.memoizedState && (tl.flags |= 2048, La(
      9,
      { destroy: void 0 },
      Uv.bind(null, u, e),
      null
    )), [a, n, l];
  }
  function Uv(l, t) {
    l.action = t;
  }
  function Tr(l) {
    var t = Yl(), e = xl;
    if (e !== null)
      return br(t, e, l);
    Yl(), t = t.memoizedState, e = Yl();
    var a = e.queue.dispatch;
    return e.memoizedState = l, [t, a, !1];
  }
  function La(l, t, e, a) {
    return l = { tag: l, create: e, deps: a, inst: t, next: null }, t = tl.updateQueue, t === null && (t = Fn(), tl.updateQueue = t), e = t.lastEffect, e === null ? t.lastEffect = l.next = l : (a = e.next, e.next = l, l.next = a, t.lastEffect = l), l;
  }
  function Er() {
    return Yl().memoizedState;
  }
  function In(l, t, e, a) {
    var u = ft();
    tl.flags |= l, u.memoizedState = La(
      1 | t,
      { destroy: void 0 },
      e,
      a === void 0 ? null : a
    );
  }
  function Pn(l, t, e, a) {
    var u = Yl();
    a = a === void 0 ? null : a;
    var n = u.memoizedState.inst;
    xl !== null && a !== null && Qc(a, xl.memoizedState.deps) ? u.memoizedState = La(t, n, e, a) : (tl.flags |= l, u.memoizedState = La(
      1 | t,
      n,
      e,
      a
    ));
  }
  function Nr(l, t) {
    In(8390656, 8, l, t);
  }
  function kc(l, t) {
    Pn(2048, 8, l, t);
  }
  function pv(l) {
    tl.flags |= 4;
    var t = tl.updateQueue;
    if (t === null)
      t = Fn(), tl.updateQueue = t, t.events = [l];
    else {
      var e = t.events;
      e === null ? t.events = [l] : e.push(l);
    }
  }
  function _r(l) {
    var t = Yl().memoizedState;
    return pv({ ref: t, nextImpl: l }), function() {
      if ((Sl & 2) !== 0) throw Error(r(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function zr(l, t) {
    return Pn(4, 2, l, t);
  }
  function jr(l, t) {
    return Pn(4, 4, l, t);
  }
  function xr(l, t) {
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
    e = e != null ? e.concat([l]) : null, Pn(4, 4, xr.bind(null, t, l), e);
  }
  function Ic() {
  }
  function Or(l, t) {
    var e = Yl();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    return t !== null && Qc(t, a[1]) ? a[0] : (e.memoizedState = [l, t], l);
  }
  function Cr(l, t) {
    var e = Yl();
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
    return e === void 0 || (he & 1073741824) !== 0 && (fl & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = e, l = Gd(), tl.lanes |= l, Xe |= l, e);
  }
  function Dr(l, t, e, a) {
    return Et(e, t) ? e : Re.current !== null ? (l = Pc(l, e, a), Et(l, t) || (Ql = !0), l) : (he & 106) === 0 || (he & 1073741824) !== 0 && (fl & 261930) === 0 ? (Ql = !0, l.memoizedState = e) : (l = Gd(), tl.lanes |= l, Xe |= l, t);
  }
  function Mr(l, t, e, a, u) {
    var n = F.p;
    F.p = n !== 0 && 8 > n ? n : 8;
    var i = Q.T, f = {};
    f.types = i !== null ? i.types : null, Q.T = f, ef(l, !1, t, e);
    try {
      var s = u(), v = Q.S;
      if (v !== null && v(f, s), s !== null && typeof s == "object" && typeof s.then == "function") {
        var S = Ov(
          s,
          a
        );
        Xu(
          l,
          t,
          S,
          xt(l)
        );
      } else
        Xu(
          l,
          t,
          a,
          xt(l)
        );
    } catch (N) {
      Xu(
        l,
        t,
        { then: function() {
        }, status: "rejected", reason: N },
        xt()
      );
    } finally {
      F.p = n, i !== null && f.types !== null && (i.types = f.types), Q.T = i;
    }
  }
  function Rv() {
  }
  function lf(l, t, e, a) {
    if (l.tag !== 5) throw Error(r(476));
    var u = Ur(l).queue;
    Mr(
      l,
      u,
      t,
      ue,
      e === null ? Rv : function() {
        return pr(l), e(a);
      }
    );
  }
  function Ur(l) {
    var t = l.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: ue,
      baseState: ue,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ve,
        lastRenderedState: ue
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
        lastRenderedReducer: ve,
        lastRenderedState: e
      },
      next: null
    }, l.memoizedState = t, l = l.alternate, l !== null && (l.memoizedState = t), t;
  }
  function pr(l) {
    var t = Ur(l);
    t.next === null && (t = l.alternate.memoizedState), Xu(
      l,
      t.next.queue,
      {},
      xt()
    );
  }
  function tf() {
    return Pl(su);
  }
  function Rr() {
    return Yl().memoizedState;
  }
  function Hr() {
    return Yl().memoizedState;
  }
  function Hv(l) {
    for (var t = l.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var e = xt();
          l = Ue(e);
          var a = pe(t, l, e);
          a !== null && (yt(a, t, e), Ru(a, t, e)), t = { cache: Cc() }, l.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function qv(l, t, e) {
    var a = xt();
    e = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, li(l) ? Yr(t, e) : (e = Tc(l, t, e, a), e !== null && (yt(e, l, a), Br(e, t, a)));
  }
  function qr(l, t, e) {
    var a = xt();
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
            return Mn(l, t, u, 0), Al === null && Dn(), !1;
        } catch {
        }
      if (e = Tc(l, t, u, a), e !== null)
        return yt(e, l, a), Br(e, t, a), !0;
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
      ), t !== null && yt(t, l, 2);
  }
  function li(l) {
    var t = l.alternate;
    return l === tl || t !== null && t === tl;
  }
  function Yr(l, t) {
    Za = Jn = !0;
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
    useCallback: Hl,
    useContext: Hl,
    useEffect: Hl,
    useImperativeHandle: Hl,
    useLayoutEffect: Hl,
    useInsertionEffect: Hl,
    useMemo: Hl,
    useReducer: Hl,
    useRef: Hl,
    useState: Hl,
    useDebugValue: Hl,
    useDeferredValue: Hl,
    useTransition: Hl,
    useSyncExternalStore: Hl,
    useId: Hl,
    useHostTransitionStatus: Hl,
    useFormState: Hl,
    useActionState: Hl,
    useOptimistic: Hl,
    useMemoCache: Hl,
    useCacheRefresh: Hl,
    useEffectEvent: Hl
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
    useEffect: Nr,
    useImperativeHandle: function(l, t, e) {
      e = e != null ? e.concat([l]) : null, In(
        4194308,
        4,
        xr.bind(null, t, l),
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
      }, a.queue = l, l = l.dispatch = qv.bind(
        null,
        tl,
        l
      ), [a.memoizedState, l];
    },
    useRef: function(l) {
      var t = ft();
      return l = { current: l }, t.memoizedState = l;
    },
    useState: function(l) {
      l = Fc(l);
      var t = l.queue, e = qr.bind(null, tl, t);
      return t.dispatch = e, [l.memoizedState, e];
    },
    useDebugValue: Ic,
    useDeferredValue: function(l, t) {
      var e = ft();
      return Pc(e, l, t);
    },
    useTransition: function() {
      var l = Fc(!1);
      return l = Mr.bind(
        null,
        tl,
        l.queue,
        !0,
        !1
      ), ft().memoizedState = l, [!1, l];
    },
    useSyncExternalStore: function(l, t, e) {
      var a = tl, u = ft();
      if (ul) {
        if (e === void 0)
          throw Error(r(407));
        e = e();
      } else {
        if (e = t(), Al === null)
          throw Error(r(349));
        (fl & 127) !== 0 || ir(a, t, e);
      }
      u.memoizedState = e;
      var n = { value: e, getSnapshot: t };
      return u.queue = n, Nr(fr.bind(null, a, n, l), [
        l
      ]), a.flags |= 2048, La(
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
      var l = ft(), t = Al.identifierPrefix;
      if (ul) {
        var e = $t, a = Jt;
        e = (a & ~(1 << 32 - bt(a) - 1)).toString(32) + e, t = "_" + t + "R_" + e, e = $n++, 0 < e && (t += "H" + e.toString(32)), t += "_";
      } else
        e = Cv++, t = "_" + t + "r_" + e.toString(32) + "_";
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
        tl,
        !0,
        e
      ), e.dispatch = t, [l, t];
    },
    useMemoCache: Kc,
    useCacheRefresh: function() {
      return ft().memoizedState = Hv.bind(
        null,
        tl
      );
    },
    useEffectEvent: function(l) {
      var t = ft(), e = { impl: l };
      return t.memoizedState = e, function() {
        if ((Sl & 2) !== 0)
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
    useInsertionEffect: zr,
    useLayoutEffect: jr,
    useMemo: Cr,
    useReducer: kn,
    useRef: Er,
    useState: function() {
      return kn(ve);
    },
    useDebugValue: Ic,
    useDeferredValue: function(l, t) {
      var e = Yl();
      return Dr(
        e,
        xl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = kn(ve)[0], t = Yl().memoizedState;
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
      var e = Yl();
      return rr(e, xl, l, t);
    },
    useMemoCache: Kc,
    useCacheRefresh: Hr,
    useEffectEvent: _r
  }, Yv = {
    readContext: Pl,
    use: Wn,
    useCallback: Or,
    useContext: Pl,
    useEffect: kc,
    useImperativeHandle: Ar,
    useInsertionEffect: zr,
    useLayoutEffect: jr,
    useMemo: Cr,
    useReducer: $c,
    useRef: Er,
    useState: function() {
      return $c(ve);
    },
    useDebugValue: Ic,
    useDeferredValue: function(l, t) {
      var e = Yl();
      return xl === null ? Pc(e, l, t) : Dr(
        e,
        xl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = $c(ve)[0], t = Yl().memoizedState;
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
      var e = Yl();
      return xl !== null ? rr(e, xl, l, t) : (e.baseState = l, [l, e.queue.dispatch]);
    },
    useMemoCache: Kc,
    useCacheRefresh: Hr,
    useEffectEvent: _r
  };
  function af(l, t, e, a) {
    t = l.memoizedState, e = e(a, t), e = e == null ? t : w({}, t, e), l.memoizedState = e, l.lanes === 0 && (l.updateQueue.baseState = e);
  }
  var uf = {
    enqueueSetState: function(l, t, e) {
      l = l._reactInternals;
      var a = xt(), u = Ue(a);
      u.payload = t, e != null && (u.callback = e), t = pe(l, u, a), t !== null && (yt(t, l, a), Ru(t, l, a));
    },
    enqueueReplaceState: function(l, t, e) {
      l = l._reactInternals;
      var a = xt(), u = Ue(a);
      u.tag = 1, u.payload = t, e != null && (u.callback = e), t = pe(l, u, a), t !== null && (yt(t, l, a), Ru(t, l, a));
    },
    enqueueForceUpdate: function(l, t) {
      l = l._reactInternals;
      var e = xt(), a = Ue(e);
      a.tag = 2, t != null && (a.callback = t), t = pe(l, a, e), t !== null && (yt(t, l, e), Ru(t, l, e));
    }
  };
  function Qr(l, t, e, a, u, n, i) {
    return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(a, n, i) : t.prototype && t.prototype.isPureReactComponent ? !xu(e, a) || !xu(u, n) : !0;
  }
  function Zr(l, t, e, a) {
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
      e === t && (e = w({}, e));
      for (var u in l)
        e[u] === void 0 && (e[u] = l[u]);
    }
    return e;
  }
  function Vr(l) {
    Cn(l);
  }
  function Lr(l) {
    console.error(l);
  }
  function wr(l) {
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
    return e = Ue(e), e.tag = 3, e.payload = { element: null }, e.callback = function() {
      ei(l, t);
    }, e;
  }
  function Jr(l) {
    return l = Ue(l), l.tag = 3, l;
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
      Kr(t, e, a), typeof u != "function" && (Qe === null ? Qe = /* @__PURE__ */ new Set([this]) : Qe.add(this));
      var f = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: f !== null ? f : ""
      });
    });
  }
  function Bv(l, t, e, a, u) {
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
            return nt === null ? _i() : e.alternate === null && ql === 0 && (ql = 3), e.flags &= -257, e.flags |= 65536, e.lanes = u, a === Zn ? e.flags |= 16384 : (t = e.updateQueue, t === null ? e.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), Lf(l, a, u)), !1;
          case 22:
            return e.flags |= 65536, a === Zn ? e.flags |= 16384 : (t = e.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, e.updateQueue = t) : (e = t.retryQueue, e === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : e.add(a)), Lf(l, a, u)), !1;
        }
        throw Error(r(435, e.tag));
      }
      return Lf(l, a, u), _i(), !1;
    }
    if (ul)
      return t = lt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, a !== jc && (l = Error(r(422), { cause: a }), Cu(Dt(l, e)))) : (a !== jc && (t = Error(r(423), {
        cause: a
      }), Cu(
        Dt(t, e)
      )), l = l.current.alternate, l.flags |= 65536, u &= -u, l.lanes |= u, a = Dt(a, e), u = nf(
        l.stateNode,
        a,
        u
      ), Hc(l, u), ql !== 4 && (ql = 2)), !1;
    var n = Error(r(520), { cause: a });
    if (n = Dt(n, e), $u === null ? $u = [n] : $u.push(n), ql !== 4 && (ql = 2), t === null) return !0;
    a = Dt(a, e), e = t;
    do {
      switch (e.tag) {
        case 3:
          return e.flags |= 65536, l = u & -u, e.lanes |= l, l = nf(e.stateNode, a, l), Hc(e, l), !1;
        case 1:
          if (t = e.type, n = e.stateNode, (e.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (Qe === null || !Qe.has(n))))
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
  var cf = Error(r(461)), Ql = !1;
  function wl(l, t, e, a) {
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
    return fa(t), a = Zc(
      l,
      t,
      e,
      i,
      n,
      u
    ), f = Vc(), l !== null && !Ql ? (Lc(l, t, u), ye(l, t, u)) : (ul && f && Hn(t), t.flags |= 1, wl(l, t, a, u), t.child);
  }
  function Wr(l, t, e, a, u) {
    if (l === null) {
      var n = e.type;
      return typeof n == "function" && !Ec(n) && n.defaultProps === void 0 && e.compare === null ? (t.tag = 15, t.type = n, kr(
        l,
        t,
        n,
        a,
        u
      )) : (l = pn(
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
      if (e = e.compare, e = e !== null ? e : xu, e(i, a) && l.ref === t.ref)
        return ye(l, t, u);
    }
    return t.flags |= 1, l = oe(n, a), l.ref = t.ref, l.return = t, t.child = l;
  }
  function kr(l, t, e, a, u) {
    if (l !== null) {
      var n = l.memoizedProps;
      if (xu(n, a) && l.ref === t.ref)
        if (Ql = !1, t.pendingProps = a = n, vf(l, u))
          (l.flags & 131072) !== 0 && (Ql = !0);
        else
          return t.lanes = l.lanes, ye(l, t, u);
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
      n !== null ? (Xn(t, n.cachePool), tr(t, n), qe(), t.memoizedState = null) : (l !== null && Xn(t, null), Yc(), qe());
    return wl(l, t, u, e), t.child;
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
    var n = Mc();
    return n = n === null ? null : { parent: Gl._currentValue, pool: n }, t.memoizedState = {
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
    return ma(t, l.child, null, e), l = ai(t, t.pendingProps), l.flags |= 2, Nt(t), t.memoizedState = null, l;
  }
  function Gv(l, t, e) {
    var a = t.pendingProps, u = (t.flags & 128) !== 0;
    if (t.flags &= -129, l === null) {
      if (ul) {
        if (a.mode === "hidden")
          return l = ai(t, a), t.lanes = 536870912, l.memoizedState = { baseLanes: 0, cachePool: null }, Qu(null, l);
        if (Gc(t), (l = Cl) ? (l = xm(
          l,
          pt
        ), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: xe !== null ? { id: Jt, overflow: $t } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Yo(l), e.return = t, t.child = e, Jl = t, Cl = null)) : l = null, l === null) throw Oe(t);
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
      else if (Ql || ca(l, t, e, !1), u = (e & l.childLanes) !== 0, Ql || u) {
        if (Re.current === null) {
          if (a = Al, a !== null && (i = Gs(a, e), i !== 0 && i !== n.retryLane))
            throw n.retryLane = i, aa(l, i), yt(a, l, i), cf;
          _i();
        }
        t = ld(
          l,
          t,
          e
        );
      } else
        l = n.treeContext, Cl = Ht(i.nextSibling), Jl = t, ul = !0, Ae = null, pt = !1, l !== null && Xo(t, l), t = ai(t, a), t.flags |= 134221824;
      return t;
    }
    return l = oe(l.child, {
      mode: a.mode,
      children: a.children
    }), l.ref = t.ref, t.child = l, l.return = t, l;
  }
  function wa(l, t) {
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
    return fa(t), e = Zc(
      l,
      t,
      e,
      a,
      void 0,
      u
    ), a = Vc(), l !== null && !Ql ? (Lc(l, t, u), ye(l, t, u)) : (ul && a && Hn(t), t.flags |= 1, wl(l, t, e, u), t.child);
  }
  function td(l, t, e, a, u, n) {
    return fa(t), t.updateQueue = null, e = ur(
      t,
      a,
      e,
      u
    ), ar(l), a = Vc(), l !== null && !Ql ? (Lc(l, t, n), ye(l, t, n)) : (ul && a && Hn(t), t.flags |= 1, wl(l, t, e, n), t.child);
  }
  function ed(l, t, e, a, u) {
    if (fa(t), t.stateNode === null) {
      var n = Ha, i = e.contextType;
      typeof i == "object" && i !== null && (n = Pl(i)), n = new e(a, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = uf, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = a, n.state = t.memoizedState, n.refs = {}, pc(t), i = e.contextType, n.context = typeof i == "object" && i !== null ? Pl(i) : Ha, n.state = t.memoizedState, i = e.getDerivedStateFromProps, typeof i == "function" && (af(
        t,
        e,
        i,
        a
      ), n.state = t.memoizedState), typeof e.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (i = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), i !== n.state && uf.enqueueReplaceState(n, n.state, null), qu(t, a, n, u), Hu(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (l === null) {
      n = t.stateNode;
      var f = t.memoizedProps, s = va(e, f);
      n.props = s;
      var v = n.context, S = e.contextType;
      i = Ha, typeof S == "object" && S !== null && (i = Pl(S));
      var N = e.getDerivedStateFromProps;
      S = typeof N == "function" || typeof n.getSnapshotBeforeUpdate == "function", f = t.pendingProps !== f, S || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (f || v !== i) && Zr(
        t,
        n,
        a,
        i
      ), Me = !1;
      var m = t.memoizedState;
      n.state = m, qu(t, a, n, u), Hu(), v = t.memoizedState, f || m !== v || Me ? (typeof N == "function" && (af(
        t,
        e,
        N,
        a
      ), v = t.memoizedState), (s = Me || Qr(
        t,
        e,
        s,
        a,
        m,
        v,
        i
      )) ? (S || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = v), n.props = a, n.state = v, n.context = i, a = s) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      n = t.stateNode, Rc(l, t), i = t.memoizedProps, S = va(e, i), n.props = S, N = t.pendingProps, m = n.context, v = e.contextType, s = Ha, typeof v == "object" && v !== null && (s = Pl(v)), f = e.getDerivedStateFromProps, (v = typeof f == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i !== N || m !== s) && Zr(
        t,
        n,
        a,
        s
      ), Me = !1, m = t.memoizedState, n.state = m, qu(t, a, n, u), Hu();
      var g = t.memoizedState;
      i !== N || m !== g || Me || l !== null && l.dependencies !== null && Bn(l.dependencies) ? (typeof f == "function" && (af(
        t,
        e,
        f,
        a
      ), g = t.memoizedState), (S = Me || Qr(
        t,
        e,
        S,
        a,
        m,
        g,
        s
      ) || l !== null && l.dependencies !== null && Bn(l.dependencies)) ? (v || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(a, g, s), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        a,
        g,
        s
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && m === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && m === l.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = g), n.props = a, n.state = g, n.context = s, a = S) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && m === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && m === l.memoizedState || (t.flags |= 1024), a = !1);
    }
    return n = a, wa(l, t), a = (t.flags & 128) !== 0, n || a ? (n = t.stateNode, e = a && typeof e.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, l !== null && a ? (t.child = ma(
      t,
      l.child,
      null,
      u
    ), t.child = ma(
      t,
      null,
      e,
      u
    )) : wl(l, t, e, u), t.memoizedState = n.state, l = t.child) : l = ye(
      l,
      t,
      u
    ), l;
  }
  function ad(l, t, e, a) {
    return na(), t.flags |= 256, wl(l, t, e, a), t.child;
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
    return l = l !== null ? l.childLanes & ~e : 0, t && (l |= jt), l;
  }
  function ud(l, t, e) {
    var a = t.pendingProps, u = !1, n = (t.flags & 128) !== 0, i;
    if ((i = n) || (i = l !== null && l.memoizedState === null ? !1 : (tt.current & 2) !== 0), i && (u = !0, t.flags &= -129), i = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
      if (ul) {
        if (u ? He(t) : qe(), (l = Cl) ? (l = xm(
          l,
          pt
        ), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: xe !== null ? { id: Jt, overflow: $t } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Yo(l), e.return = t, t.child = e, Jl = t, Cl = null)) : l = null, l === null) throw Oe(t);
        return os(l) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return n = a.children, a = a.fallback, u ? (qe(), u = t.mode, n = ui(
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
      ), t.memoizedState = sf, Qu(null, a)) : (He(t), df(t, n));
    }
    var f = l.memoizedState;
    if (f !== null) {
      var s = f.dehydrated;
      if (s !== null)
        return Xv(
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
    return u ? (qe(), u = a.fallback, n = t.mode, f = l.child, s = f.sibling, a = oe(f, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = f.subtreeFlags & 1206910976, s !== null ? u = oe(s, u) : (u = ua(
      u,
      n,
      e,
      null
    ), u.flags |= 2), u.return = t, a.return = t, a.sibling = u, t.child = a, Qu(null, a), a = t.child, u = l.child.memoizedState, u === null ? u = of(e) : (n = u.cachePool, n !== null ? (f = Gl._currentValue, n = n.parent !== f ? { parent: f, pool: f } : n) : n = Ko(), u = {
      baseLanes: u.baseLanes | e,
      cachePool: n
    }), a.memoizedState = u, a.childLanes = rf(
      l,
      i,
      e
    ), t.memoizedState = sf, Qu(l.child, a)) : (He(t), e = l.child, l = e.sibling, e = oe(e, {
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
    return l = dt(22, l, null, t), l.lanes = 0, l;
  }
  function ni(l, t, e) {
    return ma(t, l.child, null, e), l = df(
      t,
      t.pendingProps.children
    ), l.flags |= 2, t.memoizedState = null, l;
  }
  function Xv(l, t, e, a, u, n, i, f) {
    if (e)
      return t.flags & 256 ? (He(t), t.flags &= -257, ni(
        l,
        t,
        f
      )) : t.memoizedState !== null ? (qe(), t.child = l.child, t.flags |= 128, null) : (qe(), n = u.fallback, i = t.mode, u = ui(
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
    if (He(t), os(n)) {
      if (a = n.nextSibling && n.nextSibling.dataset, a) var s = a.dgst;
      return a = s, a !== "" && (u = Error(r(419)), u.stack = "", u.digest = a, Cu({ value: u, source: null, stack: null })), ni(
        l,
        t,
        f
      );
    }
    if (Ql || ca(l, t, f, !1), a = (f & l.childLanes) !== 0, Ql || a) {
      if (Re.current !== null)
        return ni(
          l,
          t,
          f
        );
      if (a = Al, a !== null && (u = Gs(
        a,
        f
      ), u !== 0 && u !== i.retryLane))
        throw i.retryLane = u, aa(l, u), yt(a, l, u), cf;
      return ss(n) || _i(), ni(
        l,
        t,
        f
      );
    }
    return ss(n) ? (t.flags |= 192, t.child = l.child, null) : (l = i.treeContext, Cl = Ht(n.nextSibling), Jl = t, ul = !0, Ae = null, pt = !1, l !== null && Xo(t, l), t = df(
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
    if (f ? (i = i & 1 | 2, t.flags |= 128) : i &= 1, Yu(t, i), u === "backwards" && l !== null ? (mf(l), wl(l, t, a, e), mf(l)) : wl(l, t, a, e), a = ul ? Ou : 0, !f && l !== null && (l.flags & 128) !== 0)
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
    return Ce(t, t.type, a.value), wl(l, t, a.children, e), t.child;
  }
  function ye(l, t, e) {
    if (l !== null && (t.dependencies = l.dependencies), Xe |= t.lanes, (e & t.childLanes) === 0)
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
      for (l = t.child, e = oe(l, l.pendingProps), t.child = e, e.return = t; l.sibling !== null; )
        l = l.sibling, e = e.sibling = oe(l, l.pendingProps), e.return = t;
      e.sibling = null;
    }
    return t.child;
  }
  function vf(l, t) {
    return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && Bn(l)));
  }
  function Qv(l, t, e) {
    switch (t.tag) {
      case 3:
        rn(t, t.stateNode.containerInfo), Ce(t, Gl, l.memoizedState.cache), na();
        break;
      case 27:
      case 5:
        Qi(t);
        break;
      case 4:
        rn(t, t.stateNode.containerInfo);
        break;
      case 10:
        Ce(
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
            return He(t), t.flags |= 128, null;
          a = ca(
            l,
            t,
            e,
            !1
          );
          var u = t.child.childLanes;
          return a || (e & u) !== 0 ? ud(l, t, e) : (He(t), l = ye(
            l,
            t,
            e
          ), l !== null ? l.sibling : null);
        }
        He(t);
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
        Ce(t, Gl, l.memoizedState.cache);
    }
    return ye(l, t, e);
  }
  function fd(l, t, e) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps)
        Ql = !0;
      else {
        if (!vf(l, e) && (t.flags & 128) === 0)
          return Ql = !1, Qv(
            l,
            t,
            e
          );
        Ql = (l.flags & 131072) !== 0;
      }
    else
      Ql = !1, ul && (t.flags & 1048576) !== 0 && Go(t, Ou, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        l: {
          var a = t.pendingProps;
          if (l = ra(t.elementType), t.type = l, typeof l == "function")
            Ec(l) ? (a = va(l, a), t.tag = 1, t = ed(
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
              if (u === U) {
                t.tag = 11, t = Fr(
                  null,
                  t,
                  l,
                  a,
                  e
                );
                break l;
              } else if (u === bl) {
                t.tag = 14, t = Wr(
                  null,
                  t,
                  l,
                  a,
                  e
                );
                break l;
              } else if (u === Bl) {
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
          if (a = i.cache, Ce(t, Gl, a), a !== n.cache && Oc(
            t,
            [Gl],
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
              u = Dt(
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
              for (l = t.stateNode.containerInfo, l.nodeType === 9 ? l = l.body : l = l.nodeName === "HTML" ? l.ownerDocument.body : l, Cl = Ht(l.firstChild), Jl = t, ul = !0, Ae = null, pt = !0, e = Io(
                t,
                null,
                a,
                e
              ), t.child = e; e; )
                e.flags = e.flags & -3 | 134221824, e = e.sibling;
          else {
            if (na(), a === u) {
              t = ye(
                l,
                t,
                e
              );
              break l;
            }
            wl(l, t, a, e);
          }
          t = t.child;
        }
        return t;
      case 26:
        return wa(l, t), l === null ? (e = pm(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = e : ul || (t.stateNode = dm(
          t.type,
          t.pendingProps,
          Ee.current,
          t
        )) : t.memoizedState = pm(
          t.type,
          l.memoizedProps,
          t.pendingProps,
          l.memoizedState
        ), null;
      case 27:
        return Qi(t), l === null && ul && (a = t.stateNode = Cm(
          t.type,
          t.pendingProps,
          Ee.current
        ), Jl = t, pt = !0, u = Cl, Le(t.type) ? (rs = u, Cl = Ht(a.firstChild)) : Cl = u), wl(
          l,
          t,
          t.pendingProps.children,
          e
        ), wa(l, t), l === null && (t.flags |= 4194304), t.child;
      case 5:
        return l === null && ul && ((u = a = Cl) && (a = H0(
          a,
          t.type,
          t.pendingProps,
          pt
        ), a !== null ? (t.stateNode = a, Jl = t, Cl = Ht(a.firstChild), pt = !1, u = !0) : u = !1), u || Oe(t)), Qi(t), u = t.type, n = t.pendingProps, i = l !== null ? l.memoizedProps : null, a = n.children, es(u, n) ? a = null : i !== null && es(u, i) && (t.flags |= 32), t.memoizedState !== null && (u = Zc(
          l,
          t,
          Dv,
          null,
          null,
          e
        ), su._currentValue = u), wa(l, t), wl(l, t, a, e), t.child;
      case 6:
        return l === null && ul && ((l = e = Cl) && (e = q0(
          e,
          t.pendingProps,
          pt
        ), e !== null ? (t.stateNode = e, Jl = t, Cl = null, l = !0) : l = !1), l || Oe(t)), null;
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
        ) : wl(l, t, a, e), t.child;
      case 11:
        return Fr(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 7:
        return a = t.pendingProps, wa(l, t), wl(l, t, a, e), t.child;
      case 8:
        return wl(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 12:
        return wl(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 10:
        return cd(l, t, e);
      case 9:
        return u = t.type._context, a = t.pendingProps.children, fa(t), u = Pl(u), a = a(u), t.flags |= 1, wl(l, t, a, e), t.child;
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
        return Gv(l, t, e);
      case 22:
        return Ir(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        return fa(t), a = Pl(Gl), l === null ? (u = Mc(), u === null && (u = Al, n = Cc(), u.pooledCache = n, n.refCount++, n !== null && (u.pooledCacheLanes |= e), u = n), t.memoizedState = { parent: a, cache: u }, pc(t), Ce(t, Gl, u)) : ((l.lanes & e) !== 0 && (Rc(l, t), qu(t, null, null, e), Hu()), u = l.memoizedState, n = t.memoizedState, u.parent !== a ? (u = { parent: a, cache: a }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), Ce(t, Gl, a)) : (a = n.cache, Ce(t, Gl, a), a !== u.cache && Oc(
          t,
          [Gl],
          e,
          !0
        ))), wl(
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
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= l === null ? 18882560 : 18874368 : ul && Hn(t), l !== null && l.memoizedProps.name !== a.name ? t.flags |= 4194816 : wa(l, t), wl(l, t, a.children, e), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(r(156, t.tag));
  }
  function ge(l) {
    l.flags |= 4;
  }
  function yf(l, t, e, a, u) {
    var n;
    if ((n = (l.mode & 32) !== 0) && (n = e === null ? Ym(t, a) : Ym(t, a) && (a.src !== e.src || a.srcSet !== e.srcSet)), n) {
      if (l.flags |= 16777216, (u & 335544128) === u)
        if (l.stateNode.complete) l.flags |= 8192;
        else if (Vd()) l.flags |= 8192;
        else
          throw da = Zn, Uc;
    } else l.flags &= -16777217;
  }
  function sd(l, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (l.flags |= 16777216, !Bm(t))
      if (Vd()) l.flags |= 8192;
      else
        throw da = Zn, Uc;
  }
  function ci(l, t) {
    t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? qs() : 536870912, l.lanes |= t, Wa |= t);
  }
  function Zu(l, t) {
    if (!ul)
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
  function Dl(l) {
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
    switch (zc(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Dl(t), null;
      case 1:
        return Dl(t), null;
      case 3:
        return e = t.stateNode, a = null, l !== null && (a = l.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), me(Gl), Na(), e.pendingContext && (e.context = e.pendingContext, e.pendingContext = null), (l === null || l.child === null) && (Ba(t) ? ge(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, xc())), Dl(t), null;
      case 26:
        var u = t.type, n = t.memoizedState;
        return l === null ? (ge(t), n !== null ? (Dl(t), sd(t, n)) : (Dl(t), yf(
          t,
          u,
          null,
          a,
          e
        ))) : n ? n !== l.memoizedState ? (ge(t), Dl(t), sd(t, n)) : (Dl(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== a && ge(t), Dl(t), yf(
          t,
          u,
          l,
          a,
          e
        )), null;
      case 27:
        if (dn(t), e = Ee.current, u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && ge(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Dl(t), t.subtreeFlags &= -33554433, null;
          }
          l = wt.current, Ba(t) ? Qo(t) : (l = Cm(u, a, e), t.stateNode = l, ge(t));
        }
        return Dl(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (dn(t), u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && ge(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Dl(t), t.subtreeFlags &= -33554433, null;
          }
          if (n = wt.current, Ba(t))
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
            n[Il] = t, n[rt] = a;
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
            a && ge(t);
          }
        }
        return Dl(t), t.subtreeFlags &= -33554433, yf(
          t,
          t.type,
          l === null ? null : l.memoizedProps,
          t.pendingProps,
          e
        ), null;
      case 6:
        if (l && t.stateNode != null)
          l.memoizedProps !== a && ge(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(r(166));
          if (l = Ee.current, Ba(t)) {
            if (l = t.stateNode, e = t.memoizedProps, a = null, u = Jl, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  a = u.memoizedProps;
              }
            l[Il] = t, l = !!(l.nodeValue === e || a !== null && a.suppressHydrationWarning === !0 || fm(l.nodeValue, e)), l || Oe(t, !0);
          } else
            l = Pu(l).createTextNode(
              a
            ), l[Il] = t, t.stateNode = l;
        }
        return Dl(t), null;
      case 31:
        if (e = t.memoizedState, l === null || l.memoizedState !== null) {
          if (a = Ba(t), e !== null) {
            if (l === null) {
              if (!a) throw Error(r(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(r(557));
              l[Il] = t;
            } else
              na(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Dl(t), l = !1;
          } else
            e = xc(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = e), l = !0;
          if (!l)
            return t.flags & 256 ? (Nt(t), t) : (Nt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(r(558));
        }
        return Dl(t), null;
      case 13:
        if (a = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
          if (u = Ba(t), a !== null && a.dehydrated !== null) {
            if (l === null) {
              if (!u) throw Error(r(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(r(317));
              u[Il] = t;
            } else
              na(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Dl(t), u = !1;
          } else
            u = xc(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return t.flags & 256 ? (Nt(t), t) : (Nt(t), null);
        }
        return Nt(t), (t.flags & 128) !== 0 ? (t.lanes = e, t) : (e = a !== null, l = l !== null && l.memoizedState !== null, e && (a = t.child, u = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (u = a.alternate.memoizedState.cachePool.pool), n = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (n = a.memoizedState.cachePool.pool), n !== u && (a.flags |= 2048)), e !== l && e && (t.child.flags |= 8192), ci(t, t.updateQueue), Dl(t), null);
      case 4:
        return Na(), l === null && kf(t.stateNode.containerInfo), t.flags |= 67108864, Dl(t), null;
      case 10:
        return me(t.type), Dl(t), null;
      case 19:
        if (Xc(t), a = t.memoizedState, a === null) return Dl(t), null;
        if (u = (t.flags & 128) !== 0, n = a.rendering, n === null)
          if (u) Zu(a, !1);
          else {
            if (ql !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = t.child; l !== null; ) {
                if (n = Kn(l), n !== null) {
                  for (t.flags |= 128, Zu(a, !1), l = n.updateQueue, t.updateQueue = l, ci(t, l), t.subtreeFlags = 0, l = e, e = t.child; e !== null; )
                    qo(e, l), e = e.sibling;
                  return Yu(
                    t,
                    tt.current & 1 | 2
                  ), ul && re(t, a.treeForkCount), t.child;
                }
                l = l.sibling;
              }
            a.tail !== null && gt() > bi && (t.flags |= 128, u = !0, Zu(a, !1), t.lanes = 4194304);
          }
        else {
          if (!u)
            if (l = Kn(n), l !== null) {
              if (t.flags |= 128, u = !0, l = l.updateQueue, t.updateQueue = l, ci(t, l), Zu(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !n.alternate && !ul)
                return Dl(t), null;
            } else
              2 * gt() - a.renderingStartTime > bi && e !== 536870912 && (t.flags |= 128, u = !0, Zu(a, !1), t.lanes = 4194304);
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
          return a.rendering = l, a.tail = l.sibling, a.renderingStartTime = gt(), l.sibling = null, n = tt.current, n = u ? n & 1 | 2 : n & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !e || ul ? Yu(t, n) : (e = n, Ol(lt, t), Ol(tt, e), nt === null && (nt = t)), ul && re(t, a.treeForkCount), l;
        }
        return Dl(t), null;
      case 22:
      case 23:
        return Nt(t), Bc(), a = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (e & 536870912) !== 0 && (t.flags & 128) === 0 && (Dl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Dl(t), e = t.updateQueue, e !== null && ci(t, e.retryQueue), e = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== e && (t.flags |= 2048), l !== null && kl(oa), null;
      case 24:
        return e = null, l !== null && (e = l.memoizedState.cache), t.memoizedState.cache !== e && (t.flags |= 2048), me(Gl), Dl(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Dl(t), null;
    }
    throw Error(r(156, t.tag));
  }
  function Vv(l, t) {
    switch (zc(t), t.tag) {
      case 1:
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 3:
        return me(Gl), Na(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return dn(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Nt(t), t.alternate === null)
            throw Error(r(340));
          na();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 13:
        if (Nt(t), l = t.memoizedState, l !== null && l.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(r(340));
          na();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 19:
        return Xc(t), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Na(), null;
      case 10:
        return me(t.type), null;
      case 22:
      case 23:
        return Nt(t), Bc(), l !== null && kl(oa), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 24:
        return me(Gl), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function od(l, t) {
    switch (zc(t), t.tag) {
      case 3:
        me(Gl), Na();
        break;
      case 26:
      case 27:
      case 5:
        dn(t);
        break;
      case 4:
        Na();
        break;
      case 31:
        t.memoizedState !== null && Nt(t);
        break;
      case 13:
        Nt(t);
        break;
      case 19:
        Xc(t);
        break;
      case 10:
        me(t.type);
        break;
      case 22:
      case 23:
        Nt(t), Bc(), l !== null && kl(oa);
        break;
      case 24:
        me(Gl);
    }
  }
  function Vu(l, t) {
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
      _l(t, t.return, f);
    }
  }
  function Ye(l, t, e) {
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
              var s = e, v = f;
              try {
                v();
              } catch (S) {
                _l(
                  u,
                  s,
                  S
                );
              }
            }
          }
          a = a.next;
        } while (a !== n);
      }
    } catch (S) {
      _l(t, t.return, S);
    }
  }
  function rd(l) {
    var t = l.updateQueue;
    if (t !== null) {
      var e = l.stateNode;
      try {
        lr(t, e);
      } catch (a) {
        _l(l, l.return, a);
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
      _l(l, t, a);
    }
  }
  function Ft(l, t) {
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
            var u = l.stateNode, n = fe(l.memoizedProps, u);
            (u.ref === null || u.ref.name !== n) && (u.ref = bm(n)), a = u.ref;
            break;
          case 7:
            if (l.stateNode === null) {
              var i = new At(l);
              b(
                l.child,
                !1,
                p0,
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
      _l(l, t, f);
    }
  }
  function et(l, t) {
    var e = l.ref, a = l.refCleanup;
    if (e !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (u) {
          _l(l, t, u);
        } finally {
          l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
        }
      else if (typeof e == "function")
        try {
          e(null);
        } catch (u) {
          _l(l, t, u);
        }
      else e.current = null;
  }
  function fi(l, t) {
    if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && l.alternate === null && t !== null)
      for (var e = 0; e < t.length; e++)
        jm(
          l.stateNode,
          t[e]
        );
  }
  function md(l) {
    for (var t = l.return; t !== null && (Sf(t) && jm(l.stateNode, t.stateNode), !gf(t)); )
      t = t.return;
  }
  function Lu(l) {
    for (var t = l.return; t !== null && (Sf(t) && R0(l.stateNode, t.stateNode), !gf(t)); )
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
      _l(l, l.return, u);
    }
  }
  function Tf(l, t, e) {
    try {
      var a = l.stateNode;
      v0(a, l.type, e, t), a[rt] = t;
    } catch (u) {
      _l(l, l.return, u);
    }
  }
  function hd(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && Le(l.type) || l.tag === 4;
  }
  function Ef(l) {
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
  function Nf(l, t, e, a) {
    var u = l.tag;
    if (u === 5 || u === 6)
      u = l.stateNode, t ? (e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).insertBefore(u, t) : (t = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, t.appendChild(u), e = e._reactRootContainer, e != null || t.onclick !== null || (t.onclick = Kt)), fi(l, a), yl = !0;
    else if (u !== 4 && (u === 27 && (fi(l, a), a = null, Le(l.type) && (e = l.stateNode, t = null)), l = l.child, l !== null))
      for (Nf(
        l,
        t,
        e,
        a
      ), l = l.sibling; l !== null; )
        Nf(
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
      at(t, a, e), t[Il] = l, t[rt] = e;
    } catch (n) {
      _l(l, l.return, n);
    }
  }
  var oi = !1, _t = null;
  function yd(l) {
    (l.tag === 30 || (l.subtreeFlags & 33554432) !== 0) && (oi = !0);
  }
  var Wt = null;
  function gd() {
    var l = Wt;
    return Wt = null, l;
  }
  var mt = 0;
  function Ka(l, t, e, a, u) {
    return mt = 0, Sd(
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
          mt === 0 ? t : t + "_" + mt,
          e
        ), mt++;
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
  function kt(l, t) {
    for (; l !== null; )
      l.tag === 5 ? Sm(l.stateNode, l.memoizedProps) : (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && t || kt(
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
          t = se(t.default, t.share), t !== "none" && (Ka(
            l,
            e,
            t,
            null,
            !1
          ) || kt(l.child, !1));
        }
        l = l.sibling;
      }
  }
  function _f(l, t) {
    if (l.tag === 30) {
      var e = l.stateNode, a = l.memoizedProps, u = fe(a, e), n = se(
        a.default,
        e.paired ? a.share : a.enter
      );
      n !== "none" ? Ka(l, u, n, null, !1) ? (ri(l), e.paired || t || lu(l, a.onEnter)) : kt(l.child, !1) : ri(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        _f(l, t), l = l.sibling;
    else ri(l);
  }
  function zf(l) {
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
                  var n = se(
                    e.default,
                    e.share
                  );
                  if (n !== "none" && (Ka(
                    l,
                    a,
                    n,
                    null,
                    !1
                  ) ? (n = l.stateNode, u.paired = n, n.paired = u, lu(l, e.onShare)) : kt(l.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            zf(l);
          }
          l = l.sibling;
        }
    }
  }
  function jf(l) {
    if (l.tag === 30) {
      var t = l.memoizedProps, e = fe(t, l.stateNode), a = _t !== null ? _t.get(e) : void 0, u = se(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      u !== "none" && (Ka(l, e, u, null, !1) ? a !== void 0 ? (u = l.stateNode, a.paired = u, u.paired = a, _t.delete(e), lu(l, t.onShare)) : lu(l, t.onExit) : kt(l.child, !1)), _t !== null && zf(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        jf(l), l = l.sibling;
    else
      _t !== null && zf(l);
  }
  function bd(l) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var t = l.memoizedProps, e = fe(t, l.stateNode);
        t = se(t.default, t.update), l.flags &= -5, t !== "none" && Ka(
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
  function xf(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if (l.tag !== 22 || l.memoizedState === null) {
          if (l.tag === 30 && (l.flags & 18874368) !== 0) {
            var t = l.stateNode;
            t.paired !== null && (t.paired = null, kt(l.child, !1));
          }
          xf(l);
        }
        l = l.sibling;
      }
  }
  function di(l) {
    if (l.tag === 30)
      l.stateNode.paired = null, kt(l.child, !1), xf(l);
    else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        di(l), l = l.sibling;
    else xf(l);
  }
  function Td(l) {
    for (l = l.child; l !== null; )
      l.tag === 30 ? kt(l.child, !1) : (l.subtreeFlags & 33554432) !== 0 && Td(l), l = l.sibling;
  }
  function Af(l, t, e, a, u, n, i) {
    for (var f = !1; t !== null; ) {
      if (t.tag === 5) {
        var s = t.stateNode;
        if (n !== null && mt < n.length) {
          var v = n[mt], S = ns(s);
          (v.view || S.view) && (f = !0);
          var N;
          if (N = (l.flags & 4) === 0)
            if (S.clip) N = !0;
            else {
              N = v.rect;
              var m = S.rect;
              N = N.y !== m.y || N.x !== m.x || N.height !== m.height || N.width !== m.width;
            }
          N && (l.flags |= 4), S.abs ? S = !v.abs : (v = v.rect, S = S.rect, S = v.height !== S.height || v.width !== S.width), S && (l.flags |= 32);
        } else l.flags |= 32;
        (l.flags & 4) !== 0 && gm(
          s,
          mt === 0 ? e : e + "_" + mt,
          u
        ), f && (l.flags & 4) !== 0 || (Wt === null && (Wt = []), Wt.push(
          s,
          mt === 0 ? a : a + "_" + mt,
          t.memoizedProps
        )), mt++;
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
  function Ed(l, t) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var e = l.memoizedProps, a = l.stateNode, u = fe(e, a), n = se(e.default, e.update), i;
        i = l.memoizedState, l.memoizedState = null, a = l;
        var f = l.child;
        mt = 0, u = Af(
          a,
          f,
          u,
          u,
          n,
          i,
          !1
        ), (l.flags & 4) !== 0 && u && lu(l, e.onUpdate);
      } else
        (l.subtreeFlags & 33554432) !== 0 && Ed(l);
      l = l.sibling;
    }
  }
  var $l = !1, Tl = !1, It = !1, Of = !1, Nd = typeof WeakSet == "function" ? WeakSet : Set, Fl = null, Pt = !1, wu = !1, mi = !1, Cf = !1;
  function Lv(l, t, e) {
    if (l = l.containerInfo, ls = ou, l = xo(l), hc(l)) {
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
            var f = 0, s = -1, v = -1, S = 0, N = 0, m = l, g = null;
            t: for (; ; ) {
              for (var D; m !== a || n !== 0 && m.nodeType !== 3 || (s = f + n), m !== i || u !== 0 && m.nodeType !== 3 || (v = f + u), m.nodeType === 3 && (f += m.nodeValue.length), (D = m.firstChild) !== null; )
                g = m, m = D;
              for (; ; ) {
                if (m === l) break t;
                if (g === a && ++S === n && (s = f), g === i && ++N === u && (v = f), (D = m.nextSibling) !== null) break;
                m = g, g = m.parentNode;
              }
              m = D;
            }
            a = s === -1 || v === -1 ? null : { start: s, end: v };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (ts = { focusedElem: l, selectionRange: a }, ou = !1, e = (e & 335544064) === e, Fl = t, t = e ? 9270 : 1024; Fl !== null; ) {
      if (l = Fl, e && (a = l.deletions, a !== null))
        for (n = 0; n < a.length; n++)
          e && jf(a[n]);
      if (l.alternate === null && (l.flags & 2) !== 0)
        e && yd(l), hi(e);
      else {
        if (l.tag === 22) {
          if (a = l.alternate, l.memoizedState !== null) {
            a !== null && a.memoizedState === null && e && jf(a), hi(e);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            e && yd(l), hi(e);
            continue;
          }
        }
        a = l.child, (l.subtreeFlags & t) !== 0 && a !== null ? (a.return = l, Fl = a) : (e && bd(l), hi(e));
      }
    }
    _t = null;
  }
  function hi(l) {
    for (; Fl !== null; ) {
      var t = Fl, e = l, a = t.alternate, u = t.flags;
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
              _l(t, t.return, f);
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
          e && a !== null && (e = fe(
            a.memoizedProps,
            a.stateNode
          ), u = t.memoizedProps, u = se(u.default, u.update), u !== "none" && Ka(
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
        a.return = t.return, Fl = a;
        break;
      }
      Fl = t.return;
    }
  }
  function _d(l, t, e) {
    var a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        le(l, e), a & 4 && Vu(5, e);
        break;
      case 1:
        if (le(l, e), a & 4)
          if (l = e.stateNode, t === null)
            try {
              l.componentDidMount();
            } catch (i) {
              _l(e, e.return, i);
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
              _l(
                e,
                e.return,
                i
              );
            }
          }
        a & 64 && rd(e), a & 512 && Ft(e, e.return);
        break;
      case 3:
        if (le(l, e), a & 64 && (l = e.updateQueue, l !== null)) {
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
            _l(e, e.return, i);
          }
        }
        break;
      case 27:
        t === null && a & 4 && vd(e);
      case 26:
      case 5:
        le(l, e), t === null && a & 4 && bf(e), a & 512 && Ft(e, e.return);
        break;
      case 12:
        le(l, e);
        break;
      case 31:
        le(l, e), a & 4 && Ad(l, e);
        break;
      case 13:
        le(l, e), a & 4 && Od(l, e), a & 64 && (l = e.memoizedState, l !== null && (l = l.dehydrated, l !== null && (e = e0.bind(
          null,
          e
        ), Y0(l, e))));
        break;
      case 22:
        if (a = e.memoizedState !== null || $l, !a) {
          var n = t !== null && t.memoizedState !== null || Tl;
          t = $l, u = Tl, $l = a, (Tl = n) && !u ? (a = 2, (e.subtreeFlags & 8772) !== 0 && (a |= 1), Qt(
            l,
            e,
            a
          )) : le(l, e), $l = t, Tl = u;
        }
        break;
      case 30:
        le(l, e), a & 512 && Ft(e, e.return);
        break;
      case 7:
        a & 512 && Ft(e, e.return);
      default:
        le(l, e);
    }
  }
  function Df(l, t) {
    for (l = l.child; l !== null; )
      zd(l, t), l = l.sibling;
  }
  function zd(l, t) {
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
          _l(l, l.return, s);
        }
        Mf(l, t);
        break;
      case 6:
        try {
          l.stateNode.nodeValue = t ? "" : l.memoizedProps, yl = !0;
        } catch (s) {
          _l(l, l.return, s);
        }
        break;
      case 18:
        try {
          var f = l.stateNode;
          t ? ym(f, !0) : ym(l.stateNode, !1);
        } catch (s) {
          _l(l, l.return, s);
        }
        break;
      case 22:
      case 23:
        l.memoizedState === null && Df(l, t);
        break;
      default:
        Df(l, t);
    }
  }
  function Mf(l, t) {
    if (l.subtreeFlags & 67108864)
      for (l = l.child; l !== null; ) {
        l: {
          var e = l, a = t;
          switch (e.tag) {
            case 4:
              zd(e, a);
              break l;
            case 22:
              e.memoizedState === null && Mf(e, a);
              break l;
            default:
              Mf(e, a);
          }
        }
        l = l.sibling;
      }
  }
  function jd(l) {
    var t = l.alternate;
    t !== null && (l.alternate = null, jd(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && bn(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
  }
  var Ul = null, ht = !1;
  function Gt(l, t, e) {
    for (e = e.child; e !== null; )
      xd(l, t, e), e = e.sibling;
  }
  function xd(l, t, e) {
    if (St && typeof St.onCommitFiberUnmount == "function")
      try {
        St.onCommitFiberUnmount(hu, e);
      } catch {
      }
    switch (e.tag) {
      case 26:
        Tl || et(e, t), Gt(
          l,
          t,
          e
        ), e.memoizedState ? e.memoizedState.count-- : e.stateNode && !Tl && (e = e.stateNode, e.parentNode.removeChild(e));
        break;
      case 27:
        Tl || et(e, t), Lu(e);
        var a = Ul, u = ht;
        Le(e.type) && (Ul = e.stateNode, ht = !1), Gt(
          l,
          t,
          e
        ), Dm(
          e.stateNode,
          e.type,
          e.memoizedProps
        ), Ul = a, ht = u;
        break;
      case 5:
        Tl || et(e, t), Lu(e);
      case 6:
        if (e.tag === 6 && Lu(e), a = Ul, u = ht, Ul = null, Gt(
          l,
          t,
          e
        ), Ul = a, ht = u, Ul !== null)
          if (ht)
            try {
              (Ul.nodeType === 9 ? Ul.body : Ul.nodeName === "HTML" ? Ul.ownerDocument.body : Ul).removeChild(e.stateNode), yl = !0;
            } catch (n) {
              _l(
                e,
                t,
                n
              );
            }
          else
            try {
              Ul.removeChild(e.stateNode), yl = !0;
            } catch (n) {
              _l(
                e,
                t,
                n
              );
            }
        break;
      case 18:
        Ul !== null && (ht ? (l = Ul, vm(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          e.stateNode
        ), ru(l)) : vm(Ul, e.stateNode));
        break;
      case 4:
        a = Ul, u = ht, Ul = e.stateNode.containerInfo, ht = !0, Gt(
          l,
          t,
          e
        ), Ul = a, ht = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Ye(2, e, t), Tl || Ye(4, e, t), Gt(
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
        )), Gt(
          l,
          t,
          e
        );
        break;
      case 21:
        Gt(
          l,
          t,
          e
        );
        break;
      case 22:
        Tl = (a = Tl) || e.memoizedState !== null, Gt(
          l,
          t,
          e
        ), Tl = a;
        break;
      case 30:
        et(e, t), Gt(
          l,
          t,
          e
        );
        break;
      case 7:
        Tl || et(e, t), Gt(
          l,
          t,
          e
        );
        break;
      default:
        Gt(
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
        _l(t, t.return, e);
      }
    }
  }
  function Od(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        ru(l);
      } catch (e) {
        _l(t, t.return, e);
      }
  }
  function wv(l) {
    switch (l.tag) {
      case 31:
      case 13:
      case 19:
        var t = l.stateNode;
        return t === null && (t = l.stateNode = new Nd()), t;
      case 22:
        return l = l.stateNode, t = l._retryCache, t === null && (t = l._retryCache = new Nd()), t;
      default:
        throw Error(r(435, l.tag));
    }
  }
  function vi(l, t) {
    var e = wv(l);
    t.forEach(function(a) {
      if (!e.has(a)) {
        e.add(a);
        var u = a0.bind(null, l, a);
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
                Ul = s.stateNode, ht = !1;
                break l;
              }
              break;
            case 5:
              Ul = s.stateNode, ht = !1;
              break l;
            case 3:
            case 4:
              Ul = s.stateNode.containerInfo, ht = !0;
              break l;
          }
          s = s.return;
        }
        if (Ul === null) throw Error(r(160));
        xd(i, f, n), Ul = null, ht = !1, i = n.alternate, i !== null && (i.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Cd(t, l, e), t = t.sibling;
  }
  var Xt = null;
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
        st(t, l, e), ot(l), u & 4 && (Ye(3, l, l.return), Vu(3, l), Ye(5, l, l.return));
        break;
      case 1:
        st(t, l, e), ot(l), u & 512 && (Tl || a === null || et(a, a.return)), u & 64 && $l && (l = l.updateQueue, l !== null && (t = l.callbacks, t !== null && (e = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = e === null ? t : e.concat(t))));
        break;
      case 26:
        if (n = Xt, st(t, l, e), ot(l), u & 512 && (Tl || a === null || et(a, a.return)), u & 4)
          if (u = a !== null ? a.memoizedState : null, e = l.memoizedState, a === null)
            if (e === null)
              if (l.stateNode === null)
                if ($l)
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
                        )), at(a, t, e), a[Il] = l, Kl(a), t = a;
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
                    a[Il] = l, Kl(a), t = a;
                  }
                  l.stateNode = t;
                }
              else
                $l || vs(n, l.type, l.stateNode);
            else
              l.stateNode = Hm(
                n,
                e,
                l.memoizedProps
              );
          else
            u !== e ? (u === null ? (t = a.stateNode, t === null || Tl || t.parentNode.removeChild(t)) : u.count--, e === null ? $l || vs(n, l.type, l.stateNode) : Hm(n, e, l.memoizedProps)) : e === null && l.stateNode !== null && Tf(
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
        if (n = It, It = !1, st(t, l, e), It = n, ot(l), u & 512 && (Tl || a === null || et(a, a.return)), l.flags & 32) {
          t = l.stateNode;
          try {
            Oa(t, ""), yl = !0;
          } catch (S) {
            _l(l, l.return, S);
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
          } catch (S) {
            _l(l, l.return, S);
          }
        }
        break;
      case 3:
        if (yl = !1, Di = null, n = Xt, Xt = ln(t.containerInfo), st(t, l, e), Xt = n, ot(l), u & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            ru(t.containerInfo);
          } catch (S) {
            _l(l, l.return, S);
          }
        Of && (Of = !1, Dd(l)), yl = !1;
        break;
      case 4:
        u = It, It = $l, a = Fs(), n = Xt, Xt = ln(
          l.stateNode.containerInfo
        ), st(t, l, e), ot(l), Xt = n, yl && wu && (mi = !0), yl = a, It = u;
        break;
      case 12:
        st(t, l, e), ot(l);
        break;
      case 31:
        st(t, l, e), ot(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, vi(l, t)));
        break;
      case 13:
        st(t, l, e), ot(l), l.child.flags & 8192 && l.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Si = gt()), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, vi(l, t)));
        break;
      case 22:
        n = l.memoizedState !== null, i = a !== null && a.memoizedState !== null;
        var f = $l, s = Tl, v = It;
        $l = f || n, It = v || n, Tl = s || i, st(t, l, e), Tl = s, It = v, $l = f, ot(l), u & 8192 && (t = l.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, !n || a === null || i || $l || Tl || (t = i || Tl, e = $l, a = Tl, $l = n || $l, Tl = t, Be(l, 2), $l = e, Tl = a), !n && It || Df(l, n)), u & 4 && (t = l.updateQueue, t !== null && (e = t.retryQueue, e !== null && (t.retryQueue = null, vi(l, e))));
        break;
      case 19:
        st(t, l, e), ot(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, vi(l, t)));
        break;
      case 30:
        u & 512 && (Tl || a === null || et(a, a.return)), u = Fs(), n = wu, i = (e & 335544064) === e, f = l.memoizedProps, wu = i && se(
          f.default,
          f.update
        ) !== "none", st(t, l, e), ot(l), i && a !== null && yl && (l.flags |= 4), wu = n, yl = u;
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
            var f = e.stateNode, s = Ef(l);
            si(
              l,
              s,
              f,
              i
            );
            break;
          case 5:
            var v = e.stateNode;
            e.flags & 32 && (Oa(v, ""), e.flags &= -33);
            var S = Ef(l);
            si(
              l,
              S,
              v,
              i
            );
            break;
          case 3:
          case 4:
            var N = e.stateNode.containerInfo, m = Ef(l);
            Nf(
              l,
              m,
              N,
              i
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (g) {
        _l(l, l.return, g);
      }
      l.flags &= -3;
    }
    t & 4096 && (l.flags &= -4097);
  }
  function Dd(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var t = l;
        Dd(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, ou = !0, t.reset(), ou = !1), l = l.sibling;
      }
  }
  function Ja(l, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Md(t, l), t = t.sibling;
    else Ed(t);
  }
  function Md(l, t) {
    var e = l.alternate;
    if (e === null) _f(l, !1);
    else
      switch (l.tag) {
        case 3:
          if (Cf = Pt = !1, gd(), Ja(t, l), !Pt && !mi) {
            if (l = Wt, l !== null)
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
          Wt = null;
          break;
        case 5:
          Ja(t, l);
          break;
        case 4:
          a = Pt, Pt = !1, Ja(t, l), Pt && (mi = !0), Pt = a;
          break;
        case 22:
          l.memoizedState === null && (e.memoizedState !== null ? _f(l, !1) : Ja(t, l));
          break;
        case 30:
          a = Pt, u = gd(), Pt = !1, Ja(t, l), Pt && (l.flags |= 4);
          var n = l.memoizedProps, i = l.stateNode;
          t = fe(n, i), i = fe(e.memoizedProps, i);
          var f = se(n.default, n.update);
          f === "none" ? t = !1 : (n = e.memoizedState, e.memoizedState = null, e = l.child, mt = 0, t = Af(
            l,
            e,
            t,
            i,
            f,
            n,
            !0
          ), mt !== (n === null ? 0 : n.length) && (l.flags |= 32)), (l.flags & 4) !== 0 && t ? (lu(
            l,
            l.memoizedProps.onUpdate
          ), Wt = u) : u !== null && (u.push.apply(u, Wt), Wt = u), Pt = (l.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Ja(t, l);
      }
  }
  function le(l, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        _d(l, t.alternate, t), t = t.sibling;
  }
  function Be(l, t) {
    for (l = l.child; l !== null; ) {
      var e = l, a = t;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Ye(4, e, e.return), Be(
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
          ), Be(
            e,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Dm(
            e.stateNode,
            e.type,
            e.memoizedProps
          );
        case 5:
          et(e, e.return), e.tag !== 5 && e.tag !== 27 || Lu(e), Be(
            e,
            a
          );
          break;
        case 6:
          Lu(e);
          break;
        case 26:
          et(e, e.return), u = e.stateNode, e.memoizedState !== null || u === null || Tl || u.parentNode.removeChild(u), Be(
            e,
            a
          );
          break;
        case 22:
          e.memoizedState === null && Be(
            e,
            a
          );
          break;
        case 30:
          et(e, e.return), Be(
            e,
            a
          );
          break;
        case 7:
          et(e, e.return);
        default:
          Be(
            e,
            a
          );
      }
      l = l.sibling;
    }
  }
  function Qt(l, t, e) {
    for (e = (t.subtreeFlags & 8772) !== 0 ? e : e & -2, t = t.child; t !== null; ) {
      var a = t.alternate, u = l, n = t, i = n.flags, f = (e & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Qt(
            u,
            n,
            e
          ), Vu(4, n);
          break;
        case 1:
          if (Qt(
            u,
            n,
            e
          ), a = n, u = a.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (S) {
              _l(a, a.return, S);
            }
          if (a = n, u = a.updateQueue, u !== null) {
            var s = a.stateNode;
            try {
              var v = u.shared.hiddenCallbacks;
              if (v !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < v.length; u++)
                  Po(v[u], s);
            } catch (S) {
              _l(a, a.return, S);
            }
          }
          f && i & 64 && rd(n), Ft(n, n.return);
          break;
        case 27:
          (e & 2) !== 0 && vd(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || md(n), Qt(
            u,
            n,
            e
          ), f && a === null && i & 4 && bf(n), Ft(n, n.return);
          break;
        case 6:
          md(n);
          break;
        case 26:
          s = n.stateNode, n.memoizedState !== null || s === null || $l || vs(
            ln(s.ownerDocument),
            n.type,
            s
          ), Qt(
            u,
            n,
            e
          ), f && a === null && i & 4 && bf(n), Ft(n, n.return);
          break;
        case 12:
          Qt(
            u,
            n,
            e
          );
          break;
        case 31:
          Qt(
            u,
            n,
            e
          ), f && i & 4 && Ad(u, n);
          break;
        case 13:
          Qt(
            u,
            n,
            e
          ), f && i & 4 && Od(u, n);
          break;
        case 22:
          n.memoizedState === null && Qt(
            u,
            n,
            e
          ), Ft(n, n.return);
          break;
        case 30:
          Qt(
            u,
            n,
            e
          ), Ft(n, n.return);
          break;
        case 7:
          Ft(n, n.return);
        default:
          Qt(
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
    l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== e && (l != null && l.refCount++, e != null && Du(e));
  }
  function pf(l, t) {
    l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && Du(l));
  }
  function Rt(l, t, e, a) {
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
        Rt(
          l,
          t,
          e,
          a
        ), n & 2048 && Vu(9, t);
        break;
      case 1:
        Rt(
          l,
          t,
          e,
          a
        );
        break;
      case 3:
        Rt(
          l,
          t,
          e,
          a
        ), u && Cf && (l = l.containerInfo, l = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, l.style.viewTransitionName === "root" && (l.style.viewTransitionName = ""), l = l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "none" && (l.style.viewTransitionName = "")), n & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== n && (t.refCount++, n != null && Du(n)));
        break;
      case 12:
        if (n & 2048) {
          Rt(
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
          } catch (v) {
            _l(t, t.return, v);
          }
        } else
          Rt(
            l,
            t,
            e,
            a
          );
        break;
      case 31:
        Rt(
          l,
          t,
          e,
          a
        );
        break;
      case 13:
        Rt(
          l,
          t,
          e,
          a
        );
        break;
      case 23:
        break;
      case 22:
        i = t.stateNode, f = t.alternate, t.memoizedState !== null ? (u && f !== null && f.memoizedState === null && di(f), i._visibility & 2 ? Rt(
          l,
          t,
          e,
          a
        ) : Ku(
          l,
          t
        )) : (u && f !== null && f.memoizedState !== null && di(t), i._visibility & 2 ? Rt(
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
        Rt(
          l,
          t,
          e,
          a
        ), n & 2048 && pf(t.alternate, t);
        break;
      case 30:
        u && (n = t.alternate, n !== null && (kt(n.child, !0), kt(t.child, !0))), Rt(
          l,
          t,
          e,
          a
        );
        break;
      default:
        Rt(
          l,
          t,
          e,
          a
        );
    }
  }
  function $a(l, t, e, a, u) {
    for (u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = l, i = t, f = e, s = a, v = i.flags;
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
          ), Vu(8, i);
          break;
        case 23:
          break;
        case 22:
          var S = i.stateNode;
          i.memoizedState !== null ? S._visibility & 2 ? $a(
            n,
            i,
            f,
            s,
            u
          ) : Ku(
            n,
            i
          ) : (S._visibility |= 2, $a(
            n,
            i,
            f,
            s,
            u
          )), u && v & 2048 && Uf(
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
          ), u && v & 2048 && pf(i.alternate, i);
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
            Ku(e, a), u & 2048 && pf(a.alternate, a);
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
        pd(
          l,
          t,
          e
        ), l = l.sibling;
  }
  function pd(l, t, e) {
    switch (l.tag) {
      case 26:
        ga(
          l,
          t,
          e
        ), l.flags & ya && (l.memoizedState !== null ? k0(
          e,
          Xt,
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
        var a = Xt;
        Xt = ln(l.stateNode.containerInfo), ga(
          l,
          t,
          e
        ), Xt = a;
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
          Fl = a, qd(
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
        Ju(l), l.flags & 2048 && Ye(9, l, l.return);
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
          Fl = a, qd(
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
          Ye(8, t, t.return), yi(t);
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
    for (; Fl !== null; ) {
      var e = Fl;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          Ye(8, e, t);
          break;
        case 23:
        case 22:
          if (e.memoizedState !== null && e.memoizedState.cachePool !== null) {
            var a = e.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Du(e.memoizedState.cache);
      }
      if (a = e.child, a !== null) a.return = e, Fl = a;
      else
        l: for (e = l; Fl !== null; ) {
          a = Fl;
          var u = a.sibling, n = a.return;
          if (jd(a), a === e) {
            Fl = null;
            break l;
          }
          if (u !== null) {
            u.return = n, Fl = u;
            break l;
          }
          Fl = n;
        }
    }
  }
  var Kv = {
    getCacheForType: function(l) {
      var t = Pl(Gl), e = t.data.get(l);
      return e === void 0 && (e = l(), t.data.set(l, e)), e;
    },
    cacheSignal: function() {
      return Pl(Gl).controller.signal;
    }
  }, Jv = typeof WeakMap == "function" ? WeakMap : Map, Sl = 0, Al = null, il = null, fl = 0, Nl = 0, zt = null, Ge = !1, Fa = !1, Rf = !1, Se = 0, ql = 0, Xe = 0, Sa = 0, gi = 0, jt = 0, Wa = 0, $u = null, vt = null, Hf = !1, Si = 0, Yd = 0, bi = 1 / 0, Ti = null, Qe = null, Rl = 0, Zt = null, ba = null, te = 0, qf = 0, Yf = null, Bd = null, ka = null, Ia = null, Pa = null, Fu = 0, Ei = null;
  function xt() {
    return (Sl & 2) !== 0 && fl !== 0 ? fl & -fl : Q.T !== null ? Jf() : Xs();
  }
  function Gd() {
    if (jt === 0)
      if ((fl & 536870912) === 0 || ul) {
        var l = vn;
        vn <<= 1, (vn & 3932160) === 0 && (vn = 262144), jt = l;
      } else jt = 536870912;
    return l = lt.current, l !== null && (l.flags |= 32), jt;
  }
  function lu(l, t) {
    if (t != null) {
      var e = l.stateNode, a = e.ref;
      a === null && (a = e.ref = bm(
        fe(l.memoizedProps, e)
      )), Ia === null && (Ia = []), Ia.push(t.bind(null, a));
    }
  }
  function yt(l, t, e) {
    (l === Al && (Nl === 2 || Nl === 9) || l.cancelPendingCommit !== null) && (tu(l, 0), Ze(
      l,
      fl,
      jt,
      !1
    )), yu(l, e), ((Sl & 2) === 0 || l !== Al) && (l === Al && ((Sl & 2) === 0 && (Sa |= e), ql === 4 && Ze(
      l,
      fl,
      jt,
      !1
    )), ee(l));
  }
  function Xd(l, t, e) {
    if ((Sl & 6) !== 0) throw Error(r(327));
    var a = !e && (t & 127) === 0 && (t & l.expiredLanes) === 0 || vu(l, t), u = a ? Wv(l, t) : Gf(l, t, !0), n = a;
    do {
      if (u === 0) {
        Fa && !a && Ze(l, t, 0, !1);
        break;
      } else {
        if (e = l.current.alternate, n && !$v(e)) {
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
                n = vt, vt = u, n !== null && (vt === null ? vt = n : vt.push.apply(
                  vt,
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
                jt,
                !Ge
              );
              break l;
            case 2:
              vt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((t & 62914560) === t && (u = Si + 300 - gt(), 10 < u)) {
            if (Ze(
              a,
              t,
              jt,
              !Ge
            ), gn(a, 0, !0) !== 0) break l;
            te = t, a.timeoutHandle = us(
              Qd.bind(
                null,
                a,
                e,
                vt,
                Ti,
                Hf,
                t,
                jt,
                Sa,
                Wa,
                Ge,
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
            vt,
            Ti,
            Hf,
            t,
            jt,
            Sa,
            Wa,
            Ge,
            n,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    ee(l);
  }
  function Qd(l, t, e, a, u, n, i, f, s, v, S, N, m, g) {
    l.timeoutHandle = -1;
    var D = t.subtreeFlags, X = (n & 335544064) === n;
    if (N = null, (X || D & 8192 || (D & 16785408) === 16785408) && (N = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Kt
    }, _t = null, pd(
      t,
      n,
      N
    ), X && (D = N, X = l.containerInfo, X = (X.nodeType === 9 ? X : X.ownerDocument).__reactViewTransition, X != null && (D.count++, D.waitingForViewTransition = !0, D = an.bind(D), X.finished.then(D, D))), D = (n & 62914560) === n ? Si - gt() : (n & 4194048) === n ? Yd - gt() : 0, D = I0(
      N,
      D
    ), D !== null)) {
      te = n, l.cancelPendingCommit = D(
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
          v,
          S,
          N,
          null,
          m,
          g
        )
      ), Ze(l, n, i, !v);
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
      v,
      S,
      N
    );
  }
  function $v(l) {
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
      var n = 31 - bt(u), i = 1 << n;
      a[n] = -1, u &= ~i;
    }
    e !== 0 && Ys(l, e, t);
  }
  function Ni() {
    return (Sl & 6) === 0 ? (Wu(0), !1) : !0;
  }
  function Bf() {
    if (il !== null) {
      if (Nl === 0)
        var l = il.return;
      else
        l = il, de = ia = null, wc(l), Qa = null, pu = 0, l = il;
      for (; l !== null; )
        od(l.alternate, l), l = l.return;
      il = null;
    }
  }
  function tu(l, t) {
    var e = l.timeoutHandle;
    return e !== -1 && (l.timeoutHandle = -1, S0(e)), e = l.cancelPendingCommit, e !== null && (l.cancelPendingCommit = null, e()), te = 0, Bf(), Al = l, il = e = oe(l.current, null), fl = t, Nl = 0, zt = null, Ge = !1, Fa = vu(l, t), Rf = !1, Wa = jt = gi = Sa = Xe = ql = 0, vt = $u = null, Hf = !1, Se = Hs(l, t), Dn(), e;
  }
  function Zd(l, t) {
    tl = null, Q.H = ti, t === Xa || t === Qn ? (t = Fo(), Nl = 3) : t === Uc ? (t = Fo(), Nl = 4) : Nl = t === cf ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, zt = t, il === null && (ql = 1, ei(
      l,
      Dt(t, l.current)
    ));
  }
  function Vd() {
    var l = lt.current;
    return l === null ? !0 : (fl & 4194048) === fl ? nt === null : (fl & 62914560) === fl || (fl & 536870912) !== 0 ? l === nt : !1;
  }
  function Ld() {
    var l = Q.H;
    return Q.H = ti, l === null ? ti : l;
  }
  function wd() {
    var l = Q.A;
    return Q.A = Kv, l;
  }
  function _i() {
    ql = 4, Ge || (fl & 4194048) !== fl && lt.current !== null || (Fa = !0), (Xe & 134217727) === 0 && (Sa & 134217727) === 0 || Al === null || Ze(
      Al,
      fl,
      jt,
      !1
    );
  }
  function Gf(l, t, e) {
    var a = Sl;
    Sl |= 2;
    var u = Ld(), n = wd();
    (Al !== l || fl !== t) && (Ti = null, tu(l, t)), t = !1;
    var i = ql;
    l: do
      try {
        if (Nl !== 0 && il !== null) {
          var f = il, s = zt;
          switch (Nl) {
            case 8:
              Bf(), i = 6;
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              lt.current === null && (t = !0);
              var v = Nl;
              if (Nl = 0, zt = null, eu(l, f, s, v), e && Fa) {
                i = 0;
                break l;
              }
              break;
            default:
              v = Nl, Nl = 0, zt = null, eu(l, f, s, v);
          }
        }
        Fv(), i = ql;
        break;
      } catch (S) {
        Zd(l, S);
      }
    while (!0);
    return t && l.shellSuspendCounter++, de = ia = null, Sl = a, Q.H = u, Q.A = n, il === null && (Al = null, fl = 0, Dn()), i;
  }
  function Fv() {
    for (; il !== null; ) Kd(il);
  }
  function Wv(l, t) {
    var e = Sl;
    Sl |= 2;
    var a = Ld(), u = wd();
    Al !== l || fl !== t ? (Ti = null, bi = gt() + 500, tu(l, t)) : Fa = vu(
      l,
      t
    );
    l: do
      try {
        if (Nl !== 0 && il !== null) {
          t = il;
          var n = zt;
          t: switch (Nl) {
            case 1:
              Nl = 0, zt = null, eu(l, t, n, 1);
              break;
            case 2:
            case 9:
              if (Jo(n)) {
                Nl = 0, zt = null, Jd(t);
                break;
              }
              t = function() {
                Nl !== 2 && Nl !== 9 || Al !== l || (Nl = 7), ee(l);
              }, n.then(t, t);
              break l;
            case 3:
              Nl = 7;
              break l;
            case 4:
              Nl = 5;
              break l;
            case 7:
              Jo(n) ? (Nl = 0, zt = null, Jd(t)) : (Nl = 0, zt = null, eu(l, t, n, 7));
              break;
            case 5:
              var i = null;
              switch (il.tag) {
                case 26:
                  i = il.memoizedState;
                case 5:
                case 27:
                  var f = il;
                  if (i ? Bm(i) : f.stateNode.complete) {
                    Nl = 0, zt = null;
                    var s = f.sibling;
                    if (s !== null) il = s;
                    else {
                      var v = f.return;
                      v !== null ? (il = v, zi(v)) : il = null;
                    }
                    break t;
                  }
              }
              Nl = 0, zt = null, eu(l, t, n, 5);
              break;
            case 6:
              Nl = 0, zt = null, eu(l, t, n, 6);
              break;
            case 8:
              Bf(), ql = 6;
              break l;
            default:
              throw Error(r(462));
          }
        }
        kv();
        break;
      } catch (S) {
        Zd(l, S);
      }
    while (!0);
    return de = ia = null, Q.H = a, Q.A = u, Sl = e, il !== null ? 0 : (Al = null, fl = 0, Dn(), ql);
  }
  function kv() {
    for (; il !== null && !hh(); )
      Kd(il);
  }
  function Kd(l) {
    var t = fd(l.alternate, l, Se);
    l.memoizedProps = l.pendingProps, t === null ? zi(l) : il = t;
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
          fl
        );
        break;
      case 11:
        t = td(
          e,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          fl
        );
        break;
      case 5:
        wc(t);
        var a = t;
        a === Jl && (ul ? (qn(a), a.tag === 5 && a.stateNode != null && (Cl = a.stateNode)) : (qn(a), ul = !0));
      default:
        od(e, t), t = il = qo(t, Se), t = fd(e, t, Se);
    }
    l.memoizedProps = l.pendingProps, t === null ? zi(l) : il = t;
  }
  function eu(l, t, e, a) {
    de = ia = null, wc(t), Qa = null, pu = 0;
    var u = t.return;
    try {
      if (Bv(
        l,
        u,
        t,
        e,
        fl
      )) {
        ql = 1, ei(
          l,
          Dt(e, l.current)
        ), il = null;
        return;
      }
    } catch (n) {
      if (u !== null) throw il = u, n;
      ql = 1, ei(
        l,
        Dt(e, l.current)
      ), il = null;
      return;
    }
    t.flags & 32768 ? (ul || a === 1 ? l = !0 : Fa || (fl & 536870912) !== 0 ? l = !1 : (Ge = l = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = lt.current, a !== null && a.tag === 13 && (a.flags |= 16384))), $d(t, l)) : zi(t);
  }
  function zi(l) {
    var t = l;
    do {
      if ((t.flags & 32768) !== 0) {
        $d(
          t,
          Ge
        );
        return;
      }
      l = t.return;
      var e = Zv(
        t.alternate,
        t,
        Se
      );
      if (e !== null) {
        il = e;
        return;
      }
      if (t = t.sibling, t !== null) {
        il = t;
        return;
      }
      il = t = l;
    } while (t !== null);
    ql === 0 && (ql = 5);
  }
  function $d(l, t) {
    do {
      var e = Vv(l.alternate, l);
      if (e !== null) {
        e.flags &= 32767, il = e;
        return;
      }
      if (e = l.return, e !== null && (e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null), !t && (l = l.sibling, l !== null)) {
        il = l;
        return;
      }
      il = l = e;
    } while (l !== null);
    ql = 6, il = null;
  }
  function Fd(l, t, e, a, u, n, i, f, s, v, S, N) {
    l.cancelPendingCommit = null;
    do
      ji();
    while (Rl !== 0);
    if ((Sl & 6) !== 0) throw Error(r(327));
    if (t !== null) {
      if (t === l.current) throw Error(r(177));
      l === Al && (il = Al = null, fl = 0), ba = t, Zt = l, te = e, Yf = u, Bd = a, Iv(
        l,
        t,
        e,
        i,
        f,
        s,
        N
      );
    }
  }
  function Iv(l, t, e, a, u, n, i) {
    var f = t.lanes | t.childLanes;
    if (qf = f, f |= bc, zh(
      l,
      e,
      f,
      a,
      u,
      n
    ), Ia = null, (e & 335544064) === e ? (Pa = xv(l), a = 10262) : (Pa = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, u0(mn, function() {
      return Vf(), null;
    })) : (l.callbackNode = null, l.callbackPriority = 0), oi = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = Q.T, Q.T = null, u = F.p, F.p = 2, n = Sl, Sl |= 4;
      try {
        Lv(l, t, e);
      } finally {
        Sl = n, F.p = u, Q.T = a;
      }
    }
    Rl = 1, oi ? ka = z0(
      i,
      l.containerInfo,
      Pa,
      Xf,
      Qf,
      l0,
      Zf,
      Vf,
      Pv
    ) : (Xf(), Qf(), Zf());
  }
  function Pv(l) {
    if (Rl !== 0) {
      var t = Zt.onRecoverableError;
      t(l, { componentStack: null });
    }
  }
  function l0() {
    Rl === 3 && (Rl = 0, Md(ba, Zt), Rl = 4);
  }
  function Xf() {
    if (Rl === 1) {
      Rl = 0;
      var l = Zt, t = ba, e = te, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = Q.T, Q.T = null;
        var u = F.p;
        F.p = 2;
        var n = Sl;
        Sl |= 4;
        try {
          wu = mi = !1, Cd(t, l, e), e = ts;
          var i = xo(l.containerInfo), f = e.focusedElem, s = e.selectionRange;
          if (i !== f && f && f.ownerDocument && jo(
            f.ownerDocument.documentElement,
            f
          )) {
            if (s !== null && hc(f)) {
              var v = s.start, S = s.end;
              if (S === void 0 && (S = v), "selectionStart" in f)
                f.selectionStart = v, f.selectionEnd = Math.min(
                  S,
                  f.value.length
                );
              else {
                var N = f.ownerDocument || document, m = N && N.defaultView || window;
                if (m.getSelection) {
                  var g = m.getSelection(), D = f.textContent.length, X = Math.min(s.start, D), el = s.end === void 0 ? X : Math.min(s.end, D);
                  !g.extend && X > el && (i = el, el = X, X = i);
                  var h = zo(
                    f,
                    X
                  ), o = zo(
                    f,
                    el
                  );
                  if (h && o && (g.rangeCount !== 1 || g.anchorNode !== h.node || g.anchorOffset !== h.offset || g.focusNode !== o.node || g.focusOffset !== o.offset)) {
                    var y = N.createRange();
                    y.setStart(h.node, h.offset), g.removeAllRanges(), X > el ? (g.addRange(y), g.extend(o.node, o.offset)) : (y.setEnd(o.node, o.offset), g.addRange(y));
                  }
                }
              }
            }
            for (N = [], g = f; g = g.parentNode; )
              g.nodeType === 1 && N.push({
                element: g,
                left: g.scrollLeft,
                top: g.scrollTop
              });
            for (typeof f.focus == "function" && f.focus(), f = 0; f < N.length; f++) {
              var E = N[f];
              E.element.scrollLeft = E.left, E.element.scrollTop = E.top;
            }
          }
          ou = !!ls, ts = ls = null;
        } finally {
          Sl = n, F.p = u, Q.T = a;
        }
      }
      l.current = t, Rl = 2;
    }
  }
  function Qf() {
    if (Rl === 2) {
      Rl = 0;
      var l = Zt, t = ba, e = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || e) {
        e = Q.T, Q.T = null;
        var a = F.p;
        F.p = 2;
        var u = Sl;
        Sl |= 4;
        try {
          _d(l, t.alternate, t);
        } finally {
          Sl = u, F.p = a, Q.T = e;
        }
      }
      Rl = 3;
    }
  }
  function Zf() {
    if (Rl === 4 || Rl === 3) {
      Rl = 0;
      var l = ka;
      ka = null, vh();
      var t = Zt, e = ba, a = te, u = Bd, n = (a & 335544064) === a ? 10262 : 10256;
      if ((e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? Rl = 5 : (Rl = 0, ba = Zt = null, Wd(t, t.pendingLanes)), n = t.pendingLanes, n === 0 && (Qe = null), Wi(a), e = e.stateNode, St && typeof St.onCommitFiberRoot == "function")
        try {
          St.onCommitFiberRoot(
            hu,
            e,
            void 0,
            (e.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        e = Q.T, n = F.p, F.p = 2, Q.T = null;
        try {
          for (var i = t.onRecoverableError, f = 0; f < u.length; f++) {
            var s = u[f];
            i(s.value, {
              componentStack: s.stack
            });
          }
        } finally {
          Q.T = e, F.p = n;
        }
      }
      if (u = Ia, i = Pa, Pa = null, u !== null && (Ia = null, i === null && (i = []), l !== null))
        for (s = 0; s < u.length; s++)
          e = (0, u[s])(
            i
          ), e !== void 0 && l.finished.finally(e);
      (te & 3) !== 0 && ji(), ee(t), n = t.pendingLanes, (a & 261930) !== 0 && (n & 42) !== 0 ? t === Ei ? Fu++ : (Fu = 0, Ei = t) : (Fu = 0, Ei = null), Wu(0);
    }
  }
  function Wd(l, t) {
    (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, Du(t)));
  }
  function ji() {
    return ka !== null && (ka.skipTransition(), ka = null), Xf(), Qf(), Zf(), Vf();
  }
  function Vf() {
    if (Rl !== 5) return !1;
    var l = Zt, t = qf;
    qf = 0;
    var e = Wi(te), a = Q.T, u = F.p;
    try {
      F.p = 32 > e ? 32 : e, Q.T = null, e = Yf, Yf = null;
      var n = Zt, i = te;
      if (Rl = 0, ba = Zt = null, te = 0, (Sl & 6) !== 0) throw Error(r(331));
      var f = Sl;
      if (Sl |= 4, Hd(n.current), Ud(
        n,
        n.current,
        i,
        e
      ), Sl = f, Wu(0, !1), St && typeof St.onPostCommitFiberRoot == "function")
        try {
          St.onPostCommitFiberRoot(hu, n);
        } catch {
        }
      return !0;
    } finally {
      F.p = u, Q.T = a, Wd(l, t);
    }
  }
  function kd(l, t, e) {
    t = Dt(e, t), t = nf(l.stateNode, t, 2), l = pe(l, t, 2), l !== null && (yu(l, 2), ee(l));
  }
  function _l(l, t, e) {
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
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Qe === null || !Qe.has(a))) {
            l = Dt(e, l), e = Jr(2), a = pe(t, e, 2), a !== null && ($r(
              e,
              a,
              t,
              l
            ), yu(a, 2), ee(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function Lf(l, t, e) {
    var a = l.pingCache;
    if (a === null) {
      a = l.pingCache = new Jv();
      var u = /* @__PURE__ */ new Set();
      a.set(t, u);
    } else
      u = a.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), a.set(t, u));
    u.has(e) || (Rf = !0, u.add(e), l = t0.bind(null, l, t, e), t.then(l, l));
  }
  function t0(l, t, e) {
    var a = l.pingCache;
    a !== null && a.delete(t), l.pingedLanes |= l.suspendedLanes & e, l.warmLanes &= ~e, Al === l && (fl & e) === e && ((ql === 4 || ql === 3 && (fl & 62914560) === fl && 300 > gt() - Si) && (Sl & 2) === 0 ? tu(l, 0) : gi |= e, Wa === fl && (Wa = 0)), ee(l);
  }
  function Id(l, t) {
    t === 0 && (t = qs()), l = aa(l, t), l !== null && (yu(l, t), ee(l));
  }
  function e0(l) {
    var t = l.memoizedState, e = 0;
    t !== null && (e = t.retryLane), Id(l, e);
  }
  function a0(l, t) {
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
  function u0(l, t) {
    return Ki(l, t);
  }
  var au = null, uu = null, wf = !1, xi = !1, Kf = !1, Ve = 0;
  function ee(l) {
    l !== uu && l.next === null && (uu === null ? au = uu = l : uu = uu.next = l), xi = !0, wf || (wf = !0, i0());
  }
  function Wu(l, t) {
    if (!Kf && xi) {
      Kf = !0;
      do
        for (var e = !1, a = au; a !== null; ) {
          if (l !== 0) {
            var u = a.pendingLanes;
            if (u === 0) var n = 0;
            else {
              var i = a.suspendedLanes, f = a.pingedLanes;
              n = (1 << 31 - bt(42 | l) + 1) - 1, n &= u & ~(i & ~f), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (e = !0, em(a, n));
          } else
            n = fl, n = gn(
              a,
              a === Al ? n : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (n & 3) === 0 || vu(a, n) || (e = !0, em(a, n));
          a = a.next;
        }
      while (e);
      Kf = !1;
    }
  }
  function n0() {
    Pd();
  }
  function Pd() {
    xi = wf = !1;
    var l = 0;
    Ve !== 0 && g0() && (l = Ve);
    for (var t = gt(), e = null, a = au; a !== null; ) {
      var u = a.next, n = lm(a, t);
      n === 0 ? (a.next = null, e === null ? au = u : e.next = u, u === null && (uu = e)) : (e = a, (l !== 0 || (n & 3) !== 0) && (xi = !0)), a = u;
    }
    Rl !== 0 && Rl !== 5 || Wu(l), Ve !== 0 && (Ve = 0);
  }
  function lm(l, t) {
    for (var e = l.suspendedLanes, a = l.pingedLanes, u = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n; ) {
      var i = 31 - bt(n), f = 1 << i, s = u[i];
      s === -1 ? ((f & e) === 0 || (f & a) !== 0) && (u[i] = _h(f, t)) : s <= t && (l.expiredLanes |= f), n &= ~f;
    }
    if (t = Al, e = fl, e = gn(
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
          e = ps;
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
    if (Rl !== 0 && Rl !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var e = l.callbackNode;
    if (ji() && l.callbackNode !== e)
      return null;
    var a = fl;
    return a = gn(
      l,
      l === Al ? a : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a === 0 ? null : (Xd(l, a, t), lm(l, gt()), l.callbackNode != null && l.callbackNode === e ? tm.bind(null, l) : null);
  }
  function em(l, t) {
    if (ji()) return null;
    Xd(l, t, !0);
  }
  function i0() {
    b0(function() {
      (Sl & 6) !== 0 ? Ki(
        Us,
        n0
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
    return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : Nn(l);
  }
  function c0(l, t, e, a, u) {
    if (t === "submit" && e && e.stateNode === u) {
      var n = am(
        (u[rt] || null).action
      ), i = a.submitter;
      i && (t = (t = i[rt] || null) ? am(t.formAction) : i.getAttribute("formAction"), t !== null && (n = t, i = null));
      var f = new xn(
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
    var Ff = Sc[$f], f0 = Ff.toLowerCase(), s0 = Ff[0].toUpperCase() + Ff.slice(1);
    Bt(
      f0,
      "on" + s0
    );
  }
  Bt(Co, "onAnimationEnd"), Bt(Do, "onAnimationIteration"), Bt(Mo, "onAnimationStart"), Bt("dblclick", "onDoubleClick"), Bt("focusin", "onFocus"), Bt("focusout", "onBlur"), Bt(Sv, "onTransitionRun"), Bt(bv, "onTransitionStart"), Bt(Tv, "onTransitionCancel"), Bt(Uo, "onTransitionEnd"), xa("onMouseEnter", ["mouseout", "mouseover"]), xa("onMouseLeave", ["mouseout", "mouseover"]), xa("onPointerEnter", ["pointerout", "pointerover"]), xa("onPointerLeave", ["pointerout", "pointerover"]), la(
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
  ), o0 = new Set(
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
            var f = a[i], s = f.instance, v = f.currentTarget;
            if (f = f.listener, s !== n && u.isPropagationStopped())
              break l;
            n = f, u.currentTarget = v;
            try {
              n(u);
            } catch (S) {
              Cn(S);
            }
            u.currentTarget = null, n = s;
          }
        else
          for (i = 0; i < a.length; i++) {
            if (f = a[i], s = f.instance, v = f.currentTarget, f = f.listener, s !== n && u.isPropagationStopped())
              break l;
            n = f, u.currentTarget = v;
            try {
              n(u);
            } catch (S) {
              Cn(S);
            }
            u.currentTarget = null, n = s;
          }
      }
    }
  }
  function cl(l, t) {
    var e = t[Zs];
    e === void 0 && (e = t[Zs] = /* @__PURE__ */ new Set());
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
      l[Ai] = !0, ws.forEach(function(e) {
        e !== "selectionchange" && (o0.has(e) || Wf(e, !1, l), Wf(e, !0, l));
      });
      var t = l.nodeType === 9 ? l : l.ownerDocument;
      t === null || t[Ai] || (t[Ai] = !0, Wf("selectionchange", !1, t));
    }
  }
  function nm(l, t, e, a) {
    switch ($m(t)) {
      case 2:
        var u = ey;
        break;
      case 8:
        u = ay;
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
      var v = n, S = ec(e), N = [];
      l: {
        var m = po.get(l);
        if (m !== void 0) {
          var g = xn, D = l;
          switch (l) {
            case "keypress":
              if (zn(e) === 0) break l;
            case "keydown":
            case "keyup":
              g = $h;
              break;
            case "focusin":
              D = "focus", g = fc;
              break;
            case "focusout":
              D = "blur", g = fc;
              break;
            case "beforeblur":
            case "afterblur":
              g = fc;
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
              g = co;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              g = qh;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              g = Ph;
              break;
            case Co:
            case Do:
            case Mo:
              g = Gh;
              break;
            case Uo:
              g = tv;
              break;
            case "scroll":
            case "scrollend":
              g = Rh;
              break;
            case "wheel":
              g = av;
              break;
            case "copy":
            case "cut":
            case "paste":
              g = Qh;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              g = so;
              break;
            case "submit":
              g = kh;
              break;
            case "toggle":
            case "beforetoggle":
              g = nv;
          }
          var X = (t & 4) !== 0, el = !X && (l === "scroll" || l === "scrollend"), h = X ? m !== null ? m + "Capture" : null : m;
          X = [];
          for (var o = v, y; o !== null; ) {
            var E = o;
            if (y = E.stateNode, E = E.tag, E !== 5 && E !== 26 && E !== 27 || y === null || h === null || (E = bu(o, h), E != null && X.push(
              Iu(o, E, y)
            )), el) break;
            o = o.return;
          }
          0 < X.length && (m = new g(
            m,
            D,
            null,
            e,
            S
          ), N.push({ event: m, listeners: X }));
        }
      }
      if ((t & 7) === 0) {
        l: {
          if (g = l === "mouseover" || l === "pointerover", m = l === "mouseout" || l === "pointerout", g && e !== tc && (D = e.relatedTarget || e.fromElement) && (Pe(D) || D[_a]))
            break l;
          (m || g) && (D = S.window === S ? S : (g = S.ownerDocument) ? g.defaultView || g.parentWindow : window, m ? (g = e.relatedTarget || e.toElement, m = v, g = g ? Pe(g) : null, g !== null && (el = H(g), X = g.tag, g !== el || X !== 5 && X !== 27 && X !== 6) && (g = null)) : (m = null, g = v), m !== g && (X = co, E = "onMouseLeave", h = "onMouseEnter", o = "mouse", (l === "pointerout" || l === "pointerover") && (X = so, E = "onPointerLeave", h = "onPointerEnter", o = "pointer"), el = m == null ? D : Su(m), y = g == null ? D : Su(g), D = new X(
            E,
            o + "leave",
            m,
            e,
            S
          ), D.target = el, D.relatedTarget = y, E = null, Pe(S) === v && (X = new X(
            h,
            o + "enter",
            g,
            e,
            S
          ), X.target = y, X.relatedTarget = el, E = X), el = E, X = m && g ? ol(
            m,
            g,
            r0
          ) : null, m !== null && im(
            N,
            D,
            m,
            X,
            !1
          ), g !== null && el !== null && im(
            N,
            el,
            g,
            X,
            !0
          )));
        }
        l: {
          if (m = v ? Su(v) : window, g = m.nodeName && m.nodeName.toLowerCase(), g === "select" || g === "input" && m.type === "file")
            var q = So;
          else if (yo(m))
            if (bo)
              q = vv;
            else {
              q = mv;
              var sl = dv;
            }
          else
            g = m.nodeName, !g || g.toLowerCase() !== "input" || m.type !== "checkbox" && m.type !== "radio" ? v && lc(v.elementType) && (q = So) : q = hv;
          if (q && (q = q(l, v))) {
            go(
              N,
              q,
              e,
              S
            );
            break l;
          }
          sl && sl(l, m, v);
        }
        switch (sl = v ? Su(v) : window, l) {
          case "focusin":
            (yo(sl) || sl.contentEditable === "true") && (Ua = sl, vc = v, Au = null);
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
            yc = !1, Ao(N, e, S);
            break;
          case "selectionchange":
            if (gv) break;
          case "keydown":
          case "keyup":
            Ao(N, e, S);
        }
        var L;
        if (oc)
          l: {
            switch (l) {
              case "compositionstart":
                var $ = "onCompositionStart";
                break l;
              case "compositionend":
                $ = "onCompositionEnd";
                break l;
              case "compositionupdate":
                $ = "onCompositionUpdate";
                break l;
            }
            $ = void 0;
          }
        else
          Ma ? ho(l, e) && ($ = "onCompositionEnd") : l === "keydown" && e.keyCode === 229 && ($ = "onCompositionStart");
        $ && (oo && e.locale !== "ko" && (Ma || $ !== "onCompositionStart" ? $ === "onCompositionEnd" && Ma && (L = no()) : (ze = S, nc = "value" in ze ? ze.value : ze.textContent, Ma = !0)), sl = Oi(v, $), 0 < sl.length && ($ = new fo(
          $,
          l,
          null,
          e,
          S
        ), N.push({ event: $, listeners: sl }), L ? $.data = L : (L = vo(e), L !== null && ($.data = L)))), (L = cv ? fv(l, e) : sv(l, e)) && ($ = Oi(v, "onBeforeInput"), 0 < $.length && (sl = new fo(
          "onBeforeInput",
          "beforeinput",
          null,
          e,
          S
        ), N.push({
          event: sl,
          listeners: $
        }), sl.data = L)), c0(
          N,
          l,
          v,
          e,
          S
        );
      }
      um(N, t);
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
  function r0(l) {
    if (l === null) return null;
    do
      l = l.return;
    while (l && l.tag !== 5 && l.tag !== 27);
    return l || null;
  }
  function im(l, t, e, a, u) {
    for (var n = t._reactName, i = []; e !== null && e !== a; ) {
      var f = e, s = f.alternate, v = f.stateNode;
      if (f = f.tag, s !== null && s === a) break;
      f !== 5 && f !== 26 && f !== 27 || v === null || (s = v, u ? (v = bu(e, n), v != null && i.unshift(
        Iu(e, v, s)
      )) : u || (v = bu(e, n), v != null && i.push(
        Iu(e, v, s)
      ))), e = e.return;
    }
    i.length !== 0 && l.push({ event: t, listeners: i });
  }
  var d0 = /\r\n?/g, m0 = /\u0000|\uFFFD/g;
  function cm(l) {
    return (typeof l == "string" ? l : "" + l).replace(d0, `
`).replace(m0, "");
  }
  function fm(l, t) {
    return t = cm(t), cm(l) === t;
  }
  function zl(l, t, e, a, u, n) {
    switch (e) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || Oa(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && Oa(l, "" + a);
        else return;
        break;
      case "className":
        En(l, "class", a);
        break;
      case "tabIndex":
        En(l, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        En(l, e, a);
        break;
      case "style":
        eo(l, a, n);
        return;
      case "data":
        if (t !== "object") {
          En(l, "data", a);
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
        a = Nn(a), l.setAttribute(e, a);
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
          typeof n == "function" && (e === "formAction" ? (t !== "input" && zl(l, t, "name", u.name, u, null), zl(
            l,
            t,
            "formEncType",
            u.formEncType,
            u,
            null
          ), zl(
            l,
            t,
            "formMethod",
            u.formMethod,
            u,
            null
          ), zl(
            l,
            t,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (zl(l, t, "encType", u.encType, u, null), zl(l, t, "method", u.method, u, null), zl(l, t, "target", u.target, u, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(e);
          break;
        }
        a = Nn(a), l.setAttribute(e, a);
        break;
      case "onClick":
        a != null && (l.onclick = Kt);
        return;
      case "onScroll":
        a != null && cl("scroll", l);
        return;
      case "onScrollEnd":
        a != null && cl("scrollend", l);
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
        e = Nn(a), l.setAttributeNS(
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
        cl("beforetoggle", l), cl("toggle", l), Tn(l, "popover", a);
        break;
      case "xlinkActuate":
        ie(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        ie(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        ie(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        ie(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        ie(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        ie(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        ie(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        ie(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        ie(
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
          e = Uh.get(e) || e, Tn(l, e, a);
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
        a != null && cl("scroll", l);
        return;
      case "onScrollEnd":
        a != null && cl("scrollend", l);
        return;
      case "onClick":
        a != null && (l.onclick = Kt);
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
            if (e[0] === "o" && e[1] === "n" && (u = e.endsWith("Capture"), n = e.slice(2, u ? e.length - 7 : void 0), t = l[rt] || null, t = t != null ? t[e] : null, typeof t == "function" && l.removeEventListener(n, t, u), typeof a == "function")) {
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
        cl("error", l), cl("load", l);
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
                  zl(l, t, n, i, e, null);
              }
          }
        u && zl(l, t, "srcSet", e.srcSet, e, null), a && zl(l, t, "src", e.src, e, null);
        return;
      case "input":
        cl("invalid", l);
        var f = n = i = u = null, s = null, v = null;
        for (a in e)
          if (e.hasOwnProperty(a)) {
            var S = e[a];
            if (S != null)
              switch (a) {
                case "name":
                  u = S;
                  break;
                case "type":
                  i = S;
                  break;
                case "checked":
                  s = S;
                  break;
                case "defaultChecked":
                  v = S;
                  break;
                case "value":
                  n = S;
                  break;
                case "defaultValue":
                  f = S;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (S != null)
                    throw Error(r(137, t));
                  break;
                default:
                  zl(l, t, a, S, e, null);
              }
          }
        Is(
          l,
          n,
          f,
          s,
          v,
          i,
          u,
          !1
        );
        return;
      case "select":
        cl("invalid", l), a = i = n = null;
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
                zl(l, t, u, f, e, null);
            }
        t = n, e = i, l.multiple = !!a, t != null ? Aa(l, !!a, t, !1) : e != null && Aa(l, !!a, e, !0);
        return;
      case "textarea":
        cl("invalid", l), n = u = a = null;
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
                zl(l, t, i, f, e, null);
            }
        lo(l, a, u, n);
        return;
      case "option":
        for (s in e)
          e.hasOwnProperty(s) && (a = e[s], a != null) && (s === "selected" ? l.selected = a && typeof a != "function" && typeof a != "symbol" : zl(l, t, s, a, e, null));
        return;
      case "dialog":
        cl("beforetoggle", l), cl("toggle", l), cl("cancel", l), cl("close", l);
        break;
      case "iframe":
      case "object":
        cl("load", l);
        break;
      case "video":
      case "audio":
        for (a = 0; a < ku.length; a++)
          cl(ku[a], l);
        break;
      case "image":
        cl("error", l), cl("load", l);
        break;
      case "details":
        cl("toggle", l);
        break;
      case "embed":
      case "source":
      case "link":
        cl("error", l), cl("load", l);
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
        for (v in e)
          if (e.hasOwnProperty(v) && (a = e[v], a != null))
            switch (v) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, t));
              default:
                zl(l, t, v, a, e, null);
            }
        return;
      default:
        if (lc(t)) {
          for (S in e)
            e.hasOwnProperty(S) && (a = e[S], a !== void 0 && Pf(
              l,
              t,
              S,
              a,
              e,
              void 0
            ));
          return;
        }
    }
    for (f in e)
      e.hasOwnProperty(f) && (a = e[f], a != null && zl(l, t, f, a, e, null));
  }
  var h0 = {};
  function v0(l, t, e, a) {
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
        var u = null, n = null, i = null, f = null, s = null, v = null, S = null;
        for (g in e) {
          var N = e[g];
          if (e.hasOwnProperty(g) && N != null)
            switch (g) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                s = N;
              default:
                a.hasOwnProperty(g) || zl(l, t, g, null, a, N);
            }
        }
        for (var m in a) {
          var g = a[m];
          if (N = e[m], a.hasOwnProperty(m) && (g != null || N != null))
            switch (m) {
              case "type":
                g !== N && (yl = !0), n = g;
                break;
              case "name":
                g !== N && (yl = !0), u = g;
                break;
              case "checked":
                g !== N && (yl = !0), v = g;
                break;
              case "defaultChecked":
                g !== N && (yl = !0), S = g;
                break;
              case "value":
                g !== N && (yl = !0), i = g;
                break;
              case "defaultValue":
                g !== N && (yl = !0), f = g;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (g != null)
                  throw Error(r(137, t));
                break;
              default:
                g !== N && zl(
                  l,
                  t,
                  m,
                  g,
                  a,
                  N
                );
            }
        }
        Ii(
          l,
          i,
          f,
          s,
          v,
          S,
          n,
          u
        );
        return;
      case "select":
        g = i = f = m = null;
        for (n in e)
          if (s = e[n], e.hasOwnProperty(n) && s != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                g = s;
              default:
                a.hasOwnProperty(n) || zl(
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
                n !== s && zl(
                  l,
                  t,
                  u,
                  n,
                  a,
                  s
                );
            }
        t = f, e = i, a = g, m != null ? Aa(l, !!e, m, !1) : !!a != !!e && (t != null ? Aa(l, !!e, t, !0) : Aa(l, !!e, e ? [] : "", !1));
        return;
      case "textarea":
        g = m = null;
        for (f in e)
          if (u = e[f], e.hasOwnProperty(f) && u != null && !a.hasOwnProperty(f))
            switch (f) {
              case "value":
                break;
              case "children":
                break;
              default:
                zl(l, t, f, null, a, u);
            }
        for (i in a)
          if (u = a[i], n = e[i], a.hasOwnProperty(i) && (u != null || n != null))
            switch (i) {
              case "value":
                u !== n && (yl = !0), m = u;
                break;
              case "defaultValue":
                u !== n && (yl = !0), g = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(r(91));
                break;
              default:
                u !== n && zl(l, t, i, u, a, n);
            }
        Ps(l, m, g);
        return;
      case "option":
        for (var D in e)
          m = e[D], e.hasOwnProperty(D) && m != null && !a.hasOwnProperty(D) && (D === "selected" ? l.selected = !1 : zl(
            l,
            t,
            D,
            null,
            a,
            m
          ));
        for (s in a)
          m = a[s], g = e[s], a.hasOwnProperty(s) && m !== g && (m != null || g != null) && (s === "selected" ? (m !== g && (yl = !0), l.selected = m && typeof m != "function" && typeof m != "symbol") : zl(
            l,
            t,
            s,
            m,
            a,
            g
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
        for (var X in e)
          m = e[X], e.hasOwnProperty(X) && m != null && !a.hasOwnProperty(X) && zl(l, t, X, null, a, m);
        for (v in a)
          if (m = a[v], g = e[v], a.hasOwnProperty(v) && m !== g && (m != null || g != null))
            switch (v) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (m != null)
                  throw Error(r(137, t));
                break;
              default:
                zl(
                  l,
                  t,
                  v,
                  m,
                  a,
                  g
                );
            }
        return;
      default:
        if (lc(t)) {
          for (var el in e)
            m = e[el], e.hasOwnProperty(el) && m !== void 0 && !a.hasOwnProperty(el) && Pf(
              l,
              t,
              el,
              void 0,
              a,
              m
            );
          for (S in a)
            m = a[S], g = e[S], !a.hasOwnProperty(S) || m === g || m === void 0 && g === void 0 || Pf(
              l,
              t,
              S,
              m,
              a,
              g
            );
          return;
        }
    }
    for (var h in e)
      m = e[h], e.hasOwnProperty(h) && m != null && !a.hasOwnProperty(h) && zl(l, t, h, null, a, m);
    for (N in a)
      m = a[N], g = e[N], !a.hasOwnProperty(N) || m === g || m == null && g == null || zl(l, t, N, m, a, g);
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
  function y0() {
    if (typeof performance.getEntriesByType == "function") {
      for (var l = 0, t = 0, e = performance.getEntriesByType("resource"), a = 0; a < e.length; a++) {
        var u = e[a], n = u.transferSize, i = u.initiatorType, f = u.duration;
        if (n && f && sm(i)) {
          for (i = 0, f = u.responseEnd, a += 1; a < e.length; a++) {
            var s = e[a], v = s.startTime;
            if (v > f) break;
            var S = s.transferSize, N = s.initiatorType;
            S && sm(N) && (s = s.responseEnd, i += S * (s < f ? 1 : (f - v) / (s - v)));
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
    ).createElement(l), e[Il] = a, e[rt] = t, at(e, l, t), Kl(e), e;
  }
  function es(l, t) {
    return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var as = null;
  function g0() {
    var l = window.event;
    return l && l.type === "popstate" ? l === as ? !1 : (as = l, !0) : (as = null, !1);
  }
  var us = typeof setTimeout == "function" ? setTimeout : void 0, S0 = typeof clearTimeout == "function" ? clearTimeout : void 0, mm = typeof Promise == "function" ? Promise : void 0, hm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : us, b0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof mm < "u" ? function(l) {
    return mm.resolve(null).then(l).catch(T0);
  } : us;
  function T0(l) {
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
  function N0(l) {
    return l.documentElement.clientHeight;
  }
  function _0(l) {
    this.addEventListener("load", l), this.addEventListener("error", l);
  }
  function z0(l, t, e, a, u, n, i, f, s) {
    var v = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var S = v.startViewTransition({
        update: function() {
          var m = v.defaultView, g = m.navigation && m.navigation.transition, D = v.fonts.status;
          a();
          var X = [];
          if (D === "loaded" && (N0(v), v.fonts.status === "loading" && X.push(v.fonts.ready)), D = X.length, l !== null)
            for (var el = l.suspenseyImages, h = 0, o = 0; o < el.length; o++) {
              var y = el[o];
              if (!y.complete) {
                var E = y.getBoundingClientRect();
                if (0 < E.bottom && 0 < E.right && E.top < m.innerHeight && E.left < m.innerWidth) {
                  if (h += Gm(y), h > Mi) {
                    X.length = D;
                    break;
                  }
                  y = new Promise(
                    _0.bind(y)
                  ), X.push(y);
                }
              }
            }
          if (0 < X.length)
            return m = Promise.race([
              Promise.all(X),
              new Promise(function(q) {
                return setTimeout(q, 500);
              })
            ]).then(u, u), (g ? Promise.allSettled([g.finished, m]) : m).then(n, n);
          if (u(), g)
            return g.finished.then(
              n,
              n
            );
          n();
        },
        types: e
      });
      v.__reactViewTransition = S;
      var N = [];
      return S.ready.then(
        function() {
          for (var m = v.documentElement.getAnimations({
            subtree: !0
          }), g = 0; g < m.length; g++) {
            var D = m[g], X = D.effect, el = X.pseudoElement;
            if (el != null && el.startsWith("::view-transition")) {
              N.push(D), D = X.getKeyframes();
              for (var h = el = void 0, o = !0, y = 0; y < D.length; y++) {
                var E = D[y], q = E.width;
                if (el === void 0) el = q;
                else if (el !== q) {
                  o = !1;
                  break;
                }
                if (q = E.height, h === void 0) h = q;
                else if (h !== q) {
                  o = !1;
                  break;
                }
                delete E.width, delete E.height, E.transform === "none" && delete E.transform;
              }
              o && el !== void 0 && h !== void 0 && (X.setKeyframes(D), o = getComputedStyle(
                X.target,
                X.pseudoElement
              ), o.width !== el || o.height !== h) && (o = D[0], o.width = el, o.height = h, o = D[D.length - 1], o.width = el, o.height = h, X.setKeyframes(D));
            }
          }
          i();
        },
        function(m) {
          v.__reactViewTransition === S && (v.__reactViewTransition = null);
          try {
            typeof m == "object" && m !== null && m.name === "InvalidStateError" && (m.message === "View transition was skipped because document visibility state is hidden." || m.message === "Skipping view transition because document visibility state has become hidden." || m.message === "Skipping view transition because viewport size changed." || m.message === "Transition was aborted because of invalid state") && (m = null), m !== null && s(m);
          } finally {
            a(), u(), i();
          }
        }
      ), S.finished.finally(function() {
        for (var m = 0; m < N.length; m++)
          N[m].cancel();
        v.__reactViewTransition === S && (v.__reactViewTransition = null), f();
      }), S;
    } catch {
      return a(), u(), i(), null;
    }
  }
  function Ta(l, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + l + "(" + t + ")";
  }
  Ta.prototype.animate = function(l, t) {
    return t = typeof t == "number" ? { duration: t } : w({}, t), t.pseudoElement = this._selector, this._scope.animate(l, t);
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
  function At(l) {
    this._fragmentFiber = l, this._observers = this._eventListeners = null;
  }
  At.prototype.addEventListener = function(l, t, e) {
    var a = null, u = null;
    if (!(e != null && typeof e != "boolean" && (a = e.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (Em(n, l, t, e) === -1) {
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
        }), b(
          this._fragmentFiber.child,
          !1,
          j0,
          l,
          f,
          a
        );
      }
      this._eventListeners = n;
    }
  };
  function j0(l, t, e, a) {
    return j(l).addEventListener(
      t,
      e,
      a
    ), !1;
  }
  At.prototype.removeEventListener = function(l, t, e) {
    var a = this._eventListeners;
    if (a !== null && (t = Em(
      a,
      l,
      t,
      e
    ), t !== -1)) {
      var u = a[t];
      e = u.attachedListener;
      var n = u.cleanup;
      u = nu(u.optionsOrUseCapture), b(
        this._fragmentFiber.child,
        !1,
        x0,
        l,
        e,
        u
      ), a.splice(t, 1), n !== null && n();
    }
  };
  function x0(l, t, e, a) {
    return j(l).removeEventListener(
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
  function Em(l, t, e, a) {
    if (l.length === 0) return -1;
    a = Tm(a);
    for (var u = 0; u < l.length; u++) {
      var n = l[u];
      if (n.type === t && n.listener === e && Tm(n.optionsOrUseCapture) === a)
        return u;
    }
    return -1;
  }
  At.prototype.dispatchEvent = function(l) {
    var t = R(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = j(t);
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
  }, At.prototype.focus = function(l) {
    b(
      this._fragmentFiber.child,
      !0,
      Nm,
      l,
      void 0,
      void 0
    );
  };
  function Nm(l, t) {
    return l.tag === 6 ? !1 : (l = j(l), B0(l, t));
  }
  At.prototype.focusLast = function(l) {
    var t = [];
    b(
      this._fragmentFiber.child,
      !0,
      is,
      t,
      void 0,
      void 0
    );
    for (var e = t.length - 1; 0 <= e && !Nm(t[e], l); e--) ;
  };
  function is(l, t) {
    return t.push(l), !1;
  }
  At.prototype.blur = function() {
    var l = R(
      this._fragmentFiber
    );
    l !== null && (l = j(l), l = Pu(l).activeElement, l !== null && b(
      this._fragmentFiber.child,
      !1,
      A0,
      l,
      void 0,
      void 0
    ));
  };
  function A0(l, t) {
    return l.tag === 6 ? !1 : (l = j(l), l === t || l.contains(t) ? (t.blur(), !0) : !1);
  }
  At.prototype.observeUsing = function(l) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(l), b(
      this._fragmentFiber.child,
      !1,
      O0,
      l,
      void 0,
      void 0
    );
  };
  function O0(l, t) {
    return l.tag === 6 || (l = j(l), t.observe(l)), !1;
  }
  At.prototype.unobserveUsing = function(l) {
    var t = this._observers;
    if (t !== null && t.has(l)) {
      t.delete(l), b(
        this._fragmentFiber.child,
        !1,
        C0,
        l,
        void 0,
        void 0
      );
      for (var e = t = 0; e < Vt.length; e++) {
        var a = Vt[e];
        a.fragmentInstance === this && a.observer === l ? l.unobserve(a.instance) : Vt[t++] = a;
      }
      Vt.length = t;
    }
  };
  function C0(l, t) {
    return l.tag === 6 || (l = j(l), t.unobserve(l)), !1;
  }
  var Vt = [], cs = !1;
  function D0(l, t, e) {
    Vt.push({
      fragmentInstance: l,
      observer: t,
      instance: e
    }), cs || (cs = !0, G0(function() {
      cs = !1;
      var a = Vt;
      Vt = [];
      for (var u = 0; u < a.length; u++) {
        var n = a[u];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  At.prototype.getClientRects = function() {
    var l = [];
    return b(
      this._fragmentFiber.child,
      !1,
      M0,
      l,
      void 0,
      void 0
    ), l;
  };
  function M0(l, t) {
    if (l.tag === 6) {
      l = l.stateNode;
      var e = l.ownerDocument.createRange();
      e.selectNodeContents(l), t.push.apply(t, e.getClientRects());
    } else
      l = j(l), t.push.apply(t, l.getClientRects());
    return !1;
  }
  At.prototype.getRootNode = function(l) {
    var t = R(
      this._fragmentFiber
    );
    return t === null ? this : j(t).getRootNode(l);
  }, At.prototype.compareDocumentPosition = function(l) {
    var t = R(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var e = [];
    b(
      this._fragmentFiber.child,
      !1,
      is,
      e,
      void 0,
      void 0
    );
    var a = j(t);
    if (e.length === 0) {
      if (e = a, k(this._fragmentFiber)) {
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
      return e === l ? u = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (e = al(t)[1], e === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (l = j(e).compareDocumentPosition(
        l
      ), u = l === 0 || l & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = j(e[0]), u = j(e[e.length - 1]);
    var n = k(this._fragmentFiber) ? t.parentElement : a;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var i = t.compareDocumentPosition(l), f = u.compareDocumentPosition(l), s = i & Node.DOCUMENT_POSITION_CONTAINED_BY || f & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return f = a && n && i & Node.DOCUMENT_POSITION_FOLLOWING && f & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === l || n && u === l || s || f ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === l || !n && u === l ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : i, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || U0(
      t,
      this._fragmentFiber,
      e[0],
      e[e.length - 1],
      l
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function U0(l, t, e, a, u) {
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
        for (n = t, t = R(t); n !== null; ) {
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
    return l & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!n) && !(t = n === e) && (t = ol(
      e,
      n,
      Z
    ), t === null ? t = !1 : (b(
      t,
      !0,
      Vl,
      n,
      e
    ), n = I, I = null, t = n !== null)), t) : l & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!n) && !(t = n === a) && (t = ol(
      a,
      n,
      Z
    ), t === null ? t = !1 : (b(
      t,
      !0,
      p,
      n,
      a
    ), n = I, jl = I = null, t = n !== null)), t) : !1;
  }
  function _m(l, t) {
    var e = l.ownerDocument.createRange();
    e.selectNodeContents(l), l = e.getBoundingClientRect(), window.scrollTo(
      window.scrollX + l.left,
      t ? window.scrollY + l.top : window.scrollY + l.bottom - window.innerHeight
    );
  }
  At.prototype.scrollIntoView = function(l) {
    if (typeof l == "object") throw Error(r(566));
    var t = [];
    b(
      this._fragmentFiber.child,
      !1,
      is,
      t,
      void 0,
      void 0
    );
    var e = l !== !1;
    if (t.length === 0) {
      var a = al(
        this._fragmentFiber
      );
      if (a = e ? a[1] || a[0] || R(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        l = j(a), _m(l, e);
        return;
      }
      if (a = j(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          e = "host" in a ? a.host : null, e !== null && e.scrollIntoView(l);
          return;
        }
        a.scrollIntoView(l);
      }
    }
    for (a = e ? t.length - 1 : 0; a !== (e ? -1 : t.length); ) {
      var u = t[a];
      u.tag === 6 ? (u = j(u), _m(u, e)) : j(u).scrollIntoView(l), a += e ? -1 : 1;
    }
  };
  function p0(l, t) {
    return l = j(l), zm(l, t), !1;
  }
  function zm(l, t) {
    l.reactFragments == null && (l.reactFragments = /* @__PURE__ */ new Set()), l.reactFragments.add(t);
  }
  function jm(l, t) {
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
      for (var i = 0, f = 0; f < Vt.length; f++) {
        var s = Vt[f];
        (s.fragmentInstance !== t || s.observer !== n || s.instance !== l) && (Vt[i++] = s);
      }
      Vt.length = i, n.observe(l);
    }), zm(l, t));
  }
  function R0(l, t) {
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
  function H0(l, t, e, a) {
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
      if (l = Ht(l.nextSibling), l === null) break;
    }
    return null;
  }
  function q0(l, t, e) {
    if (t === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !e || (l = Ht(l.nextSibling), l === null)) return null;
    return l;
  }
  function xm(l, t) {
    for (; l.nodeType !== 8; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = Ht(l.nextSibling), l === null)) return null;
    return l;
  }
  function ss(l) {
    return l.data === "$?" || l.data === "$~";
  }
  function os(l) {
    return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading";
  }
  function Y0(l, t) {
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
  function Ht(l) {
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
            return Ht(l.nextSibling);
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
  function B0(l, t) {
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
  function G0(l) {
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
  function Dm(l, t, e) {
    for (var a in e) {
      var u = e[a];
      e.hasOwnProperty(a) && u != null && zl(l, t, a, null, h0, u);
    }
    e.dangerouslySetInnerHTML != null && (l.textContent = ""), l.onclick === Kt && (l.onclick = null), bn(l);
  }
  function ds(l) {
    for (var t = l.attributes; t.length; )
      l.removeAttributeNode(t[0]);
    bn(l);
  }
  var qt = /* @__PURE__ */ new Map(), Mm = /* @__PURE__ */ new Set();
  function ln(l) {
    if (typeof l.getRootNode == "function") {
      var t = l.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  var be = F.d;
  F.d = {
    f: X0,
    r: Q0,
    D: Z0,
    C: V0,
    L: L0,
    m: w0,
    X: J0,
    S: K0,
    M: $0
  };
  function X0() {
    var l = be.f(), t = Ni();
    return l || t;
  }
  function Q0(l) {
    var t = za(l);
    t !== null && t.tag === 5 && t.type === "form" ? pr(t) : be.r(l);
  }
  var iu = typeof document > "u" ? null : document;
  function Um(l, t, e) {
    var a = iu;
    if (a && typeof t == "string" && t) {
      var u = Ot(t);
      u = 'link[rel="' + l + '"][href="' + u + '"]', typeof e == "string" && (u += '[crossorigin="' + e + '"]'), Mm.has(u) || (Mm.add(u), l = { rel: l, crossOrigin: e, href: t }, a.querySelector(u) === null && (t = a.createElement("link"), at(t, "link", l), Kl(t), a.head.appendChild(t)));
    }
  }
  function Z0(l) {
    be.D(l), Um("dns-prefetch", l, null);
  }
  function V0(l, t) {
    be.C(l, t), Um("preconnect", l, t);
  }
  function L0(l, t, e) {
    be.L(l, t, e);
    var a = iu;
    if (a && l && t) {
      var u = 'link[rel="preload"][as="' + Ot(t) + '"]';
      t === "image" && e && e.imageSrcSet ? (u += '[imagesrcset="' + Ot(
        e.imageSrcSet
      ) + '"]', typeof e.imageSizes == "string" && (u += '[imagesizes="' + Ot(
        e.imageSizes
      ) + '"]')) : u += '[href="' + Ot(l) + '"]';
      var n = u;
      switch (t) {
        case "style":
          n = cu(l);
          break;
        case "script":
          n = fu(l);
      }
      if (!(qt.has(n) || (l = w(
        {
          rel: "preload",
          href: t === "image" && e && e.imageSrcSet ? void 0 : l,
          as: t
        },
        e
      ), qt.set(n, l), a.querySelector(u) !== null || t === "style" && a.querySelector(tn(n)) || t === "script" && a.querySelector(en(n))))) {
        var i = a.createElement("link");
        at(i, "link", l), t === "style" && (i[Sn] = !0, i.onload = i.onerror = function() {
          Ls(i);
        }), Kl(i), a.head.appendChild(i);
      }
    }
  }
  function w0(l, t) {
    be.m(l, t);
    var e = iu;
    if (e && l) {
      var a = t && typeof t.as == "string" ? t.as : "script", u = 'link[rel="modulepreload"][as="' + Ot(a) + '"][href="' + Ot(l) + '"]', n = u;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = fu(l);
      }
      if (!qt.has(n) && (l = w({ rel: "modulepreload", href: l }, t), qt.set(n, l), e.querySelector(u) === null)) {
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
        a = e.createElement("link"), at(a, "link", l), Kl(a), e.head.appendChild(a);
      }
    }
  }
  function K0(l, t, e) {
    be.S(l, t, e);
    var a = iu;
    if (a && l) {
      var u = ja(a).hoistableStyles, n = cu(l);
      t = t || "default";
      var i = u.get(n);
      if (!i) {
        var f = { loading: 0, preload: null };
        if (i = a.querySelector(
          tn(n)
        ))
          f.loading = 5;
        else {
          l = w(
            { rel: "stylesheet", href: l, "data-precedence": t },
            e
          ), (e = qt.get(n)) && ms(l, e);
          var s = i = a.createElement("link");
          Kl(s), at(s, "link", l), s._p = new Promise(function(v, S) {
            s.onload = v, s.onerror = S;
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
  function J0(l, t) {
    be.X(l, t);
    var e = iu;
    if (e && l) {
      var a = ja(e).hoistableScripts, u = fu(l), n = a.get(u);
      n || (n = e.querySelector(en(u)), n || (l = w({ src: l, async: !0 }, t), (t = qt.get(u)) && hs(l, t), n = e.createElement("script"), Kl(n), at(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function $0(l, t) {
    be.M(l, t);
    var e = iu;
    if (e && l) {
      var a = ja(e).hoistableScripts, u = fu(l), n = a.get(u);
      n || (n = e.querySelector(en(u)), n || (l = w({ src: l, async: !0, type: "module" }, t), (t = qt.get(u)) && hs(l, t), n = e.createElement("script"), Kl(n), at(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function pm(l, t, e, a) {
    var u = (u = Ee.current) ? ln(u) : null;
    if (!u) throw Error(r(446));
    switch (l) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof e.precedence == "string" && typeof e.href == "string" ? (e = cu(e.href), t = ja(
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
          var n = ja(
            u
          ).hoistableStyles, i = n.get(l);
          if (i || (u = u.ownerDocument || u, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(l, i), (n = u.querySelector(
            tn(l)
          )) ? n._p || (i.instance = n, i.state.loading = 5) : (n = qt.get(l), n || (n = {
            rel: "preload",
            as: "style",
            href: e.href,
            crossOrigin: e.crossOrigin,
            integrity: e.integrity,
            media: e.media,
            hrefLang: e.hrefLang,
            referrerPolicy: e.referrerPolicy
          }, qt.set(l, n)), F0(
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
        return t = e.async, e = e.src, typeof e == "string" && t && typeof t != "function" && typeof t != "symbol" ? (e = fu(e), t = ja(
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
    return 'href="' + Ot(l) + '"';
  }
  function tn(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function Rm(l) {
    return w({}, l, {
      "data-precedence": l.precedence,
      precedence: null
    });
  }
  function F0(l, t, e, a) {
    if (t = l.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[Sn] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = l.createElement("link"), t[Sn] = !0, t.onload = t.onerror = Ls.bind(null, t), at(t, "link", e), Kl(t), l.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function fu(l) {
    return '[src="' + Ot(l) + '"]';
  }
  function en(l) {
    return "script[async]" + l;
  }
  function Hm(l, t, e) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = l.querySelector(
            'style[data-href~="' + Ot(e.href) + '"]'
          );
          if (a)
            return t.instance = a, Kl(a), a;
          var u = w({}, e, {
            "data-href": e.href,
            "data-precedence": e.precedence,
            href: null,
            precedence: null
          });
          return a = (l.ownerDocument || l).createElement(
            "style"
          ), Kl(a), at(a, "style", u), Ci(a, e.precedence, l), t.instance = a;
        case "stylesheet":
          u = cu(e.href);
          var n = l.querySelector(
            tn(u)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, Kl(n), n;
          a = Rm(e), (u = qt.get(u)) && ms(a, u), n = (l.ownerDocument || l).createElement("link"), Kl(n);
          var i = n;
          return i._p = new Promise(function(f, s) {
            i.onload = f, i.onerror = s;
          }), at(n, "link", a), t.state.loading |= 4, Ci(n, e.precedence, l), t.instance = n;
        case "script":
          return n = fu(e.src), (u = l.querySelector(
            en(n)
          )) ? (t.instance = u, Kl(u), u) : (a = e, (u = qt.get(n)) && (a = w({}, e), hs(a, u)), l = l.ownerDocument || l, u = l.createElement("script"), Kl(u), at(u, "link", a), l.head.appendChild(u), t.instance = u);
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
  var Di = null;
  function qm(l, t, e) {
    if (Di === null) {
      var a = /* @__PURE__ */ new Map(), u = Di = /* @__PURE__ */ new Map();
      u.set(e, a);
    } else
      u = Di, a = u.get(e), a || (a = /* @__PURE__ */ new Map(), u.set(e, a));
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
  function W0(l, t, e) {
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
    typeof t.decode == "function" && (l.imgCount++, t.complete || (l.imgBytes += Gm(t), l.suspenseyImages.push(t)), l = P0.bind(l), t.decode().then(l, l));
  }
  function k0(l, t, e, a) {
    if (e.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (e.state.loading & 4) === 0) {
      if (e.instance === null) {
        var u = cu(a.href), n = t.querySelector(
          tn(u)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = an.bind(l), t.then(l, l)), e.state.loading |= 4, e.instance = n, Kl(n);
          return;
        }
        n = t.ownerDocument || t, a = Rm(a), (u = qt.get(u)) && ms(a, u), n = n.createElement("link"), Kl(n);
        var i = n;
        i._p = new Promise(function(f, s) {
          i.onload = f, i.onerror = s;
        }), at(n, "link", a), e.instance = n;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(e, t), (t = e.state.preload) && (e.state.loading & 3) === 0 && (l.count++, e = an.bind(l), t.addEventListener("load", e), t.addEventListener("error", e));
    }
  }
  var Mi = 0;
  function I0(l, t) {
    return l.stylesheets && l.count === 0 && pi(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(e) {
      var a = setTimeout(function() {
        if (l.stylesheets && pi(l, l.stylesheets), l.unsuspend) {
          var n = l.unsuspend;
          l.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < l.imgBytes && Mi === 0 && (Mi = 62500 * y0());
      var u = setTimeout(
        function() {
          if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && pi(l, l.stylesheets), l.unsuspend)) {
            var n = l.unsuspend;
            l.unsuspend = null, n();
          }
        },
        (l.imgBytes > Mi ? 50 : 800) + t
      );
      return l.unsuspend = e, function() {
        l.unsuspend = null, clearTimeout(a), clearTimeout(u);
      };
    } : null;
  }
  function Qm(l) {
    if (l.count === 0 && (l.imgCount === 0 || !l.waitingForImages)) {
      if (l.stylesheets) pi(l, l.stylesheets);
      else if (l.unsuspend) {
        var t = l.unsuspend;
        l.unsuspend = null, t();
      }
    }
  }
  function an() {
    this.count--, Qm(this);
  }
  function P0() {
    this.imgCount--, Qm(this);
  }
  var Ui = null;
  function pi(l, t) {
    l.stylesheets = null, l.unsuspend !== null && (l.count++, Ui = /* @__PURE__ */ new Map(), t.forEach(ly, l), Ui = null, an.call(l));
  }
  function ly(l, t) {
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
    $$typeof: Bl,
    Provider: null,
    Consumer: null,
    _currentValue: ue,
    _currentValue2: ue,
    _threadCount: 0
  };
  function ty(l, t, e, a, u, n, i, f, s) {
    this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = $i(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = $i(0), this.hiddenUpdates = $i(null), this.identifierPrefix = a, this.onUncaughtError = u, this.onCaughtError = n, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = s, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Zm(l, t, e, a, u, n, i, f, s, v, S, N) {
    return l = new ty(
      l,
      t,
      e,
      i,
      s,
      v,
      S,
      N,
      f
    ), t = 1, n === !0 && (t |= 24), n = dt(3, null, null, t), l.current = n, n.stateNode = l, t = Cc(), t.refCount++, l.pooledCache = t, t.refCount++, n.memoizedState = {
      element: a,
      isDehydrated: e,
      cache: t
    }, pc(n), l;
  }
  function Vm(l) {
    return l ? (l = Ha, l) : Ha;
  }
  function Lm(l, t, e, a, u, n) {
    u = Vm(u), a.context === null ? a.context = u : a.pendingContext = u, a = Ue(t), a.payload = { element: e }, n = n === void 0 ? null : n, n !== null && (a.callback = n), e = pe(l, a, t), e !== null && (yt(e, l, t), Ru(e, l, t));
  }
  function wm(l, t) {
    if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
      var e = l.retryLane;
      l.retryLane = e !== 0 && e < t ? e : t;
    }
  }
  function ys(l, t) {
    wm(l, t), (l = l.alternate) && wm(l, t);
  }
  function Km(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = aa(l, 67108864);
      t !== null && yt(t, l, 67108864), ys(l, 67108864);
    }
  }
  function Jm(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = xt();
      t = Fi(t);
      var e = aa(l, t);
      e !== null && yt(e, l, t), ys(l, t);
    }
  }
  var ou = !0;
  function ey(l, t, e, a) {
    var u = Q.T;
    Q.T = null;
    var n = F.p;
    try {
      F.p = 2, gs(l, t, e, a);
    } finally {
      F.p = n, Q.T = u;
    }
  }
  function ay(l, t, e, a) {
    var u = Q.T;
    Q.T = null;
    var n = F.p;
    try {
      F.p = 8, gs(l, t, e, a);
    } finally {
      F.p = n, Q.T = u;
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
      else if (ny(
        u,
        l,
        t,
        e,
        a
      ))
        a.stopPropagation();
      else if (Fm(l, a), t & 4 && -1 < uy.indexOf(l)) {
        for (; u !== null; ) {
          var n = za(u);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var i = Ie(n.pendingLanes);
                  if (i !== 0) {
                    var f = n;
                    for (f.pendingLanes |= 2, f.entangledLanes |= 2; i; ) {
                      var s = 1 << 31 - bt(i);
                      f.entanglements[1] |= s, i &= ~s;
                    }
                    ee(n), (Sl & 6) === 0 && (bi = gt() + 500, Wu(0));
                  }
                }
                break;
              case 31:
              case 13:
                f = aa(n, 2), f !== null && yt(f, n, 2), Ni(), ys(n, 2);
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
      var t = H(l);
      if (t === null) l = null;
      else {
        var e = t.tag;
        if (e === 13) {
          if (l = A(t), l !== null) return l;
          l = null;
        } else if (e === 31) {
          if (l = M(t), l !== null) return l;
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
        switch (yh()) {
          case Us:
            return 2;
          case ps:
            return 8;
          case mn:
          case gh:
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
  var Ts = !1, we = null, Ke = null, Je = null, un = /* @__PURE__ */ new Map(), nn = /* @__PURE__ */ new Map(), $e = [], uy = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Fm(l, t) {
    switch (l) {
      case "focusin":
      case "focusout":
        we = null;
        break;
      case "dragenter":
      case "dragleave":
        Ke = null;
        break;
      case "mouseover":
      case "mouseout":
        Je = null;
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
    }, t !== null && (t = za(t), t !== null && Km(t)), l) : (l.eventSystemFlags |= a, t = l.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), l);
  }
  function ny(l, t, e, a, u) {
    switch (t) {
      case "focusin":
        return we = cn(
          we,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "dragenter":
        return Ke = cn(
          Ke,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "mouseover":
        return Je = cn(
          Je,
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
      var e = H(t);
      if (e !== null) {
        if (t = e.tag, t === 13) {
          if (t = A(e), t !== null) {
            l.blockedOn = t, Qs(l.priority, function() {
              Jm(e);
            });
            return;
          }
        } else if (t === 31) {
          if (t = M(e), t !== null) {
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
        return t = za(e), t !== null && Km(t), l.blockedOn = e, !1;
      t.shift();
    }
    return !0;
  }
  function km(l, t, e) {
    Hi(l) && e.delete(t);
  }
  function iy() {
    Ts = !1, we !== null && Hi(we) && (we = null), Ke !== null && Hi(Ke) && (Ke = null), Je !== null && Hi(Je) && (Je = null), un.forEach(km), nn.forEach(km);
  }
  function qi(l, t) {
    l.blockedOn === t && (l.blockedOn = null, Ts || (Ts = !0, T.unstable_scheduleCallback(
      T.unstable_NormalPriority,
      iy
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
          var n = za(e);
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
    we !== null && qi(we, l), Ke !== null && qi(Ke, l), Je !== null && qi(Je, l), un.forEach(t), nn.forEach(t);
    for (var e = 0; e < $e.length; e++) {
      var a = $e[e];
      a.blockedOn === l && (a.blockedOn = null);
    }
    for (; 0 < $e.length && (e = $e[0], e.blockedOn === null); )
      Wm(e), e.blockedOn === null && $e.shift();
    if (e = (l.ownerDocument || l).$$reactFormReplay, e != null)
      for (a = 0; a < e.length; a += 3) {
        var u = e[a], n = e[a + 1], i = u[rt] || null;
        if (typeof n == "function")
          i || Im(e);
        else if (i) {
          var f = null;
          if (n && n.hasAttribute("formAction")) {
            if (u = n, i = n[rt] || null)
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
  function Es(l) {
    this._internalRoot = l;
  }
  Bi.prototype.render = Es.prototype.render = function(l) {
    var t = this._internalRoot;
    if (t === null) throw Error(r(409));
    var e = t.current, a = xt();
    Lm(e, a, l, t, null, null);
  }, Bi.prototype.unmount = Es.prototype.unmount = function() {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var t = l.containerInfo;
      Lm(l.current, 2, null, l, null, null), Ni(), t[_a] = null;
    }
  };
  function Bi(l) {
    this._internalRoot = l;
  }
  Bi.prototype.unstable_scheduleHydration = function(l) {
    if (l) {
      var t = Xs();
      l = { blockedOn: null, target: l, priority: t };
      for (var e = 0; e < $e.length && t !== 0 && t < $e[e].priority; e++) ;
      $e.splice(e, 0, l), e === 0 && Wm(l);
    }
  };
  var lh = C.version;
  if (lh !== "19.3.1")
    throw Error(
      r(
        527,
        lh,
        "19.3.1"
      )
    );
  F.findDOMNode = function(l) {
    var t = l._reactInternals;
    if (t === void 0)
      throw typeof l.render == "function" ? Error(r(188)) : (l = Object.keys(l).join(","), Error(r(268, l)));
    return l = P(t), l = l !== null ? _(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var cy = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: Q,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Gi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Gi.isDisabled && Gi.supportsFiber)
      try {
        hu = Gi.inject(
          cy
        ), St = Gi;
      } catch {
      }
  }
  return sn.createRoot = function(l, t) {
    if (!B(l)) throw Error(r(299));
    var e = !1, a = "", u = Vr, n = Lr, i = wr;
    return t != null && (t.unstable_strictMode === !0 && (e = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = Zm(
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
    ), l[_a] = t.current, kf(l), new Es(t);
  }, sn.hydrateRoot = function(l, t, e) {
    if (!B(l)) throw Error(r(299));
    var a = !1, u = "", n = Vr, i = Lr, f = wr, s = null;
    return e != null && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (u = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (f = e.onRecoverableError), e.formState !== void 0 && (s = e.formState)), t = Zm(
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
    ), t.context = Vm(null), e = t.current, a = xt(), a = Fi(a), u = Ue(a), u.callback = null, pe(e, u, a), e = a, t.current.lanes = e, yu(t, e), ee(t), l[_a] = t.current, kf(l), new Bi(t);
  }, sn.version = "19.3.1", sn;
}
var oh;
function gy() {
  if (oh) return zs.exports;
  oh = 1;
  function T() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(T);
      } catch (C) {
        console.error(C);
      }
  }
  return T(), zs.exports = yy(), zs.exports;
}
var Sy = gy();
const Ml = async (T, C = {}) => {
  const x = new Headers(C.headers || {});
  x.set("Accept", "application/json"), C.body && !(C.body instanceof FormData) && x.set("Content-Type", "application/json"), ["GET", "HEAD"].includes((C.method || "GET").toUpperCase()) || x.set("X-CSRFToken", by("csrftoken"));
  const r = await fetch(`/api${T}`, {
    credentials: "same-origin",
    ...C,
    headers: x
  }), B = r.status === 204 ? null : await r.json().catch(() => null);
  if (!r.ok) {
    const H = (A) => typeof A == "string" ? A : Array.isArray(A) ? A.map(H).join("; ") : A && typeof A == "object" ? Object.entries(A).map(([M, Y]) => `${M}: ${H(Y)}`).join("; ") : "Request failed.";
    throw new Error(H(B?.detail || B));
  }
  return B;
};
function by(T) {
  return document.cookie.split("; ").find((C) => C.startsWith(`${T}=`))?.split("=").slice(1).join("=");
}
function Ty() {
  const [T, C] = G.useState(null), [x, r] = G.useState(!0);
  return G.useEffect(() => {
    Ml("/me/").then(C).catch(() => C(null)).finally(() => r(!1));
  }, []), x ? /* @__PURE__ */ c.jsx("main", { className: "centered", children: "Loading your workspace…" }) : T ? /* @__PURE__ */ c.jsx(Ny, { user: T, onLogout: () => C(null) }) : /* @__PURE__ */ c.jsx(Ey, { onLogin: C });
}
function Ey({ onLogin: T }) {
  const [C, x] = G.useState(""), [r, B] = G.useState(""), [H, A] = G.useState(""), [M, Y] = G.useState(!1);
  async function P(_) {
    _.preventDefault(), A(""), Y(!0);
    try {
      await Ml("/auth/csrf/");
      const b = await Ml("/auth/login/", {
        method: "POST",
        body: JSON.stringify({ username: C, password: r })
      });
      T(b);
    } catch (b) {
      A(b.message);
    } finally {
      Y(!1);
    }
  }
  return /* @__PURE__ */ c.jsx("main", { className: "login-shell", children: /* @__PURE__ */ c.jsxs("form", { className: "login-card", onSubmit: P, children: [
    /* @__PURE__ */ c.jsx("div", { className: "brand-mark", children: "FT" }),
    /* @__PURE__ */ c.jsx("p", { className: "eyebrow", children: "FACTORY OPERATIONS" }),
    /* @__PURE__ */ c.jsx("h1", { children: "Welcome back" }),
    /* @__PURE__ */ c.jsx("p", { className: "muted", children: "Sign in to view your zone and track assets." }),
    H && /* @__PURE__ */ c.jsx("div", { className: "notice error", role: "alert", children: H }),
    /* @__PURE__ */ c.jsxs("label", { children: [
      "Username",
      /* @__PURE__ */ c.jsx("input", { autoComplete: "username", required: !0, value: C, onChange: (_) => x(_.target.value) })
    ] }),
    /* @__PURE__ */ c.jsxs("label", { children: [
      "Password",
      /* @__PURE__ */ c.jsx("input", { autoComplete: "current-password", required: !0, type: "password", value: r, onChange: (_) => B(_.target.value) })
    ] }),
    /* @__PURE__ */ c.jsx("button", { className: "primary full-width", disabled: M, children: M ? "Signing in…" : "Sign in" })
  ] }) });
}
function Ny({ user: T, onLogout: C }) {
  const [x, r] = G.useState("overview"), [B, H] = G.useState(null), [A, M] = G.useState({ zones: [], readers: [], alerts: [], reports: [] }), [Y, P] = G.useState("connecting"), [_, b] = G.useState(""), [R, k] = G.useState(0), al = T.role === "SUPER_ADMIN" || T.role === "PLANT_ADMIN", ml = al, j = T.role === "SUPER_ADMIN", I = T.role === "ZONE_MANAGER", jl = al || I, Vl = T.role === "OPERATOR", p = jl || Vl || I, Z = G.useCallback(async () => {
    try {
      const [ll, El, pl, Wl] = await Promise.all([
        Ml("/zones/summary/"),
        Ml("/readers/"),
        Ml("/assets/?unseen_alert=true&page_size=100"),
        Ml("/reports/")
      ]);
      M({
        zones: ll,
        readers: El.results || El,
        alerts: pl.results || pl,
        reports: Wl.results || Wl
      }), b("");
    } catch (ll) {
      b(ll.message);
    }
  }, []);
  G.useEffect(() => {
    Z();
  }, [Z, R]), G.useEffect(() => {
    if (!T) {
      P("offline");
      return;
    }
    let ll, El, pl = !1;
    const Wl = () => {
      if (pl) return;
      const it = window.location.protocol === "https:" ? "wss:" : "ws:";
      ll = new WebSocket(`${it}//${window.location.host}/ws/dashboard/`), ll.onopen = () => P("live"), ll.onmessage = () => Z(), ll.onerror = () => ll.close(), ll.onclose = () => {
        P("reconnecting"), pl || (El = window.setTimeout(Wl, 2e3));
      };
    };
    return Wl(), () => {
      pl = !0, window.clearTimeout(El), ll?.close();
    };
  }, [Z, T]);
  async function ol() {
    try {
      await Ml("/auth/logout/", { method: "POST" }), C();
    } catch (ll) {
      b(ll.message);
    }
  }
  function w() {
    k((ll) => ll + 1), H(null);
  }
  async function nl(ll) {
    b("");
    try {
      await Ml(`/assets/${ll.id}/acknowledge-alert/`, { method: "POST" }), w();
    } catch (El) {
      b(El.message);
    }
  }
  function Ll(ll) {
    return al ? !0 : (Vl || I) && ll.last_zone && A.zones.some((El) => El.id === ll.last_zone.id);
  }
  return /* @__PURE__ */ c.jsxs("div", { className: "app-shell", children: [
    /* @__PURE__ */ c.jsxs("aside", { className: "sidebar", children: [
      /* @__PURE__ */ c.jsxs("a", { className: "brand", href: "/dashboard/", onClick: (ll) => {
        ll.preventDefault(), r("overview");
      }, children: [
        /* @__PURE__ */ c.jsx("span", { className: "brand-mark small", children: "FT" }),
        /* @__PURE__ */ c.jsx("span", { children: "Factory tracker" })
      ] }),
      /* @__PURE__ */ c.jsx("div", { className: "sidebar-label", children: "WORKSPACE" }),
      /* @__PURE__ */ c.jsxs("nav", { "aria-label": "Main navigation", children: [
        /* @__PURE__ */ c.jsx(We, { active: x === "overview", onClick: () => {
          H(null), r("overview");
        }, children: "Overview" }),
        /* @__PURE__ */ c.jsx(We, { active: x === "assets", onClick: () => {
          H(null), r("assets");
        }, children: "Assets" }),
        /* @__PURE__ */ c.jsx(We, { active: x === "readers", onClick: () => {
          H(null), r("readers");
        }, children: "Readers" }),
        /* @__PURE__ */ c.jsxs(We, { active: x === "alerts", onClick: () => {
          H(null), r("alerts");
        }, children: [
          "Alerts ",
          /* @__PURE__ */ c.jsx("span", { className: "nav-count", children: A.alerts.length })
        ] }),
        /* @__PURE__ */ c.jsx(We, { active: x === "reports", onClick: () => {
          H(null), r("reports");
        }, children: "Reports" }),
        ml && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          /* @__PURE__ */ c.jsx(We, { active: x === "users", onClick: () => {
            H(null), r("users");
          }, children: "Users" }),
          j && /* @__PURE__ */ c.jsx(We, { active: x === "roles", onClick: () => {
            H(null), r("roles");
          }, children: "Roles" }),
          /* @__PURE__ */ c.jsx(We, { active: x === "audit", onClick: () => {
            H(null), r("audit");
          }, children: "Audit log" })
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "sidebar-footer", children: [
        /* @__PURE__ */ c.jsx("span", { className: `connection-dot ${Y}` }),
        /* @__PURE__ */ c.jsx("span", { children: Y === "live" ? "Live updates" : "Reconnecting…" })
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
          /* @__PURE__ */ c.jsx("button", { className: "quiet-button", onClick: ol, children: "Sign out" })
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("main", { className: "content", children: [
        _ && /* @__PURE__ */ c.jsx("div", { className: "notice error", role: "alert", children: _ }),
        x === "overview" && /* @__PURE__ */ c.jsx(_y, { snapshot: A, onOpenAssets: () => r("assets"), onSelectAsset: (ll) => {
          r("assets"), H(ll);
        }, canAcknowledge: Ll, onAcknowledge: nl }),
        x === "assets" && B ? /* @__PURE__ */ c.jsx(Dy, { asset: B, zones: A.zones, canOperate: p, canAcknowledge: Ll, onBack: () => H(null), onChanged: w }) : x === "assets" && /* @__PURE__ */ c.jsx(Ay, { user: T, canEdit: jl, isAdmin: al, zones: A.zones, onSelect: H, onChanged: w }),
        x === "readers" && /* @__PURE__ */ c.jsx(zy, { readers: A.readers }),
        x === "alerts" && /* @__PURE__ */ c.jsx(xy, { alerts: A.alerts, canAcknowledge: Ll, onAcknowledge: nl, onSelect: (ll) => {
          r("assets"), H(ll);
        } }),
        x === "reports" && /* @__PURE__ */ c.jsx(Hy, { reports: A.reports, canDownload: !Vl, canGenerateReports: T.role === "SUPER_ADMIN", onChanged: w }),
        x === "users" && ml && /* @__PURE__ */ c.jsx(My, { user: T, zones: A.zones, onChanged: w }),
        x === "roles" && j && /* @__PURE__ */ c.jsx(py, { onChanged: w }),
        x === "audit" && ml && /* @__PURE__ */ c.jsx(Ry, {})
      ] })
    ] })
  ] });
}
function We({ active: T, onClick: C, children: x }) {
  return /* @__PURE__ */ c.jsx("button", { className: `nav-button${T ? " active" : ""}`, onClick: C, children: x });
}
function Te({ eyebrow: T, title: C, description: x, action: r }) {
  return /* @__PURE__ */ c.jsxs("div", { className: "page-heading", children: [
    /* @__PURE__ */ c.jsxs("div", { children: [
      /* @__PURE__ */ c.jsx("p", { className: "eyebrow", children: T }),
      /* @__PURE__ */ c.jsx("h1", { children: C }),
      /* @__PURE__ */ c.jsx("p", { className: "muted", children: x })
    ] }),
    r
  ] });
}
function _y({ snapshot: T, onOpenAssets: C, onSelectAsset: x, canAcknowledge: r, onAcknowledge: B }) {
  const H = T.zones.reduce((M, Y) => M + Y.asset_count, 0), A = T.readers.filter((M) => M.status !== "online").length;
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(Te, { eyebrow: "FACTORY OVERVIEW", title: "Zone board", description: "A live view of assets, readers, and alerts across your assigned zones." }),
    /* @__PURE__ */ c.jsxs("div", { className: "stat-grid", children: [
      /* @__PURE__ */ c.jsx(Os, { label: "Active assets", value: H, detail: "Across visible zones" }),
      /* @__PURE__ */ c.jsx(Os, { label: "Readers online", value: `${T.readers.length - A}/${T.readers.length}`, detail: "Heartbeat status" }),
      /* @__PURE__ */ c.jsx(Os, { label: "Needs attention", value: T.alerts.length, detail: "Assets past the unseen window", warn: T.alerts.length > 0 })
    ] }),
    /* @__PURE__ */ c.jsxs("section", { className: "section-block", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "section-heading", children: [
        /* @__PURE__ */ c.jsxs("div", { children: [
          /* @__PURE__ */ c.jsx("h2", { children: "Zones" }),
          /* @__PURE__ */ c.jsx("p", { className: "muted", children: "Select an asset to see its movement history." })
        ] }),
        /* @__PURE__ */ c.jsx("button", { className: "text-button", onClick: C, children: "All assets →" })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "zone-grid", children: [
        T.zones.map((M) => /* @__PURE__ */ c.jsxs("article", { className: "zone-card", children: [
          /* @__PURE__ */ c.jsxs("div", { className: "zone-card-heading", children: [
            /* @__PURE__ */ c.jsxs("div", { children: [
              /* @__PURE__ */ c.jsx("span", { className: "zone-code", children: M.code }),
              /* @__PURE__ */ c.jsx("h3", { children: M.name })
            ] }),
            /* @__PURE__ */ c.jsx("span", { className: "zone-total", children: M.asset_count })
          ] }),
          /* @__PURE__ */ c.jsxs("p", { className: "muted small-text", children: [
            M.readers_online,
            "/",
            M.reader_count,
            " readers online"
          ] }),
          /* @__PURE__ */ c.jsxs("div", { className: "zone-assets", children: [
            M.assets.length ? M.assets.map((Y) => /* @__PURE__ */ c.jsxs("button", { className: "asset-chip", onClick: () => x(Y), children: [
              Y.name,
              /* @__PURE__ */ c.jsx("span", { children: Y.tag_id })
            ] }, Y.id)) : /* @__PURE__ */ c.jsx("span", { className: "muted small-text", children: "No active assets in this zone." }),
            M.asset_count > M.assets.length && /* @__PURE__ */ c.jsxs("span", { className: "muted small-text", children: [
              "+",
              M.asset_count - M.assets.length,
              " more"
            ] })
          ] })
        ] }, M.id)),
        !T.zones.length && /* @__PURE__ */ c.jsx("div", { className: "empty-state", children: "No zones are assigned to your account." })
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "overview-lower", children: [
      /* @__PURE__ */ c.jsxs("section", { className: "panel", children: [
        /* @__PURE__ */ c.jsx("div", { className: "section-heading", children: /* @__PURE__ */ c.jsxs("div", { children: [
          /* @__PURE__ */ c.jsx("h2", { children: "Reader status" }),
          /* @__PURE__ */ c.jsx("p", { className: "muted", children: "Current heartbeat state" })
        ] }) }),
        /* @__PURE__ */ c.jsx(rh, { readers: T.readers.slice(0, 5) })
      ] }),
      /* @__PURE__ */ c.jsxs("section", { className: "panel", children: [
        /* @__PURE__ */ c.jsx("div", { className: "section-heading", children: /* @__PURE__ */ c.jsxs("div", { children: [
          /* @__PURE__ */ c.jsx("h2", { children: "Unseen alerts" }),
          /* @__PURE__ */ c.jsx("p", { className: "muted", children: "Assets requiring a check" })
        ] }) }),
        /* @__PURE__ */ c.jsx(dh, { alerts: T.alerts.slice(0, 5), canAcknowledge: r, onAcknowledge: B, onSelect: x })
      ] })
    ] })
  ] });
}
function Os({ label: T, value: C, detail: x, warn: r }) {
  return /* @__PURE__ */ c.jsxs("article", { className: `stat-card${r ? " warning" : ""}`, children: [
    /* @__PURE__ */ c.jsx("span", { children: T }),
    /* @__PURE__ */ c.jsx("strong", { children: C }),
    /* @__PURE__ */ c.jsx("small", { children: x })
  ] });
}
function zy({ readers: T }) {
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(Te, { eyebrow: "EQUIPMENT", title: "Readers", description: "Reader connectivity and last reported heartbeat." }),
    /* @__PURE__ */ c.jsx("section", { className: "panel", children: /* @__PURE__ */ c.jsx(rh, { readers: T }) })
  ] });
}
function rh({ readers: T }) {
  return T.length ? /* @__PURE__ */ c.jsx("div", { className: "table-scroll", children: /* @__PURE__ */ c.jsxs("table", { children: [
    /* @__PURE__ */ c.jsx("thead", { children: /* @__PURE__ */ c.jsxs("tr", { children: [
      /* @__PURE__ */ c.jsx("th", { children: "Reader" }),
      /* @__PURE__ */ c.jsx("th", { children: "Zone" }),
      /* @__PURE__ */ c.jsx("th", { children: "Status" }),
      /* @__PURE__ */ c.jsx("th", { children: "Last heartbeat" })
    ] }) }),
    /* @__PURE__ */ c.jsx("tbody", { children: T.map((C) => /* @__PURE__ */ c.jsxs("tr", { children: [
      /* @__PURE__ */ c.jsxs("td", { "data-label": "Reader", children: [
        /* @__PURE__ */ c.jsx("strong", { children: C.name || C.reader_id }),
        /* @__PURE__ */ c.jsx("small", { children: C.reader_id })
      ] }),
      /* @__PURE__ */ c.jsx("td", { "data-label": "Zone", children: C.zone.code }),
      /* @__PURE__ */ c.jsx("td", { "data-label": "Status", children: /* @__PURE__ */ c.jsx(jy, { status: C.status }) }),
      /* @__PURE__ */ c.jsx("td", { "data-label": "Last heartbeat", children: C.last_heartbeat ? du(C.last_heartbeat) : "Never" })
    ] }, C.id)) })
  ] }) }) : /* @__PURE__ */ c.jsx("div", { className: "empty-state", children: "No readers found in your zone scope." });
}
function jy({ status: T }) {
  return /* @__PURE__ */ c.jsxs("span", { className: `status-pill ${T === "online" ? "online" : "offline"}`, children: [
    /* @__PURE__ */ c.jsx("i", {}),
    T
  ] });
}
function xy({ alerts: T, canAcknowledge: C, onAcknowledge: x, onSelect: r }) {
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(Te, { eyebrow: "ATTENTION", title: "Unseen assets", description: "Active assets that have not been scanned within the configured threshold." }),
    /* @__PURE__ */ c.jsx("section", { className: "panel", children: /* @__PURE__ */ c.jsx(dh, { alerts: T, canAcknowledge: C, onAcknowledge: x, onSelect: r }) })
  ] });
}
function dh({ alerts: T, canAcknowledge: C, onAcknowledge: x, onSelect: r }) {
  return T.length ? /* @__PURE__ */ c.jsx("div", { className: "alert-list", children: T.map((B) => /* @__PURE__ */ c.jsxs("div", { className: "alert-item", children: [
    /* @__PURE__ */ c.jsxs("button", { className: "alert-row", onClick: () => r(B), children: [
      /* @__PURE__ */ c.jsx("span", { className: "alert-icon", children: "!" }),
      /* @__PURE__ */ c.jsxs("span", { className: "alert-description", children: [
        /* @__PURE__ */ c.jsx("strong", { children: B.name }),
        /* @__PURE__ */ c.jsxs("small", { children: [
          B.tag_id,
          " · ",
          B.last_zone?.name || "No zone",
          " · Last seen ",
          B.last_seen_at ? du(B.last_seen_at) : "never"
        ] })
      ] }),
      /* @__PURE__ */ c.jsx("span", { className: "alert-arrow", children: "→" })
    ] }),
    C(B) && /* @__PURE__ */ c.jsx("button", { className: "text-button alert-ack", onClick: () => x(B), children: "Acknowledge" })
  ] }, B.id)) }) : /* @__PURE__ */ c.jsx("div", { className: "empty-state", children: "All active assets are within the unseen window." });
}
function Ay({ user: T, canEdit: C, isAdmin: x, zones: r, onSelect: B, onChanged: H }) {
  const [A, M] = G.useState([]), [Y, P] = G.useState(0), [_, b] = G.useState(""), [R, k] = G.useState(""), [al, ml] = G.useState(""), [j, I] = G.useState(""), [jl, Vl] = G.useState(!1), [p, Z] = G.useState(1), [ol, w] = G.useState(null), [nl, Ll] = G.useState(""), [ll, El] = G.useState(""), [pl, Wl] = G.useState(!1);
  G.useEffect(() => {
    const O = window.setTimeout(() => {
      k(_.trim()), Z(1);
    }, 250);
    return () => window.clearTimeout(O);
  }, [_]);
  const it = G.useCallback(async () => {
    const O = new URLSearchParams({ page: String(p) });
    R && O.set("search", R), al && O.set("zone", al), j && O.set("category", j), x && jl && O.set("include_inactive", "true");
    try {
      const V = await Ml(`/assets/?${O}`);
      M(V.results), P(V.count), El("");
    } catch (V) {
      El(V.message);
    }
  }, [p, R, al, j, x, jl]);
  G.useEffect(() => {
    it();
  }, [it]);
  async function Bl(O) {
    if (window.confirm(`Deactivate ${O.name}? It will no longer appear in active tracking.`)) {
      El(""), Ll("");
      try {
        await Ml(`/assets/${O.id}/deactivate/`, { method: "POST" }), Ll(`${O.name} was deactivated.`), await it(), H();
      } catch (V) {
        El(V.message);
      }
    }
  }
  async function U(O) {
    const V = O.target.files?.[0];
    if (O.target.value = "", !V) return;
    const bl = new FormData();
    bl.append("file", V), Wl(!0), El(""), Ll("");
    try {
      const rl = await Ml("/assets/import/", { method: "POST", body: bl });
      Ll(`Imported ${rl.created} assets.`), H(), await it();
    } catch (rl) {
      El(rl.message);
    } finally {
      Wl(!1);
    }
  }
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(
      Te,
      {
        eyebrow: "INVENTORY",
        title: "Assets",
        description: "Search and filter tracked assets, then open an item to view its movement timeline.",
        action: C && /* @__PURE__ */ c.jsxs("div", { className: "heading-actions", children: [
          x && /* @__PURE__ */ c.jsxs("label", { className: "button secondary upload-button", children: [
            pl ? "Importing…" : "Import CSV",
            /* @__PURE__ */ c.jsx("input", { type: "file", accept: ".csv,text/csv", onChange: U, disabled: pl })
          ] }),
          /* @__PURE__ */ c.jsx("button", { className: "primary", onClick: () => w({}), children: "Add asset" })
        ] })
      }
    ),
    ll && /* @__PURE__ */ c.jsx("div", { className: "notice error", role: "alert", children: ll }),
    nl && /* @__PURE__ */ c.jsx("div", { className: "notice success", role: "status", children: nl }),
    /* @__PURE__ */ c.jsxs("section", { className: "panel", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "filters", children: [
        /* @__PURE__ */ c.jsxs("label", { className: "search-field", children: [
          /* @__PURE__ */ c.jsx("span", { className: "sr-only", children: "Search assets" }),
          /* @__PURE__ */ c.jsx("input", { placeholder: "Search name, tag, or assignee…", value: _, onChange: (O) => b(O.target.value) })
        ] }),
        /* @__PURE__ */ c.jsxs("select", { "aria-label": "Filter by zone", value: al, onChange: (O) => {
          ml(O.target.value), Z(1);
        }, children: [
          /* @__PURE__ */ c.jsx("option", { value: "", children: "All zones" }),
          r.map((O) => /* @__PURE__ */ c.jsx("option", { value: O.code, children: O.name }, O.id))
        ] }),
        /* @__PURE__ */ c.jsxs("select", { "aria-label": "Filter by category", value: j, onChange: (O) => {
          I(O.target.value), Z(1);
        }, children: [
          /* @__PURE__ */ c.jsx("option", { value: "", children: "All categories" }),
          ["RAW", "WIP", "FG", "TOOL"].map((O) => /* @__PURE__ */ c.jsx("option", { value: O, children: O }, O))
        ] }),
        x && /* @__PURE__ */ c.jsxs("label", { className: "checkbox-filter", children: [
          /* @__PURE__ */ c.jsx("input", { type: "checkbox", checked: jl, onChange: (O) => Vl(O.target.checked) }),
          " Include inactive"
        ] })
      ] }),
      /* @__PURE__ */ c.jsx(Oy, { assets: A, canEdit: C, isAdmin: x, onSelect: B, onEdit: w, onDeactivate: Bl }),
      /* @__PURE__ */ c.jsxs("div", { className: "pagination", children: [
        /* @__PURE__ */ c.jsxs("span", { children: [
          Y,
          " result",
          Y === 1 ? "" : "s"
        ] }),
        /* @__PURE__ */ c.jsxs("div", { children: [
          /* @__PURE__ */ c.jsx("button", { className: "secondary", disabled: p <= 1, onClick: () => Z((O) => O - 1), children: "Previous" }),
          /* @__PURE__ */ c.jsxs("span", { children: [
            "Page ",
            p,
            " of ",
            Math.max(1, Math.ceil(Y / 20))
          ] }),
          /* @__PURE__ */ c.jsx("button", { className: "secondary", disabled: p * 20 >= Y, onClick: () => Z((O) => O + 1), children: "Next" })
        ] })
      ] })
    ] }),
    ol && /* @__PURE__ */ c.jsx(Cy, { asset: ol.id ? ol : null, zones: r, requireZone: T.role === "ZONE_MANAGER", onClose: () => w(null), onSaved: () => {
      w(null), H(), it();
    } })
  ] });
}
function Oy({ assets: T, canEdit: C, isAdmin: x, onSelect: r, onEdit: B, onDeactivate: H }) {
  return T.length ? /* @__PURE__ */ c.jsx("div", { className: "table-scroll", children: /* @__PURE__ */ c.jsxs("table", { className: "asset-table", children: [
    /* @__PURE__ */ c.jsx("thead", { children: /* @__PURE__ */ c.jsxs("tr", { children: [
      /* @__PURE__ */ c.jsx("th", { children: "Asset" }),
      /* @__PURE__ */ c.jsx("th", { children: "Tag" }),
      /* @__PURE__ */ c.jsx("th", { children: "Category" }),
      /* @__PURE__ */ c.jsx("th", { children: "Zone" }),
      /* @__PURE__ */ c.jsx("th", { children: "Assigned to" }),
      /* @__PURE__ */ c.jsx("th", { children: "Status" }),
      C && /* @__PURE__ */ c.jsx("th", { children: "Actions" })
    ] }) }),
    /* @__PURE__ */ c.jsx("tbody", { children: T.map((A) => /* @__PURE__ */ c.jsxs("tr", { children: [
      /* @__PURE__ */ c.jsx("td", { "data-label": "Asset", children: /* @__PURE__ */ c.jsx("button", { className: "table-link", onClick: () => r(A), children: A.name }) }),
      /* @__PURE__ */ c.jsx("td", { "data-label": "Tag", children: A.tag_id }),
      /* @__PURE__ */ c.jsx("td", { "data-label": "Category", children: A.category_label }),
      /* @__PURE__ */ c.jsx("td", { "data-label": "Zone", children: A.last_zone?.name || "—" }),
      /* @__PURE__ */ c.jsx("td", { "data-label": "Assigned to", children: A.assigned_to || "—" }),
      /* @__PURE__ */ c.jsx("td", { "data-label": "Status", children: A.is_checked_out ? /* @__PURE__ */ c.jsxs("span", { className: "status-pill inactive", children: [
        /* @__PURE__ */ c.jsx("i", {}),
        "Checked out"
      ] }) : A.is_active ? A.unseen_alert ? /* @__PURE__ */ c.jsxs("span", { className: "status-pill offline", children: [
        /* @__PURE__ */ c.jsx("i", {}),
        "Unseen"
      ] }) : /* @__PURE__ */ c.jsxs("span", { className: "status-pill online", children: [
        /* @__PURE__ */ c.jsx("i", {}),
        "Active"
      ] }) : /* @__PURE__ */ c.jsxs("span", { className: "status-pill inactive", children: [
        /* @__PURE__ */ c.jsx("i", {}),
        "Inactive"
      ] }) }),
      C && /* @__PURE__ */ c.jsx("td", { "data-label": "Actions", children: /* @__PURE__ */ c.jsxs("div", { className: "table-actions", children: [
        /* @__PURE__ */ c.jsx("button", { className: "text-button", onClick: () => B(A), children: "Edit" }),
        x && A.is_active && /* @__PURE__ */ c.jsx("button", { className: "text-button danger-text", onClick: () => H(A), children: "Deactivate" })
      ] }) })
    ] }, A.id)) })
  ] }) }) : /* @__PURE__ */ c.jsx("div", { className: "empty-state", children: "No assets match your filters." });
}
function Cy({ asset: T, zones: C, requireZone: x, onClose: r, onSaved: B }) {
  const [H, A] = G.useState({
    name: T?.name || "",
    tag_id: T?.tag_id || "",
    category: T?.category || "RAW",
    assigned_to: T?.assigned_to || "",
    last_zone_id: T?.last_zone?.id || ""
  }), [M, Y] = G.useState(""), [P, _] = G.useState(!1);
  function b(k) {
    A((al) => ({ ...al, [k.target.name]: k.target.value }));
  }
  async function R(k) {
    k.preventDefault(), _(!0), Y("");
    const al = { ...H };
    T?.is_checked_out ? delete al.last_zone_id : al.last_zone_id = H.last_zone_id || null;
    try {
      await Ml(T ? `/assets/${T.id}/` : "/assets/", {
        method: T ? "PATCH" : "POST",
        body: JSON.stringify(al)
      }), B();
    } catch (ml) {
      Y(ml.message);
    } finally {
      _(!1);
    }
  }
  return /* @__PURE__ */ c.jsx("div", { className: "modal-backdrop", role: "presentation", onMouseDown: (k) => {
    k.target === k.currentTarget && r();
  }, children: /* @__PURE__ */ c.jsxs("section", { className: "modal", role: "dialog", "aria-modal": "true", "aria-labelledby": "asset-form-title", children: [
    /* @__PURE__ */ c.jsxs("div", { className: "section-heading", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("p", { className: "eyebrow", children: "INVENTORY" }),
        /* @__PURE__ */ c.jsx("h2", { id: "asset-form-title", children: T ? "Edit asset" : "Add asset" })
      ] }),
      /* @__PURE__ */ c.jsx("button", { className: "icon-button", onClick: r, "aria-label": "Close", children: "×" })
    ] }),
    M && /* @__PURE__ */ c.jsx("div", { className: "notice error", children: M }),
    /* @__PURE__ */ c.jsxs("form", { className: "form-grid", onSubmit: R, children: [
      /* @__PURE__ */ c.jsxs("label", { children: [
        "Asset name",
        /* @__PURE__ */ c.jsx("input", { required: !0, maxLength: "120", name: "name", value: H.name, onChange: b })
      ] }),
      /* @__PURE__ */ c.jsxs("label", { children: [
        "Tag ID",
        /* @__PURE__ */ c.jsx("input", { required: !0, maxLength: "64", name: "tag_id", value: H.tag_id, onChange: b })
      ] }),
      /* @__PURE__ */ c.jsxs("label", { children: [
        "Category",
        /* @__PURE__ */ c.jsxs("select", { name: "category", value: H.category, onChange: b, children: [
          /* @__PURE__ */ c.jsx("option", { value: "RAW", children: "Raw material" }),
          /* @__PURE__ */ c.jsx("option", { value: "WIP", children: "Work in progress" }),
          /* @__PURE__ */ c.jsx("option", { value: "FG", children: "Finished goods" }),
          /* @__PURE__ */ c.jsx("option", { value: "TOOL", children: "Tool" })
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("label", { children: [
        "Assigned to",
        /* @__PURE__ */ c.jsx("input", { maxLength: "120", name: "assigned_to", value: H.assigned_to, onChange: b })
      ] }),
      T?.is_checked_out ? /* @__PURE__ */ c.jsx("p", { className: "muted", children: "This asset is checked out. Use Check in to select its zone." }) : /* @__PURE__ */ c.jsxs("label", { children: [
        "Last known zone",
        /* @__PURE__ */ c.jsxs("select", { required: x, name: "last_zone_id", value: H.last_zone_id, onChange: b, children: [
          /* @__PURE__ */ c.jsx("option", { value: "", disabled: x, children: x ? "Select an assigned zone" : "No zone" }),
          C.map((k) => /* @__PURE__ */ c.jsx("option", { value: k.id, children: k.name }, k.id))
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "form-actions", children: [
        /* @__PURE__ */ c.jsx("button", { type: "button", className: "secondary", onClick: r, children: "Cancel" }),
        /* @__PURE__ */ c.jsx("button", { className: "primary", disabled: P, children: P ? "Saving…" : "Save asset" })
      ] })
    ] })
  ] }) });
}
function Dy({ asset: T, zones: C, canOperate: x, canAcknowledge: r, onBack: B, onChanged: H }) {
  const [A, M] = G.useState(T), [Y, P] = G.useState([]), [_, b] = G.useState(""), [R, k] = G.useState(""), [al, ml] = G.useState(!1), [j, I] = G.useState(T.last_zone?.id || "");
  G.useEffect(() => {
    Promise.all([Ml(`/assets/${T.id}/`), Ml(`/assets/${T.id}/movements/`)]).then(([Z, ol]) => {
      M(Z), P(ol.results || ol);
    }).catch((Z) => b(Z.message));
  }, [T.id]);
  const jl = !A.last_zone || C.some((Z) => Z.id === A.last_zone.id), Vl = A.last_zone && C.some((Z) => Z.id === A.last_zone.id);
  async function p(Z, ol) {
    ml(!0), k("");
    try {
      await Ml(`/assets/${A.id}/${Z}/`, {
        method: "POST",
        ...ol ? { body: JSON.stringify(ol) } : {}
      }), H();
    } catch (w) {
      k(w.message);
    } finally {
      ml(!1);
    }
  }
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("button", { className: "back-link", onClick: B, children: "← Back to assets" }),
    /* @__PURE__ */ c.jsx(Te, { eyebrow: A.tag_id, title: A.name, description: `${A.category_label || A.category} · ${A.assigned_to || "Unassigned"} · ${A.last_zone?.name || "No zone"}` }),
    /* @__PURE__ */ c.jsxs("div", { className: "detail-grid", children: [
      /* @__PURE__ */ c.jsxs("section", { className: "panel detail-summary", children: [
        /* @__PURE__ */ c.jsx("p", { className: "eyebrow", children: "CURRENT STATUS" }),
        /* @__PURE__ */ c.jsx("h2", { children: A.is_checked_out ? "Checked out" : A.is_active === !1 ? "Inactive" : A.unseen_alert ? "Unseen alert" : "Active" }),
        /* @__PURE__ */ c.jsxs("p", { className: "muted", children: [
          "Last seen: ",
          A.last_seen_at ? du(A.last_seen_at) : "Never"
        ] }),
        /* @__PURE__ */ c.jsxs("p", { className: "muted", children: [
          "Tag: ",
          A.tag_id
        ] }),
        x && jl && /* @__PURE__ */ c.jsxs("div", { className: "asset-operations", children: [
          C.length > 0 && /* @__PURE__ */ c.jsxs("div", { className: "check-in-controls", children: [
            /* @__PURE__ */ c.jsxs("label", { children: [
              "Check in to",
              /* @__PURE__ */ c.jsxs("select", { value: j, onChange: (Z) => I(Z.target.value), children: [
                /* @__PURE__ */ c.jsx("option", { value: "", children: "Select a zone" }),
                C.map((Z) => /* @__PURE__ */ c.jsx("option", { value: Z.id, children: Z.name }, Z.id))
              ] })
            ] }),
            /* @__PURE__ */ c.jsx("button", { className: "secondary", disabled: !j || al, onClick: () => p("check-in", { zone_id: Number(j) }), children: "Check in" })
          ] }),
          Vl && !A.is_checked_out && /* @__PURE__ */ c.jsx("button", { className: "secondary", disabled: al, onClick: () => p("check-out"), children: "Check out" }),
          A.unseen_alert && r(A) && /* @__PURE__ */ c.jsx("button", { className: "secondary", disabled: al, onClick: () => p("acknowledge-alert"), children: "Acknowledge alert" })
        ] }),
        R && /* @__PURE__ */ c.jsx("div", { className: "notice error", role: "alert", children: R })
      ] }),
      /* @__PURE__ */ c.jsxs("section", { className: "panel", children: [
        /* @__PURE__ */ c.jsx("div", { className: "section-heading", children: /* @__PURE__ */ c.jsxs("div", { children: [
          /* @__PURE__ */ c.jsx("p", { className: "eyebrow", children: "HISTORY" }),
          /* @__PURE__ */ c.jsx("h2", { children: "Movement timeline" })
        ] }) }),
        _ && /* @__PURE__ */ c.jsx("div", { className: "notice error", children: _ }),
        !_ && !Y.length && /* @__PURE__ */ c.jsx("div", { className: "empty-state", children: "No movement history recorded for this asset." }),
        /* @__PURE__ */ c.jsx("ol", { className: "timeline", children: Y.map((Z) => /* @__PURE__ */ c.jsxs("li", { children: [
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
function My({ user: T, zones: C, onChanged: x }) {
  const [r, B] = G.useState([]), [H, A] = G.useState([]), [M, Y] = G.useState(null), [P, _] = G.useState(""), [b, R] = G.useState(""), [k, al] = G.useState(!1);
  async function ml() {
    try {
      const [p, Z] = await Promise.all([Ml("/users/"), Ml("/roles/")]);
      B(p.results || p), A(Z.results || Z), _("");
    } catch (p) {
      _(p.message);
    }
  }
  G.useEffect(() => {
    ml();
  }, []);
  function j(p = null) {
    Y(p ? {
      id: p.id,
      username: p.username,
      password: "",
      role: p.role,
      custom_role: p.custom_role || "",
      zones: (p.zones || []).map(String)
    } : { username: "", password: "", role: "VIEWER", custom_role: "", zones: [] });
  }
  function I(p) {
    const { name: Z, value: ol } = p.target;
    Y((w) => ({ ...w, [Z]: ol }));
  }
  async function jl(p) {
    if (p.preventDefault(), !M) return;
    al(!0), _(""), R("");
    const Z = {
      username: M.username,
      role: M.role,
      zones: M.zones.map(Number),
      custom_role: M.role === "CUSTOM" ? Number(M.custom_role) : null
    };
    M.password && (Z.password = M.password);
    try {
      await Ml(M.id ? `/users/${M.id}/` : "/users/", {
        method: M.id ? "PATCH" : "POST",
        body: JSON.stringify(Z)
      }), Y(null), R(M.id ? "User updated." : "User created."), await ml(), x();
    } catch (ol) {
      _(ol.message);
    } finally {
      al(!1);
    }
  }
  async function Vl(p) {
    if (p.id === T.id) {
      _("You cannot delete the account you are currently using.");
      return;
    }
    if (window.confirm(`Delete user ${p.username}?`)) {
      _(""), R("");
      try {
        await Ml(`/users/${p.id}/`, { method: "DELETE" }), R(`${p.username} was deleted.`), await ml(), x();
      } catch (Z) {
        _(Z.message);
      }
    }
  }
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(
      Te,
      {
        eyebrow: "ACCESS CONTROL",
        title: "Users",
        description: "Manage accounts and assign roles within your plant.",
        action: /* @__PURE__ */ c.jsx("button", { className: "primary", onClick: () => j(), children: "Add user" })
      }
    ),
    P && /* @__PURE__ */ c.jsx("div", { className: "notice error", role: "alert", children: P }),
    b && /* @__PURE__ */ c.jsx("div", { className: "notice success", role: "status", children: b }),
    /* @__PURE__ */ c.jsxs("section", { className: "panel", children: [
      /* @__PURE__ */ c.jsx("div", { className: "table-scroll", children: /* @__PURE__ */ c.jsxs("table", { children: [
        /* @__PURE__ */ c.jsx("thead", { children: /* @__PURE__ */ c.jsxs("tr", { children: [
          /* @__PURE__ */ c.jsx("th", { children: "User" }),
          /* @__PURE__ */ c.jsx("th", { children: "Role" }),
          /* @__PURE__ */ c.jsx("th", { children: "Assigned zones" }),
          /* @__PURE__ */ c.jsx("th", { children: "Actions" })
        ] }) }),
        /* @__PURE__ */ c.jsx("tbody", { children: r.map((p) => {
          const Z = (p.zones || []).map((ol) => C.find((w) => w.id === ol)?.name).filter(Boolean);
          return /* @__PURE__ */ c.jsxs("tr", { children: [
            /* @__PURE__ */ c.jsx("td", { "data-label": "User", children: /* @__PURE__ */ c.jsx("strong", { children: p.username }) }),
            /* @__PURE__ */ c.jsx("td", { "data-label": "Role", children: p.role === "CUSTOM" ? H.find((ol) => ol.id === p.custom_role)?.name || "Custom role" : p.role.replaceAll("_", " ") }),
            /* @__PURE__ */ c.jsx("td", { "data-label": "Assigned zones", children: Z.join(", ") || "None" }),
            /* @__PURE__ */ c.jsx("td", { "data-label": "Actions", children: /* @__PURE__ */ c.jsxs("div", { className: "table-actions", children: [
              /* @__PURE__ */ c.jsx("button", { className: "text-button", onClick: () => j(p), children: "Edit" }),
              /* @__PURE__ */ c.jsx("button", { className: "text-button danger-text", onClick: () => Vl(p), children: "Delete" })
            ] }) })
          ] }, p.id);
        }) })
      ] }) }),
      !r.length && /* @__PURE__ */ c.jsx("div", { className: "empty-state", children: "No users are assigned to this plant." })
    ] }),
    M && /* @__PURE__ */ c.jsx("div", { className: "modal-backdrop", role: "presentation", onMouseDown: (p) => {
      p.target === p.currentTarget && Y(null);
    }, children: /* @__PURE__ */ c.jsxs("section", { className: "modal", role: "dialog", "aria-modal": "true", "aria-labelledby": "user-form-title", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "section-heading", children: [
        /* @__PURE__ */ c.jsxs("div", { children: [
          /* @__PURE__ */ c.jsx("p", { className: "eyebrow", children: "ACCESS CONTROL" }),
          /* @__PURE__ */ c.jsx("h2", { id: "user-form-title", children: M.id ? "Edit user" : "Add user" })
        ] }),
        /* @__PURE__ */ c.jsx("button", { className: "icon-button", onClick: () => Y(null), "aria-label": "Close", children: "×" })
      ] }),
      /* @__PURE__ */ c.jsxs("form", { className: "form-grid", onSubmit: jl, children: [
        /* @__PURE__ */ c.jsxs("label", { children: [
          "Username",
          /* @__PURE__ */ c.jsx("input", { required: !0, maxLength: "150", name: "username", value: M.username, onChange: I })
        ] }),
        /* @__PURE__ */ c.jsxs("label", { children: [
          M.id ? "New password (optional)" : "Password",
          /* @__PURE__ */ c.jsx("input", { required: !M.id, type: "password", autoComplete: "new-password", name: "password", value: M.password, onChange: I })
        ] }),
        /* @__PURE__ */ c.jsxs("label", { children: [
          "Role",
          /* @__PURE__ */ c.jsx("select", { required: !0, name: "role", value: M.role, onChange: (p) => Y((Z) => ({ ...Z, role: p.target.value, custom_role: "" })), children: ["PLANT_ADMIN", "ZONE_MANAGER", "OPERATOR", "VIEWER", "CUSTOM"].map((p) => /* @__PURE__ */ c.jsx("option", { value: p, children: p.replaceAll("_", " ") }, p)) })
        ] }),
        M.role === "CUSTOM" && /* @__PURE__ */ c.jsxs("label", { children: [
          "Custom role",
          /* @__PURE__ */ c.jsxs("select", { required: !0, name: "custom_role", value: M.custom_role, onChange: I, children: [
            /* @__PURE__ */ c.jsx("option", { value: "", children: "Select a role" }),
            H.map((p) => /* @__PURE__ */ c.jsx("option", { value: p.id, children: p.name }, p.id))
          ] })
        ] }),
        /* @__PURE__ */ c.jsxs("label", { className: "span-two", children: [
          "Assigned zones",
          /* @__PURE__ */ c.jsx("select", { multiple: !0, size: Math.min(Math.max(C.length, 2), 6), name: "zones", value: M.zones, onChange: (p) => Y((Z) => ({ ...Z, zones: Array.from(p.target.selectedOptions, (ol) => ol.value) })), children: C.map((p) => /* @__PURE__ */ c.jsx("option", { value: p.id, children: p.name }, p.id)) }),
          /* @__PURE__ */ c.jsx("small", { className: "muted", children: "Use Ctrl or Command to select multiple zones." })
        ] }),
        /* @__PURE__ */ c.jsxs("div", { className: "form-actions", children: [
          /* @__PURE__ */ c.jsx("button", { type: "button", className: "secondary", onClick: () => Y(null), children: "Cancel" }),
          /* @__PURE__ */ c.jsx("button", { className: "primary", disabled: k, children: k ? "Saving…" : "Save user" })
        ] })
      ] })
    ] }) })
  ] });
}
const Uy = [
  ["plants.view", "View assigned plant"],
  ["dashboard.view", "View dashboard"],
  ["assets.view", "View assets"],
  ["assets.view_inactive", "View inactive assets"],
  ["assets.create", "Create assets"],
  ["assets.edit", "Edit assets"],
  ["assets.deactivate", "Deactivate assets"],
  ["assets.delete", "Delete assets"],
  ["assets.import", "Import assets from CSV"],
  ["assets.check_in", "Manually check assets in"],
  ["assets.check_out", "Manually check assets out"],
  ["alerts.view", "View alerts"],
  ["alerts.acknowledge", "Acknowledge alerts"],
  ["readers.view", "View readers"],
  ["readers.manage", "Manage readers"],
  ["zones.view", "View zones"],
  ["zones.manage", "Manage zones"],
  ["reports.view", "View reports"],
  ["reports.download", "Download reports"],
  ["users.manage", "Manage users"],
  ["roles.view", "View custom roles"],
  ["audit.view", "View audit logs"]
];
function py({ onChanged: T }) {
  const [C, x] = G.useState([]), [r, B] = G.useState(null), [H, A] = G.useState(""), [M, Y] = G.useState(""), [P, _] = G.useState(!1);
  async function b() {
    try {
      const j = await Ml("/roles/");
      x(j.results || j), A("");
    } catch (j) {
      A(j.message);
    }
  }
  G.useEffect(() => {
    b();
  }, []);
  function R(j = null) {
    B(j ? { id: j.id, name: j.name, permissions: j.permissions || [] } : { name: "", permissions: [] });
  }
  function k(j) {
    B((I) => {
      const jl = I.permissions.includes(j);
      return {
        ...I,
        permissions: jl ? I.permissions.filter((Vl) => Vl !== j) : [...I.permissions, j]
      };
    });
  }
  async function al(j) {
    j.preventDefault(), _(!0), A(""), Y("");
    try {
      await Ml(r.id ? `/roles/${r.id}/` : "/roles/", {
        method: r.id ? "PATCH" : "POST",
        body: JSON.stringify({ name: r.name, permissions: r.permissions })
      }), B(null), Y(r.id ? "Role updated." : "Role created."), await b(), T();
    } catch (I) {
      A(I.message);
    } finally {
      _(!1);
    }
  }
  async function ml(j) {
    if (window.confirm(`Delete the ${j.name} role?`)) {
      A(""), Y("");
      try {
        await Ml(`/roles/${j.id}/`, { method: "DELETE" }), Y(`${j.name} was deleted.`), await b(), T();
      } catch (I) {
        A(I.message);
      }
    }
  }
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(
      Te,
      {
        eyebrow: "ACCESS CONTROL",
        title: "Custom roles",
        description: "Create plant-scoped roles using only supported, non-Super Admin permissions.",
        action: /* @__PURE__ */ c.jsx("button", { className: "primary", onClick: () => R(), children: "Create role" })
      }
    ),
    H && /* @__PURE__ */ c.jsx("div", { className: "notice error", role: "alert", children: H }),
    M && /* @__PURE__ */ c.jsx("div", { className: "notice success", role: "status", children: M }),
    /* @__PURE__ */ c.jsxs("section", { className: "panel", children: [
      /* @__PURE__ */ c.jsx("div", { className: "table-scroll", children: /* @__PURE__ */ c.jsxs("table", { children: [
        /* @__PURE__ */ c.jsx("thead", { children: /* @__PURE__ */ c.jsxs("tr", { children: [
          /* @__PURE__ */ c.jsx("th", { children: "Role" }),
          /* @__PURE__ */ c.jsx("th", { children: "Permissions" }),
          /* @__PURE__ */ c.jsx("th", { children: "Actions" })
        ] }) }),
        /* @__PURE__ */ c.jsx("tbody", { children: C.map((j) => /* @__PURE__ */ c.jsxs("tr", { children: [
          /* @__PURE__ */ c.jsx("td", { "data-label": "Role", children: /* @__PURE__ */ c.jsx("strong", { children: j.name }) }),
          /* @__PURE__ */ c.jsx("td", { "data-label": "Permissions", children: j.permissions.length }),
          /* @__PURE__ */ c.jsx("td", { "data-label": "Actions", children: /* @__PURE__ */ c.jsxs("div", { className: "table-actions", children: [
            /* @__PURE__ */ c.jsx("button", { className: "text-button", onClick: () => R(j), children: "Edit" }),
            /* @__PURE__ */ c.jsx("button", { className: "text-button danger-text", onClick: () => ml(j), children: "Delete" })
          ] }) })
        ] }, j.id)) })
      ] }) }),
      !C.length && /* @__PURE__ */ c.jsx("div", { className: "empty-state", children: "No custom roles have been created for this plant." })
    ] }),
    r && /* @__PURE__ */ c.jsx("div", { className: "modal-backdrop", role: "presentation", onMouseDown: (j) => {
      j.target === j.currentTarget && B(null);
    }, children: /* @__PURE__ */ c.jsxs("section", { className: "modal role-modal", role: "dialog", "aria-modal": "true", "aria-labelledby": "role-form-title", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "section-heading", children: [
        /* @__PURE__ */ c.jsxs("div", { children: [
          /* @__PURE__ */ c.jsx("p", { className: "eyebrow", children: "ACCESS CONTROL" }),
          /* @__PURE__ */ c.jsx("h2", { id: "role-form-title", children: r.id ? "Edit role" : "Create role" })
        ] }),
        /* @__PURE__ */ c.jsx("button", { className: "icon-button", onClick: () => B(null), "aria-label": "Close", children: "×" })
      ] }),
      /* @__PURE__ */ c.jsxs("form", { onSubmit: al, children: [
        /* @__PURE__ */ c.jsxs("label", { className: "role-name", children: [
          "Role name",
          /* @__PURE__ */ c.jsx("input", { required: !0, maxLength: "80", value: r.name, onChange: (j) => B((I) => ({ ...I, name: j.target.value })) })
        ] }),
        /* @__PURE__ */ c.jsxs("fieldset", { className: "permission-list", children: [
          /* @__PURE__ */ c.jsx("legend", { children: "Permissions" }),
          Uy.map(([j, I]) => /* @__PURE__ */ c.jsxs("label", { children: [
            /* @__PURE__ */ c.jsx("input", { type: "checkbox", checked: r.permissions.includes(j), onChange: () => k(j) }),
            /* @__PURE__ */ c.jsx("span", { children: I })
          ] }, j))
        ] }),
        /* @__PURE__ */ c.jsxs("div", { className: "form-actions", children: [
          /* @__PURE__ */ c.jsx("button", { type: "button", className: "secondary", onClick: () => B(null), children: "Cancel" }),
          /* @__PURE__ */ c.jsx("button", { className: "primary", disabled: P, children: P ? "Saving…" : "Save role" })
        ] })
      ] })
    ] }) })
  ] });
}
function Ry() {
  const [T, C] = G.useState([]), [x, r] = G.useState(1), [B, H] = G.useState(!1), [A, M] = G.useState(!1), [Y, P] = G.useState("");
  return G.useEffect(() => {
    Ml(`/audit-logs/?page=${x}`).then((_) => {
      C(_.results || _), H(!!_.next), M(!!_.previous), P("");
    }).catch((_) => P(_.message));
  }, [x]), /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(Te, { eyebrow: "GOVERNANCE", title: "Audit log", description: "Review recent changes and actions recorded for your plant." }),
    Y && /* @__PURE__ */ c.jsx("div", { className: "notice error", role: "alert", children: Y }),
    /* @__PURE__ */ c.jsxs("section", { className: "panel", children: [
      /* @__PURE__ */ c.jsx("div", { className: "table-scroll", children: /* @__PURE__ */ c.jsxs("table", { children: [
        /* @__PURE__ */ c.jsx("thead", { children: /* @__PURE__ */ c.jsxs("tr", { children: [
          /* @__PURE__ */ c.jsx("th", { children: "Time" }),
          /* @__PURE__ */ c.jsx("th", { children: "Actor" }),
          /* @__PURE__ */ c.jsx("th", { children: "Action" }),
          /* @__PURE__ */ c.jsx("th", { children: "Object" }),
          /* @__PURE__ */ c.jsx("th", { children: "Zone" }),
          /* @__PURE__ */ c.jsx("th", { children: "Details" })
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
          /* @__PURE__ */ c.jsx("td", { "data-label": "Details", children: /* @__PURE__ */ c.jsx("code", { children: JSON.stringify(_.details || {}) }) })
        ] }, _.id)) })
      ] }) }),
      !T.length && !Y && /* @__PURE__ */ c.jsx("div", { className: "empty-state", children: "No audit activity has been recorded yet." }),
      /* @__PURE__ */ c.jsxs("div", { className: "pagination", children: [
        /* @__PURE__ */ c.jsxs("span", { children: [
          "Page ",
          x
        ] }),
        /* @__PURE__ */ c.jsxs("div", { children: [
          /* @__PURE__ */ c.jsx("button", { className: "secondary", disabled: !A, onClick: () => r((_) => _ - 1), children: "Previous" }),
          /* @__PURE__ */ c.jsx("button", { className: "secondary", disabled: !B, onClick: () => r((_) => _ + 1), children: "Next" })
        ] })
      ] })
    ] })
  ] });
}
function Hy({ reports: T, canDownload: C, canGenerateReports: x, onChanged: r }) {
  const [B, H] = G.useState(""), [A, M] = G.useState(""), [Y, P] = G.useState(""), [_, b] = G.useState(() => /* @__PURE__ */ new Set()), [R, k] = G.useState(null);
  async function al(j) {
    M(""), k(j.id);
    try {
      await Ml(`/reports/${j.id}/download/`);
    } catch (I) {
      I.message.toLowerCase().includes("permission") ? (b((jl) => new Set(jl).add(j.id)), M("Your role is not allowed to download reports.")) : M(I.message);
    } finally {
      k(null);
    }
  }
  async function ml(j) {
    j.preventDefault(), M(""), P("");
    try {
      const I = await Ml("/reports/generate/", {
        method: "POST",
        body: JSON.stringify(B ? { date: B } : {})
      });
      P(`Report for ${I.report_date} is ready.`), r();
    } catch (I) {
      M(I.message);
    }
  }
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(Te, { eyebrow: "EXPORTS", title: "Movement reports", description: "Download generated movement reports for your zone scope." }),
    A && /* @__PURE__ */ c.jsx("div", { className: "notice error", children: A }),
    Y && /* @__PURE__ */ c.jsx("div", { className: "notice success", children: Y }),
    x && /* @__PURE__ */ c.jsxs("form", { className: "panel report-form", onSubmit: ml, children: [
      /* @__PURE__ */ c.jsxs("label", { children: [
        "Report date (leave blank for today)",
        /* @__PURE__ */ c.jsx("input", { type: "date", value: B, onChange: (j) => H(j.target.value) })
      ] }),
      /* @__PURE__ */ c.jsx("button", { className: "primary", children: "Generate report" })
    ] }),
    /* @__PURE__ */ c.jsxs("section", { className: "panel", children: [
      /* @__PURE__ */ c.jsx("div", { className: "table-scroll", children: /* @__PURE__ */ c.jsxs("table", { children: [
        /* @__PURE__ */ c.jsx("thead", { children: /* @__PURE__ */ c.jsxs("tr", { children: [
          /* @__PURE__ */ c.jsx("th", { children: "Date" }),
          /* @__PURE__ */ c.jsx("th", { children: "Movements" }),
          /* @__PURE__ */ c.jsx("th", { children: "Created" }),
          /* @__PURE__ */ c.jsx("th", { children: "Download" })
        ] }) }),
        /* @__PURE__ */ c.jsx("tbody", { children: T.map((j) => /* @__PURE__ */ c.jsxs("tr", { children: [
          /* @__PURE__ */ c.jsx("td", { "data-label": "Date", children: j.report_date }),
          /* @__PURE__ */ c.jsx("td", { "data-label": "Movements", children: j.row_count }),
          /* @__PURE__ */ c.jsx("td", { "data-label": "Created", children: du(j.created_at) }),
          /* @__PURE__ */ c.jsx("td", { "data-label": "Download", children: C ? /* @__PURE__ */ c.jsx("a", { className: "text-button", href: `/api/reports/${j.id}/download/`, children: "Download" }) : /* @__PURE__ */ c.jsx("button", { className: "text-button", disabled: _.has(j.id) || R === j.id, onClick: () => al(j), children: "Download" }) })
        ] }, j.id)) })
      ] }) }),
      !T.length && /* @__PURE__ */ c.jsx("div", { className: "empty-state", children: "No movement reports have been generated yet." })
    ] })
  ] });
}
function du(T) {
  return T ? new Intl.DateTimeFormat(void 0, { dateStyle: "medium", timeStyle: "short" }).format(new Date(T)) : "—";
}
Sy.createRoot(document.getElementById("root")).render(/* @__PURE__ */ c.jsx(Ty, {}));
