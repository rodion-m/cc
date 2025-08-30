length(A, B) {
    return new $$({
      ...this._def,
      exactLength: {
        value: A,
        message: BQ.toString(B)
      }
    });
  }