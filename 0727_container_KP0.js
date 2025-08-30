class KP0 {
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
  async start() {
    if (this._started) {
      throw new Error("StdioServerTransport already started! If using Server class, note that connect() calls start() automatically.");
    }
    this._started = true;
    this._stdin.on("data", this._ondata);
    this._stdin.on("error", this._onerror);
  }
  processReadBuffer() {
    var A;
    var B;
    while (true) {
      try {
        let Q = this._readBuffer.readMessage();
        if (Q === null) {
          break;
        }
        if ((A = this.onmessage) !== null && A !== undefined) {
          A.call(this, Q);
        }
      } catch (Q) {
        if ((B = this.onerror) !== null && B !== undefined) {
          B.call(this, Q);
        }
      }
    }
  }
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
  send(A) {
    return new Promise(B => {
      let Q = Wk1(A);
      if (this._stdout.write(Q)) {
        B();
      } else {
        this._stdout.once("drain", B);
      }
    });
  }
}