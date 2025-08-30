rdA => {
  Object.defineProperty(rdA, "__esModule", {
    value: true
  });
  rdA.toBase64 = undefined;
  var U14 = GZ();
  var E14 = mB();
  var $14 = A => {
    let B;
    if (typeof A === "string") {
      B = E14.fromUtf8(A);
    } else {
      B = A;
    }
    if (typeof B !== "object" || typeof B.byteOffset !== "number" || typeof B.byteLength !== "number") {
      throw new Error("@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.");
    }
    return U14.fromArrayBuffer(B.buffer, B.byteOffset, B.byteLength).toString("base64");
  };
  rdA.toBase64 = $14;
}