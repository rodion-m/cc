xs2 => {
  Object.defineProperty(xs2, "__esModule", {
    value: true
  });
  xs2.IAMAuth = undefined;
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
  xs2.IAMAuth = _s2;
}