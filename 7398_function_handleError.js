handleError(A) {
    w1(A);
    this.close();
    this.reject(A);
  }