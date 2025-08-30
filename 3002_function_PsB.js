function PsB(A, B, Q) {
  if (B == "__proto__" && jc) {
    jc(A, B, {
      configurable: true,
      enumerable: true,
      value: Q,
      writable: true
    });
  } else {
    A[B] = Q;
  }
}