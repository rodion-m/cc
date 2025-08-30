quA => {
  Object.defineProperty(quA, "__esModule", {
    value: true
  });
  quA.toBase64 = undefined;
  var Yo9 = GZ();
  var Io9 = mB();
  var Wo9 = A => {
    let B;
    if (typeof A === "string") {
      B = Io9.fromUtf8(A);
    } else {
      B = A;
    }
    if (typeof B !== "object" || typeof B.byteOffset !== "number" || typeof B.byteLength !== "number") {
      throw new Error("@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.");
    }
    return Yo9.fromArrayBuffer(B.buffer, B.byteOffset, B.byteLength).toString("base64");
  };
  quA.toBase64 = Wo9;
}