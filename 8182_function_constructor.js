constructor(A, B = {}, Q) {
    this.options = {
      ...i9,
      ...B
    };
    this.options.useExtendedSearch;
    this._keyStore = new PdB(this.options.keys);
    this.setCollection(A, Q);
  }