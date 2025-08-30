function Vj6(A, B) {
  var Q = 0;
  if (A.length > B.length) {
    Q = A.length - B.length;
  }
  var Z = B.length;
  if (A.length < B.length) {
    Z = A.length;
  }
  var G = Array(Z);
  var Y = 0;
  G[0] = 0;
  for (var I = 1; I < Z; I++) {
    if (B[I] == B[Y]) {
      G[I] = G[Y];
    } else {
      G[I] = Y;
    }
    while (Y > 0 && B[I] != B[Y]) {
      Y = G[Y];
    }
    if (B[I] == B[Y]) {
      Y++;
    }
  }
  Y = 0;
  for (var W = Q; W < A.length; W++) {
    while (Y > 0 && A[W] != B[Y]) {
      Y = G[Y];
    }
    if (A[W] == B[Y]) {
      Y++;
    }
  }
  return Y;
}