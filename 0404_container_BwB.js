class BwB {
    constructor() {
      this.metadata = undefined;
      this.message = undefined;
      this.status = undefined;
    }
    withOnReceiveMetadata(A) {
      this.metadata = A;
      return this;
    }
    withOnReceiveMessage(A) {
      this.message = A;
      return this;
    }
    withOnReceiveStatus(A) {
      this.status = A;
      return this;
    }
    build() {
      return {
        onReceiveMetadata: this.metadata,
        onReceiveMessage: this.message,
        onReceiveStatus: this.status
      };
    }
  }