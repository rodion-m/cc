function B0Q(A) {
  return function (B, Q, Z) {
    var G = -1;
    var Y = Object(B);
    var I = Z(B);
    var W = I.length;
    while (W--) {
      var J = I[A ? W : ++G];
      if (Q(Y[J], J, Y) === false) {
        break;
      }
    }
    return B;
  };
}