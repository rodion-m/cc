(SK8, hwA) => {
  var {
    defineProperty: xC1,
    getOwnPropertyDescriptor: hw9,
    getOwnPropertyNames: gw9
  } = Object;
  var uw9 = Object.prototype.hasOwnProperty;
  var vwA = (A, B) => xC1(A, "name", {
    value: B,
    configurable: true
  });
  var mw9 = (A, B) => {
    for (var Q in B) {
      xC1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var dw9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of gw9(B)) {
        if (!uw9.call(A, G) && G !== Q) {
          xC1(A, G, {
            get: () => B[G],
            enumerable: !(Z = hw9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var cw9 = A => dw9(xC1({}, "__esModule", {
    value: true
  }), A);
  var bwA = {};
  mw9(bwA, {
    SelectorType: () => fwA,
    booleanSelector: () => lw9,
    numberSelector: () => pw9
  });
  hwA.exports = cw9(bwA);
  var lw9 = vwA((A, B, Q) => {
    if (!(B in A)) {
      return;
    }
    if (A[B] === "true") {
      return true;
    }
    if (A[B] === "false") {
      return false;
    }
    throw new Error(`Cannot load ${Q} "${B}". Expected "true" or "false", got ${A[B]}.`);
  }, "booleanSelector");
  var pw9 = vwA((A, B, Q) => {
    if (!(B in A)) {
      return;
    }
    let Z = parseInt(A[B], 10);
    if (Number.isNaN(Z)) {
      throw new TypeError(`Cannot load ${Q} '${B}'. Expected number, got '${A[B]}'.`);
    }
    return Z;
  }, "numberSelector");
  var fwA = (A => {
    A.ENV = "env";
    A.CONFIG = "shared config entry";
    return A;
  })(fwA || {});
}