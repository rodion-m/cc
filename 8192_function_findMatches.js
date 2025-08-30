_findMatches({
    key: A,
    value: B,
    searcher: Q
  }) {
    if (!ED(B)) {
      return [];
    }
    let Z = [];
    if (vS(B)) {
      B.forEach(({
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
        } = Q.searchIn(G);
        if (W) {
          Z.push({
            score: J,
            key: A,
            value: G,
            idx: Y,
            norm: I,
            indices: X
          });
        }
      });
    } else {
      let {
        v: G,
        n: Y
      } = B;
      let {
        isMatch: I,
        score: W,
        indices: J
      } = Q.searchIn(G);
      if (I) {
        Z.push({
          score: W,
          key: A,
          value: G,
          norm: Y,
          indices: J
        });
      }
    }
    return Z;
  }