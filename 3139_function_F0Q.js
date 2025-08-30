function F0Q(A, B) {
  if (B === "constructor" && typeof A[B] === "function") {
    return;
  }
  if (B == "__proto__") {
    return;
  }
  return A[B];
}