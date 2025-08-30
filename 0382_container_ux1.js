class ux1 extends F11 {
    constructor(A, B) {
      super();
      this.channelCredentials = A;
      this.callCredentials = B;
      if (!A._isSecure()) {
        throw new Error("Cannot compose insecure credentials");
      }
    }
    compose(A) {
      let B = this.callCredentials.compose(A);
      return new ux1(this.channelCredentials, B);
    }
    _isSecure() {
      return true;
    }
    _equals(A) {
      if (this === A) {
        return true;
      }
      if (A instanceof ux1) {
        return this.channelCredentials._equals(A.channelCredentials) && this.callCredentials._equals(A.callCredentials);
      } else {
        return false;
      }
    }
    _createSecureConnector(A, B, Q) {
      let Z = this.callCredentials.compose(Q ?? mx1.CallCredentials.createEmpty());
      return this.channelCredentials._createSecureConnector(A, B, Z);
    }
  }