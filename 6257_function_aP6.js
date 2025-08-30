function aP6(A, B) {
  switch (A) {
    case 0:
    case 1:
      return B.toString();
    case 2:
      return iP6[B - 1];
    case 3:
      return nP6[B - 1];
    default:
      return B.toString();
  }
}