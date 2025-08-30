(A, B, Q, Z, G) => {
  let Y = hz1.get(A);
  if (!Y) {
    return;
  }
  Vo1(Y[B], I => {
    I(Q, Z, G);
  });
}