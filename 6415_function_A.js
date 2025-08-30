function A(B, Q, Z, G, Y) {
    var I = Q.length;
    var W = Z.length;
    var J = B.oldPos;
    var X = J - G;
    var F = 0;
    while (X + 1 < I && J + 1 < W && this.equals(Z[J + 1], Q[X + 1], Y)) {
      X++;
      J++;
      F++;
      if (Y.oneChangePerToken) {
        B.lastComponent = {
          count: 1,
          previousComponent: B.lastComponent,
          added: false,
          removed: false
        };
      }
    }
    if (F && !Y.oneChangePerToken) {
      B.lastComponent = {
        count: F,
        previousComponent: B.lastComponent,
        added: false,
        removed: false
      };
    }
    B.oldPos = J;
    return X;
  }