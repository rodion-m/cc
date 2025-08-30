class qMB {
    constructor() {
      this.metadata = undefined;
      this.message = undefined;
      this.halfClose = undefined;
      this.cancel = undefined;
    }
    withOnReceiveMetadata(A) {
      this.metadata = A;
      return this;
    }
    withOnReceiveMessage(A) {
      this.message = A;
      return this;
    }
    withOnReceiveHalfClose(A) {
      this.halfClose = A;
      return this;
    }
    withOnCancel(A) {
      this.cancel = A;
      return this;
    }
    build() {
      return {
        onReceiveMetadata: this.metadata,
        onReceiveMessage: this.message,
        onReceiveHalfClose: this.halfClose,
        onCancel: this.cancel
      };
    }
  }