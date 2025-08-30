resolve(A) {
    if (this.promiseResolver) {
      this.promiseResolver(A);
      this.promiseResolver = null;
      this.promiseRejecter = null;
    }
  }