function ti(A, B, Q = false) {
  let Z = A;
  if (Q) {
    let G = A.indexOf(`
`);
    if (G !== -1) {
      Z = A.substring(0, G);
      if (Z.length + 1 > B) {
        return `${Z.substring(0, B - 1)}…`;
      }
      return `${Z}…`;
    }
  }
  if (Z.length <= B) {
    return Z;
  }
  return `${Z.substring(0, B - 1)}…`;
}