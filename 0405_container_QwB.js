class QwB {
    constructor() {
      this.start = undefined;
      this.message = undefined;
      this.halfClose = undefined;
      this.cancel = undefined;
    }
    withStart(A) {
      this.start = A;
      return this;
    }
    withSendMessage(A) {
      this.message = A;
      return this;
    }
    withHalfClose(A) {
      this.halfClose = A;
      return this;
    }
    withCancel(A) {
      this.cancel = A;
      return this;
    }
    build() {
      return {
        start: this.start,
        sendMessage: this.message,
        halfClose: this.halfClose,
        cancel: this.cancel
      };
    }
  }