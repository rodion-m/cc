function pF(A) {
  if (typeof A !== "string") {
    return null;
  }
  if (MZ9.test(A)) {
    return A;
  } else {
    return null;
  }
}