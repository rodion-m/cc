function ndB(A) {
  if (A.length === 0) {
    return "";
  }
  let B = A.map(Z => Z.displayText);
  let Q = B[0];
  for (let Z = 1; Z < B.length; Z++) {
    let G = B[Z];
    Q = hR5(Q, G);
    if (Q === "") {
      return "";
    }
  }
  return Q;
}