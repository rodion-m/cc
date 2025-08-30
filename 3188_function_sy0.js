function sy0(A, B) {
  B = B.toLowerCase();
  let Q = Object.keys(A);
  let Z = Q.length;
  let G;
  while (Z-- > 0) {
    G = Q[Z];
    if (B === G.toLowerCase()) {
      return G;
    }
  }
  return null;
}