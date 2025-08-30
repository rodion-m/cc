async close() {
    var A;
    await ((A = this._transport) === null || A === undefined ? undefined : A.close());
  }