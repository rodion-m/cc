(A, B, Q, Z) => {
  let G;
  let Y;
  let I;
  let W = {};
  B = B || {};
  if (A == null) {
    return B;
  }
  do {
    G = Object.getOwnPropertyNames(A);
    Y = G.length;
    while (Y-- > 0) {
      I = G[Y];
      if ((!Z || Z(I, A, B)) && !W[I]) {
        B[I] = A[I];
        W[I] = true;
      }
    }
    A = Q !== false && su1(A);
  } while (A && (!Q || Q(A, B)) && A !== Object.prototype);
  return B;
}