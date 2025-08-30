function I9(A) {
  if (!A) {
    return false;
  }
  let B = A.toLowerCase().trim();
  return ["1", "true", "yes", "on"].includes(B);
}