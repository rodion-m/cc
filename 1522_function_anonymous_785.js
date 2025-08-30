LHA => {
  Object.defineProperty(LHA, "__esModule", {
    value: true
  });
  LHA.fromBase64 = undefined;
  var wX9 = GZ();
  var qX9 = /^[A-Za-z0-9+/]*={0,2}$/;
  var NX9 = A => {
    if (A.length * 3 % 4 !== 0) {
      throw new TypeError("Incorrect padding on base64 string.");
    }
    if (!qX9.exec(A)) {
      throw new TypeError("Invalid base64 string.");
    }
    let B = wX9.fromString(A, "base64");
    return new Uint8Array(B.buffer, B.byteOffset, B.byteLength);
  };
  LHA.fromBase64 = NX9;
}