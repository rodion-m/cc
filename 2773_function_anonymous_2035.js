RMB => {
  Object.defineProperty(RMB, "__esModule", {
    value: true
  });
  RMB.BaseServerInterceptingCall = RMB.ServerInterceptingCall = RMB.ResponderBuilder = RMB.ServerListenerBuilder = undefined;
  RMB.isInterceptingServerListener = tG5;
  RMB.getServerInterceptingCall = ZY5;
  var fq0 = CF();
  var zH = d6();
  var j11 = X1("http2");
  var zMB = _x1();
  var DMB = X1("zlib");
  var oG5 = Vq0();
  var $MB = I3();
  var wMB = "server_call";
  function om(A) {
    $MB.trace(zH.LogVerbosity.DEBUG, wMB, A);
  }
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
  RMB.ServerListenerBuilder = qMB;
  function tG5(A) {
    return A.onReceiveMetadata !== undefined && A.onReceiveMetadata.length === 1;
  }
  class NMB {
    constructor(A, B) {
      this.listener = A;
      this.nextListener = B;
      this.cancelled = false;
      this.processingMetadata = false;
      this.hasPendingMessage = false;
      this.pendingMessage = null;
      this.processingMessage = false;
      this.hasPendingHalfClose = false;
    }
    processPendingMessage() {
      if (this.hasPendingMessage) {
        this.nextListener.onReceiveMessage(this.pendingMessage);
        this.pendingMessage = null;
        this.hasPendingMessage = false;
      }
    }
    processPendingHalfClose() {
      if (this.hasPendingHalfClose) {
        this.nextListener.onReceiveHalfClose();
        this.hasPendingHalfClose = false;
      }
    }
    onReceiveMetadata(A) {
      if (this.cancelled) {
        return;
      }
      this.processingMetadata = true;
      this.listener.onReceiveMetadata(A, B => {
        this.processingMetadata = false;
        if (this.cancelled) {
          return;
        }
        this.nextListener.onReceiveMetadata(B);
        this.processPendingMessage();
        this.processPendingHalfClose();
      });
    }
    onReceiveMessage(A) {
      if (this.cancelled) {
        return;
      }
      this.processingMessage = true;
      this.listener.onReceiveMessage(A, B => {
        this.processingMessage = false;
        if (this.cancelled) {
          return;
        }
        if (this.processingMetadata) {
          this.pendingMessage = B;
          this.hasPendingMessage = true;
        } else {
          this.nextListener.onReceiveMessage(B);
          this.processPendingHalfClose();
        }
      });
    }
    onReceiveHalfClose() {
      if (this.cancelled) {
        return;
      }
      this.listener.onReceiveHalfClose(() => {
        if (this.cancelled) {
          return;
        }
        if (this.processingMetadata || this.processingMessage) {
          this.hasPendingHalfClose = true;
        } else {
          this.nextListener.onReceiveHalfClose();
        }
      });
    }
    onCancel() {
      this.cancelled = true;
      this.listener.onCancel();
      this.nextListener.onCancel();
    }
  }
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
  RMB.ResponderBuilder = LMB;
  var uv1 = {
    onReceiveMetadata: (A, B) => {
      B(A);
    },
    onReceiveMessage: (A, B) => {
      B(A);
    },
    onReceiveHalfClose: A => {
      A();
    },
    onCancel: () => {}
  };
  var mv1 = {
    start: A => {
      A();
    },
    sendMetadata: (A, B) => {
      B(A);
    },
    sendMessage: (A, B) => {
      B(A);
    },
    sendStatus: (A, B) => {
      B(A);
    }
  };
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
  RMB.ServerInterceptingCall = MMB;
  var OMB = "grpc-accept-encoding";
  var hq0 = "grpc-encoding";
  var CMB = "grpc-message";
  var UMB = "grpc-status";
  var bq0 = "grpc-timeout";
  var eG5 = /(\d{1,8})\s*([HMSmun])/;
  var AY5 = {
    H: 3600000,
    M: 60000,
    S: 1000,
    m: 1,
    u: 0.001,
    n: 0.000001
  };
  var BY5 = {
    [OMB]: "identity,deflate,gzip",
    [hq0]: "identity"
  };
  var EMB = {
    [j11.constants.HTTP2_HEADER_STATUS]: j11.constants.HTTP_STATUS_OK,
    [j11.constants.HTTP2_HEADER_CONTENT_TYPE]: "application/grpc+proto"
  };
  var QY5 = {
    waitForTrailers: true
  };
  class gq0 {
    constructor(A, B, Q, Z, G) {
      this.stream = A;
      this.callEventTracker = Q;
      this.handler = Z;
      this.listener = null;
      this.deadlineTimer = null;
      this.deadline = Infinity;
      this.maxSendMessageSize = zH.DEFAULT_MAX_SEND_MESSAGE_LENGTH;
      this.maxReceiveMessageSize = zH.DEFAULT_MAX_RECEIVE_MESSAGE_LENGTH;
      this.cancelled = false;
      this.metadataSent = false;
      this.wantTrailers = false;
      this.cancelNotified = false;
      this.incomingEncoding = "identity";
      this.readQueue = [];
      this.isReadPending = false;
      this.receivedHalfClose = false;
      this.streamEnded = false;
      this.stream.once("error", X => {});
      this.stream.once("close", () => {
        om("Request to method " + this.handler?.path + " stream closed with rstCode " + this.stream.rstCode);
        if (this.callEventTracker && !this.streamEnded) {
          this.streamEnded = true;
          this.callEventTracker.onStreamEnd(false);
          this.callEventTracker.onCallEnd({
            code: zH.Status.CANCELLED,
            details: "Stream closed before sending status",
            metadata: null
          });
        }
        this.notifyOnCancel();
      });
      this.stream.on("data", X => {
        this.handleDataFrame(X);
      });
      this.stream.pause();
      this.stream.on("end", () => {
        this.handleEndEvent();
      });
      if ("grpc.max_send_message_length" in G) {
        this.maxSendMessageSize = G["grpc.max_send_message_length"];
      }
      if ("grpc.max_receive_message_length" in G) {
        this.maxReceiveMessageSize = G["grpc.max_receive_message_length"];
      }
      this.host = B[":authority"] ?? B.host;
      this.decoder = new oG5.StreamDecoder(this.maxReceiveMessageSize);
      let I = fq0.Metadata.fromHttp2Headers(B);
      if ($MB.isTracerEnabled(wMB)) {
        om("Request to " + this.handler.path + " received headers " + JSON.stringify(I.toJSON()));
      }
      let W = I.get(bq0);
      if (W.length > 0) {
        this.handleTimeoutHeader(W[0]);
      }
      let J = I.get(hq0);
      if (J.length > 0) {
        this.incomingEncoding = J[0];
      }
      I.remove(bq0);
      I.remove(hq0);
      I.remove(OMB);
      I.remove(j11.constants.HTTP2_HEADER_ACCEPT_ENCODING);
      I.remove(j11.constants.HTTP2_HEADER_TE);
      I.remove(j11.constants.HTTP2_HEADER_CONTENT_TYPE);
      this.metadata = I;
    }
    handleTimeoutHeader(A) {
      let B = A.toString().match(eG5);
      if (B === null) {
        let G = {
          code: zH.Status.INTERNAL,
          details: `Invalid ${bq0} value "${A}"`,
          metadata: null
        };
        process.nextTick(() => {
          this.sendStatus(G);
        });
        return;
      }
      let Q = +B[1] * AY5[B[2]] | 0;
      let Z = new Date();
      this.deadline = Z.setMilliseconds(Z.getMilliseconds() + Q);
      this.deadlineTimer = setTimeout(() => {
        let G = {
          code: zH.Status.DEADLINE_EXCEEDED,
          details: "Deadline exceeded",
          metadata: null
        };
        this.sendStatus(G);
      }, Q);
    }
    checkCancelled() {
      if (!this.cancelled && (this.stream.destroyed || this.stream.closed)) {
        this.notifyOnCancel();
        this.cancelled = true;
      }
      return this.cancelled;
    }
    notifyOnCancel() {
      if (this.cancelNotified) {
        return;
      }
      this.cancelNotified = true;
      this.cancelled = true;
      process.nextTick(() => {
        var A;
        if ((A = this.listener) !== null && A !== undefined) {
          A.onCancel();
        }
      });
      if (this.deadlineTimer) {
        clearTimeout(this.deadlineTimer);
      }
      this.stream.resume();
    }
    maybeSendMetadata() {
      if (!this.metadataSent) {
        this.sendMetadata(new fq0.Metadata());
      }
    }
    serializeMessage(A) {
      let B = this.handler.serialize(A);
      let Q = B.byteLength;
      let Z = Buffer.allocUnsafe(Q + 5);
      Z.writeUInt8(0, 0);
      Z.writeUInt32BE(Q, 1);
      B.copy(Z, 5);
      return Z;
    }
    decompressMessage(A, B) {
      let Q = A.subarray(5);
      if (B === "identity") {
        return Q;
      } else if (B === "deflate" || B === "gzip") {
        let Z;
        if (B === "deflate") {
          Z = DMB.createInflate();
        } else {
          Z = DMB.createGunzip();
        }
        return new Promise((G, Y) => {
          let I = 0;
          let W = [];
          Z.on("data", J => {
            W.push(J);
            I += J.byteLength;
            if (this.maxReceiveMessageSize !== -1 && I > this.maxReceiveMessageSize) {
              Z.destroy();
              Y({
                code: zH.Status.RESOURCE_EXHAUSTED,
                details: `Received message that decompresses to a size larger than ${this.maxReceiveMessageSize}`
              });
            }
          });
          Z.on("end", () => {
            G(Buffer.concat(W));
          });
          Z.write(Q);
          Z.end();
        });
      } else {
        return Promise.reject({
          code: zH.Status.UNIMPLEMENTED,
          details: `Received message compressed with unsupported encoding "${B}"`
        });
      }
    }
    async decompressAndMaybePush(A) {
      if (A.type !== "COMPRESSED") {
        throw new Error(`Invalid queue entry type: ${A.type}`);
      }
      let Q = A.compressedMessage.readUInt8(0) === 1 ? this.incomingEncoding : "identity";
      let Z;
      try {
        Z = await this.decompressMessage(A.compressedMessage, Q);
      } catch (G) {
        this.sendStatus(G);
        return;
      }
      try {
        A.parsedMessage = this.handler.deserialize(Z);
      } catch (G) {
        this.sendStatus({
          code: zH.Status.INTERNAL,
          details: `Error deserializing request: ${G.message}`
        });
        return;
      }
      A.type = "READABLE";
      this.maybePushNextMessage();
    }
    maybePushNextMessage() {
      if (this.listener && this.isReadPending && this.readQueue.length > 0 && this.readQueue[0].type !== "COMPRESSED") {
        this.isReadPending = false;
        let A = this.readQueue.shift();
        if (A.type === "READABLE") {
          this.listener.onReceiveMessage(A.parsedMessage);
        } else {
          this.listener.onReceiveHalfClose();
        }
      }
    }
    handleDataFrame(A) {
      var B;
      if (this.checkCancelled()) {
        return;
      }
      om("Request to " + this.handler.path + " received data frame of size " + A.length);
      let Q;
      try {
        Q = this.decoder.write(A);
      } catch (Z) {
        this.sendStatus({
          code: zH.Status.RESOURCE_EXHAUSTED,
          details: Z.message
        });
        return;
      }
      for (let Z of Q) {
        this.stream.pause();
        let G = {
          type: "COMPRESSED",
          compressedMessage: Z,
          parsedMessage: null
        };
        this.readQueue.push(G);
        this.decompressAndMaybePush(G);
        if ((B = this.callEventTracker) !== null && B !== undefined) {
          B.addMessageReceived();
        }
      }
    }
    handleEndEvent() {
      this.readQueue.push({
        type: "HALF_CLOSE",
        compressedMessage: null,
        parsedMessage: null
      });
      this.receivedHalfClose = true;
      this.maybePushNextMessage();
    }
    start(A) {
      om("Request to " + this.handler.path + " start called");
      if (this.checkCancelled()) {
        return;
      }
      this.listener = A;
      A.onReceiveMetadata(this.metadata);
    }
    sendMetadata(A) {
      if (this.checkCancelled()) {
        return;
      }
      if (this.metadataSent) {
        return;
      }
      this.metadataSent = true;
      let B = A ? A.toHttp2Headers() : null;
      let Q = Object.assign(Object.assign(Object.assign({}, EMB), BY5), B);
      this.stream.respond(Q, QY5);
    }
    sendMessage(A, B) {
      if (this.checkCancelled()) {
        return;
      }
      let Q;
      try {
        Q = this.serializeMessage(A);
      } catch (Z) {
        this.sendStatus({
          code: zH.Status.INTERNAL,
          details: `Error serializing response: ${zMB.getErrorMessage(Z)}`,
          metadata: null
        });
        return;
      }
      if (this.maxSendMessageSize !== -1 && Q.length - 5 > this.maxSendMessageSize) {
        this.sendStatus({
          code: zH.Status.RESOURCE_EXHAUSTED,
          details: `Sent message larger than max (${Q.length} vs. ${this.maxSendMessageSize})`,
          metadata: null
        });
        return;
      }
      this.maybeSendMetadata();
      om("Request to " + this.handler.path + " sent data frame of size " + Q.length);
      this.stream.write(Q, Z => {
        var G;
        if (Z) {
          this.sendStatus({
            code: zH.Status.INTERNAL,
            details: `Error writing message: ${zMB.getErrorMessage(Z)}`,
            metadata: null
          });
          return;
        }
        if ((G = this.callEventTracker) !== null && G !== undefined) {
          G.addMessageSent();
        }
        B();
      });
    }
    sendStatus(A) {
      var Q;
      if (this.checkCancelled()) {
        return;
      }
      om("Request to method " + this.handler?.path + " ended with status code: " + zH.Status[A.code] + " details: " + A.details);
      if (this.metadataSent) {
        if (!this.wantTrailers) {
          this.wantTrailers = true;
          this.stream.once("wantTrailers", () => {
            var Z;
            if (this.callEventTracker && !this.streamEnded) {
              this.streamEnded = true;
              this.callEventTracker.onStreamEnd(true);
              this.callEventTracker.onCallEnd(A);
            }
            let G = Object.assign({
              [UMB]: A.code,
              [CMB]: encodeURI(A.details)
            }, (Z = A.metadata) === null || Z === undefined ? undefined : Z.toHttp2Headers());
            this.stream.sendTrailers(G);
            this.notifyOnCancel();
          });
          this.stream.end();
        } else {
          this.notifyOnCancel();
        }
      } else {
        if (this.callEventTracker && !this.streamEnded) {
          this.streamEnded = true;
          this.callEventTracker.onStreamEnd(true);
          this.callEventTracker.onCallEnd(A);
        }
        let Z = Object.assign(Object.assign({
          [UMB]: A.code,
          [CMB]: encodeURI(A.details)
        }, EMB), (Q = A.metadata) === null || Q === undefined ? undefined : Q.toHttp2Headers());
        this.stream.respond(Z, {
          endStream: true
        });
        this.notifyOnCancel();
      }
    }
    startRead() {
      om("Request to " + this.handler.path + " startRead called");
      if (this.checkCancelled()) {
        return;
      }
      this.isReadPending = true;
      if (this.readQueue.length === 0) {
        if (!this.receivedHalfClose) {
          this.stream.resume();
        }
      } else {
        this.maybePushNextMessage();
      }
    }
    getPeer() {
      let B = this.stream.session?.socket;
      if (B?.remoteAddress) {
        if (B.remotePort) {
          return `${B.remoteAddress}:${B.remotePort}`;
        } else {
          return B.remoteAddress;
        }
      } else {
        return "unknown";
      }
    }
    getDeadline() {
      return this.deadline;
    }
    getHost() {
      return this.host;
    }
  }
  RMB.BaseServerInterceptingCall = gq0;
  function ZY5(A, B, Q, Z, G, Y) {
    let I = {
      path: G.path,
      requestStream: G.type === "clientStream" || G.type === "bidi",
      responseStream: G.type === "serverStream" || G.type === "bidi",
      requestDeserialize: G.deserialize,
      responseSerialize: G.serialize
    };
    let W = new gq0(B, Q, Z, G, Y);
    return A.reduce((J, X) => {
      return X(I, J);
    }, W);
  }
}