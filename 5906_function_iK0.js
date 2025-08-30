function iK0(A, B) {
  if (!A || typeof A !== "object" || !("op" in A)) {
    return false;
  }
  if (B) {
    return A.op === B;
  } else {
    return true;
  }
}