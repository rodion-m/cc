(Jl8, Cx2) => {
  var {
    defineProperty: QP1,
    getOwnPropertyDescriptor: m66,
    getOwnPropertyNames: d66
  } = Object;
  var c66 = Object.prototype.hasOwnProperty;
  var kJ0 = (A, B) => QP1(A, "name", {
    value: B,
    configurable: true
  });
  var l66 = (A, B) => {
    for (var Q in B) {
      QP1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var p66 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of d66(B)) {
        if (!c66.call(A, G) && G !== Q) {
          QP1(A, G, {
            get: () => B[G],
            enumerable: !(Z = m66(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var i66 = A => p66(QP1({}, "__esModule", {
    value: true
  }), A);
  var Hx2 = {};
  l66(Hx2, {
    fromUtf8: () => Dx2,
    toUint8Array: () => n66,
    toUtf8: () => a66
  });
  Cx2.exports = i66(Hx2);
  var zx2 = Kx2();
  var Dx2 = kJ0(A => {
    let B = zx2.fromString(A, "utf8");
    return new Uint8Array(B.buffer, B.byteOffset, B.byteLength / Uint8Array.BYTES_PER_ELEMENT);
  }, "fromUtf8");
  var n66 = kJ0(A => {
    if (typeof A === "string") {
      return Dx2(A);
    }
    if (ArrayBuffer.isView(A)) {
      return new Uint8Array(A.buffer, A.byteOffset, A.byteLength / Uint8Array.BYTES_PER_ELEMENT);
    }
    return new Uint8Array(A);
  }, "toUint8Array");
  var a66 = kJ0(A => {
    if (typeof A === "string") {
      return A;
    }
    if (typeof A !== "object" || typeof A.byteOffset !== "number" || typeof A.byteLength !== "number") {
      throw new Error("@smithy/util-utf8: toUtf8 encoder function only accepts string | Uint8Array.");
    }
    return zx2.fromArrayBuffer(A.buffer, A.byteOffset, A.byteLength).toString("utf8");
  }, "toUtf8");
}