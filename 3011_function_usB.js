function usB(A) {
  return $S0(function (B, Q) {
    var Z = -1;
    var G = Q.length;
    var Y = G > 1 ? Q[G - 1] : undefined;
    var I = G > 2 ? Q[2] : undefined;
    Y = A.length > 3 && typeof Y == "function" ? (G--, Y) : undefined;
    if (I && wS0(Q[0], Q[1], I)) {
      Y = G < 3 ? undefined : Y;
      G = 1;
    }
    B = Object(B);
    while (++Z < G) {
      var W = Q[Z];
      if (W) {
        A(B, W, Z, Y);
      }
    }
    return B;
  });
}