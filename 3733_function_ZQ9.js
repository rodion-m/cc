([A, B = ""]) => {
  let Q = a5A([A]);
  if (!B) {
    return Q;
  }
  B = B.toLowerCase();
  return Z => Q(Z) && Z.toLowerCase().endsWith(B);
}