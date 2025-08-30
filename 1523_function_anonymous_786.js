(FF8, SHA) => {
  var {
    defineProperty: SD1,
    getOwnPropertyDescriptor: LX9,
    getOwnPropertyNames: MX9
  } = Object;
  var OX9 = Object.prototype.hasOwnProperty;
  var do1 = (A, B) => SD1(A, "name", {
    value: B,
    configurable: true
  });
  var RX9 = (A, B) => {
    for (var Q in B) {
      SD1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var TX9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of MX9(B)) {
        if (!OX9.call(A, G) && G !== Q) {
          SD1(A, G, {
            get: () => B[G],
            enumerable: !(Z = LX9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var PX9 = A => TX9(SD1({}, "__esModule", {
    value: true
  }), A);
  var RHA = {};
  RX9(RHA, {
    fromUtf8: () => PHA,
    toUint8Array: () => SX9,
    toUtf8: () => jX9
  });
  SHA.exports = PX9(RHA);
  var THA = GZ();
  var PHA = do1(A => {
    let B = THA.fromString(A, "utf8");
    return new Uint8Array(B.buffer, B.byteOffset, B.byteLength / Uint8Array.BYTES_PER_ELEMENT);
  }, "fromUtf8");
  var SX9 = do1(A => {
    if (typeof A === "string") {
      return PHA(A);
    }
    if (ArrayBuffer.isView(A)) {
      return new Uint8Array(A.buffer, A.byteOffset, A.byteLength / Uint8Array.BYTES_PER_ELEMENT);
    }
    return new Uint8Array(A);
  }, "toUint8Array");
  var jX9 = do1(A => {
    if (typeof A === "string") {
      return A;
    }
    if (typeof A !== "object" || typeof A.byteOffset !== "number" || typeof A.byteLength !== "number") {
      throw new Error("@smithy/util-utf8: toUtf8 encoder function only accepts string | Uint8Array.");
    }
    return THA.fromArrayBuffer(A.buffer, A.byteOffset, A.byteLength).toString("utf8");
  }, "toUtf8");
}