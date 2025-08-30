function kT0(A, B) {
  for (let Q = 0, Z = yT0.length; Q < Z; Q += 1) {
    let G = yT0[Q];
    if (G.condition(A, B)) {
      return new G(A, B);
    }
  }
  return new vT0(A, B);
}