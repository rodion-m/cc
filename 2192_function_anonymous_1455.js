C_2 => {
  Object.defineProperty(C_2, "__esModule", {
    value: true
  });
  C_2.toBase64 = undefined;
  var E46 = GZ();
  var $46 = mB();
  var w46 = A => {
    let B;
    if (typeof A === "string") {
      B = $46.fromUtf8(A);
    } else {
      B = A;
    }
    if (typeof B !== "object" || typeof B.byteOffset !== "number" || typeof B.byteLength !== "number") {
      throw new Error("@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.");
    }
    return E46.fromArrayBuffer(B.buffer, B.byteOffset, B.byteLength).toString("base64");
  };
  C_2.toBase64 = w46;
}