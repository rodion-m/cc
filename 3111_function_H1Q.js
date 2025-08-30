function H1Q(A, B, Q, Z, G, Y) {
  var I = Q & V1Q;
  var W = A.length;
  var J = B.length;
  if (W != J && (!I || !(J > W))) {
    return false;
  }
  var X = Y.get(A);
  var F = Y.get(B);
  if (X && F) {
    return X == B && F == A;
  }
  var V = -1;
  var K = true;
  var H = Q & K1Q ? new cJ1() : undefined;
  Y.set(A, B);
  Y.set(B, A);
  while (++V < W) {
    var z = A[V];
    var D = B[V];
    if (Z) {
      var C = I ? Z(D, z, V, B, A, Y) : Z(z, D, V, A, B, Y);
    }
    if (C !== undefined) {
      if (C) {
        continue;
      }
      K = false;
      break;
    }
    if (H) {
      if (!By0(B, function (w, L) {
        if (!lJ1(H, L) && (z === w || G(z, w, Q, Z, Y))) {
          return H.push(L);
        }
      })) {
        K = false;
        break;
      }
    } else if (z !== D && !G(z, D, Q, Z, Y)) {
      K = false;
      break;
    }
  }
  Y.delete(A);
  Y.delete(B);
  return K;
}