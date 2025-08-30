s$B => {
  Object.defineProperty(s$B, "__esModule", {
    value: true
  });
  s$B.InterceptingListenerImpl = undefined;
  s$B.isInterceptingListener = I55;
  function I55(A) {
    return A.onReceiveMetadata !== undefined && A.onReceiveMetadata.length === 1;
  }
  class a$B {
    constructor(A, B) {
      this.listener = A;
      this.nextListener = B;
      this.processingMetadata = false;
      this.hasPendingMessage = false;
      this.processingMessage = false;
      this.pendingStatus = null;
    }
    processPendingMessage() {
      if (this.hasPendingMessage) {
        this.nextListener.onReceiveMessage(this.pendingMessage);
        this.pendingMessage = null;
        this.hasPendingMessage = false;
      }
    }
    processPendingStatus() {
      if (this.pendingStatus) {
        this.nextListener.onReceiveStatus(this.pendingStatus);
      }
    }
    onReceiveMetadata(A) {
      this.processingMetadata = true;
      this.listener.onReceiveMetadata(A, B => {
        this.processingMetadata = false;
        this.nextListener.onReceiveMetadata(B);
        this.processPendingMessage();
        this.processPendingStatus();
      });
    }
    onReceiveMessage(A) {
      this.processingMessage = true;
      this.listener.onReceiveMessage(A, B => {
        this.processingMessage = false;
        if (this.processingMetadata) {
          this.pendingMessage = B;
          this.hasPendingMessage = true;
        } else {
          this.nextListener.onReceiveMessage(B);
          this.processPendingStatus();
        }
      });
    }
    onReceiveStatus(A) {
      this.listener.onReceiveStatus(A, B => {
        if (this.processingMetadata || this.processingMessage) {
          this.pendingStatus = B;
        } else {
          this.nextListener.onReceiveStatus(B);
        }
      });
    }
  }
  s$B.InterceptingListenerImpl = a$B;
}