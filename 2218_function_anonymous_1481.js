(jl8, Nb2) => {
  var {
    defineProperty: $P1,
    getOwnPropertyDescriptor: V76,
    getOwnPropertyNames: K76
  } = Object;
  var H76 = Object.prototype.hasOwnProperty;
  var wb2 = (A, B) => $P1(A, "name", {
    value: B,
    configurable: true
  });
  var z76 = (A, B) => {
    for (var Q in B) {
      $P1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var D76 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of K76(B)) {
        if (!H76.call(A, G) && G !== Q) {
          $P1(A, G, {
            get: () => B[G],
            enumerable: !(Z = V76(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var C76 = A => D76($P1({}, "__esModule", {
    value: true
  }), A);
  var qb2 = {};
  z76(qb2, {
    fromArrayBuffer: () => E76,
    fromString: () => $76
  });
  Nb2.exports = C76(qb2);
  var U76 = $b2();
  var sJ0 = X1("buffer");
  var E76 = wb2((A, B = 0, Q = A.byteLength - B) => {
    if (!U76.isArrayBuffer(A)) {
      throw new TypeError(`The "input" argument must be ArrayBuffer. Received type ${typeof A} (${A})`);
    }
    return sJ0.Buffer.from(A, B, Q);
  }, "fromArrayBuffer");
  var $76 = wb2((A, B) => {
    if (typeof A !== "string") {
      throw new TypeError(`The "input" argument must be of type string. Received type ${typeof A} (${A})`);
    }
    if (B) {
      return sJ0.Buffer.from(A, B);
    } else {
      return sJ0.Buffer.from(A);
    }
  }, "fromString");
}