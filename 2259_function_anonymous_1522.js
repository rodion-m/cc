Hm2 => {
  Object.defineProperty(Hm2, "__esModule", {
    value: true
  });
  Hm2.toBase64 = undefined;
  var NJ6 = GZ();
  var LJ6 = mB();
  var MJ6 = A => {
    let B;
    if (typeof A === "string") {
      B = LJ6.fromUtf8(A);
    } else {
      B = A;
    }
    if (typeof B !== "object" || typeof B.byteOffset !== "number" || typeof B.byteLength !== "number") {
      throw new Error("@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.");
    }
    return NJ6.fromArrayBuffer(B.buffer, B.byteOffset, B.byteLength).toString("base64");
  };
  Hm2.toBase64 = MJ6;
}