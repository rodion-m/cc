function ze(A, B) {
  if (A.includes(B)) {
    return B;
  }
  let Q = V0B(B);
  let G = V0B(A).indexOf(Q);
  if (G !== -1) {
    return A.substring(G, G + B.length);
  }
  return null;
}