bnB => {
  var pA1 = Symbol.for("react.element");
  var qnB = Symbol.for("react.portal");
  var NnB = Symbol.for("react.fragment");
  var LnB = Symbol.for("react.strict_mode");
  var MnB = Symbol.for("react.profiler");
  var OnB = Symbol.for("react.provider");
  var RnB = Symbol.for("react.context");
  var TnB = Symbol.for("react.forward_ref");
  var PnB = Symbol.for("react.suspense");
  var SnB = Symbol.for("react.memo");
  var jnB = Symbol.for("react.lazy");
  var bP0 = Symbol.iterator;
  function ynB(A) {
    if (A === null || typeof A !== "object") {
      return null;
    }
    A = bP0 && A[bP0] || A["@@iterator"];
    if (typeof A === "function") {
      return A;
    } else {
      return null;
    }
  }
  var gP0 = {
    isMounted: function () {
      return false;
    },
    enqueueForceUpdate: function () {},
    enqueueReplaceState: function () {},
    enqueueSetState: function () {}
  };
  var uP0 = Object.assign;
  var mP0 = {};
  function Oc(A, B, Q) {
    this.props = A;
    this.context = B;
    this.refs = mP0;
    this.updater = Q || gP0;
  }
  Oc.prototype.isReactComponent = {};
  Oc.prototype.setState = function (A, B) {
    if (typeof A !== "object" && typeof A !== "function" && A != null) {
      throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    }
    this.updater.enqueueSetState(this, A, B, "setState");
  };
  Oc.prototype.forceUpdate = function (A) {
    this.updater.enqueueForceUpdate(this, A, "forceUpdate");
  };
  function dP0() {}
  dP0.prototype = Oc.prototype;
  function _u1(A, B, Q) {
    this.props = A;
    this.context = B;
    this.refs = mP0;
    this.updater = Q || gP0;
  }
  var xu1 = _u1.prototype = new dP0();
  xu1.constructor = _u1;
  uP0(xu1, Oc.prototype);
  xu1.isPureReactComponent = true;
  var fP0 = Array.isArray;
  var cP0 = Object.prototype.hasOwnProperty;
  var vu1 = {
    current: null
  };
  var lP0 = {
    key: true,
    ref: true,
    __self: true,
    __source: true
  };
  function pP0(A, B, Q) {
    var Z;
    var G = {};
    var Y = null;
    var I = null;
    if (B != null) {
      if (B.ref !== undefined) {
        I = B.ref;
      }
      if (B.key !== undefined) {
        Y = "" + B.key;
      }
      for (Z in B) {
        if (cP0.call(B, Z) && !lP0.hasOwnProperty(Z)) {
          G[Z] = B[Z];
        }
      }
    }
    var W = arguments.length - 2;
    if (W === 1) {
      G.children = Q;
    } else if (W > 1) {
      var J = Array(W);
      for (var X = 0; X < W; X++) {
        J[X] = arguments[X + 2];
      }
      G.children = J;
    }
    if (A && A.defaultProps) {
      W = A.defaultProps;
      for (Z in W) {
        if (G[Z] === undefined) {
          G[Z] = W[Z];
        }
      }
    }
    return {
      $$typeof: pA1,
      type: A,
      key: Y,
      ref: I,
      props: G,
      _owner: vu1.current
    };
  }
  function knB(A, B) {
    return {
      $$typeof: pA1,
      type: A.type,
      key: B,
      ref: A.ref,
      props: A.props,
      _owner: A._owner
    };
  }
  function bu1(A) {
    return typeof A === "object" && A !== null && A.$$typeof === pA1;
  }
  function _nB(A) {
    var B = {
      "=": "=0",
      ":": "=2"
    };
    return "$" + A.replace(/[=:]/g, function (Q) {
      return B[Q];
    });
  }
  var hP0 = /\/+/g;
  function ku1(A, B) {
    if (typeof A === "object" && A !== null && A.key != null) {
      return _nB("" + A.key);
    } else {
      return B.toString(36);
    }
  }
  function KJ1(A, B, Q, Z, G) {
    var Y = typeof A;
    if (Y === "undefined" || Y === "boolean") {
      A = null;
    }
    var I = false;
    if (A === null) {
      I = true;
    } else {
      switch (Y) {
        case "string":
        case "number":
          I = true;
          break;
        case "object":
          switch (A.$$typeof) {
            case pA1:
            case qnB:
              I = true;
          }
      }
    }
    if (I) {
      I = A;
      G = G(I);
      A = Z === "" ? "." + ku1(I, 0) : Z;
      if (fP0(G)) {
        Q = "";
        if (A != null) {
          Q = A.replace(hP0, "$&/") + "/";
        }
        KJ1(G, B, Q, "", function (X) {
          return X;
        });
      } else if (G != null) {
        if (bu1(G)) {
          G = knB(G, Q + (!G.key || I && I.key === G.key ? "" : ("" + G.key).replace(hP0, "$&/") + "/") + A);
        }
        B.push(G);
      }
      return 1;
    }
    I = 0;
    Z = Z === "" ? "." : Z + ":";
    if (fP0(A)) {
      for (var W = 0; W < A.length; W++) {
        Y = A[W];
        var J = Z + ku1(Y, W);
        I += KJ1(Y, B, Q, J, G);
      }
    } else {
      J = ynB(A);
      if (typeof J === "function") {
        A = J.call(A);
        W = 0;
        while (!(Y = A.next()).done) {
          Y = Y.value;
          J = Z + ku1(Y, W++);
          I += KJ1(Y, B, Q, J, G);
        }
      } else if (Y === "object") {
        B = String(A);
        throw Error("Objects are not valid as a React child (found: " + (B === "[object Object]" ? "object with keys {" + Object.keys(A).join(", ") + "}" : B) + "). If you meant to render a collection of children, use an array instead.");
      }
    }
    return I;
  }
  function VJ1(A, B, Q) {
    if (A == null) {
      return A;
    }
    var Z = [];
    var G = 0;
    KJ1(A, Z, "", "", function (Y) {
      return B.call(Q, Y, G++);
    });
    return Z;
  }
  function xnB(A) {
    if (A._status === -1) {
      var B = A._result;
      B = B();
      B.then(function (Q) {
        if (A._status === 0 || A._status === -1) {
          A._status = 1;
          A._result = Q;
        }
      }, function (Q) {
        if (A._status === 0 || A._status === -1) {
          A._status = 2;
          A._result = Q;
        }
      });
      if (A._status === -1) {
        A._status = 0;
        A._result = B;
      }
    }
    if (A._status === 1) {
      return A._result.default;
    }
    throw A._result;
  }
  var hF = {
    current: null
  };
  var HJ1 = {
    transition: null
  };
  var vnB = {
    ReactCurrentDispatcher: hF,
    ReactCurrentBatchConfig: HJ1,
    ReactCurrentOwner: vu1
  };
  function iP0() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  bnB.Children = {
    map: VJ1,
    forEach: function (A, B, Q) {
      VJ1(A, function () {
        B.apply(this, arguments);
      }, Q);
    },
    count: function (A) {
      var B = 0;
      VJ1(A, function () {
        B++;
      });
      return B;
    },
    toArray: function (A) {
      return VJ1(A, function (B) {
        return B;
      }) || [];
    },
    only: function (A) {
      if (!bu1(A)) {
        throw Error("React.Children.only expected to receive a single React element child.");
      }
      return A;
    }
  };
  bnB.Component = Oc;
  bnB.Fragment = NnB;
  bnB.Profiler = MnB;
  bnB.PureComponent = _u1;
  bnB.StrictMode = LnB;
  bnB.Suspense = PnB;
  bnB.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = vnB;
  bnB.act = iP0;
  bnB.cloneElement = function (A, B, Q) {
    if (A === null || A === undefined) {
      throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + A + ".");
    }
    var Z = uP0({}, A.props);
    var G = A.key;
    var Y = A.ref;
    var I = A._owner;
    if (B != null) {
      if (B.ref !== undefined) {
        Y = B.ref;
        I = vu1.current;
      }
      if (B.key !== undefined) {
        G = "" + B.key;
      }
      if (A.type && A.type.defaultProps) {
        var W = A.type.defaultProps;
      }
      for (J in B) {
        if (cP0.call(B, J) && !lP0.hasOwnProperty(J)) {
          Z[J] = B[J] === undefined && W !== undefined ? W[J] : B[J];
        }
      }
    }
    var J = arguments.length - 2;
    if (J === 1) {
      Z.children = Q;
    } else if (J > 1) {
      W = Array(J);
      for (var X = 0; X < J; X++) {
        W[X] = arguments[X + 2];
      }
      Z.children = W;
    }
    return {
      $$typeof: pA1,
      type: A.type,
      key: G,
      ref: Y,
      props: Z,
      _owner: I
    };
  };
  bnB.createContext = function (A) {
    A = {
      $$typeof: RnB,
      _currentValue: A,
      _currentValue2: A,
      _threadCount: 0,
      Provider: null,
      Consumer: null,
      _defaultValue: null,
      _globalName: null
    };
    A.Provider = {
      $$typeof: OnB,
      _context: A
    };
    return A.Consumer = A;
  };
  bnB.createElement = pP0;
  bnB.createFactory = function (A) {
    var B = pP0.bind(null, A);
    B.type = A;
    return B;
  };
  bnB.createRef = function () {
    return {
      current: null
    };
  };
  bnB.forwardRef = function (A) {
    return {
      $$typeof: TnB,
      render: A
    };
  };
  bnB.isValidElement = bu1;
  bnB.lazy = function (A) {
    return {
      $$typeof: jnB,
      _payload: {
        _status: -1,
        _result: A
      },
      _init: xnB
    };
  };
  bnB.memo = function (A, B) {
    return {
      $$typeof: SnB,
      type: A,
      compare: B === undefined ? null : B
    };
  };
  bnB.startTransition = function (A) {
    var B = HJ1.transition;
    HJ1.transition = {};
    try {
      A();
    } finally {
      HJ1.transition = B;
    }
  };
  bnB.unstable_act = iP0;
  bnB.useCallback = function (A, B) {
    return hF.current.useCallback(A, B);
  };
  bnB.useContext = function (A) {
    return hF.current.useContext(A);
  };
  bnB.useDebugValue = function () {};
  bnB.useDeferredValue = function (A) {
    return hF.current.useDeferredValue(A);
  };
  bnB.useEffect = function (A, B) {
    return hF.current.useEffect(A, B);
  };
  bnB.useId = function () {
    return hF.current.useId();
  };
  bnB.useImperativeHandle = function (A, B, Q) {
    return hF.current.useImperativeHandle(A, B, Q);
  };
  bnB.useInsertionEffect = function (A, B) {
    return hF.current.useInsertionEffect(A, B);
  };
  bnB.useLayoutEffect = function (A, B) {
    return hF.current.useLayoutEffect(A, B);
  };
  bnB.useMemo = function (A, B) {
    return hF.current.useMemo(A, B);
  };
  bnB.useReducer = function (A, B, Q) {
    return hF.current.useReducer(A, B, Q);
  };
  bnB.useRef = function (A) {
    return hF.current.useRef(A);
  };
  bnB.useState = function (A) {
    return hF.current.useState(A);
  };
  bnB.useSyncExternalStore = function (A, B, Q) {
    return hF.current.useSyncExternalStore(A, B, Q);
  };
  bnB.useTransition = function () {
    return hF.current.useTransition();
  };
  bnB.version = "18.3.1";
}