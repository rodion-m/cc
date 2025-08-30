_searchObjectList(A) {
    let B = kT0(A, this.options);
    let {
      keys: Q,
      records: Z
    } = this._myIndex;
    let G = [];
    Z.forEach(({
      $: Y,
      i: I
    }) => {
      if (!ED(Y)) {
        return;
      }
      let W = [];
      Q.forEach((J, X) => {
        W.push(...this._findMatches({
          key: J,
          value: Y[X],
          searcher: B
        }));
      });
      if (W.length) {
        G.push({
          idx: I,
          item: Y,
          matches: W
        });
      }
    });
    return G;
  }