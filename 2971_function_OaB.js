function OaB(A) {
  var B = LaB.call(A, iA1);
  var Q = A[iA1];
  try {
    A[iA1] = undefined;
    var Z = true;
  } catch (Y) {}
  var G = MaB.call(A);
  if (Z) {
    if (B) {
      A[iA1] = Q;
    } else {
      delete A[iA1];
    }
  }
  return G;
}