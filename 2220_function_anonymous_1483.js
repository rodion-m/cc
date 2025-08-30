(kl8, Sb2) => {
  var {
    defineProperty: qP1,
    getOwnPropertyDescriptor: L76,
    getOwnPropertyNames: M76
  } = Object;
  var O76 = Object.prototype.hasOwnProperty;
  var rJ0 = (A, B) => qP1(A, "name", {
    value: B,
    configurable: true
  });
  var R76 = (A, B) => {
    for (var Q in B) {
      qP1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var T76 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of M76(B)) {
        if (!O76.call(A, G) && G !== Q) {
          qP1(A, G, {
            get: () => B[G],
            enumerable: !(Z = L76(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var P76 = A => T76(qP1({}, "__esModule", {
    value: true
  }), A);
  var Rb2 = {};
  R76(Rb2, {
    fromUtf8: () => Pb2,
    toUint8Array: () => S76,
    toUtf8: () => j76
  });
  Sb2.exports = P76(Rb2);
  var Tb2 = wP1();
  var Pb2 = rJ0(A => {
    let B = Tb2.fromString(A, "utf8");
    return new Uint8Array(B.buffer, B.byteOffset, B.byteLength / Uint8Array.BYTES_PER_ELEMENT);
  }, "fromUtf8");
  var S76 = rJ0(A => {
    if (typeof A === "string") {
      return Pb2(A);
    }
    if (ArrayBuffer.isView(A)) {
      return new Uint8Array(A.buffer, A.byteOffset, A.byteLength / Uint8Array.BYTES_PER_ELEMENT);
    }
    return new Uint8Array(A);
  }, "toUint8Array");
  var j76 = rJ0(A => {
    if (typeof A === "string") {
      return A;
    }
    if (typeof A !== "object" || typeof A.byteOffset !== "number" || typeof A.byteLength !== "number") {
      throw new Error("@smithy/util-utf8: toUtf8 encoder function only accepts string | Uint8Array.");
    }
    return Tb2.fromArrayBuffer(A.buffer, A.byteOffset, A.byteLength).toString("utf8");
  }, "toUtf8");
}