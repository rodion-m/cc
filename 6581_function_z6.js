(A, B, Q) => {
  LD0(A, B, "read from private field");
  if (Q) {
    return Q.call(A);
  } else {
    return B.get(A);
  }
}