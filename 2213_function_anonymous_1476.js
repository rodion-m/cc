(Ol8, dv2) => {
  var {
    defineProperty: HP1,
    getOwnPropertyDescriptor: K86,
    getOwnPropertyNames: H86
  } = Object;
  var z86 = Object.prototype.hasOwnProperty;
  var fv2 = (A, B) => HP1(A, "name", {
    value: B,
    configurable: true
  });
  var D86 = (A, B) => {
    for (var Q in B) {
      HP1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var C86 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of H86(B)) {
        if (!z86.call(A, G) && G !== Q) {
          HP1(A, G, {
            get: () => B[G],
            enumerable: !(Z = K86(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var U86 = A => C86(HP1({}, "__esModule", {
    value: true
  }), A);
  var hv2 = {};
  D86(hv2, {
    fromHex: () => uv2,
    toHex: () => mv2
  });
  dv2.exports = U86(hv2);
  var gv2 = {};
  var iJ0 = {};
  for (let A = 0; A < 256; A++) {
    let B = A.toString(16).toLowerCase();
    if (B.length === 1) {
      B = `0${B}`;
    }
    gv2[A] = B;
    iJ0[B] = A;
  }
  function uv2(A) {
    if (A.length % 2 !== 0) {
      throw new Error("Hex encoded strings must have an even number length");
    }
    let B = new Uint8Array(A.length / 2);
    for (let Q = 0; Q < A.length; Q += 2) {
      let Z = A.slice(Q, Q + 2).toLowerCase();
      if (Z in iJ0) {
        B[Q / 2] = iJ0[Z];
      } else {
        throw new Error(`Cannot decode unrecognized sequence ${Z} as hexadecimal`);
      }
    }
    return B;
  }
  fv2(uv2, "fromHex");
  function mv2(A) {
    let B = "";
    for (let Q = 0; Q < A.byteLength; Q++) {
      B += gv2[A[Q]];
    }
    return B;
  }
  fv2(mv2, "toHex");
}