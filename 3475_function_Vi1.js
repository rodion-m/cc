(A, B) => {
  let Q = [];
  for (let [Z, G] of A.entries()) {
    Q = lbQ({
      templates: A,
      expressions: B,
      tokens: Q,
      index: Z,
      template: G
    });
  }
  return Q;
}