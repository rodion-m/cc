(A, B) => {
  let Q = {};
  let Z = G => {
    G.forEach(Y => {
      Q[Y] = true;
    });
  };
  if (ac(A)) {
    Z(A);
  } else {
    Z(String(A).split(B));
  }
  return Q;
}