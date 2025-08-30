(JF8, NHA) => {
  var {
    defineProperty: PD1,
    getOwnPropertyDescriptor: VX9,
    getOwnPropertyNames: KX9
  } = Object;
  var HX9 = Object.prototype.hasOwnProperty;
  var wHA = (A, B) => PD1(A, "name", {
    value: B,
    configurable: true
  });
  var zX9 = (A, B) => {
    for (var Q in B) {
      PD1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var DX9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of KX9(B)) {
        if (!HX9.call(A, G) && G !== Q) {
          PD1(A, G, {
            get: () => B[G],
            enumerable: !(Z = VX9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var CX9 = A => DX9(PD1({}, "__esModule", {
    value: true
  }), A);
  var qHA = {};
  zX9(qHA, {
    fromArrayBuffer: () => EX9,
    fromString: () => $X9
  });
  NHA.exports = CX9(qHA);
  var UX9 = $HA();
  var mo1 = X1("buffer");
  var EX9 = wHA((A, B = 0, Q = A.byteLength - B) => {
    if (!UX9.isArrayBuffer(A)) {
      throw new TypeError(`The "input" argument must be ArrayBuffer. Received type ${typeof A} (${A})`);
    }
    return mo1.Buffer.from(A, B, Q);
  }, "fromArrayBuffer");
  var $X9 = wHA((A, B) => {
    if (typeof A !== "string") {
      throw new TypeError(`The "input" argument must be of type string. Received type ${typeof A} (${A})`);
    }
    if (B) {
      return mo1.Buffer.from(A, B);
    } else {
      return mo1.Buffer.from(A);
    }
  }, "fromString");
}