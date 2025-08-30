yb2 => {
  Object.defineProperty(yb2, "__esModule", {
    value: true
  });
  yb2.toBase64 = undefined;
  var y76 = wP1();
  var k76 = jb2();
  var _76 = A => {
    let B;
    if (typeof A === "string") {
      B = k76.fromUtf8(A);
    } else {
      B = A;
    }
    if (typeof B !== "object" || typeof B.byteOffset !== "number" || typeof B.byteLength !== "number") {
      throw new Error("@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.");
    }
    return y76.fromArrayBuffer(B.buffer, B.byteOffset, B.byteLength).toString("base64");
  };
  yb2.toBase64 = _76;
}