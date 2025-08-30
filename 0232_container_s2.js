class _s2 {
    constructor(A, B) {
      this.selector = A;
      this.token = B;
      this.selector = A;
      this.token = B;
    }
    getRequestHeaders() {
      return {
        "x-goog-iam-authority-selector": this.selector,
        "x-goog-iam-authorization-token": this.token
      };
    }
  }