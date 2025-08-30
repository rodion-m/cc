GC2 => {
  Object.defineProperty(GC2, "__esModule", {
    value: true
  });
  GC2.toBase64 = undefined;
  var cg4 = GZ();
  var lg4 = mB();
  var pg4 = A => {
    let B;
    if (typeof A === "string") {
      B = lg4.fromUtf8(A);
    } else {
      B = A;
    }
    if (typeof B !== "object" || typeof B.byteOffset !== "number" || typeof B.byteLength !== "number") {
      throw new Error("@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.");
    }
    return cg4.fromArrayBuffer(B.buffer, B.byteOffset, B.byteLength).toString("base64");
  };
  GC2.toBase64 = pg4;
}