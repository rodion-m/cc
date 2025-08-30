(ll8, yP1) => {
  var {
    defineProperty: SP1,
    getOwnPropertyDescriptor: QZ6,
    getOwnPropertyNames: ZZ6
  } = Object;
  var GZ6 = Object.prototype.hasOwnProperty;
  var KX0 = (A, B) => SP1(A, "name", {
    value: B,
    configurable: true
  });
  var YZ6 = (A, B) => {
    for (var Q in B) {
      SP1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var FX0 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of ZZ6(B)) {
        if (!GZ6.call(A, G) && G !== Q) {
          SP1(A, G, {
            get: () => B[G],
            enumerable: !(Z = QZ6(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Sf2 = (A, B, Q) => {
    FX0(A, B, "default");
    return Q && FX0(Q, B, "default");
  };
  var IZ6 = A => FX0(SP1({}, "__esModule", {
    value: true
  }), A);
  var jP1 = {};
  YZ6(jP1, {
    Uint8ArrayBlobAdapter: () => VX0
  });
  yP1.exports = IZ6(jP1);
  var jf2 = eJ0();
  var yf2 = ob2();
  function kf2(A, B = "utf-8") {
    if (B === "base64") {
      return jf2.toBase64(A);
    }
    return yf2.toUtf8(A);
  }
  KX0(kf2, "transformToString");
  function _f2(A, B) {
    if (B === "base64") {
      return VX0.mutate(jf2.fromBase64(A));
    }
    return VX0.mutate(yf2.fromUtf8(A));
  }
  KX0(_f2, "transformFromString");
  var xf2 = class A extends Uint8Array {
    static fromString(B, Q = "utf-8") {
      switch (typeof B) {
        case "string":
          return _f2(B, Q);
        default:
          throw new Error(`Unsupported conversion from ${typeof B} to Uint8ArrayBlobAdapter.`);
      }
    }
    static mutate(B) {
      Object.setPrototypeOf(B, A.prototype);
      return B;
    }
    transformToString(B = "utf-8") {
      return kf2(this, B);
    }
  };
  KX0(xf2, "Uint8ArrayBlobAdapter");
  var VX0 = xf2;
  Sf2(jP1, Af2(), yP1.exports);
  Sf2(jP1, Pf2(), yP1.exports);
}