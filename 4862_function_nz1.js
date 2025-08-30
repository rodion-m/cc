function nz1(A, B) {
  let Q = new Set(A.get(null) ?? []);
  for (let [Z, G] of A.entries()) {
    if (Z === null) {
      continue;
    }
    for (let Y of G) {
      let I = bI9({
        patternRoot: Z,
        pattern: Y,
        rootPath: B
      });
      if (I) {
        Q.add(I);
      }
    }
  }
  return Array.from(Q);
}