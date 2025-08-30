(pH8, WOA) => {
  var {
    defineProperty: zU1,
    getOwnPropertyDescriptor: dP9,
    getOwnPropertyNames: cP9
  } = Object;
  var lP9 = Object.prototype.hasOwnProperty;
  var pP9 = (A, B) => zU1(A, "name", {
    value: B,
    configurable: true
  });
  var iP9 = (A, B) => {
    for (var Q in B) {
      zU1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var nP9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of cP9(B)) {
        if (!lP9.call(A, G) && G !== Q) {
          zU1(A, G, {
            get: () => B[G],
            enumerable: !(Z = dP9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var aP9 = A => nP9(zU1({}, "__esModule", {
    value: true
  }), A);
  var IOA = {};
  iP9(IOA, {
    calculateBodyLength: () => sP9
  });
  WOA.exports = aP9(IOA);
  var YOA = X1("fs");
  var sP9 = pP9(A => {
    if (!A) {
      return 0;
    }
    if (typeof A === "string") {
      return Buffer.byteLength(A);
    } else if (typeof A.byteLength === "number") {
      return A.byteLength;
    } else if (typeof A.size === "number") {
      return A.size;
    } else if (typeof A.start === "number" && typeof A.end === "number") {
      return A.end + 1 - A.start;
    } else if (typeof A.path === "string" || Buffer.isBuffer(A.path)) {
      return YOA.lstatSync(A.path).size;
    } else if (typeof A.fd === "number") {
      return YOA.fstatSync(A.fd).size;
    }
    throw new Error(`Body Length computation failed for ${A}`);
  }, "calculateBodyLength");
}