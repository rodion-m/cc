async waitForAuthorization(A, B) {
    return new Promise((Q, Z) => {
      this.promiseResolver = Q;
      this.promiseRejecter = Z;
      this.expectedState = A;
      this.startLocalListener(B);
    });
  }