function r1Q(A) {
  return function (B) {
    if (B == null) {
      return undefined;
    } else {
      return B[A];
    }
  };
}