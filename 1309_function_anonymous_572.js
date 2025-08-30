(C48, S5A) => {
  S5A.exports = T5A;
  function T5A(A, B, Q) {
    if (A instanceof RegExp) {
      A = R5A(A, Q);
    }
    if (B instanceof RegExp) {
      B = R5A(B, Q);
    }
    var Z = P5A(A, B, Q);
    return Z && {
      start: Z[0],
      end: Z[1],
      pre: Q.slice(0, Z[0]),
      body: Q.slice(Z[0] + A.length, Z[1]),
      post: Q.slice(Z[1] + B.length)
    };
  }
  function R5A(A, B) {
    var Q = B.match(A);
    if (Q) {
      return Q[0];
    } else {
      return null;
    }
  }
  T5A.range = P5A;
  function P5A(A, B, Q) {
    var Z;
    var G;
    var Y;
    var I;
    var W;
    var J = Q.indexOf(A);
    var X = Q.indexOf(B, J + 1);
    var F = J;
    if (J >= 0 && X > 0) {
      if (A === B) {
        return [J, X];
      }
      Z = [];
      Y = Q.length;
      while (F >= 0 && !W) {
        if (F == J) {
          Z.push(F);
          J = Q.indexOf(A, F + 1);
        } else if (Z.length == 1) {
          W = [Z.pop(), X];
        } else {
          G = Z.pop();
          if (G < Y) {
            Y = G;
            I = X;
          }
          X = Q.indexOf(B, F + 1);
        }
        F = J < X && J >= 0 ? J : X;
      }
      if (Z.length) {
        W = [Y, I];
      }
    }
    return W;
  }
}