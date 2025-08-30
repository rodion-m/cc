jLB => {
  Object.defineProperty(jLB, "__esModule", {
    value: true
  });
  jLB.LoadBalancingCall = undefined;
  var TLB = ZE();
  var kv1 = d6();
  var PLB = HY1();
  var _v1 = CF();
  var zY1 = Bv();
  var JG5 = KH();
  var XG5 = I3();
  var Nq0 = yv1();
  var FG5 = X1("http2");
  var VG5 = "load_balancing_call";
  class SLB {
    constructor(A, B, Q, Z, G, Y, I) {
      this.channel = A;
      this.callConfig = B;
      this.methodName = Q;
      this.host = Z;
      this.credentials = G;
      this.deadline = Y;
      this.callNumber = I;
      this.child = null;
      this.readPending = false;
      this.pendingMessage = null;
      this.pendingHalfClose = false;
      this.ended = false;
      this.metadata = null;
      this.listener = null;
      this.onCallEnded = null;
      this.childStartTime = null;
      let X = this.methodName.split("/");
      let F = "";
      if (X.length >= 2) {
        F = X[1];
      }
      let V = JG5.splitHostPort(this.host)?.host ?? "localhost";
      this.serviceUrl = `https://${V}/${F}`;
      this.startTime = new Date();
    }
    getDeadlineInfo() {
      var A;
      var B;
      let Q = [];
      if (this.childStartTime) {
        if (this.childStartTime > this.startTime) {
          if ((A = this.metadata) === null || A === undefined ? undefined : A.getOptions().waitForReady) {
            Q.push("wait_for_ready");
          }
          Q.push(`LB pick: ${PLB.formatDateDifference(this.startTime, this.childStartTime)}`);
        }
        Q.push(...this.child.getDeadlineInfo());
        return Q;
      } else {
        if ((B = this.metadata) === null || B === undefined ? undefined : B.getOptions().waitForReady) {
          Q.push("wait_for_ready");
        }
        Q.push("Waiting for LB pick");
      }
      return Q;
    }
    trace(A) {
      XG5.trace(kv1.LogVerbosity.DEBUG, VG5, "[" + this.callNumber + "] " + A);
    }
    outputStatus(A, B) {
      var Q;
      var Z;
      if (!this.ended) {
        this.ended = true;
        this.trace("ended with status: code=" + A.code + " details=\"" + A.details + "\" start time=" + this.startTime.toISOString());
        let G = Object.assign(Object.assign({}, A), {
          progress: B
        });
        if ((Q = this.listener) !== null && Q !== undefined) {
          Q.onReceiveStatus(G);
        }
        if ((Z = this.onCallEnded) !== null && Z !== undefined) {
          Z.call(this, G.code);
        }
      }
    }
    doPick() {
      if (this.ended) {
        return;
      }
      if (!this.metadata) {
        throw new Error("doPick called before start");
      }
      this.trace("Pick called");
      let Q = this.metadata.clone();
      let Z = this.channel.doPick(Q, this.callConfig.pickInformation);
      let G = Z.subchannel ? "(" + Z.subchannel.getChannelzRef().id + ") " + Z.subchannel.getAddress() : "" + Z.subchannel;
      this.trace("Pick result: " + zY1.PickResultType[Z.pickResultType] + " subchannel: " + G + " status: " + Z.status?.code + " " + Z.status?.details);
      switch (Z.pickResultType) {
        case zY1.PickResultType.COMPLETE:
          this.credentials.compose(Z.subchannel.getCallCredentials()).generateMetadata({
            method_name: this.methodName,
            service_url: this.serviceUrl
          }).then(J => {
            var X;
            if (this.ended) {
              this.trace("Credentials metadata generation finished after call ended");
              return;
            }
            Q.merge(J);
            if (Q.get("authorization").length > 1) {
              this.outputStatus({
                code: kv1.Status.INTERNAL,
                details: "\"authorization\" metadata cannot have multiple values",
                metadata: new _v1.Metadata()
              }, "PROCESSED");
            }
            if (Z.subchannel.getConnectivityState() !== TLB.ConnectivityState.READY) {
              this.trace("Picked subchannel " + G + " has state " + TLB.ConnectivityState[Z.subchannel.getConnectivityState()] + " after getting credentials metadata. Retrying pick");
              this.doPick();
              return;
            }
            if (this.deadline !== Infinity) {
              Q.set("grpc-timeout", PLB.getDeadlineTimeoutString(this.deadline));
            }
            try {
              this.child = Z.subchannel.getRealSubchannel().createCall(Q, this.host, this.methodName, {
                onReceiveMetadata: F => {
                  this.trace("Received metadata");
                  this.listener.onReceiveMetadata(F);
                },
                onReceiveMessage: F => {
                  this.trace("Received message");
                  this.listener.onReceiveMessage(F);
                },
                onReceiveStatus: F => {
                  this.trace("Received status");
                  if (F.rstCode === FG5.constants.NGHTTP2_REFUSED_STREAM) {
                    this.outputStatus(F, "REFUSED");
                  } else {
                    this.outputStatus(F, "PROCESSED");
                  }
                }
              });
              this.childStartTime = new Date();
            } catch (F) {
              this.trace("Failed to start call on picked subchannel " + G + " with error " + F.message);
              this.outputStatus({
                code: kv1.Status.INTERNAL,
                details: "Failed to start HTTP/2 stream with error " + F.message,
                metadata: new _v1.Metadata()
              }, "NOT_STARTED");
              return;
            }
            if ((X = Z.onCallStarted) !== null && X !== undefined) {
              X.call(Z);
            }
            this.onCallEnded = Z.onCallEnded;
            this.trace("Created child call [" + this.child.getCallNumber() + "]");
            if (this.readPending) {
              this.child.startRead();
            }
            if (this.pendingMessage) {
              this.child.sendMessageWithContext(this.pendingMessage.context, this.pendingMessage.message);
            }
            if (this.pendingHalfClose) {
              this.child.halfClose();
            }
          }, J => {
            let {
              code: X,
              details: F
            } = Nq0.restrictControlPlaneStatusCode(typeof J.code === "number" ? J.code : kv1.Status.UNKNOWN, `Getting metadata from plugin failed with error: ${J.message}`);
            this.outputStatus({
              code: X,
              details: F,
              metadata: new _v1.Metadata()
            }, "PROCESSED");
          });
          break;
        case zY1.PickResultType.DROP:
          let {
            code: I,
            details: W
          } = Nq0.restrictControlPlaneStatusCode(Z.status.code, Z.status.details);
          setImmediate(() => {
            this.outputStatus({
              code: I,
              details: W,
              metadata: Z.status.metadata
            }, "DROP");
          });
          break;
        case zY1.PickResultType.TRANSIENT_FAILURE:
          if (this.metadata.getOptions().waitForReady) {
            this.channel.queueCallForPick(this);
          } else {
            let {
              code: J,
              details: X
            } = Nq0.restrictControlPlaneStatusCode(Z.status.code, Z.status.details);
            setImmediate(() => {
              this.outputStatus({
                code: J,
                details: X,
                metadata: Z.status.metadata
              }, "PROCESSED");
            });
          }
          break;
        case zY1.PickResultType.QUEUE:
          this.channel.queueCallForPick(this);
      }
    }
    cancelWithStatus(A, B) {
      var Q;
      this.trace("cancelWithStatus code: " + A + " details: \"" + B + "\"");
      if ((Q = this.child) !== null && Q !== undefined) {
        Q.cancelWithStatus(A, B);
      }
      this.outputStatus({
        code: A,
        details: B,
        metadata: new _v1.Metadata()
      }, "PROCESSED");
    }
    getPeer() {
      var A;
      return ((A = this.child) === null || A === undefined ? undefined : A.getPeer()) ?? this.channel.getTarget();
    }
    start(A, B) {
      this.trace("start called");
      this.listener = B;
      this.metadata = A;
      this.doPick();
    }
    sendMessageWithContext(A, B) {
      this.trace("write() called with message of length " + B.length);
      if (this.child) {
        this.child.sendMessageWithContext(A, B);
      } else {
        this.pendingMessage = {
          context: A,
          message: B
        };
      }
    }
    startRead() {
      this.trace("startRead called");
      if (this.child) {
        this.child.startRead();
      } else {
        this.readPending = true;
      }
    }
    halfClose() {
      this.trace("halfClose called");
      if (this.child) {
        this.child.halfClose();
      } else {
        this.pendingHalfClose = true;
      }
    }
    setCredentials(A) {
      throw new Error("Method not implemented.");
    }
    getCallNumber() {
      return this.callNumber;
    }
  }
  jLB.LoadBalancingCall = SLB;
}