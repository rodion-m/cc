min(A, B) {
    return new Zh({
      ...this._def,
      minSize: {
        value: A,
        message: BQ.toString(B)
      }
    });
  }