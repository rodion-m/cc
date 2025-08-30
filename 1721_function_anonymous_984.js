EuA => {
  Object.defineProperty(EuA, "__esModule", {
    value: true
  });
  EuA.fromBase64 = undefined;
  var Qo9 = GZ();
  var Zo9 = /^[A-Za-z0-9+/]*={0,2}$/;
  var Go9 = A => {
    if (A.length * 3 % 4 !== 0) {
      throw new TypeError("Incorrect padding on base64 string.");
    }
    if (!Zo9.exec(A)) {
      throw new TypeError("Invalid base64 string.");
    }
    let B = Qo9.fromString(A, "base64");
    return new Uint8Array(B.buffer, B.byteOffset, B.byteLength);
  };
  EuA.fromBase64 = Go9;
}