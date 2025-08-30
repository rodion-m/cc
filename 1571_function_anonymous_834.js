G$A => {
  Object.defineProperty(G$A, "__esModule", {
    value: true
  });
  G$A.fromBase64 = undefined;
  var CU9 = GZ();
  var UU9 = /^[A-Za-z0-9+/]*={0,2}$/;
  var EU9 = A => {
    if (A.length * 3 % 4 !== 0) {
      throw new TypeError("Incorrect padding on base64 string.");
    }
    if (!UU9.exec(A)) {
      throw new TypeError("Invalid base64 string.");
    }
    let B = CU9.fromString(A, "base64");
    return new Uint8Array(B.buffer, B.byteOffset, B.byteLength);
  };
  G$A.fromBase64 = EU9;
}