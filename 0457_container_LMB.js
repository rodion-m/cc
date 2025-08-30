class LMB {
    constructor() {
      this.start = undefined;
      this.metadata = undefined;
      this.message = undefined;
      this.status = undefined;
    }
    withStart(A) {
      this.start = A;
      return this;
    }
    withSendMetadata(A) {
      this.metadata = A;
      return this;
    }
    withSendMessage(A) {
      this.message = A;
      return this;
    }
    withSendStatus(A) {
      this.status = A;
      return this;
    }
    build() {
      return {
        start: this.start,
        sendMetadata: this.metadata,
        sendMessage: this.message,
        sendStatus: this.status
      };
    }
  }