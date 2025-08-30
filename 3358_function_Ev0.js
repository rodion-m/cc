function Ev0(A) {
  let B = new q21(A);
  let Q = A21(q21.prototype.request, B);
  P0.extend(Q, q21.prototype, B, {
    allOwnKeys: true
  });
  P0.extend(Q, B, null, {
    allOwnKeys: true
  });
  Q.create = function Z(G) {
    return Ev0(Z$(A, G));
  };
  return Q;
}