function b1Q(A, B, Q, Z, G, Y) {
  var I = j8(A);
  var W = j8(B);
  var J = I ? Wy0 : eO(A);
  var X = W ? Wy0 : eO(B);
  J = J == Iy0 ? iJ1 : J;
  X = X == Iy0 ? iJ1 : X;
  var F = J == iJ1;
  var V = X == iJ1;
  var K = J == X;
  if (K && kq(A)) {
    if (!kq(B)) {
      return false;
    }
    I = true;
    F = false;
  }
  if (K && !F) {
    Y ||= new vq();
    if (I || xc(A)) {
      return pJ1(A, B, Q, Z, G, Y);
    } else {
      return Gy0(A, B, J, Q, Z, G, Y);
    }
  }
  if (!(Q & x1Q)) {
    var H = F && Jy0.call(A, "__wrapped__");
    var z = V && Jy0.call(B, "__wrapped__");
    if (H || z) {
      var D = H ? A.value() : A;
      var C = z ? B.value() : B;
      Y ||= new vq();
      return G(D, C, Q, Z, Y);
    }
  }
  if (!K) {
    return false;
  }
  Y ||= new vq();
  return Yy0(A, B, Q, Z, G, Y);
}