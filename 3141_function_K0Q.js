function K0Q(A, B, Q, Z, G, Y, I) {
  var W = eA1(A, Q);
  var J = eA1(B, Q);
  var X = I.get(J);
  if (X) {
    tA1(A, Q, X);
    return;
  }
  var F = Y ? Y(W, J, Q + "", A, B, I) : undefined;
  var V = F === undefined;
  if (V) {
    var K = j8(J);
    var H = !K && kq(J);
    var z = !K && !H && xc(J);
    F = J;
    if (K || H || z) {
      if (j8(W)) {
        F = W;
      } else if (Oy0(W)) {
        F = UJ1(W);
      } else if (H) {
        V = false;
        F = sA1(J, true);
      } else if (z) {
        V = false;
        F = hJ1(J, true);
      } else {
        F = [];
      }
    } else if (ib(J) || oO(J)) {
      F = W;
      if (oO(W)) {
        F = Ry0(W);
      } else if (!t3(W) || Sc(W)) {
        F = gJ1(J);
      }
    } else {
      V = false;
    }
  }
  if (V) {
    I.set(J, F);
    G(F, J, Z, Y, I);
    I.delete(J);
  }
  tA1(A, Q, F);
}