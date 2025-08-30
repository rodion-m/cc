function c1Q(A) {
  var B = Ky0(A);
  if (B.length == 1 && B[0][2]) {
    return aJ1(B[0][0], B[0][1]);
  }
  return function (Q) {
    return Q === A || Vy0(Q, A, B);
  };
}