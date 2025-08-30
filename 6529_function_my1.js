function my1(A, B) {
  return Object.entries(B).reduce((Q, [Z, G]) => {
    if (G && typeof G === "object") {
      Q[Z] = Q[Z] ? {
        ...Q[Z],
        ...G
      } : G;
    } else {
      Q[Z] = G;
    }
    return Q;
  }, {
    ...A
  });
}