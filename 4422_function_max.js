max(A, B) {
    return new $$({
      ...this._def,
      maxLength: {
        value: A,
        message: BQ.toString(B)
      }
    });
  }