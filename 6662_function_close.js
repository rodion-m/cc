async close() {
    var A;
    var B;
    if ((A = this._abortController) !== null && A !== undefined) {
      A.abort();
    }
    if ((B = this.onclose) !== null && B !== undefined) {
      B.call(this);
    }
  }