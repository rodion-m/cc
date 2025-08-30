aB2 => {
  Object.defineProperty(aB2, "__esModule", {
    value: true
  });
  aB2.toBase64 = undefined;
  var kV4 = GZ();
  var _V4 = mB();
  var xV4 = A => {
    let B;
    if (typeof A === "string") {
      B = _V4.fromUtf8(A);
    } else {
      B = A;
    }
    if (typeof B !== "object" || typeof B.byteOffset !== "number" || typeof B.byteLength !== "number") {
      throw new Error("@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.");
    }
    return kV4.fromArrayBuffer(B.buffer, B.byteOffset, B.byteLength).toString("base64");
  };
  aB2.toBase64 = xV4;
}