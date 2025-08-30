function _T2(A, B = Number.POSITIVE_INFINITY) {
  let Q = [];
  let Z = 0;
  let G = 0;
  while (Z < A.length) {
    let Y = A.codePointAt(Z);
    if (PT2.has(Y)) {
      let J = k16(A, Z) || _16(A, Z);
      if (J) {
        Q.push({
          type: "ansi",
          code: J,
          endCode: jT2(J)
        });
        Z += J.length;
        continue;
      }
    }
    let I = c81(Y);
    let W = String.fromCodePoint(Y);
    Q.push({
      type: "char",
      value: W,
      fullWidth: I
    });
    Z += W.length;
    G += I ? 2 : W.length;
    if (G >= B) {
      break;
    }
  }
  return Q;
}