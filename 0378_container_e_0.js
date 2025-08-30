class e$0 extends F11 {
    constructor() {
      super();
    }
    compose(A) {
      throw new Error("Cannot compose insecure credentials");
    }
    _isSecure() {
      return false;
    }
    _equals(A) {
      return A instanceof e$0;
    }
    _createSecureConnector(A, B, Q) {
      return {
        connect(Z) {
          return Promise.resolve({
            socket: Z,
            secure: false
          });
        },
        waitForReady: () => {
          return Promise.resolve();
        },
        getCallCredentials: () => {
          return Q ?? mx1.CallCredentials.createEmpty();
        },
        destroy() {}
      };
    }
  }