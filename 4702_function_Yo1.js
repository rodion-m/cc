function Yo1(A, B) {
  if (!A) {
    return {};
  }
  let Q = {};
  for (let [Z, G] of Object.entries(A)) {
    Q[Z] = {
      ...G,
      scope: B
    };
  }
  return Q;
}