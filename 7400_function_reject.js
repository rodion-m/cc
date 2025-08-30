reject(A) {
    if (this.promiseRejecter) {
      this.promiseRejecter(A);
      this.promiseResolver = null;
      this.promiseRejecter = null;
    }
  }