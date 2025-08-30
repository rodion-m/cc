walkTokens(A, B) {
    let Q = [];
    for (let Z of A) {
      Q = Q.concat(B.call(this, Z));
      switch (Z.type) {
        case "table":
          {
            let G = Z;
            for (let Y of G.header) {
              Q = Q.concat(this.walkTokens(Y.tokens, B));
            }
            for (let Y of G.rows) {
              for (let I of Y) {
                Q = Q.concat(this.walkTokens(I.tokens, B));
              }
            }
            break;
          }
        case "list":
          {
            let G = Z;
            Q = Q.concat(this.walkTokens(G.items, B));
            break;
          }
        default:
          {
            let G = Z;
            if (this.defaults.extensions?.childTokens?.[G.type]) {
              this.defaults.extensions.childTokens[G.type].forEach(Y => {
                let I = G[Y].flat(Infinity);
                Q = Q.concat(this.walkTokens(I, B));
              });
            } else if (G.tokens) {
              Q = Q.concat(this.walkTokens(G.tokens, B));
            }
          }
      }
    }
    return Q;
  }