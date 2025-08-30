class Yw0 {
    constructor(A, B) {
      this.call = A;
      this.methodDefinition = B;
    }
    cancelWithStatus(A, B) {
      this.call.cancelWithStatus(A, B);
    }
    getPeer() {
      return this.call.getPeer();
    }
    sendMessageWithContext(A, B) {
      let Q;
      try {
        Q = this.methodDefinition.requestSerialize(B);
      } catch (Z) {
        this.call.cancelWithStatus(e$B.Status.INTERNAL, `Request message serialization failure: ${AwB.getErrorMessage(Z)}`);
        return;
      }
      this.call.sendMessageWithContext(A, Q);
    }
    sendMessage(A) {
      this.sendMessageWithContext({}, A);
    }
    start(A, B) {
      let Q = null;
      this.call.start(A, {
        onReceiveMetadata: Z => {
          var G;
          if ((G = B?.onReceiveMetadata) !== null && G !== undefined) {
            G.call(B, Z);
          }
        },
        onReceiveMessage: Z => {
          var G;
          let Y;
          try {
            Y = this.methodDefinition.responseDeserialize(Z);
          } catch (I) {
            Q = {
              code: e$B.Status.INTERNAL,
              details: `Response message parsing error: ${AwB.getErrorMessage(I)}`,
              metadata: new J55.Metadata()
            };
            this.call.cancelWithStatus(Q.code, Q.details);
            return;
          }
          if ((G = B?.onReceiveMessage) !== null && G !== undefined) {
            G.call(B, Y);
          }
        },
        onReceiveStatus: Z => {
          var G;
          var Y;
          if (Q) {
            if ((G = B?.onReceiveStatus) !== null && G !== undefined) {
              G.call(B, Q);
            }
          } else if ((Y = B?.onReceiveStatus) !== null && Y !== undefined) {
            Y.call(B, Z);
          }
        }
      });
    }
    startRead() {
      this.call.startRead();
    }
    halfClose() {
      this.call.halfClose();
    }
  }