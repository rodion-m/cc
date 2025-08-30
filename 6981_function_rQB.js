function rQB(A, B) {
  let Q = new Set();
  for (let Z of A) {
    if (!B.has(Z)) {
      Q.add(Z);
    }
  }
  return Q;
}