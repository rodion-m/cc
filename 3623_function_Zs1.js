(A, B, Q) => {
  let Z;
  let G;
  if (Q === undefined) {
    Z = A;
    G = B;
  } else {
    Z = Q.openAll + A;
    G = B + Q.closeAll;
  }
  return {
    open: A,
    close: B,
    openAll: Z,
    closeAll: G,
    parent: Q
  };
}