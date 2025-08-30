ECA => {
  Object.defineProperty(ECA, "__esModule", {
    value: true
  });
  ECA.fromBase64 = undefined;
  var oH9 = GZ();
  var tH9 = /^[A-Za-z0-9+/]*={0,2}$/;
  var eH9 = A => {
    if (A.length * 3 % 4 !== 0) {
      throw new TypeError("Incorrect padding on base64 string.");
    }
    if (!tH9.exec(A)) {
      throw new TypeError("Invalid base64 string.");
    }
    let B = oH9.fromString(A, "base64");
    return new Uint8Array(B.buffer, B.byteOffset, B.byteLength);
  };
  ECA.fromBase64 = eH9;
}