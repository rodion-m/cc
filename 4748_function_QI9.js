function QI9(A, B) {
  if (A == null) {
    throw new TypeError("anymatch: specify first argument");
  }
  let Z = dz1(A).map(G => AI9(G));
  if (B == null) {
    return (G, Y) => {
      return aFA(Z, G, Y);
    };
  }
  return aFA(Z, B);
}