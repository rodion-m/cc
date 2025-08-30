(A, B, Q) => {
  if (!A) {
    return;
  }
  if (Wy2(DT1, A)) {
    return A;
  }
  fW(Q).warn(`${B} was set to ${JSON.stringify(A)}, expected one of ${JSON.stringify(Object.keys(DT1))}`);
  return;
}