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