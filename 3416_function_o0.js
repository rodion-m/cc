async (A, {
  cleanup: B,
  detached: Q
}, Z) => {
  if (!B || Q) {
    return Z;
  }
  let G = CK1(() => {
    A.kill();
  });
  return Z.finally(() => {
    G();
  });
}