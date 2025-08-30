io4 => {
  function eY0(A, B) {
    var Q = A.length;
    A.push(B);
    A: while (Q > 0) {
      var Z = Q - 1 >>> 1;
      var G = A[Z];
      if (HO1(G, B) > 0) {
        A[Z] = B;
        A[Q] = G;
        Q = Z;
      } else {
        break A;
      }
    }
  }
  function Gw(A) {
    if (A.length === 0) {
      return null;
    } else {
      return A[0];
    }
  }
  function UO1(A) {
    if (A.length === 0) {
      return null;
    }
    var B = A[0];
    var Q = A.pop();
    if (Q !== B) {
      A[0] = Q;
      A: for (var Z = 0, G = A.length, Y = G >>> 1; Z < Y;) {
        var I = (Z + 1) * 2 - 1;
        var W = A[I];
        var J = I + 1;
        var X = A[J];
        if (HO1(W, Q) < 0) {
          if (J < G && HO1(X, W) < 0) {
            A[Z] = X;
            A[J] = Q;
            Z = J;
          } else {
            A[Z] = W;
            A[I] = Q;
            Z = I;
          }
        } else if (J < G && HO1(X, Q) < 0) {
          A[Z] = X;
          A[J] = Q;
          Z = J;
        } else {
          break A;
        }
      }
    }
    return B;
  }
  function HO1(A, B) {
    var Q = A.sortIndex - B.sortIndex;
    if (Q !== 0) {
      return Q;
    } else {
      return A.id - B.id;
    }
  }
  if (typeof performance === "object" && typeof performance.now === "function") {
    AI0 = performance;
    io4.unstable_now = function () {
      return AI0.now();
    };
  } else {
    zO1 = Date;
    BI0 = zO1.now();
    io4.unstable_now = function () {
      return zO1.now() - BI0;
    };
  }
  var AI0;
  var zO1;
  var BI0;
  var xL = [];
  var L_ = [];
  var po4 = 1;
  var qU = null;
  var WF = 3;
  var EO1 = false;
  var Wu = false;
  var x81 = false;
  var BO2 = typeof setTimeout === "function" ? setTimeout : null;
  var QO2 = typeof clearTimeout === "function" ? clearTimeout : null;
  var AO2 = typeof setImmediate !== "undefined" ? setImmediate : null;
  if (typeof navigator !== "undefined" && navigator.scheduling !== undefined && navigator.scheduling.isInputPending !== undefined) {
    navigator.scheduling.isInputPending.bind(navigator.scheduling);
  }
  function QI0(A) {
    for (var B = Gw(L_); B !== null;) {
      if (B.callback === null) {
        UO1(L_);
      } else if (B.startTime <= A) {
        UO1(L_);
        B.sortIndex = B.expirationTime;
        eY0(xL, B);
      } else {
        break;
      }
      B = Gw(L_);
    }
  }
  function GI0(A) {
    x81 = false;
    QI0(A);
    if (!Wu) {
      if (Gw(xL) !== null) {
        Wu = true;
        II0(YI0);
      } else {
        var B = Gw(L_);
        if (B !== null) {
          WI0(GI0, B.startTime - A);
        }
      }
    }
  }
  function YI0(A, B) {
    Wu = false;
    if (x81) {
      x81 = false;
      QO2(v81);
      v81 = -1;
    }
    EO1 = true;
    var Q = WF;
    try {
      QI0(B);
      for (qU = Gw(xL); qU !== null && (!(qU.expirationTime > B) || A && !YO2());) {
        var Z = qU.callback;
        if (typeof Z === "function") {
          qU.callback = null;
          WF = qU.priorityLevel;
          var G = Z(qU.expirationTime <= B);
          B = io4.unstable_now();
          if (typeof G === "function") {
            qU.callback = G;
          } else if (qU === Gw(xL)) {
            UO1(xL);
          }
          QI0(B);
        } else {
          UO1(xL);
        }
        qU = Gw(xL);
      }
      if (qU !== null) {
        var Y = true;
      } else {
        var I = Gw(L_);
        if (I !== null) {
          WI0(GI0, I.startTime - B);
        }
        Y = false;
      }
      return Y;
    } finally {
      qU = null;
      WF = Q;
      EO1 = false;
    }
  }
  var $O1 = false;
  var DO1 = null;
  var v81 = -1;
  var ZO2 = 5;
  var GO2 = -1;
  function YO2() {
    if (io4.unstable_now() - GO2 < ZO2) {
      return false;
    } else {
      return true;
    }
  }
  function tY0() {
    if (DO1 !== null) {
      var A = io4.unstable_now();
      GO2 = A;
      var B = true;
      try {
        B = DO1(true, A);
      } finally {
        if (B) {
          _81();
        } else {
          $O1 = false;
          DO1 = null;
        }
      }
    } else {
      $O1 = false;
    }
  }
  var _81;
  if (typeof AO2 === "function") {
    _81 = function () {
      AO2(tY0);
    };
  } else if (typeof MessageChannel !== "undefined") {
    CO1 = new MessageChannel();
    ZI0 = CO1.port2;
    CO1.port1.onmessage = tY0;
    _81 = function () {
      ZI0.postMessage(null);
    };
  } else {
    _81 = function () {
      BO2(tY0, 0);
    };
  }
  var CO1;
  var ZI0;
  function II0(A) {
    DO1 = A;
    if (!$O1) {
      $O1 = true;
      _81();
    }
  }
  function WI0(A, B) {
    v81 = BO2(function () {
      A(io4.unstable_now());
    }, B);
  }
  io4.unstable_IdlePriority = 5;
  io4.unstable_ImmediatePriority = 1;
  io4.unstable_LowPriority = 4;
  io4.unstable_NormalPriority = 3;
  io4.unstable_Profiling = null;
  io4.unstable_UserBlockingPriority = 2;
  io4.unstable_cancelCallback = function (A) {
    A.callback = null;
  };
  io4.unstable_continueExecution = function () {
    if (!Wu && !EO1) {
      Wu = true;
      II0(YI0);
    }
  };
  io4.unstable_forceFrameRate = function (A) {
    if (A < 0 || A > 125) {
      console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported");
    } else {
      ZO2 = A > 0 ? Math.floor(1000 / A) : 5;
    }
  };
  io4.unstable_getCurrentPriorityLevel = function () {
    return WF;
  };
  io4.unstable_getFirstCallbackNode = function () {
    return Gw(xL);
  };
  io4.unstable_next = function (A) {
    switch (WF) {
      case 1:
      case 2:
      case 3:
        var B = 3;
        break;
      default:
        B = WF;
    }
    var Q = WF;
    WF = B;
    try {
      return A();
    } finally {
      WF = Q;
    }
  };
  io4.unstable_pauseExecution = function () {};
  io4.unstable_requestPaint = function () {};
  io4.unstable_runWithPriority = function (A, B) {
    switch (A) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        A = 3;
    }
    var Q = WF;
    WF = A;
    try {
      return B();
    } finally {
      WF = Q;
    }
  };
  io4.unstable_scheduleCallback = function (A, B, Q) {
    var Z = io4.unstable_now();
    if (typeof Q === "object" && Q !== null) {
      Q = Q.delay;
      Q = typeof Q === "number" && Q > 0 ? Z + Q : Z;
    } else {
      Q = Z;
    }
    switch (A) {
      case 1:
        var G = -1;
        break;
      case 2:
        G = 250;
        break;
      case 5:
        G = 1073741823;
        break;
      case 4:
        G = 10000;
        break;
      default:
        G = 5000;
    }
    G = Q + G;
    A = {
      id: po4++,
      callback: B,
      priorityLevel: A,
      startTime: Q,
      expirationTime: G,
      sortIndex: -1
    };
    if (Q > Z) {
      A.sortIndex = Q;
      eY0(L_, A);
      if (Gw(xL) === null && A === Gw(L_)) {
        if (x81) {
          QO2(v81);
          v81 = -1;
        } else {
          x81 = true;
        }
        WI0(GI0, Q - Z);
      }
    } else {
      A.sortIndex = G;
      eY0(xL, A);
      if (!Wu && !EO1) {
        Wu = true;
        II0(YI0);
      }
    }
    return A;
  };
  io4.unstable_shouldYield = YO2;
  io4.unstable_wrapCallback = function (A) {
    var B = WF;
    return function () {
      var Q = WF;
      WF = B;
      try {
        return A.apply(this, arguments);
      } finally {
        WF = Q;
      }
    };
  };
}