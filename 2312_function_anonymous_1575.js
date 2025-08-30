(qV0, An2) => {
  /*! safe-buffer. MIT License. Feross Aboukhadijeh <https://feross.org/opensource> */
  var Xj1 = X1("buffer");
  var YM = Xj1.Buffer;
  function ei2(A, B) {
    for (var Q in A) {
      B[Q] = A[Q];
    }
  }
  if (YM.from && YM.alloc && YM.allocUnsafe && YM.allocUnsafeSlow) {
    An2.exports = Xj1;
  } else {
    ei2(Xj1, qV0);
    qV0.Buffer = gu;
  }
  function gu(A, B, Q) {
    return YM(A, B, Q);
  }
  gu.prototype = Object.create(YM.prototype);
  ei2(YM, gu);
  gu.from = function (A, B, Q) {
    if (typeof A === "number") {
      throw new TypeError("Argument must not be a number");
    }
    return YM(A, B, Q);
  };
  gu.alloc = function (A, B, Q) {
    if (typeof A !== "number") {
      throw new TypeError("Argument must be a number");
    }
    var Z = YM(A);
    if (B !== undefined) {
      if (typeof Q === "string") {
        Z.fill(B, Q);
      } else {
        Z.fill(B);
      }
    } else {
      Z.fill(0);
    }
    return Z;
  };
  gu.allocUnsafe = function (A) {
    if (typeof A !== "number") {
      throw new TypeError("Argument must be a number");
    }
    return YM(A);
  };
  gu.allocUnsafeSlow = function (A) {
    if (typeof A !== "number") {
      throw new TypeError("Argument must be a number");
    }
    return Xj1.SlowBuffer(A);
  };
}