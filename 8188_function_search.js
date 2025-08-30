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