([A, B = ""]) => {
  let Q = a5A([A]);
  if (!B) {
    return Q;
  } else {
    return Z => Q(Z) && Z.endsWith(B);
  }
}