function NN5(A) {
  let B = [["HIGHEST", xh1.HIGHEST], ["MIDDLE", xh1.MIDDLE], ["BASIC", xh1.BASIC]];
  for (let [Q, Z] of B) {
    if (LN5(A, Q)) {
      return Z;
    }
  }
  return xh1.NONE;
}