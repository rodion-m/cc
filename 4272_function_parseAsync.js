_parseAsync(A) {
    let B = this._parse(A);
    return Promise.resolve(B);
  }