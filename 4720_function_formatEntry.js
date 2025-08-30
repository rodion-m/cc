async _formatEntry(A, B) {
    let Q;
    let Z = this._isDirent ? A.name : A;
    try {
      let G = xFA(wY9(B, Z));
      Q = {
        path: $Y9(this._root, G),
        fullPath: G,
        basename: Z
      };
      Q[this._statsProp] = this._isDirent ? A : await this._stat(G);
    } catch (G) {
      this._onError(G);
      return;
    }
    return Q;
  }