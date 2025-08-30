([A, B = ""]) => {
  let Q = n5A([A]);
  if (!B) {
    return Q;
  }
  B = B.toLowerCase();
  return Z => Q(Z) && Z.toLowerCase().endsWith(B);
}