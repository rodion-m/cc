(aF8, PN) => {
  var {
    defineProperty: pD1,
    getOwnPropertyDescriptor: bK9,
    getOwnPropertyNames: fK9
  } = Object;
  var hK9 = Object.prototype.hasOwnProperty;
  var Yt1 = (A, B) => pD1(A, "name", {
    value: B,
    configurable: true
  });
  var gK9 = (A, B) => {
    for (var Q in B) {
      pD1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Zt1 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of fK9(B)) {
        if (!hK9.call(A, G) && G !== Q) {
          pD1(A, G, {
            get: () => B[G],
            enumerable: !(Z = bK9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var ly = (A, B, Q) => {
    Zt1(A, B, "default");
    return Q && Zt1(Q, B, "default");
  };
  var uK9 = A => Zt1(pD1({}, "__esModule", {
    value: true
  }), A);
  var TN = {};
  gK9(TN, {
    Uint8ArrayBlobAdapter: () => Gt1
  });
  PN.exports = uK9(TN);
  var ACA = An();
  var BCA = mB();
  function QCA(A, B = "utf-8") {
    if (B === "base64") {
      return ACA.toBase64(A);
    }
    return BCA.toUtf8(A);
  }
  Yt1(QCA, "transformToString");
  function ZCA(A, B) {
    if (B === "base64") {
      return Gt1.mutate(ACA.fromBase64(A));
    }
    return Gt1.mutate(BCA.fromUtf8(A));
  }
  Yt1(ZCA, "transformFromString");
  var Gt1 = class A extends Uint8Array {
    static {
      Yt1(this, "Uint8ArrayBlobAdapter");
    }
    static fromString(B, Q = "utf-8") {
      switch (typeof B) {
        case "string":
          return ZCA(B, Q);
        default:
          throw new Error(`Unsupported conversion from ${typeof B} to Uint8ArrayBlobAdapter.`);
      }
    }
    static mutate(B) {
      Object.setPrototypeOf(B, A.prototype);
      return B;
    }
    transformToString(B = "utf-8") {
      return QCA(this, B);
    }
  };
  ly(TN, po1(), PN.exports);
  ly(TN, aHA(), PN.exports);
  ly(TN, IzA(), PN.exports);
  ly(TN, XzA(), PN.exports);
  ly(TN, DzA(), PN.exports);
  ly(TN, nDA(), PN.exports);
  ly(TN, eDA(), PN.exports);
  ly(TN, uy(), PN.exports);
}