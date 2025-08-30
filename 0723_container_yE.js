class yE {
  constructor(A, B = {}, Q) {
    this.options = {
      ...i9,
      ...B
    };
    this.options.useExtendedSearch;
    this._keyStore = new PdB(this.options.keys);
    this.setCollection(A, Q);
  }
  setCollection(A, B) {
    this._docs = A;
    if (B && !(B instanceof $g1)) {
      throw new Error(sO5);
    }
    this._myIndex = B || jdB(this.options.keys, this._docs, {
      getFn: this.options.getFn,
      fieldNormWeight: this.options.fieldNormWeight
    });
  }
  add(A) {
    if (!ED(A)) {
      return;
    }
    this._docs.push(A);
    this._myIndex.add(A);
  }
  remove(A = () => false) {
    let B = [];
    for (let Q = 0, Z = this._docs.length; Q < Z; Q += 1) {
      let G = this._docs[Q];
      if (A(G, Q)) {
        this.removeAt(Q);
        Q -= 1;
        Z -= 1;
        B.push(G);
      }
    }
    return B;
  }
  removeAt(A) {
    this._docs.splice(A, 1);
    this._myIndex.removeAt(A);
  }
  getIndex() {
    return this._myIndex;
  }
  search(A, {
    limit: B = -1
  } = {}) {
    let {
      includeMatches: Q,
      includeScore: Z,
      shouldSort: G,
      sortFn: Y,
      ignoreFieldNorm: I
    } = this.options;
    let W = UO(A) ? UO(this._docs[0]) ? this._searchStringList(A) : this._searchObjectList(A) : this._searchLogical(A);
    ER5(W, {
      ignoreFieldNorm: I
    });
    if (G) {
      W.sort(Y);
    }
    if (OdB(B) && B > -1) {
      W = W.slice(0, B);
    }
    return qR5(W, this._docs, {
      includeMatches: Q,
      includeScore: Z
    });
  }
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
}