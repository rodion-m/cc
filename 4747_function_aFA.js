function aFA(A, B, Q) {
  let Z = BI9(B);
  for (let G = 0; G < A.length; G++) {
    let Y = A[G];
    if (Y(Z, Q)) {
      return true;
    }
  }
  return false;
}