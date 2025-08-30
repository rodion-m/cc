function uJ1(A, B, Q, Z, G, Y) {
  var I;
  var W = B & yeB;
  var J = B & keB;
  var X = B & _eB;
  if (Q) {
    I = G ? Q(A, Z, G, Y) : Q(A);
  }
  if (I !== undefined) {
    return I;
  }
  if (!t3(A)) {
    return A;
  }
  var F = j8(A);
  if (F) {
    I = fj0(A);
    if (!W) {
      return UJ1(A, I);
    }
  } else {
    var V = eO(A);
    var K = V == oj0 || V == heB;
    if (kq(A)) {
      return sA1(A, W);
    }
    if (V == tj0 || V == rj0 || K && !G) {
      I = J || K ? {} : gJ1(A);
      if (!W) {
        if (J) {
          return yj0(A, Mj0(I, A));
        } else {
          return jj0(A, Lj0(I, A));
        }
      }
    } else {
      if (!i7[V]) {
        if (G) {
          return A;
        } else {
          return {};
        }
      }
      I = cj0(A, V, W);
    }
  }
  Y ||= new vq();
  var H = Y.get(A);
  if (H) {
    return H;
  }
  Y.set(A, I);
  if (sj0(A)) {
    A.forEach(function (C) {
      I.add(uJ1(C, B, Q, C, A, Y));
    });
  } else if (ij0(A)) {
    A.forEach(function (C, w) {
      I.set(w, uJ1(C, B, Q, w, A, Y));
    });
  }
  var z = X ? J ? vJ1 : rA1 : J ? xq : iD;
  var D = F ? undefined : z(A);
  KS0(D || A, function (C, w) {
    if (D) {
      w = C;
      C = A[w];
    }
    Nj(I, w, uJ1(C, B, Q, w, A, Y));
  });
  return I;
}