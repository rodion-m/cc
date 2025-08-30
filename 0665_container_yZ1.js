class yZ1 {
  append(A) {
    this._buffer = this._buffer ? Buffer.concat([this._buffer, A]) : A;
  }
  readMessage() {
    if (!this._buffer) {
      return null;
    }
    let A = this._buffer.indexOf(`
`);
    if (A === -1) {
      return null;
    }
    let B = this._buffer.toString("utf8", 0, A).replace(/\r$/, "");
    this._buffer = this._buffer.subarray(A + 1);
    return F_6(B);
  }
  clear() {
    this._buffer = undefined;
  }
}