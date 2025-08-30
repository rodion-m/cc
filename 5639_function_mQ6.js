async (A, B) => {
  if (!(await uQ6(B))) {
    throw new TypeError("The provided fetch function does not support file uploads with the current global FormData class.");
  }
  let Q = new FormData();
  await Promise.all(Object.entries(A || {}).map(([Z, G]) => AJ0(Q, Z, G)));
  return Q;
}