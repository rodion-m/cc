vLB => {
  Object.defineProperty(vLB, "__esModule", {
    value: true
  });
  vLB.ResolvingCall = undefined;
  var KG5 = fx1();
  var sm = d6();
  var rm = HY1();
  var _LB = CF();
  var HG5 = I3();
  var zG5 = yv1();
  var DG5 = "resolving_call";
  class xLB {
    constructor(A, B, Q, Z, G) {
      this.channel = A;
      this.method = B;
      this.filterStackFactory = Z;
      this.callNumber = G;
      this.child = null;
      this.readPending = false;
      this.pendingMessage = null;
      this.pendingHalfClose = false;
      this.ended = false;
      this.readFilterPending = false;
      this.writeFilterPending = false;
      this.pendingChildStatus = null;
      this.metadata = null;
      this.listener = null;
      this.statusWatchers = [];
      this.deadlineTimer = setTimeout(() => {}, 0);
      this.filterStack = null;
      this.deadlineStartTime = null;
      this.configReceivedTime = null;
      this.childStartTime = null;
      this.credentials = KG5.CallCredentials.createEmpty();
      this.deadline = Q.deadline;
      this.host = Q.host;
      if (Q.parentCall) {
        if (Q.flags & sm.Propagate.CANCELLATION) {
          Q.parentCall.on("cancelled", () => {
            this.cancelWithStatus(sm.Status.CANCELLED, "Cancelled by parent call");
          });
        }
        if (Q.flags & sm.Propagate.DEADLINE) {
          this.trace("Propagating deadline from parent: " + Q.parentCall.getDeadline());
          this.deadline = rm.minDeadline(this.deadline, Q.parentCall.getDeadline());
        }
      }
      this.trace("Created");
      this.runDeadlineTimer();
    }
    trace(A) {
      HG5.trace(sm.LogVerbosity.DEBUG, DG5, "[" + this.callNumber + "] " + A);
    }
    runDeadlineTimer() {
      clearTimeout(this.deadlineTimer);
      this.deadlineStartTime = new Date();
      this.trace("Deadline: " + rm.deadlineToString(this.deadline));
      let A = rm.getRelativeTimeout(this.deadline);
      if (A !== Infinity) {
        this.trace("Deadline will be reached in " + A + "ms");
        let B = () => {
          if (!this.deadlineStartTime) {
            this.cancelWithStatus(sm.Status.DEADLINE_EXCEEDED, "Deadline exceeded");
            return;
          }
          let Q = [];
          let Z = new Date();
          Q.push(`Deadline exceeded after ${rm.formatDateDifference(this.deadlineStartTime, Z)}`);
          if (this.configReceivedTime) {
            if (this.configReceivedTime > this.deadlineStartTime) {
              Q.push(`name resolution: ${rm.formatDateDifference(this.deadlineStartTime, this.configReceivedTime)}`);
            }
            if (this.childStartTime) {
              if (this.childStartTime > this.configReceivedTime) {
                Q.push(`metadata filters: ${rm.formatDateDifference(this.configReceivedTime, this.childStartTime)}`);
              }
            } else {
              Q.push("waiting for metadata filters");
            }
          } else {
            Q.push("waiting for name resolution");
          }
          if (this.child) {
            Q.push(...this.child.getDeadlineInfo());
          }
          this.cancelWithStatus(sm.Status.DEADLINE_EXCEEDED, Q.join(","));
        };
        if (A <= 0) {
          process.nextTick(B);
        } else {
          this.deadlineTimer = setTimeout(B, A);
        }
      }
    }
    outputStatus(A) {
      if (!this.ended) {
        this.ended = true;
        if (!this.filterStack) {
          this.filterStack = this.filterStackFactory.createFilter();
        }
        clearTimeout(this.deadlineTimer);
        let B = this.filterStack.receiveTrailers(A);
        this.trace("ended with status: code=" + B.code + " details=\"" + B.details + "\"");
        this.statusWatchers.forEach(Q => Q(B));
        process.nextTick(() => {
          var Q;
          if ((Q = this.listener) !== null && Q !== undefined) {
            Q.onReceiveStatus(B);
          }
        });
      }
    }
    sendMessageOnChild(A, B) {
      if (!this.child) {
        throw new Error("sendMessageonChild called with child not populated");
      }
      let Q = this.child;
      this.writeFilterPending = true;
      this.filterStack.sendMessage(Promise.resolve({
        message: B,
        flags: A.flags
      })).then(Z => {
        this.writeFilterPending = false;
        Q.sendMessageWithContext(A, Z.message);
        if (this.pendingHalfClose) {
          Q.halfClose();
        }
      }, Z => {
        this.cancelWithStatus(Z.code, Z.details);
      });
    }
    getConfig() {
      if (this.ended) {
        return;
      }
      if (!this.metadata || !this.listener) {
        throw new Error("getConfig called before start");
      }
      let A = this.channel.getConfig(this.method, this.metadata);
      if (A.type === "NONE") {
        this.channel.queueCallForConfig(this);
        return;
      } else if (A.type === "ERROR") {
        if (this.metadata.getOptions().waitForReady) {
          this.channel.queueCallForConfig(this);
        } else {
          this.outputStatus(A.error);
        }
        return;
      }
      this.configReceivedTime = new Date();
      let B = A.config;
      if (B.status !== sm.Status.OK) {
        let {
          code: Q,
          details: Z
        } = zG5.restrictControlPlaneStatusCode(B.status, "Failed to route call to method " + this.method);
        this.outputStatus({
          code: Q,
          details: Z,
          metadata: new _LB.Metadata()
        });
        return;
      }
      if (B.methodConfig.timeout) {
        let Q = new Date();
        Q.setSeconds(Q.getSeconds() + B.methodConfig.timeout.seconds);
        Q.setMilliseconds(Q.getMilliseconds() + B.methodConfig.timeout.nanos / 1000000);
        this.deadline = rm.minDeadline(this.deadline, Q);
        this.runDeadlineTimer();
      }
      this.filterStackFactory.push(B.dynamicFilterFactories);
      this.filterStack = this.filterStackFactory.createFilter();
      this.filterStack.sendMetadata(Promise.resolve(this.metadata)).then(Q => {
        this.child = this.channel.createRetryingCall(B, this.method, this.host, this.credentials, this.deadline);
        this.trace("Created child [" + this.child.getCallNumber() + "]");
        this.childStartTime = new Date();
        this.child.start(Q, {
          onReceiveMetadata: Z => {
            this.trace("Received metadata");
            this.listener.onReceiveMetadata(this.filterStack.receiveMetadata(Z));
          },
          onReceiveMessage: Z => {
            this.trace("Received message");
            this.readFilterPending = true;
            this.filterStack.receiveMessage(Z).then(G => {
              this.trace("Finished filtering received message");
              this.readFilterPending = false;
              this.listener.onReceiveMessage(G);
              if (this.pendingChildStatus) {
                this.outputStatus(this.pendingChildStatus);
              }
            }, G => {
              this.cancelWithStatus(G.code, G.details);
            });
          },
          onReceiveStatus: Z => {
            this.trace("Received status");
            if (this.readFilterPending) {
              this.pendingChildStatus = Z;
            } else {
              this.outputStatus(Z);
            }
          }
        });
        if (this.readPending) {
          this.child.startRead();
        }
        if (this.pendingMessage) {
          this.sendMessageOnChild(this.pendingMessage.context, this.pendingMessage.message);
        } else if (this.pendingHalfClose) {
          this.child.halfClose();
        }
      }, Q => {
        this.outputStatus(Q);
      });
    }
    reportResolverError(A) {
      var B;
      if ((B = this.metadata) === null || B === undefined ? undefined : B.getOptions().waitForReady) {
        this.channel.queueCallForConfig(this);
      } else {
        this.outputStatus(A);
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
        metadata: new _LB.Metadata()
      });
    }
    getPeer() {
      var A;
      return ((A = this.child) === null || A === undefined ? undefined : A.getPeer()) ?? this.channel.getTarget();
    }
    start(A, B) {
      this.trace("start called");
      this.metadata = A.clone();
      this.listener = B;
      this.getConfig();
    }
    sendMessageWithContext(A, B) {
      this.trace("write() called with message of length " + B.length);
      if (this.child) {
        this.sendMessageOnChild(A, B);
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
      if (this.child && !this.writeFilterPending) {
        this.child.halfClose();
      } else {
        this.pendingHalfClose = true;
      }
    }
    setCredentials(A) {
      this.credentials = A;
    }
    addStatusWatcher(A) {
      this.statusWatchers.push(A);
    }
    getCallNumber() {
      return this.callNumber;
    }
  }
  vLB.ResolvingCall = xLB;
}