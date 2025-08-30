(Yp8, pg2) => {
  var {
    defineProperty: aP1,
    getOwnPropertyDescriptor: EY6,
    getOwnPropertyNames: $Y6
  } = Object;
  var wY6 = Object.prototype.hasOwnProperty;
  var cg2 = (A, B) => aP1(A, "name", {
    value: B,
    configurable: true
  });
  var qY6 = (A, B) => {
    for (var Q in B) {
      aP1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var NY6 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of $Y6(B)) {
        if (!wY6.call(A, G) && G !== Q) {
          aP1(A, G, {
            get: () => B[G],
            enumerable: !(Z = EY6(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var LY6 = A => NY6(aP1({}, "__esModule", {
    value: true
  }), A);
  var lg2 = {};
  qY6(lg2, {
    fromArrayBuffer: () => OY6,
    fromString: () => RY6
  });
  pg2.exports = LY6(lg2);
  var MY6 = dg2();
  var jX0 = X1("buffer");
  var OY6 = cg2((A, B = 0, Q = A.byteLength - B) => {
    if (!MY6.isArrayBuffer(A)) {
      throw new TypeError(`The "input" argument must be ArrayBuffer. Received type ${typeof A} (${A})`);
    }
    return jX0.Buffer.from(A, B, Q);
  }, "fromArrayBuffer");
  var RY6 = cg2((A, B) => {
    if (typeof A !== "string") {
      throw new TypeError(`The "input" argument must be of type string. Received type ${typeof A} (${A})`);
    }
    if (B) {
      return jX0.Buffer.from(A, B);
    } else {
      return jX0.Buffer.from(A);
    }
  }, "fromString");
}