max(A, B) {
    return new Zh({
      ...this._def,
      maxSize: {
        value: A,
        message: BQ.toString(B)
      }
    });
  }