W$A => {
  Object.defineProperty(W$A, "__esModule", {
    value: true
  });
  W$A.toBase64 = undefined;
  var $U9 = GZ();
  var wU9 = mB();
  var qU9 = A => {
    let B;
    if (typeof A === "string") {
      B = wU9.fromUtf8(A);
    } else {
      B = A;
    }
    if (typeof B !== "object" || typeof B.byteOffset !== "number" || typeof B.byteLength !== "number") {
      throw new Error("@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.");
    }
    return $U9.fromArrayBuffer(B.buffer, B.byteOffset, B.byteLength).toString("base64");
  };
  W$A.toBase64 = qU9;
}