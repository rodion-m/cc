append(A) {
    this._buffer = this._buffer ? Buffer.concat([this._buffer, A]) : A;
  }