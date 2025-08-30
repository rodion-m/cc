Lb2 => {
  Object.defineProperty(Lb2, "__esModule", {
    value: true
  });
  Lb2.fromBase64 = undefined;
  var w76 = wP1();
  var q76 = /^[A-Za-z0-9+/]*={0,2}$/;
  var N76 = A => {
    if (A.length * 3 % 4 !== 0) {
      throw new TypeError("Incorrect padding on base64 string.");
    }
    if (!q76.exec(A)) {
      throw new TypeError("Invalid base64 string.");
    }
    let B = w76.fromString(A, "base64");
    return new Uint8Array(B.buffer, B.byteOffset, B.byteLength);
  };
  Lb2.fromBase64 = N76;
}