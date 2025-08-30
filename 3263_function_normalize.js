normalize(A) {
    let B = this;
    let Q = {};
    P0.forEach(this, (Z, G) => {
      let Y = P0.findKey(Q, G);
      if (Y) {
        B[Y] = wX1(Z);
        delete B[G];
        return;
      }
      let I = A ? uBQ(G) : String(G).trim();
      if (I !== G) {
        delete B[G];
      }
      B[I] = wX1(Z);
      Q[I] = true;
    });
    return this;
  }