function bBQ(A, B, Q) {
  if (P0.isString(A)) {
    try {
      (B || JSON.parse)(A);
      return P0.trim(A);
    } catch (Z) {
      if (Z.name !== "SyntaxError") {
        throw Z;
      }
    }
  }
  return (Q || JSON.stringify)(A);
}