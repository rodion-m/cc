BC2 => {
  Object.defineProperty(BC2, "__esModule", {
    value: true
  });
  BC2.fromBase64 = undefined;
  var ug4 = GZ();
  var mg4 = /^[A-Za-z0-9+/]*={0,2}$/;
  var dg4 = A => {
    if (A.length * 3 % 4 !== 0) {
      throw new TypeError("Incorrect padding on base64 string.");
    }
    if (!mg4.exec(A)) {
      throw new TypeError("Invalid base64 string.");
    }
    let B = ug4.fromString(A, "base64");
    return new Uint8Array(B.buffer, B.byteOffset, B.byteLength);
  };
  BC2.fromBase64 = dg4;
}