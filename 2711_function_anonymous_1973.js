IwB => {
  Object.defineProperty(IwB, "__esModule", {
    value: true
  });
  IwB.InterceptingCall = IwB.RequesterBuilder = IwB.ListenerBuilder = IwB.InterceptorConfigurationError = undefined;
  IwB.getInterceptingCall = V55;
  var J55 = CF();
  var t$B = o$B();
  var e$B = d6();
  var AwB = _x1();
  class aG1 extends Error {
    constructor(A) {
      super(A);
      this.name = "InterceptorConfigurationError";
      Error.captureStackTrace(this, aG1);
    }
  }
  IwB.InterceptorConfigurationError = aG1;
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
  IwB.ListenerBuilder = BwB;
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
  IwB.RequesterBuilder = QwB;
  var Gw0 = {
    onReceiveMetadata: (A, B) => {
      B(A);
    },
    onReceiveMessage: (A, B) => {
      B(A);
    },
    onReceiveStatus: (A, B) => {
      B(A);
    }
  };
  var nG1 = {
    start: (A, B, Q) => {
      Q(A, B);
    },
    sendMessage: (A, B) => {
      B(A);
    },
    halfClose: A => {
      A();
    },
    cancel: A => {
      A();
    }
  };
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
  IwB.InterceptingCall = ZwB;
  function X55(A, B, Q) {
    let Y = Q.deadline ?? Infinity;
    let I = Q.host;
    let W = Q.parent ?? null;
    let J = Q.propagate_flags;
    let X = Q.credentials;
    let F = A.createCall(B, Y, I, W, J);
    if (X) {
      F.setCredentials(X);
    }
    return F;
  }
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
  class GwB extends Yw0 {
    constructor(A, B) {
      super(A, B);
    }
    start(A, B) {
      var Q;
      let G = false;
      let Y = {
        onReceiveMetadata: ((Q = B?.onReceiveMetadata) === null || Q === undefined ? undefined : Q.bind(B)) ?? (I => {}),
        onReceiveMessage: I => {
          var W;
          G = true;
          if ((W = B?.onReceiveMessage) !== null && W !== undefined) {
            W.call(B, I);
          }
        },
        onReceiveStatus: I => {
          var W;
          var J;
          if (!G) {
            if ((W = B?.onReceiveMessage) !== null && W !== undefined) {
              W.call(B, null);
            }
          }
          if ((J = B?.onReceiveStatus) !== null && J !== undefined) {
            J.call(B, I);
          }
        }
      };
      super.start(A, Y);
      this.call.startRead();
    }
  }
  class YwB extends Yw0 {}
  function F55(A, B, Q) {
    let Z = X55(A, Q.path, B);
    if (Q.responseStream) {
      return new YwB(Z, Q);
    } else {
      return new GwB(Z, Q);
    }
  }
  function V55(A, B, Q, Z) {
    if (A.clientInterceptors.length > 0 && A.clientInterceptorProviders.length > 0) {
      throw new aG1("Both interceptors and interceptor_providers were passed as options to the client constructor. Only one of these is allowed.");
    }
    if (A.callInterceptors.length > 0 && A.callInterceptorProviders.length > 0) {
      throw new aG1("Both interceptors and interceptor_providers were passed as call options. Only one of these is allowed.");
    }
    let G = [];
    if (A.callInterceptors.length > 0 || A.callInterceptorProviders.length > 0) {
      G = [].concat(A.callInterceptors, A.callInterceptorProviders.map(W => W(B))).filter(W => W);
    } else {
      G = [].concat(A.clientInterceptors, A.clientInterceptorProviders.map(W => W(B))).filter(W => W);
    }
    let Y = Object.assign({}, Q, {
      method_definition: B
    });
    return G.reduceRight((W, J) => {
      return X => J(X, W);
    }, W => F55(Z, W, B))(Y);
  }
}