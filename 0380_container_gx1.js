class gx1 extends F11 {
    constructor(A, B) {
      super();
      this.secureContext = A;
      this.verifyOptions = B;
    }
    _isSecure() {
      return true;
    }
    _equals(A) {
      if (this === A) {
        return true;
      }
      if (A instanceof gx1) {
        return this.secureContext === A.secureContext && this.verifyOptions.checkServerIdentity === A.verifyOptions.checkServerIdentity;
      } else {
        return false;
      }
    }
    _createSecureConnector(A, B, Q) {
      let Z = sEB(this.secureContext, this.verifyOptions, A, B);
      return new rEB(Z, Q ?? mx1.CallCredentials.createEmpty());
    }
  }