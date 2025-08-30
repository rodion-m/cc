function yrB(A, B) {
  return function (Q) {
    return A(B(Q));
  };
}