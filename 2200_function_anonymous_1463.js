(Wl8, Vx2) => {
  var {
    defineProperty: BP1,
    getOwnPropertyDescriptor: k66,
    getOwnPropertyNames: _66
  } = Object;
  var x66 = Object.prototype.hasOwnProperty;
  var Xx2 = (A, B) => BP1(A, "name", {
    value: B,
    configurable: true
  });
  var v66 = (A, B) => {
    for (var Q in B) {
      BP1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var b66 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of _66(B)) {
        if (!x66.call(A, G) && G !== Q) {
          BP1(A, G, {
            get: () => B[G],
            enumerable: !(Z = k66(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var f66 = A => b66(BP1({}, "__esModule", {
    value: true
  }), A);
  var Fx2 = {};
  v66(Fx2, {
    fromArrayBuffer: () => g66,
    fromString: () => u66
  });
  Vx2.exports = f66(Fx2);
  var h66 = jJ0();
  var yJ0 = X1("buffer");
  var g66 = Xx2((A, B = 0, Q = A.byteLength - B) => {
    if (!h66.isArrayBuffer(A)) {
      throw new TypeError(`The "input" argument must be ArrayBuffer. Received type ${typeof A} (${A})`);
    }
    return yJ0.Buffer.from(A, B, Q);
  }, "fromArrayBuffer");
  var u66 = Xx2((A, B) => {
    if (typeof A !== "string") {
      throw new TypeError(`The "input" argument must be of type string. Received type ${typeof A} (${A})`);
    }
    if (B) {
      return yJ0.Buffer.from(A, B);
    } else {
      return yJ0.Buffer.from(A);
    }
  }, "fromString");
}