_searchStringList(A) {
    let B = kT0(A, this.options);
    let {
      records: Q
    } = this._myIndex;
    let Z = [];
    Q.forEach(({
      v: G,
      i: Y,
      n: I
    }) => {
      if (!ED(G)) {
        return;
      }
      let {
        isMatch: W,
        score: J,
        indices: X
      } = B.searchIn(G);
      if (W) {
        Z.push({
          item: G,
          idx: Y,
          matches: [{
            score: J,
            value: G,
            norm: I,
            indices: X
          }]
        });
      }
    });
    return Z;
  }