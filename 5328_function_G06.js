function G06(A) {
  if (o16.isBuffer(A)) {
    if (A[0] > 127 && A[1] === undefined) {
      A[0] -= 128;
      return "" + String(A);
    } else {
      return String(A);
    }
  } else if (A !== undefined && typeof A !== "string") {
    return String(A);
  } else if (!A) {
    return "";
  } else {
    return A;
  }
}