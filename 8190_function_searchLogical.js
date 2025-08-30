_searchLogical(A) {
    let B = hdB(A, this.options);
    let Q = (I, W, J) => {
      if (!I.children) {
        let {
          keyId: F,
          searcher: V
        } = I;
        let K = this._findMatches({
          key: this._keyStore.get(F),
          value: this._myIndex.getValueForItemAtKeyId(W, F),
          searcher: V
        });
        if (K && K.length) {
          return [{
            idx: J,
            item: W,
            matches: K
          }];
        }
        return [];
      }
      let X = [];
      for (let F = 0, V = I.children.length; F < V; F += 1) {
        let K = I.children[F];
        let H = Q(K, W, J);
        if (H.length) {
          X.push(...H);
        } else if (I.operator === Eg1.AND) {
          return [];
        }
      }
      return X;
    };
    let Z = this._myIndex.records;
    let G = {};
    let Y = [];
    Z.forEach(({
      $: I,
      i: W
    }) => {
      if (ED(I)) {
        let J = Q(B, I, W);
        if (J.length) {
          if (!G[W]) {
            G[W] = {
              idx: W,
              item: I,
              matches: []
            };
            Y.push(G[W]);
          }
          J.forEach(({
            matches: X
          }) => {
            G[W].matches.push(...X);
          });
        }
      }
    });
    return Y;
  }