(hl8, rb2) => {
  var {
    defineProperty: RP1,
    getOwnPropertyDescriptor: W36,
    getOwnPropertyNames: J36
  } = Object;
  var X36 = Object.prototype.hasOwnProperty;
  var ZX0 = (A, B) => RP1(A, "name", {
    value: B,
    configurable: true
  });
  var F36 = (A, B) => {
    for (var Q in B) {
      RP1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var V36 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of J36(B)) {
        if (!X36.call(A, G) && G !== Q) {
          RP1(A, G, {
            get: () => B[G],
            enumerable: !(Z = W36(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var K36 = A => V36(RP1({}, "__esModule", {
    value: true
  }), A);
  var nb2 = {};
  F36(nb2, {
    fromUtf8: () => sb2,
    toUint8Array: () => H36,
    toUtf8: () => z36
  });
  rb2.exports = K36(nb2);
  var ab2 = QX0();
  var sb2 = ZX0(A => {
    let B = ab2.fromString(A, "utf8");
    return new Uint8Array(B.buffer, B.byteOffset, B.byteLength / Uint8Array.BYTES_PER_ELEMENT);
  }, "fromUtf8");
  var H36 = ZX0(A => {
    if (typeof A === "string") {
      return sb2(A);
    }
    if (ArrayBuffer.isView(A)) {
      return new Uint8Array(A.buffer, A.byteOffset, A.byteLength / Uint8Array.BYTES_PER_ELEMENT);
    }
    return new Uint8Array(A);
  }, "toUint8Array");
  var z36 = ZX0(A => {
    if (typeof A === "string") {
      return A;
    }
    if (typeof A !== "object" || typeof A.byteOffset !== "number" || typeof A.byteLength !== "number") {
      throw new Error("@smithy/util-utf8: toUtf8 encoder function only accepts string | Uint8Array.");
    }
    return ab2.fromArrayBuffer(A.buffer, A.byteOffset, A.byteLength).toString("utf8");
  }, "toUtf8");
}