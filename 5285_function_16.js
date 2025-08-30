function _16(A, B) {
  A = A.slice(B, B + 19);
  let Q = y16(A);
  if (Q !== -1) {
    let Z = A.indexOf("m", Q);
    if (Z === -1) {
      Z = A.length;
    }
    return A.slice(0, Z + 1);
  }
}