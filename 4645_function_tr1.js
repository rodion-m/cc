function tr1(A, B, Q, Z) {
  if (!Z?.errorMessages) {
    return;
  }
  if (Q) {
    A.errorMessage = {
      ...A.errorMessage,
      [B]: Q
    };
  }
}