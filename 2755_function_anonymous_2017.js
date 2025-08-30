rNB => {
  Object.defineProperty(rNB, "__esModule", {
    value: true
  });
  rNB.Http2SubchannelCall = undefined;
  var eP = X1("http2");
  var XZ5 = X1("os");
  var E7 = d6();
  var AS = CF();
  var FZ5 = Vq0();
  var VZ5 = I3();
  var KZ5 = d6();
  var HZ5 = "subchannel_call";
  function zZ5(A) {
    for (let [B, Q] of Object.entries(XZ5.constants.errno)) {
      if (Q === A) {
        return B;
      }
    }
    return "Unknown system error " + A;
  }
  function Kq0(A) {
    let B = `Received HTTP status code ${A}`;
    let Q;
    switch (A) {
      case 400:
        Q = E7.Status.INTERNAL;
        break;
      case 401:
        Q = E7.Status.UNAUTHENTICATED;
        break;
      case 403:
        Q = E7.Status.PERMISSION_DENIED;
        break;
      case 404:
        Q = E7.Status.UNIMPLEMENTED;
        break;
      case 429:
      case 502:
      case 503:
      case 504:
        Q = E7.Status.UNAVAILABLE;
        break;
      default:
        Q = E7.Status.UNKNOWN;
    }
    return {
      code: Q,
      details: B,
      metadata: new AS.Metadata()
    };
  }
  class sNB {
    constructor(A, B, Q, Z, G) {
      this.http2Stream = A;
      this.callEventTracker = B;
      this.listener = Q;
      this.transport = Z;
      this.callId = G;
      this.isReadFilterPending = false;
      this.isPushPending = false;
      this.canPush = false;
      this.readsClosed = false;
      this.statusOutput = false;
      this.unpushedReadMessages = [];
      this.finalStatus = null;
      this.internalError = null;
      this.serverEndedCall = false;
      this.connectionDropped = false;
      let I = Z.getOptions()["grpc.max_receive_message_length"] ?? E7.DEFAULT_MAX_RECEIVE_MESSAGE_LENGTH;
      this.decoder = new FZ5.StreamDecoder(I);
      A.on("response", (W, J) => {
        let X = "";
        for (let F of Object.keys(W)) {
          X += `${"\t\t" + F + ": " + W[F]}
`;
        }
        this.trace(`Received server headers:
${X}`);
        this.httpStatusCode = W[":status"];
        if (J & eP.constants.NGHTTP2_FLAG_END_STREAM) {
          this.handleTrailers(W);
        } else {
          let F;
          try {
            F = AS.Metadata.fromHttp2Headers(W);
          } catch (V) {
            this.endCall({
              code: E7.Status.UNKNOWN,
              details: V.message,
              metadata: new AS.Metadata()
            });
            return;
          }
          this.listener.onReceiveMetadata(F);
        }
      });
      A.on("trailers", W => {
        this.handleTrailers(W);
      });
      A.on("data", W => {
        if (this.statusOutput) {
          return;
        }
        this.trace("receive HTTP/2 data frame of length " + W.length);
        let J;
        try {
          J = this.decoder.write(W);
        } catch (X) {
          if (this.httpStatusCode !== undefined && this.httpStatusCode !== 200) {
            let F = Kq0(this.httpStatusCode);
            this.cancelWithStatus(F.code, F.details);
          } else {
            this.cancelWithStatus(E7.Status.RESOURCE_EXHAUSTED, X.message);
          }
          return;
        }
        for (let X of J) {
          this.trace("parsed message of length " + X.length);
          this.callEventTracker.addMessageReceived();
          this.tryPush(X);
        }
      });
      A.on("end", () => {
        this.readsClosed = true;
        this.maybeOutputStatus();
      });
      A.on("close", () => {
        this.serverEndedCall = true;
        process.nextTick(() => {
          this.trace("HTTP/2 stream closed with code " + A.rstCode);
          if (this.finalStatus?.code === E7.Status.OK) {
            return;
          }
          let J;
          let X = "";
          switch (A.rstCode) {
            case eP.constants.NGHTTP2_NO_ERROR:
              if (this.finalStatus !== null) {
                return;
              }
              if (this.httpStatusCode && this.httpStatusCode !== 200) {
                let F = Kq0(this.httpStatusCode);
                J = F.code;
                X = F.details;
              } else {
                J = E7.Status.INTERNAL;
                X = `Received RST_STREAM with code ${A.rstCode} (Call ended without gRPC status)`;
              }
              break;
            case eP.constants.NGHTTP2_REFUSED_STREAM:
              J = E7.Status.UNAVAILABLE;
              X = "Stream refused by server";
              break;
            case eP.constants.NGHTTP2_CANCEL:
              if (this.connectionDropped) {
                J = E7.Status.UNAVAILABLE;
                X = "Connection dropped";
              } else {
                J = E7.Status.CANCELLED;
                X = "Call cancelled";
              }
              break;
            case eP.constants.NGHTTP2_ENHANCE_YOUR_CALM:
              J = E7.Status.RESOURCE_EXHAUSTED;
              X = "Bandwidth exhausted or memory limit exceeded";
              break;
            case eP.constants.NGHTTP2_INADEQUATE_SECURITY:
              J = E7.Status.PERMISSION_DENIED;
              X = "Protocol not secure enough";
              break;
            case eP.constants.NGHTTP2_INTERNAL_ERROR:
              J = E7.Status.INTERNAL;
              if (this.internalError === null) {
                X = `Received RST_STREAM with code ${A.rstCode} (Internal server error)`;
              } else if (this.internalError.code === "ECONNRESET" || this.internalError.code === "ETIMEDOUT") {
                J = E7.Status.UNAVAILABLE;
                X = this.internalError.message;
              } else {
                X = `Received RST_STREAM with code ${A.rstCode} triggered by internal client error: ${this.internalError.message}`;
              }
              break;
            default:
              J = E7.Status.INTERNAL;
              X = `Received RST_STREAM with code ${A.rstCode}`;
          }
          this.endCall({
            code: J,
            details: X,
            metadata: new AS.Metadata(),
            rstCode: A.rstCode
          });
        });
      });
      A.on("error", W => {
        if (W.code !== "ERR_HTTP2_STREAM_ERROR") {
          this.trace("Node error event: message=" + W.message + " code=" + W.code + " errno=" + zZ5(W.errno) + " syscall=" + W.syscall);
          this.internalError = W;
        }
        this.callEventTracker.onStreamEnd(false);
      });
    }
    getDeadlineInfo() {
      return [`remote_addr=${this.getPeer()}`];
    }
    onDisconnect() {
      this.connectionDropped = true;
      setImmediate(() => {
        this.endCall({
          code: E7.Status.UNAVAILABLE,
          details: "Connection dropped",
          metadata: new AS.Metadata()
        });
      });
    }
    outputStatus() {
      if (!this.statusOutput) {
        this.statusOutput = true;
        this.trace("ended with status: code=" + this.finalStatus.code + " details=\"" + this.finalStatus.details + "\"");
        this.callEventTracker.onCallEnd(this.finalStatus);
        process.nextTick(() => {
          this.listener.onReceiveStatus(this.finalStatus);
        });
        this.http2Stream.resume();
      }
    }
    trace(A) {
      VZ5.trace(KZ5.LogVerbosity.DEBUG, HZ5, "[" + this.callId + "] " + A);
    }
    endCall(A) {
      if (this.finalStatus === null || this.finalStatus.code === E7.Status.OK) {
        this.finalStatus = A;
        this.maybeOutputStatus();
      }
      this.destroyHttp2Stream();
    }
    maybeOutputStatus() {
      if (this.finalStatus !== null) {
        if (this.finalStatus.code !== E7.Status.OK || this.readsClosed && this.unpushedReadMessages.length === 0 && !this.isReadFilterPending && !this.isPushPending) {
          this.outputStatus();
        }
      }
    }
    push(A) {
      this.trace("pushing to reader message of length " + (A instanceof Buffer ? A.length : null));
      this.canPush = false;
      this.isPushPending = true;
      process.nextTick(() => {
        this.isPushPending = false;
        if (this.statusOutput) {
          return;
        }
        this.listener.onReceiveMessage(A);
        this.maybeOutputStatus();
      });
    }
    tryPush(A) {
      if (this.canPush) {
        this.http2Stream.pause();
        this.push(A);
      } else {
        this.trace("unpushedReadMessages.push message of length " + A.length);
        this.unpushedReadMessages.push(A);
      }
    }
    handleTrailers(A) {
      this.serverEndedCall = true;
      this.callEventTracker.onStreamEnd(true);
      let B = "";
      for (let Y of Object.keys(A)) {
        B += `${"\t\t" + Y + ": " + A[Y]}
`;
      }
      this.trace(`Received server trailers:
${B}`);
      let Q;
      try {
        Q = AS.Metadata.fromHttp2Headers(A);
      } catch (Y) {
        Q = new AS.Metadata();
      }
      let Z = Q.getMap();
      let G;
      if (typeof Z["grpc-status"] === "string") {
        let Y = Number(Z["grpc-status"]);
        this.trace("received status code " + Y + " from server");
        Q.remove("grpc-status");
        let I = "";
        if (typeof Z["grpc-message"] === "string") {
          try {
            I = decodeURI(Z["grpc-message"]);
          } catch (W) {
            I = Z["grpc-message"];
          }
          Q.remove("grpc-message");
          this.trace("received status details string \"" + I + "\" from server");
        }
        G = {
          code: Y,
          details: I,
          metadata: Q
        };
      } else if (this.httpStatusCode) {
        G = Kq0(this.httpStatusCode);
        G.metadata = Q;
      } else {
        G = {
          code: E7.Status.UNKNOWN,
          details: "No status information received",
          metadata: Q
        };
      }
      this.endCall(G);
    }
    destroyHttp2Stream() {
      if (this.http2Stream.destroyed) {
        return;
      }
      if (this.serverEndedCall) {
        this.http2Stream.end();
      } else {
        let B;
        if (this.finalStatus?.code === E7.Status.OK) {
          B = eP.constants.NGHTTP2_NO_ERROR;
        } else {
          B = eP.constants.NGHTTP2_CANCEL;
        }
        this.trace("close http2 stream with code " + B);
        this.http2Stream.close(B);
      }
    }
    cancelWithStatus(A, B) {
      this.trace("cancelWithStatus code: " + A + " details: \"" + B + "\"");
      this.endCall({
        code: A,
        details: B,
        metadata: new AS.Metadata()
      });
    }
    getStatus() {
      return this.finalStatus;
    }
    getPeer() {
      return this.transport.getPeerName();
    }
    getCallNumber() {
      return this.callId;
    }
    startRead() {
      if (this.finalStatus !== null && this.finalStatus.code !== E7.Status.OK) {
        this.readsClosed = true;
        this.maybeOutputStatus();
        return;
      }
      this.canPush = true;
      if (this.unpushedReadMessages.length > 0) {
        let A = this.unpushedReadMessages.shift();
        this.push(A);
        return;
      }
      this.http2Stream.resume();
    }
    sendMessageWithContext(A, B) {
      this.trace("write() called with message of length " + B.length);
      let Q = Z => {
        process.nextTick(() => {
          var G;
          let Y = E7.Status.UNAVAILABLE;
          if (Z?.code === "ERR_STREAM_WRITE_AFTER_END") {
            Y = E7.Status.INTERNAL;
          }
          if (Z) {
            this.cancelWithStatus(Y, `Write error: ${Z.message}`);
          }
          if ((G = A.callback) !== null && G !== undefined) {
            G.call(A);
          }
        });
      };
      this.trace("sending data chunk of length " + B.length);
      this.callEventTracker.addMessageSent();
      try {
        this.http2Stream.write(B, Q);
      } catch (Z) {
        this.endCall({
          code: E7.Status.UNAVAILABLE,
          details: `Write failed with error ${Z.message}`,
          metadata: new AS.Metadata()
        });
      }
    }
    halfClose() {
      this.trace("end() called");
      this.trace("calling end() on HTTP/2 stream");
      this.http2Stream.end();
    }
  }
  rNB.Http2SubchannelCall = sNB;
}