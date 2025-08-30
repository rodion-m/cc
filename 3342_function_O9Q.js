function O9Q(A, B, Q) {
  if (typeof A !== "object") {
    throw new c2("options must be an object", c2.ERR_BAD_OPTION_VALUE);
  }
  let Z = Object.keys(A);
  let G = Z.length;
  while (G-- > 0) {
    let Y = Z[G];
    let I = B[Y];
    if (I) {
      let W = A[Y];
      let J = W === undefined || I(W, Y, A);
      if (J !== true) {
        throw new c2("option " + Y + " must be " + J, c2.ERR_BAD_OPTION_VALUE);
      }
      continue;
    }
    if (Q !== true) {
      throw new c2("Unknown option " + Y, c2.ERR_BAD_OPTION);
    }
  }
}