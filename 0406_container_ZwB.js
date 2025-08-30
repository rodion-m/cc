class ZwB {
    constructor(A, B) {
      this.nextCall = A;
      this.processingMetadata = false;
      this.pendingMessageContext = null;
      this.processingMessage = false;
      this.pendingHalfClose = false;
      if (B) {
        this.requester = {
          start: B.start ?? nG1.start,
          sendMessage: B.sendMessage ?? nG1.sendMessage,
          halfClose: B.halfClose ?? nG1.halfClose,
          cancel: B.cancel ?? nG1.cancel
        };
      } else {
        this.requester = nG1;
      }
    }
    cancelWithStatus(A, B) {
      this.requester.cancel(() => {
        this.nextCall.cancelWithStatus(A, B);
      });
    }
    getPeer() {
      return this.nextCall.getPeer();
    }
    processPendingMessage() {
      if (this.pendingMessageContext) {
        this.nextCall.sendMessageWithContext(this.pendingMessageContext, this.pendingMessage);
        this.pendingMessageContext = null;
        this.pendingMessage = null;
      }
    }
    processPendingHalfClose() {
      if (this.pendingHalfClose) {
        this.nextCall.halfClose();
      }
    }
    start(A, B) {
      var Q;
      var G;
      var I;
      let J = {
        onReceiveMetadata: ((Q = B?.onReceiveMetadata) === null || Q === undefined ? undefined : Q.bind(B)) ?? (X => {}),
        onReceiveMessage: ((G = B?.onReceiveMessage) === null || G === undefined ? undefined : G.bind(B)) ?? (X => {}),
        onReceiveStatus: ((I = B?.onReceiveStatus) === null || I === undefined ? undefined : I.bind(B)) ?? (X => {})
      };
      this.processingMetadata = true;
      this.requester.start(A, J, (X, F) => {
        this.processingMetadata = false;
        let z;
        if (t$B.isInterceptingListener(F)) {
          z = F;
        } else {
          let D = {
            onReceiveMetadata: F.onReceiveMetadata ?? Gw0.onReceiveMetadata,
            onReceiveMessage: F.onReceiveMessage ?? Gw0.onReceiveMessage,
            onReceiveStatus: F.onReceiveStatus ?? Gw0.onReceiveStatus
          };
          z = new t$B.InterceptingListenerImpl(D, J);
        }
        this.nextCall.start(X, z);
        this.processPendingMessage();
        this.processPendingHalfClose();
      });
    }
    sendMessageWithContext(A, B) {
      this.processingMessage = true;
      this.requester.sendMessage(B, Q => {
        this.processingMessage = false;
        if (this.processingMetadata) {
          this.pendingMessageContext = A;
          this.pendingMessage = B;
        } else {
          this.nextCall.sendMessageWithContext(A, Q);
          this.processPendingHalfClose();
        }
      });
    }
    sendMessage(A) {
      this.sendMessageWithContext({}, A);
    }
    startRead() {
      this.nextCall.startRead();
    }
    halfClose() {
      this.requester.halfClose(() => {
        if (this.processingMetadata || this.processingMessage) {
          this.pendingHalfClose = true;
        } else {
          this.nextCall.halfClose();
        }
      });
    }
  }