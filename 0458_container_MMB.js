class MMB {
    constructor(A, B) {
      this.nextCall = A;
      this.processingMetadata = false;
      this.sentMetadata = false;
      this.processingMessage = false;
      this.pendingMessage = null;
      this.pendingMessageCallback = null;
      this.pendingStatus = null;
      this.responder = {
        start: B?.start ?? mv1.start,
        sendMetadata: B?.sendMetadata ?? mv1.sendMetadata,
        sendMessage: B?.sendMessage ?? mv1.sendMessage,
        sendStatus: B?.sendStatus ?? mv1.sendStatus
      };
    }
    processPendingMessage() {
      if (this.pendingMessageCallback) {
        this.nextCall.sendMessage(this.pendingMessage, this.pendingMessageCallback);
        this.pendingMessage = null;
        this.pendingMessageCallback = null;
      }
    }
    processPendingStatus() {
      if (this.pendingStatus) {
        this.nextCall.sendStatus(this.pendingStatus);
        this.pendingStatus = null;
      }
    }
    start(A) {
      this.responder.start(B => {
        let I = {
          onReceiveMetadata: B?.onReceiveMetadata ?? uv1.onReceiveMetadata,
          onReceiveMessage: B?.onReceiveMessage ?? uv1.onReceiveMessage,
          onReceiveHalfClose: B?.onReceiveHalfClose ?? uv1.onReceiveHalfClose,
          onCancel: B?.onCancel ?? uv1.onCancel
        };
        let W = new NMB(I, A);
        this.nextCall.start(W);
      });
    }
    sendMetadata(A) {
      this.processingMetadata = true;
      this.sentMetadata = true;
      this.responder.sendMetadata(A, B => {
        this.processingMetadata = false;
        this.nextCall.sendMetadata(B);
        this.processPendingMessage();
        this.processPendingStatus();
      });
    }
    sendMessage(A, B) {
      this.processingMessage = true;
      if (!this.sentMetadata) {
        this.sendMetadata(new fq0.Metadata());
      }
      this.responder.sendMessage(A, Q => {
        this.processingMessage = false;
        if (this.processingMetadata) {
          this.pendingMessage = Q;
          this.pendingMessageCallback = B;
        } else {
          this.nextCall.sendMessage(Q, B);
        }
      });
    }
    sendStatus(A) {
      this.responder.sendStatus(A, B => {
        if (this.processingMetadata || this.processingMessage) {
          this.pendingStatus = B;
        } else {
          this.nextCall.sendStatus(B);
        }
      });
    }
    startRead() {
      this.nextCall.startRead();
    }
    getPeer() {
      return this.nextCall.getPeer();
    }
    getDeadline() {
      return this.nextCall.getDeadline();
    }
    getHost() {
      return this.nextCall.getHost();
    }
  }