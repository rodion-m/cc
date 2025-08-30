function Ix0(A, B, Q) {
  if (!A) {
    return B;
  }
  return A.concat(B).map(function Z(G, Y) {
    G = Wx0(G);
    if (!Q && Y) {
      return "[" + G + "]";
    } else {
      return G;
    }
  }).join(Q ? "." : "");
}