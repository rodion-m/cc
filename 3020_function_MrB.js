function MrB(A) {
  return function (B) {
    return A(B);
  };
}