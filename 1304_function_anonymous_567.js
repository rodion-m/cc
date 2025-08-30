(X48, Ai) => {
  var BZ = global.process;
  function pf(A) {
    return A && typeof A === "object" && typeof A.removeListener === "function" && typeof A.emit === "function" && typeof A.reallyExit === "function" && typeof A.listeners === "function" && typeof A.kill === "function" && typeof A.pid === "number" && typeof A.on === "function";
  }
  if (!pf(BZ)) {
    Ai.exports = function () {
      return function () {};
    };
  } else {
    ws1 = X1("assert");
    nf = H5A();
    qs1 = /^win/i.test(BZ.platform);
    ep = X1("events");
    if (typeof ep !== "function") {
      ep = ep.EventEmitter;
    }
    if (BZ.__signal_exit_emitter__) {
      xI = BZ.__signal_exit_emitter__;
    } else {
      xI = BZ.__signal_exit_emitter__ = new ep();
      xI.count = 0;
      xI.emitted = {};
    }
    if (!xI.infinite) {
      xI.setMaxListeners(Infinity);
      xI.infinite = true;
    }
    Ai.exports = function (A, B) {
      if (!pf(global.process)) {
        return function () {};
      }
      ws1.equal(typeof A, "function", "a callback must be provided for exit handler");
      if (af === false) {
        NH1();
      }
      var Q = "exit";
      if (B && B.alwaysLast) {
        Q = "afterexit";
      }
      function Z() {
        xI.removeListener(Q, A);
        if (xI.listeners("exit").length === 0 && xI.listeners("afterexit").length === 0) {
          YQ1();
        }
      }
      xI.on(Q, A);
      return Z;
    };
    YQ1 = function A() {
      if (!af || !pf(global.process)) {
        return;
      }
      af = false;
      nf.forEach(function (B) {
        try {
          BZ.removeListener(B, IQ1[B]);
        } catch (Q) {}
      });
      BZ.emit = WQ1;
      BZ.reallyExit = LH1;
      xI.count -= 1;
    };
    Ai.exports.unload = YQ1;
    Ey = function A(B, Q, Z) {
      if (xI.emitted[B]) {
        return;
      }
      xI.emitted[B] = true;
      xI.emit(B, Q, Z);
    };
    IQ1 = {};
    nf.forEach(function (A) {
      IQ1[A] = function B() {
        if (!pf(global.process)) {
          return;
        }
        var Q = BZ.listeners(A);
        if (Q.length === xI.count) {
          YQ1();
          Ey("exit", null, A);
          Ey("afterexit", null, A);
          if (qs1 && A === "SIGHUP") {
            A = "SIGINT";
          }
          BZ.kill(BZ.pid, A);
        }
      };
    });
    Ai.exports.signals = function () {
      return nf;
    };
    af = false;
    NH1 = function A() {
      if (af || !pf(global.process)) {
        return;
      }
      af = true;
      xI.count += 1;
      nf = nf.filter(function (B) {
        try {
          BZ.on(B, IQ1[B]);
          return true;
        } catch (Q) {
          return false;
        }
      });
      BZ.emit = Ls1;
      BZ.reallyExit = Ns1;
    };
    Ai.exports.load = NH1;
    LH1 = BZ.reallyExit;
    Ns1 = function A(B) {
      if (!pf(global.process)) {
        return;
      }
      BZ.exitCode = B || 0;
      Ey("exit", BZ.exitCode, null);
      Ey("afterexit", BZ.exitCode, null);
      LH1.call(BZ, BZ.exitCode);
    };
    WQ1 = BZ.emit;
    Ls1 = function A(B, Q) {
      if (B === "exit" && pf(global.process)) {
        if (Q !== undefined) {
          BZ.exitCode = Q;
        }
        var Z = WQ1.apply(this, arguments);
        Ey("exit", BZ.exitCode, null);
        Ey("afterexit", BZ.exitCode, null);
        return Z;
      } else {
        return WQ1.apply(this, arguments);
      }
    };
  }
  var ws1;
  var nf;
  var qs1;
  var ep;
  var xI;
  var YQ1;
  var Ey;
  var IQ1;
  var af;
  var NH1;
  var LH1;
  var Ns1;
  var WQ1;
  var Ls1;
}