ndA => {
  Object.defineProperty(ndA, "__esModule", {
    value: true
  });
  ndA.fromBase64 = undefined;
  var z14 = GZ();
  var D14 = /^[A-Za-z0-9+/]*={0,2}$/;
  var C14 = A => {
    if (A.length * 3 % 4 !== 0) {
      throw new TypeError("Incorrect padding on base64 string.");
    }
    if (!D14.exec(A)) {
      throw new TypeError("Invalid base64 string.");
    }
    let B = z14.fromString(A, "base64");
    return new Uint8Array(B.buffer, B.byteOffset, B.byteLength);
  };
  ndA.fromBase64 = C14;
}