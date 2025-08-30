function Qj0(A, B, Q, Z, G) {
  var Y = -1;
  var I = A.length;
  Q ||= Bj0;
  G ||= [];
  while (++Y < I) {
    var W = A[Y];
    if (B > 0 && Q(W)) {
      if (B > 1) {
        Qj0(W, B - 1, Q, Z, G);
      } else {
        uc(G, W);
      }
    } else if (!Z) {
      G[G.length] = W;
    }
  }
  return G;
}