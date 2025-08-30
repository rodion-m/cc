function xsB(A, B, Q) {
  B = ES0(B === undefined ? A.length - 1 : B, 0);
  return function () {
    var Z = arguments;
    var G = -1;
    var Y = ES0(Z.length - B, 0);
    var I = Array(Y);
    while (++G < Y) {
      I[G] = Z[B + G];
    }
    G = -1;
    var W = Array(B + 1);
    while (++G < B) {
      W[G] = Z[G];
    }
    W[B] = Q(I);
    return WS0(A, this, W);
  };
}