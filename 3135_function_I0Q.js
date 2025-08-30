function I0Q(A, B, Q, Z) {
  tJ1(A, function (G, Y, I) {
    B(Z, G, Q(G), I);
  });
  return Z;
}