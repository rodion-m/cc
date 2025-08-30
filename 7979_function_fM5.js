function fM5(A) {
  let B = bM5(A, NmB);
  if (!vM5(A) || B >= xM5) {
    let Z = A[A.length - 1];
    if (Z?.uuid) {
      NmB = Z.uuid;
    }
    return true;
  }
  return false;
}