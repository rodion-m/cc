function MX5(A, B) {
  let Q = A;
  for (let [Z, G] of Object.entries(B)) {
    Q = Q.replace(new RegExp(`\\{\\{${Z}\\}\\}`, "g"), G);
  }
  return Q;
}