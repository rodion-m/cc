(A, B, Q, {
  allOwnKeys: Z
} = {}) => {
  Q21(B, (G, Y) => {
    if (Q && rH(G)) {
      A[Y] = A21(G, Q);
    } else {
      A[Y] = G;
    }
  }, {
    allOwnKeys: Z
  });
  return A;
}