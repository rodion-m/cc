(cF8, fDA) => {
  var {
    defineProperty: lD1,
    getOwnPropertyDescriptor: CK9,
    getOwnPropertyNames: UK9
  } = Object;
  var EK9 = Object.prototype.hasOwnProperty;
  var kDA = (A, B) => lD1(A, "name", {
    value: B,
    configurable: true
  });
  var $K9 = (A, B) => {
    for (var Q in B) {
      lD1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var wK9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of UK9(B)) {
        if (!EK9.call(A, G) && G !== Q) {
          lD1(A, G, {
            get: () => B[G],
            enumerable: !(Z = CK9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var qK9 = A => wK9(lD1({}, "__esModule", {
    value: true
  }), A);
  var _DA = {};
  $K9(_DA, {
    fromHex: () => vDA,
    toHex: () => bDA
  });
  fDA.exports = qK9(_DA);
  var xDA = {};
  var Bt1 = {};
  for (let A = 0; A < 256; A++) {
    let B = A.toString(16).toLowerCase();
    if (B.length === 1) {
      B = `0${B}`;
    }
    xDA[A] = B;
    Bt1[B] = A;
  }
  function vDA(A) {
    if (A.length % 2 !== 0) {
      throw new Error("Hex encoded strings must have an even number length");
    }
    let B = new Uint8Array(A.length / 2);
    for (let Q = 0; Q < A.length; Q += 2) {
      let Z = A.slice(Q, Q + 2).toLowerCase();
      if (Z in Bt1) {
        B[Q / 2] = Bt1[Z];
      } else {
        throw new Error(`Cannot decode unrecognized sequence ${Z} as hexadecimal`);
      }
    }
    return B;
  }
  kDA(vDA, "fromHex");
  function bDA(A) {
    let B = "";
    for (let Q = 0; Q < A.byteLength; Q++) {
      B += xDA[A[Q]];
    }
    return B;
  }
  kDA(bDA, "toHex");
}