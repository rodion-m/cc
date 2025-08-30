qCB => {
  Object.defineProperty(qCB, "__esModule", {
    value: true
  });
  qCB.hexToBinary = undefined;
  function wCB(A) {
    if (A >= 48 && A <= 57) {
      return A - 48;
    }
    if (A >= 97 && A <= 102) {
      return A - 87;
    }
    return A - 55;
  }
  function r25(A) {
    let B = new Uint8Array(A.length / 2);
    let Q = 0;
    for (let Z = 0; Z < A.length; Z += 2) {
      let G = wCB(A.charCodeAt(Z));
      let Y = wCB(A.charCodeAt(Z + 1));
      B[Q++] = G << 4 | Y;
    }
    return B;
  }
  qCB.hexToBinary = r25;
}