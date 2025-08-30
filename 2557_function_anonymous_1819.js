PFB => {
  Object.defineProperty(PFB, "__esModule", {
    value: true
  });
  PFB.Deferred = undefined;
  class TFB {
    _promise;
    _resolve;
    _reject;
    constructor() {
      this._promise = new Promise((A, B) => {
        this._resolve = A;
        this._reject = B;
      });
    }
    get promise() {
      return this._promise;
    }
    resolve(A) {
      this._resolve(A);
    }
    reject(A) {
      this._reject(A);
    }
  }
  PFB.Deferred = TFB;
}