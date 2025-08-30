function Py0(A, B, Q, Z, G) {
  if (A === B) {
    return;
  }
  rJ1(B, function (Y, I) {
    G ||= new vq();
    if (t3(Y)) {
      Ty0(A, B, I, Q, Py0, Z, G);
    } else {
      var W = Z ? Z(eA1(A, I), Y, I + "", A, B, G) : undefined;
      if (W === undefined) {
        W = Y;
      }
      tA1(A, I, W);
    }
  }, xq);
}