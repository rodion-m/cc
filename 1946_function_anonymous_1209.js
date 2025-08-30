kY2 => {
  Object.defineProperty(kY2, "__esModule", {
    value: true
  });
  kY2.fromBase64 = undefined;
  var IO4 = GZ();
  var WO4 = /^[A-Za-z0-9+/]*={0,2}$/;
  var JO4 = A => {
    if (A.length * 3 % 4 !== 0) {
      throw new TypeError("Incorrect padding on base64 string.");
    }
    if (!WO4.exec(A)) {
      throw new TypeError("Invalid base64 string.");
    }
    let B = IO4.fromString(A, "base64");
    return new Uint8Array(B.buffer, B.byteOffset, B.byteLength);
  };
  kY2.fromBase64 = JO4;
}