function Mb6(A, B) {
  if (B) {
    let G = parseInt(B, 10);
    if (!isNaN(G)) {
      return G * 1000;
    }
  }
  let Q = Math.min(Lb6 * Math.pow(2, A - 1), 32000);
  let Z = Math.random() * 0.25 * Q;
  return Q + Z;
}