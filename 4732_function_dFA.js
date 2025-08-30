function dFA(A, B, Q, Z, G) {
  let Y = (I, W) => {
    Q(A);
    G(I, W, {
      watchedPath: A
    });
    if (W && A !== W) {
      gz1(QZ.resolve(A, W), Hh, QZ.join(A, W));
    }
  };
  try {
    return PY9(A, {
      persistent: B.persistent
    }, Y);
  } catch (I) {
    Z(I);
    return;
  }
}