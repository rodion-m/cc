(me8, gt2) => {
  gt2.exports = function A(B, Q) {
    Q = Q || Object.create(null);
    return [B, Q].reduce((Z, G) => {
      Object.keys(G).forEach(Y => {
        Z[Y] = G[Y];
      });
      return Z;
    }, Object.create(null));
  };
}