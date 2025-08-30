qCA => {
  Object.defineProperty(qCA, "__esModule", {
    value: true
  });
  qCA.toBase64 = undefined;
  var Az9 = GZ();
  var Bz9 = mB();
  var Qz9 = A => {
    let B;
    if (typeof A === "string") {
      B = Bz9.fromUtf8(A);
    } else {
      B = A;
    }
    if (typeof B !== "object" || typeof B.byteOffset !== "number" || typeof B.byteLength !== "number") {
      throw new Error("@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.");
    }
    return Az9.fromArrayBuffer(B.buffer, B.byteOffset, B.byteLength).toString("base64");
  };
  qCA.toBase64 = Qz9;
}