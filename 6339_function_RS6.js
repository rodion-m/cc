function RS6(A) {
  if (A === "~" || A.startsWith("~/")) {
    return L1B() + A.slice(1);
  }
  return A;
}