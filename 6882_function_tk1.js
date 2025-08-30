function tk1(A) {
  for (let Q = A.length - 1; Q >= 0; Q--) {
    let Z = A[Q];
    if (Z?.type === "assistant") {
      let G = UQB(Z);
      if (G) {
        return EQB(G) > 200000;
      }
      return false;
    }
  }
  return false;
}