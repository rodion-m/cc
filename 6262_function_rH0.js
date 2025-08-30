function rH0(A) {
  if (!A) {
    return "";
  }
  let B = Array.isArray(A) ? A.join("") : A;
  let {
    truncatedContent: Q
  } = KM(B);
  return Q;
}