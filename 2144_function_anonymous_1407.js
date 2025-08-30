(Zv8, xo) => {
  var qZ = global.process;
  function zu(A) {
    return A && typeof A === "object" && typeof A.removeListener === "function" && typeof A.emit === "function" && typeof A.reallyExit === "function" && typeof A.listeners === "function" && typeof A.kill === "function" && typeof A.pid === "number" && typeof A.on === "function";
  }
  if (!zu(qZ)) {
    xo.exports = function () {
      return function () {};
    };
  } else {
    iI0 = X1("assert");
    Du = gT2();
    nI0 = /^win/i.test(qZ.platform);
    _o = X1("events");
    if (typeof _o !== "function") {
      _o = _o.EventEmitter;
    }
    if (qZ.__signal_exit_emitter__) {
      gI = qZ.__signal_exit_emitter__;
    } else {
      gI = qZ.__signal_exit_emitter__ = new _o();
      gI.count = 0;
      gI.emitted = {};
    }
    if (!gI.infinite) {
      gI.setMaxListeners(Infinity);
      gI.infinite = true;
    }
    xo.exports = function (A, B) {
      if (!zu(global.process)) {
        return function () {};
      }
      iI0.equal(typeof A, "function", "a callback must be provided for exit handler");
      if (Cu === false) {
        qR1();
      }
      var Q = "exit";
      if (B && B.alwaysLast) {
        Q = "afterexit";
      }
      function Z() {
        gI.removeListener(Q, A);
        if (gI.listeners("exit").length === 0 && gI.listeners("afterexit").length === 0) {
          Z71();
        }
      }
      gI.on(Q, A);
      return Z;
    };
    Z71 = function A() {
      if (!Cu || !zu(global.process)) {
        return;
      }
      Cu = false;
      Du.forEach(function (B) {
        try {
          qZ.removeListener(B, G71[B]);
        } catch (Q) {}
      });
      qZ.emit = Y71;
      qZ.reallyExit = NR1;
      gI.count -= 1;
    };
    xo.exports.unload = Z71;
    y_ = function A(B, Q, Z) {
      if (gI.emitted[B]) {
        return;
      }
      gI.emitted[B] = true;
      gI.emit(B, Q, Z);
    };
    G71 = {};
    Du.forEach(function (A) {
      G71[A] = function B() {
        if (!zu(global.process)) {
          return;
        }
        var Q = qZ.listeners(A);
        if (Q.length === gI.count) {
          Z71();
          y_("exit", null, A);
          y_("afterexit", null, A);
          if (nI0 && A === "SIGHUP") {
            A = "SIGINT";
          }
          qZ.kill(qZ.pid, A);
        }
      };
    });
    xo.exports.signals = function () {
      return Du;
    };
    Cu = false;
    qR1 = function A() {
      if (Cu || !zu(global.process)) {
        return;
      }
      Cu = true;
      gI.count += 1;
      Du = Du.filter(function (B) {
        try {
          qZ.on(B, G71[B]);
          return true;
        } catch (Q) {
          return false;
        }
      });
      qZ.emit = sI0;
      qZ.reallyExit = aI0;
    };
    xo.exports.load = qR1;
    NR1 = qZ.reallyExit;
    aI0 = function A(B) {
      if (!zu(global.process)) {
        return;
      }
      qZ.exitCode = B || 0;
      y_("exit", qZ.exitCode, null);
      y_("afterexit", qZ.exitCode, null);
      NR1.call(qZ, qZ.exitCode);
    };
    Y71 = qZ.emit;
    sI0 = function A(B, Q) {
      if (B === "exit" && zu(global.process)) {
        if (Q !== undefined) {
          qZ.exitCode = Q;
        }
        var Z = Y71.apply(this, arguments);
        y_("exit", qZ.exitCode, null);
        y_("afterexit", qZ.exitCode, null);
        return Z;
      } else {
        return Y71.apply(this, arguments);
      }
    };
  }
  var iI0;
  var Du;
  var nI0;
  var _o;
  var gI;
  var Z71;
  var y_;
  var G71;
  var Cu;
  var qR1;
  var NR1;
  var aI0;
  var Y71;
  var sI0;
}