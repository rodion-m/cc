H_2 => {
  Object.defineProperty(H_2, "__esModule", {
    value: true
  });
  H_2.fromBase64 = undefined;
  var D46 = GZ();
  var C46 = /^[A-Za-z0-9+/]*={0,2}$/;
  var U46 = A => {
    if (A.length * 3 % 4 !== 0) {
      throw new TypeError("Incorrect padding on base64 string.");
    }
    if (!C46.exec(A)) {
      throw new TypeError("Invalid base64 string.");
    }
    let B = D46.fromString(A, "base64");
    return new Uint8Array(B.buffer, B.byteOffset, B.byteLength);
  };
  H_2.fromBase64 = U46;
}