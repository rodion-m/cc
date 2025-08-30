function G0Q(A, B) {
  return function (Q, Z) {
    if (Q == null) {
      return Q;
    }
    if (!yq(Q)) {
      return A(Q, Z);
    }
    var G = Q.length;
    var Y = B ? G : -1;
    var I = Object(Q);
    while (B ? Y-- : ++Y < G) {
      if (Z(I[Y], Y, I) === false) {
        break;
      }
    }
    return Q;
  };
}