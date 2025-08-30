function VM5(A, B) {
  if (A in B) {
    return A;
  }
  let Q = A.toLowerCase();
  for (let Z of Object.keys(B)) {
    if (Z.toLowerCase() === Q) {
      return Z;
    }
  }
  return null;
}