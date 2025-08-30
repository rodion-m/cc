function a0Q(A, B, Q) {
  var Z = -1;
  var G = US0;
  var Y = A.length;
  var I = true;
  var W = [];
  var J = W;
  if (Q) {
    I = false;
    G = jy0;
  } else if (Y >= n0Q) {
    var X = B ? null : cy0(A);
    if (X) {
      return ic(X);
    }
    I = false;
    G = lJ1;
    J = new cJ1();
  } else {
    J = B ? [] : W;
  }
  A: while (++Z < Y) {
    var F = A[Z];
    var V = B ? B(F) : F;
    F = Q || F !== 0 ? F : 0;
    if (I && V === V) {
      var K = J.length;
      while (K--) {
        if (J[K] === V) {
          continue A;
        }
      }
      if (B) {
        J.push(V);
      }
      W.push(F);
    } else if (!G(J, V, Q)) {
      if (J !== W) {
        J.push(V);
      }
      W.push(F);
    }
  }
  return W;
}