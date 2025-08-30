([A, B = ""]) => {
  let Q = n5A([A]);
  if (!B) {
    return Q;
  } else {
    return Z => Q(Z) && Z.endsWith(B);
  }
}