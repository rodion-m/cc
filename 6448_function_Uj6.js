function Uj6(A, B, Q) {
  B = Cj6(B);
  if (B in A) {
    Object.defineProperty(A, B, {
      value: Q,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    A[B] = Q;
  }
  return A;
}