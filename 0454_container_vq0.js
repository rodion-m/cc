class vq0 extends S11 {
    constructor(A, B) {
      super({});
      this.childCredentials = A;
      this.interceptors = B;
    }
    _isSecure() {
      return this.childCredentials._isSecure();
    }
    _equals(A) {
      if (!(A instanceof vq0)) {
        return false;
      }
      if (!this.childCredentials._equals(A.childCredentials)) {
        return false;
      }
      if (this.interceptors.length !== A.interceptors.length) {
        return false;
      }
      for (let B = 0; B < this.interceptors.length; B++) {
        if (this.interceptors[B] !== A.interceptors[B]) {
          return false;
        }
      }
      return true;
    }
    _getInterceptors() {
      return this.interceptors;
    }
    _addWatcher(A) {
      this.childCredentials._addWatcher(A);
    }
    _removeWatcher(A) {
      this.childCredentials._removeWatcher(A);
    }
    _getConstructorOptions() {
      return this.childCredentials._getConstructorOptions();
    }
    _getSecureContextOptions() {
      return this.childCredentials._getSecureContextOptions();
    }
  }