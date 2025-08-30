(TM7, LyB) => {
  var l6 = _4();
  b5();
  LyB.exports = l6.log = l6.log || {};
  l6.log.levels = ["none", "error", "warning", "info", "debug", "verbose", "max"];
  var Yf1 = {};
  var VM0 = [];
  var eY1 = null;
  l6.log.LEVEL_LOCKED = 2;
  l6.log.NO_LEVEL_CHECK = 4;
  l6.log.INTERPOLATE = 8;
  for ($E = 0; $E < l6.log.levels.length; ++$E) {
    Zf1 = l6.log.levels[$E];
    Yf1[Zf1] = {
      index: $E,
      name: Zf1.toUpperCase()
    };
  }
  var Zf1;
  var $E;
  l6.log.logMessage = function (A) {
    var B = Yf1[A.level].index;
    for (var Q = 0; Q < VM0.length; ++Q) {
      var Z = VM0[Q];
      if (Z.flags & l6.log.NO_LEVEL_CHECK) {
        Z.f(A);
      } else {
        var G = Yf1[Z.level].index;
        if (B <= G) {
          Z.f(Z, A);
        }
      }
    }
  };
  l6.log.prepareStandard = function (A) {
    if (!("standard" in A)) {
      A.standard = Yf1[A.level].name + " [" + A.category + "] " + A.message;
    }
  };
  l6.log.prepareFull = function (A) {
    if (!("full" in A)) {
      var B = [A.message];
      B = B.concat([]);
      A.full = l6.util.format.apply(this, B);
    }
  };
  l6.log.prepareStandardFull = function (A) {
    if (!("standardFull" in A)) {
      l6.log.prepareStandard(A);
      A.standardFull = A.standard;
    }
  };
  Gf1 = ["error", "warning", "info", "debug", "verbose"];
  for ($E = 0; $E < Gf1.length; ++$E) {
    (function (B) {
      l6.log[B] = function (Q, Z) {
        var G = Array.prototype.slice.call(arguments).slice(2);
        var Y = {
          timestamp: new Date(),
          level: B,
          category: Q,
          message: Z,
          arguments: G
        };
        l6.log.logMessage(Y);
      };
    })(Gf1[$E]);
  }
  var Gf1;
  var $E;
  l6.log.makeLogger = function (A) {
    var B = {
      flags: 0,
      f: A
    };
    l6.log.setLevel(B, "none");
    return B;
  };
  l6.log.setLevel = function (A, B) {
    var Q = false;
    if (A && !(A.flags & l6.log.LEVEL_LOCKED)) {
      for (var Z = 0; Z < l6.log.levels.length; ++Z) {
        var G = l6.log.levels[Z];
        if (B == G) {
          A.level = B;
          Q = true;
          break;
        }
      }
    }
    return Q;
  };
  l6.log.lock = function (A, B) {
    if (typeof B === "undefined" || B) {
      A.flags |= l6.log.LEVEL_LOCKED;
    } else {
      A.flags &= ~l6.log.LEVEL_LOCKED;
    }
  };
  l6.log.addLogger = function (A) {
    VM0.push(A);
  };
  if (typeof console !== "undefined" && "log" in console) {
    if (console.error && console.warn && console.info && console.debug) {
      KM0 = {
        error: console.error,
        warning: console.warn,
        info: console.info,
        debug: console.debug,
        verbose: console.debug
      };
      F01 = function (A, B) {
        l6.log.prepareStandard(B);
        var Q = KM0[B.level];
        var Z = [B.standard];
        Z = Z.concat(B.arguments.slice());
        Q.apply(console, Z);
      };
      $d = l6.log.makeLogger(F01);
    } else {
      F01 = function (B, Q) {
        l6.log.prepareStandardFull(Q);
        console.log(Q.standardFull);
      };
      $d = l6.log.makeLogger(F01);
    }
    l6.log.setLevel($d, "debug");
    l6.log.addLogger($d);
    eY1 = $d;
  } else {
    console = {
      log: function () {}
    };
  }
  var $d;
  var KM0;
  var F01;
  if (eY1 !== null && typeof window !== "undefined" && window.location) {
    X01 = new URL(window.location.href).searchParams;
    if (X01.has("console.level")) {
      l6.log.setLevel(eY1, X01.get("console.level").slice(-1)[0]);
    }
    if (X01.has("console.lock")) {
      HM0 = X01.get("console.lock").slice(-1)[0];
      if (HM0 == "true") {
        l6.log.lock(eY1);
      }
    }
  }
  var X01;
  var HM0;
  l6.log.consoleLogger = eY1;
}