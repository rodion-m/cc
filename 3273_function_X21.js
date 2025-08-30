function X21(A, B) {
  let Q = this || Bl;
  let Z = B || Q;
  let G = hZ.from(Z.headers);
  let Y = Z.data;
  P0.forEach(A, function I(W) {
    Y = W.call(Q, Y, G.normalize(), B ? B.status : undefined);
  });
  G.normalize();
  return Y;
}