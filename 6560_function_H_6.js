function H_6() {
  let A = {};
  for (let B of K_6) {
    let Q = Jk1.env[B];
    if (Q === undefined) {
      continue;
    }
    if (Q.startsWith("()")) {
      continue;
    }
    A[B] = Q;
  }
  return A;
}