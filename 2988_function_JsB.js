function JsB(A, B, Q) {
  switch (Q.length) {
    case 0:
      return A.call(B);
    case 1:
      return A.call(B, Q[0]);
    case 2:
      return A.call(B, Q[0], Q[1]);
    case 3:
      return A.call(B, Q[0], Q[1], Q[2]);
  }
  return A.apply(B, Q);
}