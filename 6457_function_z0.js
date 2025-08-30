function $z0(A, B, Q, Z, G) {
  B = B || [];
  Q = Q || [];
  if (Z) {
    A = Z(G, A);
  }
  var Y;
  for (Y = 0; Y < B.length; Y += 1) {
    if (B[Y] === A) {
      return Q[Y];
    }
  }
  var I;
  if (Object.prototype.toString.call(A) === "[object Array]") {
    B.push(A);
    I = new Array(A.length);
    Q.push(I);
    for (Y = 0; Y < A.length; Y += 1) {
      I[Y] = $z0(A[Y], B, Q, Z, G);
    }
    B.pop();
    Q.pop();
    return I;
  }
  if (A && A.toJSON) {
    A = A.toJSON();
  }
  if (Uz0(A) === "object" && A !== null) {
    B.push(A);
    I = {};
    Q.push(I);
    var W = [];
    var J;
    for (J in A) {
      if (Object.prototype.hasOwnProperty.call(A, J)) {
        W.push(J);
      }
    }
    W.sort();
    for (Y = 0; Y < W.length; Y += 1) {
      J = W[Y];
      I[J] = $z0(A[J], B, Q, Z, J);
    }
    B.pop();
    Q.pop();
  } else {
    I = A;
  }
  return I;
}