bMB => {
  Object.defineProperty(bMB, "__esModule", {
    value: true
  });
  bMB.StatusBuilder = undefined;
  class vMB {
    constructor() {
      this.code = null;
      this.details = null;
      this.metadata = null;
    }
    withCode(A) {
      this.code = A;
      return this;
    }
    withDetails(A) {
      this.details = A;
      return this;
    }
    withMetadata(A) {
      this.metadata = A;
      return this;
    }
    build() {
      let A = {};
      if (this.code !== null) {
        A.code = this.code;
      }
      if (this.details !== null) {
        A.details = this.details;
      }
      if (this.metadata !== null) {
        A.metadata = this.metadata;
      }
      return A;
    }
  }
  bMB.StatusBuilder = vMB;
}