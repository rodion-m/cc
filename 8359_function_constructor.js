constructor(A = flB.stdin, B = flB.stdout) {
    this._stdin = A;
    this._stdout = B;
    this._readBuffer = new yZ1();
    this._started = false;
    this._ondata = Q => {
      this._readBuffer.append(Q);
      this.processReadBuffer();
    };
    this._onerror = Q => {
      var Z;
      if ((Z = this.onerror) !== null && Z !== undefined) {
        Z.call(this, Q);
      }
    };
  }