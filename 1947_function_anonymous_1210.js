vY2 => {
  Object.defineProperty(vY2, "__esModule", {
    value: true
  });
  vY2.toBase64 = undefined;
  var XO4 = GZ();
  var FO4 = mB();
  var VO4 = A => {
    let B;
    if (typeof A === "string") {
      B = FO4.fromUtf8(A);
    } else {
      B = A;
    }
    if (typeof B !== "object" || typeof B.byteOffset !== "number" || typeof B.byteLength !== "number") {
      throw new Error("@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.");
    }
    return XO4.fromArrayBuffer(B.buffer, B.byteOffset, B.byteLength).toString("base64");
  };
  vY2.toBase64 = VO4;
}