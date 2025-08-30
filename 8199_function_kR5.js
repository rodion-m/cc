function kR5(A, B = BA()) {
  if (!A) {
    return B;
  }
  if (A === "~") {
    return mdB();
  }
  if (A.startsWith("~/")) {
    return cdB(mdB(), A.substring(2));
  }
  if (TR5(A)) {
    return A;
  }
  return PR5(B, A);
}