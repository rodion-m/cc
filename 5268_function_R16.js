function R16(A) {
  for (let B = 0; B < A.length; B++) {
    let Q = A.codePointAt(B);
    if (Q >= L16 && Q <= M16) {
      return B;
    }
  }
  return -1;
}