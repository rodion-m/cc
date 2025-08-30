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