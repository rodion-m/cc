(Xl8, Nx2) => {
  var {
    defineProperty: ZP1,
    getOwnPropertyDescriptor: s66,
    getOwnPropertyNames: r66
  } = Object;
  var o66 = Object.prototype.hasOwnProperty;
  var Ux2 = (A, B) => ZP1(A, "name", {
    value: B,
    configurable: true
  });
  var t66 = (A, B) => {
    for (var Q in B) {
      ZP1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var e66 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of r66(B)) {
        if (!o66.call(A, G) && G !== Q) {
          ZP1(A, G, {
            get: () => B[G],
            enumerable: !(Z = s66(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var A56 = A => e66(ZP1({}, "__esModule", {
    value: true
  }), A);
  var Ex2 = {};
  t66(Ex2, {
    fromHex: () => wx2,
    toHex: () => qx2
  });
  Nx2.exports = A56(Ex2);
  var $x2 = {};
  var _J0 = {};
  for (let A = 0; A < 256; A++) {
    let B = A.toString(16).toLowerCase();
    if (B.length === 1) {
      B = `0${B}`;
    }
    $x2[A] = B;
    _J0[B] = A;
  }
  function wx2(A) {
    if (A.length % 2 !== 0) {
      throw new Error("Hex encoded strings must have an even number length");
    }
    let B = new Uint8Array(A.length / 2);
    for (let Q = 0; Q < A.length; Q += 2) {
      let Z = A.slice(Q, Q + 2).toLowerCase();
      if (Z in _J0) {
        B[Q / 2] = _J0[Z];
      } else {
        throw new Error(`Cannot decode unrecognized sequence ${Z} as hexadecimal`);
      }
    }
    return B;
  }
  Ux2(wx2, "fromHex");
  function qx2(A) {
    let B = "";
    for (let Q = 0; Q < A.byteLength; Q++) {
      B += $x2[A[Q]];
    }
    return B;
  }
  Ux2(qx2, "toHex");
}