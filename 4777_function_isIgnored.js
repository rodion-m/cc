_isIgnored(A, B) {
    if (this.options.atomic && tY9.test(A)) {
      return true;
    }
    if (!this._userIgnored) {
      let {
        cwd: Q
      } = this.options;
      let G = (this.options.ignored || []).map(oFA(Q));
      let I = [...[...this._ignoredPaths].map(oFA(Q)), ...G];
      this._userIgnored = QI9(I, undefined);
    }
    return this._userIgnored(A, B);
  }