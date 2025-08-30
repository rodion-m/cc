(A, B) => {
  for (var Q in B) {
    yu1(A, Q, {
      get: B[Q],
      enumerable: true,
      configurable: true,
      set: Z => B[Q] = () => Z
    });
  }
}