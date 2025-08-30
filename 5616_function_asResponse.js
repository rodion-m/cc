asResponse() {
    return this.responsePromise.then(A => A.response);
  }