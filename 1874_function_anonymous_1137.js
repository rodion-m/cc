pB2 => {
  Object.defineProperty(pB2, "__esModule", {
    value: true
  });
  pB2.fromBase64 = undefined;
  var SV4 = GZ();
  var jV4 = /^[A-Za-z0-9+/]*={0,2}$/;
  var yV4 = A => {
    if (A.length * 3 % 4 !== 0) {
      throw new TypeError("Incorrect padding on base64 string.");
    }
    if (!jV4.exec(A)) {
      throw new TypeError("Invalid base64 string.");
    }
    let B = SV4.fromString(A, "base64");
    return new Uint8Array(B.buffer, B.byteOffset, B.byteLength);
  };
  pB2.fromBase64 = yV4;
}