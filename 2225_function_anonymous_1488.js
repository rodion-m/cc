(fl8, ib2) => {
  var {
    defineProperty: OP1,
    getOwnPropertyDescriptor: t76,
    getOwnPropertyNames: e76
  } = Object;
  var A36 = Object.prototype.hasOwnProperty;
  var lb2 = (A, B) => OP1(A, "name", {
    value: B,
    configurable: true
  });
  var B36 = (A, B) => {
    for (var Q in B) {
      OP1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Q36 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of e76(B)) {
        if (!A36.call(A, G) && G !== Q) {
          OP1(A, G, {
            get: () => B[G],
            enumerable: !(Z = t76(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Z36 = A => Q36(OP1({}, "__esModule", {
    value: true
  }), A);
  var pb2 = {};
  B36(pb2, {
    fromArrayBuffer: () => Y36,
    fromString: () => I36
  });
  ib2.exports = Z36(pb2);
  var G36 = cb2();
  var BX0 = X1("buffer");
  var Y36 = lb2((A, B = 0, Q = A.byteLength - B) => {
    if (!G36.isArrayBuffer(A)) {
      throw new TypeError(`The "input" argument must be ArrayBuffer. Received type ${typeof A} (${A})`);
    }
    return BX0.Buffer.from(A, B, Q);
  }, "fromArrayBuffer");
  var I36 = lb2((A, B) => {
    if (typeof A !== "string") {
      throw new TypeError(`The "input" argument must be of type string. Received type ${typeof A} (${A})`);
    }
    if (B) {
      return BX0.Buffer.from(A, B);
    } else {
      return BX0.Buffer.from(A);
    }
  }, "fromString");
}