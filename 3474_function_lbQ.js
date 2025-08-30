({
  templates: A,
  expressions: B,
  tokens: Q,
  index: Z,
  template: G
}) => {
  let Y = G ?? A.raw[Z];
  let I = Y.split(cbQ).filter(Boolean);
  let W = uo0(Q, I, Y.startsWith(" "));
  if (Z === B.length) {
    return W;
  }
  let J = B[Z];
  let X = Array.isArray(J) ? J.map(F => go0(F)) : [go0(J)];
  return uo0(W, X, Y.endsWith(" "));
}