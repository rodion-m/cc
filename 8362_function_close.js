async close() {
    var A;
    this._stdin.off("data", this._ondata);
    this._stdin.off("error", this._onerror);
    if (this._stdin.listenerCount("data") === 0) {
      this._stdin.pause();
    }
    this._readBuffer.clear();
    if ((A = this.onclose) !== null && A !== undefined) {
      A.call(this);
    }
  }