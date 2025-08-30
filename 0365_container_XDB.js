class XDB {
    _concurrencyLimit;
    _sendingPromises = [];
    constructor(A) {
      this._concurrencyLimit = A;
    }
    pushPromise(A) {
      if (this.hasReachedLimit()) {
        throw new Error("Concurrency Limit reached");
      }
      this._sendingPromises.push(A);
      let B = () => {
        let Q = this._sendingPromises.indexOf(A);
        this._sendingPromises.splice(Q, 1);
      };
      A.then(B, B);
    }
    hasReachedLimit() {
      return this._sendingPromises.length >= this._concurrencyLimit;
    }
    async awaitAll() {
      await Promise.all(this._sendingPromises);
    }
  }