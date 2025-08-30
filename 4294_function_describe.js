describe(A) {
    return new this.constructor({
      ...this._def,
      description: A
    });
  }