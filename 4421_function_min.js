min(A, B) {
    return new $$({
      ...this._def,
      minLength: {
        value: A,
        message: BQ.toString(B)
      }
    });
  }