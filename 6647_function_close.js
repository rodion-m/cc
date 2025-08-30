async close() {
    var A;
    var B;
    var Q;
    if ((A = this._abortController) !== null && A !== undefined) {
      A.abort();
    }
    if ((B = this._eventSource) !== null && B !== undefined) {
      B.close();
    }
    if ((Q = this.onclose) !== null && Q !== undefined) {
      Q.call(this);
    }
  }