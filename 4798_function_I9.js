function $I9(A) {
  if (A.length === 0) {
    return "unknown";
  }
  let B = A[0];
  if (!B) {
    return "unknown";
  }
  if (B.path.length > 0) {
    return B.path.join(".");
  }
  return "unknown";
}