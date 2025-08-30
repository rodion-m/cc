function hBQ(A) {
  let B = Object.create(null);
  let Q = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let Z;
  while (Z = Q.exec(A)) {
    B[Z[1]] = Z[2];
  }
  return B;
}