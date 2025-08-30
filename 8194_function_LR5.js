function LR5(A) {
  if (!KA1(A)) {
    return false;
  }
  if (!A.includes(" ")) {
    return false;
  }
  if (A.endsWith(" ")) {
    return false;
  }
  return true;
}