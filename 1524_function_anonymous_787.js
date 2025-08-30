jHA => {
  Object.defineProperty(jHA, "__esModule", {
    value: true
  });
  jHA.toBase64 = undefined;
  var yX9 = GZ();
  var kX9 = mB();
  var _X9 = A => {
    let B;
    if (typeof A === "string") {
      B = kX9.fromUtf8(A);
    } else {
      B = A;
    }
    if (typeof B !== "object" || typeof B.byteOffset !== "number" || typeof B.byteLength !== "number") {
      throw new Error("@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.");
    }
    return yX9.fromArrayBuffer(B.buffer, B.byteOffset, B.byteLength).toString("base64");
  };
  jHA.toBase64 = _X9;
}