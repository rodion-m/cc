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