function A21(A, B) {
  return function Q() {
    return A.apply(B, arguments);
  };
}