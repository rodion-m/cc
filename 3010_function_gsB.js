function gsB(A, B, Q) {
  if (!t3(Q)) {
    return false;
  }
  var Z = typeof B;
  if (Z == "number" ? yq(Q) && wj(B, Q.length) : Z == "string" && B in Q) {
    return jq(Q[B], A);
  }
  return false;
}