(A, B) => {
  let Q = B.find(({
    name: Z
  }) => ivQ.signals[Z] === A);
  if (Q !== undefined) {
    return Q;
  }
  return B.find(Z => Z.number === A);
}