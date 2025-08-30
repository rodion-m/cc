function lB6(A, B) {
  if (!A || !B) {
    return !A && !B;
  }
  let Q = Object.keys(A).map(Number);
  let Z = Object.keys(B).map(Number);
  if (Q.length !== Z.length) {
    return false;
  }
  for (let G of Q) {
    let Y = A[G];
    let I = B[G];
    if (!Y || !I || Y.content !== I.content) {
      return false;
    }
  }
  return true;
}