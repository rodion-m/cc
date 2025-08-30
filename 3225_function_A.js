function A(B) {
  let Q = B ? function (Z) {
    return B.call(this, Z, Jx0);
  } : Jx0;
  return this._pairs.map(function Z(G) {
    return Q(G[0]) + "=" + Q(G[1]);
  }, "").join("&");
}