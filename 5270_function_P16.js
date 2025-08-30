function P16(A, B = Number.POSITIVE_INFINITY) {
  let Q = [];
  let Z = 0;
  let G = 0;
  while (Z < A.length) {
    let Y = A.codePointAt(Z);
    if (N16.has(Y)) {
      let J = T16(A, Z);
      if (J) {
        Q.push({
          type: "ansi",
          code: J,
          endCode: O16(J)
        });
        Z += J.length;
        continue;
      }
    }
    let I = fI0(Y);
    let W = String.fromCodePoint(Y);
    Q.push({
      type: "character",
      value: W,
      isFullWidth: I
    });
    Z += W.length;
    G += I ? 2 : W.length;
    if (G >= B) {
      break;
    }
  }
  return Q;
}