Fm2 => {
  Object.defineProperty(Fm2, "__esModule", {
    value: true
  });
  Fm2.fromBase64 = undefined;
  var $J6 = GZ();
  var wJ6 = /^[A-Za-z0-9+/]*={0,2}$/;
  var qJ6 = A => {
    if (A.length * 3 % 4 !== 0) {
      throw new TypeError("Incorrect padding on base64 string.");
    }
    if (!wJ6.exec(A)) {
      throw new TypeError("Invalid base64 string.");
    }
    let B = $J6.fromString(A, "base64");
    return new Uint8Array(B.buffer, B.byteOffset, B.byteLength);
  };
  Fm2.fromBase64 = qJ6;
}