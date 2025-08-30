kFB => {
  Object.defineProperty(kFB, "__esModule", {
    value: true
  });
  kFB.BindOnceFuture = undefined;
  var he6 = jFB();
  class yFB {
    _callback;
    _that;
    _isCalled = false;
    _deferred = new he6.Deferred();
    constructor(A, B) {
      this._callback = A;
      this._that = B;
    }
    get isCalled() {
      return this._isCalled;
    }
    get promise() {
      return this._deferred.promise;
    }
    call(...A) {
      if (!this._isCalled) {
        this._isCalled = true;
        try {
          Promise.resolve(this._callback.call(this._that, ...A)).then(B => this._deferred.resolve(B), B => this._deferred.reject(B));
        } catch (B) {
          this._deferred.reject(B);
        }
      }
      return this._deferred.promise;
    }
  }
  kFB.BindOnceFuture = yFB;
}