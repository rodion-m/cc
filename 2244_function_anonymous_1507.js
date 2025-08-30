(Ip8, rg2) => {
  var {
    defineProperty: sP1,
    getOwnPropertyDescriptor: TY6,
    getOwnPropertyNames: PY6
  } = Object;
  var SY6 = Object.prototype.hasOwnProperty;
  var yX0 = (A, B) => sP1(A, "name", {
    value: B,
    configurable: true
  });
  var jY6 = (A, B) => {
    for (var Q in B) {
      sP1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var yY6 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of PY6(B)) {
        if (!SY6.call(A, G) && G !== Q) {
          sP1(A, G, {
            get: () => B[G],
            enumerable: !(Z = TY6(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var kY6 = A => yY6(sP1({}, "__esModule", {
    value: true
  }), A);
  var ng2 = {};
  jY6(ng2, {
    fromUtf8: () => sg2,
    toUint8Array: () => _Y6,
    toUtf8: () => xY6
  });
  rg2.exports = kY6(ng2);
  var ag2 = ig2();
  var sg2 = yX0(A => {
    let B = ag2.fromString(A, "utf8");
    return new Uint8Array(B.buffer, B.byteOffset, B.byteLength / Uint8Array.BYTES_PER_ELEMENT);
  }, "fromUtf8");
  var _Y6 = yX0(A => {
    if (typeof A === "string") {
      return sg2(A);
    }
    if (ArrayBuffer.isView(A)) {
      return new Uint8Array(A.buffer, A.byteOffset, A.byteLength / Uint8Array.BYTES_PER_ELEMENT);
    }
    return new Uint8Array(A);
  }, "toUint8Array");
  var xY6 = yX0(A => {
    if (typeof A === "string") {
      return A;
    }
    if (typeof A !== "object" || typeof A.byteOffset !== "number" || typeof A.byteLength !== "number") {
      throw new Error("@smithy/util-utf8: toUtf8 encoder function only accepts string | Uint8Array.");
    }
    return ag2.fromArrayBuffer(A.buffer, A.byteOffset, A.byteLength).toString("utf8");
  }, "toUtf8");
}