mLB => {
  Object.defineProperty(mLB, "__esModule", {
    value: true
  });
  mLB.RetryingCall = mLB.MessageBufferTracker = mLB.RetryThrottler = undefined;
  var xv1 = d6();
  var CG5 = HY1();
  var UG5 = CF();
  var EG5 = I3();
  var $G5 = "retrying_call";
  class hLB {
    constructor(A, B, Q) {
      this.maxTokens = A;
      this.tokenRatio = B;
      if (Q) {
        this.tokens = Q.tokens * (A / Q.maxTokens);
      } else {
        this.tokens = A;
      }
    }
    addCallSucceeded() {
      this.tokens = Math.min(this.tokens + this.tokenRatio, this.maxTokens);
    }
    addCallFailed() {
      this.tokens = Math.max(this.tokens - 1, 0);
    }
    canRetryCall() {
      return this.tokens > this.maxTokens / 2;
    }
  }
  mLB.RetryThrottler = hLB;
  class gLB {
    constructor(A, B) {
      this.totalLimit = A;
      this.limitPerCall = B;
      this.totalAllocated = 0;
      this.allocatedPerCall = new Map();
    }
    allocate(A, B) {
      let Z = this.allocatedPerCall.get(B) ?? 0;
      if (this.limitPerCall - Z < A || this.totalLimit - this.totalAllocated < A) {
        return false;
      }
      this.allocatedPerCall.set(B, Z + A);
      this.totalAllocated += A;
      return true;
    }
    free(A, B) {
      if (this.totalAllocated < A) {
        throw new Error(`Invalid buffer allocation state: call ${B} freed ${A} > total allocated ${this.totalAllocated}`);
      }
      this.totalAllocated -= A;
      let Z = this.allocatedPerCall.get(B) ?? 0;
      if (Z < A) {
        throw new Error(`Invalid buffer allocation state: call ${B} freed ${A} > allocated for call ${Z}`);
      }
      this.allocatedPerCall.set(B, Z - A);
    }
    freeAll(A) {
      let Q = this.allocatedPerCall.get(A) ?? 0;
      if (this.totalAllocated < Q) {
        throw new Error(`Invalid buffer allocation state: call ${A} allocated ${Q} > total allocated ${this.totalAllocated}`);
      }
      this.totalAllocated -= Q;
      this.allocatedPerCall.delete(A);
    }
  }
  mLB.MessageBufferTracker = gLB;
  var Lq0 = "grpc-previous-rpc-attempts";
  var wG5 = 5;
  class uLB {
    constructor(A, B, Q, Z, G, Y, I, W, J) {
      this.channel = A;
      this.callConfig = B;
      this.methodName = Q;
      this.host = Z;
      this.credentials = G;
      this.deadline = Y;
      this.callNumber = I;
      this.bufferTracker = W;
      this.retryThrottler = J;
      this.listener = null;
      this.initialMetadata = null;
      this.underlyingCalls = [];
      this.writeBuffer = [];
      this.writeBufferOffset = 0;
      this.readStarted = false;
      this.transparentRetryUsed = false;
      this.attempts = 0;
      this.hedgingTimer = null;
      this.committedCallIndex = null;
      this.initialRetryBackoffSec = 0;
      this.nextRetryBackoffSec = 0;
      let F = A.getOptions()["grpc-node.retry_max_attempts_limit"] ?? wG5;
      if (A.getOptions()["grpc.enable_retries"] === 0) {
        this.state = "NO_RETRY";
        this.maxAttempts = 1;
      } else if (B.methodConfig.retryPolicy) {
        this.state = "RETRY";
        let V = B.methodConfig.retryPolicy;
        this.nextRetryBackoffSec = this.initialRetryBackoffSec = Number(V.initialBackoff.substring(0, V.initialBackoff.length - 1));
        this.maxAttempts = Math.min(V.maxAttempts, F);
      } else if (B.methodConfig.hedgingPolicy) {
        this.state = "HEDGING";
        this.maxAttempts = Math.min(B.methodConfig.hedgingPolicy.maxAttempts, F);
      } else {
        this.state = "TRANSPARENT_ONLY";
        this.maxAttempts = 1;
      }
      this.startTime = new Date();
    }
    getDeadlineInfo() {
      if (this.underlyingCalls.length === 0) {
        return [];
      }
      let A = [];
      let B = this.underlyingCalls[this.underlyingCalls.length - 1];
      if (this.underlyingCalls.length > 1) {
        A.push(`previous attempts: ${this.underlyingCalls.length - 1}`);
      }
      if (B.startTime > this.startTime) {
        A.push(`time to current attempt start: ${CG5.formatDateDifference(this.startTime, B.startTime)}`);
      }
      A.push(...B.call.getDeadlineInfo());
      return A;
    }
    getCallNumber() {
      return this.callNumber;
    }
    trace(A) {
      EG5.trace(xv1.LogVerbosity.DEBUG, $G5, "[" + this.callNumber + "] " + A);
    }
    reportStatus(A) {
      this.trace("ended with status: code=" + A.code + " details=\"" + A.details + "\" start time=" + this.startTime.toISOString());
      this.bufferTracker.freeAll(this.callNumber);
      this.writeBufferOffset = this.writeBufferOffset + this.writeBuffer.length;
      this.writeBuffer = [];
      process.nextTick(() => {
        var B;
        if ((B = this.listener) !== null && B !== undefined) {
          B.onReceiveStatus({
            code: A.code,
            details: A.details,
            metadata: A.metadata
          });
        }
      });
    }
    cancelWithStatus(A, B) {
      this.trace("cancelWithStatus code: " + A + " details: \"" + B + "\"");
      this.reportStatus({
        code: A,
        details: B,
        metadata: new UG5.Metadata()
      });
      for (let {
        call: Q
      } of this.underlyingCalls) {
        Q.cancelWithStatus(A, B);
      }
    }
    getPeer() {
      if (this.committedCallIndex !== null) {
        return this.underlyingCalls[this.committedCallIndex].call.getPeer();
      } else {
        return "unknown";
      }
    }
    getBufferEntry(A) {
      return this.writeBuffer[A - this.writeBufferOffset] ?? {
        entryType: "FREED",
        allocated: false
      };
    }
    getNextBufferIndex() {
      return this.writeBufferOffset + this.writeBuffer.length;
    }
    clearSentMessages() {
      if (this.state !== "COMMITTED") {
        return;
      }
      let A;
      if (this.underlyingCalls[this.committedCallIndex].state === "COMPLETED") {
        A = this.getNextBufferIndex();
      } else {
        A = this.underlyingCalls[this.committedCallIndex].nextMessageToSend;
      }
      for (let B = this.writeBufferOffset; B < A; B++) {
        let Q = this.getBufferEntry(B);
        if (Q.allocated) {
          this.bufferTracker.free(Q.message.message.length, this.callNumber);
        }
      }
      this.writeBuffer = this.writeBuffer.slice(A - this.writeBufferOffset);
      this.writeBufferOffset = A;
    }
    commitCall(A) {
      var B;
      var Q;
      if (this.state === "COMMITTED") {
        return;
      }
      this.trace("Committing call [" + this.underlyingCalls[A].call.getCallNumber() + "] at index " + A);
      this.state = "COMMITTED";
      if ((Q = (B = this.callConfig).onCommitted) !== null && Q !== undefined) {
        Q.call(B);
      }
      this.committedCallIndex = A;
      for (let Z = 0; Z < this.underlyingCalls.length; Z++) {
        if (Z === A) {
          continue;
        }
        if (this.underlyingCalls[Z].state === "COMPLETED") {
          continue;
        }
        this.underlyingCalls[Z].state = "COMPLETED";
        this.underlyingCalls[Z].call.cancelWithStatus(xv1.Status.CANCELLED, "Discarded in favor of other hedged attempt");
      }
      this.clearSentMessages();
    }
    commitCallWithMostMessages() {
      if (this.state === "COMMITTED") {
        return;
      }
      let A = -1;
      let B = -1;
      for (let [Q, Z] of this.underlyingCalls.entries()) {
        if (Z.state === "ACTIVE" && Z.nextMessageToSend > A) {
          A = Z.nextMessageToSend;
          B = Q;
        }
      }
      if (B === -1) {
        this.state = "TRANSPARENT_ONLY";
      } else {
        this.commitCall(B);
      }
    }
    isStatusCodeInList(A, B) {
      return A.some(Q => {
        var Z;
        return Q === B || Q.toString().toLowerCase() === ((Z = xv1.Status[B]) === null || Z === undefined ? undefined : Z.toLowerCase());
      });
    }
    getNextRetryBackoffMs() {
      var A;
      let B = (A = this.callConfig) === null || A === undefined ? undefined : A.methodConfig.retryPolicy;
      if (!B) {
        return 0;
      }
      let Q = Math.random() * this.nextRetryBackoffSec * 1000;
      let Z = Number(B.maxBackoff.substring(0, B.maxBackoff.length - 1));
      this.nextRetryBackoffSec = Math.min(this.nextRetryBackoffSec * B.backoffMultiplier, Z);
      return Q;
    }
    maybeRetryCall(A, B) {
      if (this.state !== "RETRY") {
        B(false);
        return;
      }
      if (this.attempts >= this.maxAttempts) {
        B(false);
        return;
      }
      let Q;
      if (A === null) {
        Q = this.getNextRetryBackoffMs();
      } else if (A < 0) {
        this.state = "TRANSPARENT_ONLY";
        B(false);
        return;
      } else {
        Q = A;
        this.nextRetryBackoffSec = this.initialRetryBackoffSec;
      }
      setTimeout(() => {
        var Z;
        if (this.state !== "RETRY") {
          B(false);
          return;
        }
        if (((Z = this.retryThrottler) === null || Z === undefined ? undefined : Z.canRetryCall()) ?? true) {
          B(true);
          this.attempts += 1;
          this.startNewAttempt();
        } else {
          this.trace("Retry attempt denied by throttling policy");
          B(false);
        }
      }, Q);
    }
    countActiveCalls() {
      let A = 0;
      for (let B of this.underlyingCalls) {
        if (B?.state === "ACTIVE") {
          A += 1;
        }
      }
      return A;
    }
    handleProcessedStatus(A, B, Q) {
      var G;
      var Y;
      switch (this.state) {
        case "COMMITTED":
        case "NO_RETRY":
        case "TRANSPARENT_ONLY":
          this.commitCall(B);
          this.reportStatus(A);
          break;
        case "HEDGING":
          if (this.isStatusCodeInList(this.callConfig.methodConfig.hedgingPolicy.nonFatalStatusCodes ?? [], A.code)) {
            if ((G = this.retryThrottler) !== null && G !== undefined) {
              G.addCallFailed();
            }
            let I;
            if (Q === null) {
              I = 0;
            } else if (Q < 0) {
              this.state = "TRANSPARENT_ONLY";
              this.commitCall(B);
              this.reportStatus(A);
              return;
            } else {
              I = Q;
            }
            setTimeout(() => {
              this.maybeStartHedgingAttempt();
              if (this.countActiveCalls() === 0) {
                this.commitCall(B);
                this.reportStatus(A);
              }
            }, I);
          } else {
            this.commitCall(B);
            this.reportStatus(A);
          }
          break;
        case "RETRY":
          if (this.isStatusCodeInList(this.callConfig.methodConfig.retryPolicy.retryableStatusCodes, A.code)) {
            if ((Y = this.retryThrottler) !== null && Y !== undefined) {
              Y.addCallFailed();
            }
            this.maybeRetryCall(Q, I => {
              if (!I) {
                this.commitCall(B);
                this.reportStatus(A);
              }
            });
          } else {
            this.commitCall(B);
            this.reportStatus(A);
          }
          break;
      }
    }
    getPushback(A) {
      let B = A.get("grpc-retry-pushback-ms");
      if (B.length === 0) {
        return null;
      }
      try {
        return parseInt(B[0]);
      } catch (Q) {
        return -1;
      }
    }
    handleChildStatus(A, B) {
      var Q;
      if (this.underlyingCalls[B].state === "COMPLETED") {
        return;
      }
      this.trace("state=" + this.state + " handling status with progress " + A.progress + " from child [" + this.underlyingCalls[B].call.getCallNumber() + "] in state " + this.underlyingCalls[B].state);
      this.underlyingCalls[B].state = "COMPLETED";
      if (A.code === xv1.Status.OK) {
        if ((Q = this.retryThrottler) !== null && Q !== undefined) {
          Q.addCallSucceeded();
        }
        this.commitCall(B);
        this.reportStatus(A);
        return;
      }
      if (this.state === "NO_RETRY") {
        this.commitCall(B);
        this.reportStatus(A);
        return;
      }
      if (this.state === "COMMITTED") {
        this.reportStatus(A);
        return;
      }
      let Z = this.getPushback(A.metadata);
      switch (A.progress) {
        case "NOT_STARTED":
          this.startNewAttempt();
          break;
        case "REFUSED":
          if (this.transparentRetryUsed) {
            this.handleProcessedStatus(A, B, Z);
          } else {
            this.transparentRetryUsed = true;
            this.startNewAttempt();
          }
          break;
        case "DROP":
          this.commitCall(B);
          this.reportStatus(A);
          break;
        case "PROCESSED":
          this.handleProcessedStatus(A, B, Z);
          break;
      }
    }
    maybeStartHedgingAttempt() {
      if (this.state !== "HEDGING") {
        return;
      }
      if (!this.callConfig.methodConfig.hedgingPolicy) {
        return;
      }
      if (this.attempts >= this.maxAttempts) {
        return;
      }
      this.attempts += 1;
      this.startNewAttempt();
      this.maybeStartHedgingTimer();
    }
    maybeStartHedgingTimer() {
      var B;
      var Q;
      if (this.hedgingTimer) {
        clearTimeout(this.hedgingTimer);
      }
      if (this.state !== "HEDGING") {
        return;
      }
      if (!this.callConfig.methodConfig.hedgingPolicy) {
        return;
      }
      let Z = this.callConfig.methodConfig.hedgingPolicy;
      if (this.attempts >= this.maxAttempts) {
        return;
      }
      let G = Z.hedgingDelay ?? "0s";
      let Y = Number(G.substring(0, G.length - 1));
      this.hedgingTimer = setTimeout(() => {
        this.maybeStartHedgingAttempt();
      }, Y * 1000);
      if ((Q = (B = this.hedgingTimer).unref) !== null && Q !== undefined) {
        Q.call(B);
      }
    }
    startNewAttempt() {
      let A = this.channel.createLoadBalancingCall(this.callConfig, this.methodName, this.host, this.credentials, this.deadline);
      this.trace("Created child call [" + A.getCallNumber() + "] for attempt " + this.attempts);
      let B = this.underlyingCalls.length;
      this.underlyingCalls.push({
        state: "ACTIVE",
        call: A,
        nextMessageToSend: 0,
        startTime: new Date()
      });
      let Q = this.attempts - 1;
      let Z = this.initialMetadata.clone();
      if (Q > 0) {
        Z.set(Lq0, `${Q}`);
      }
      let G = false;
      A.start(Z, {
        onReceiveMetadata: Y => {
          this.trace("Received metadata from child [" + A.getCallNumber() + "]");
          this.commitCall(B);
          G = true;
          if (Q > 0) {
            Y.set(Lq0, `${Q}`);
          }
          if (this.underlyingCalls[B].state === "ACTIVE") {
            this.listener.onReceiveMetadata(Y);
          }
        },
        onReceiveMessage: Y => {
          this.trace("Received message from child [" + A.getCallNumber() + "]");
          this.commitCall(B);
          if (this.underlyingCalls[B].state === "ACTIVE") {
            this.listener.onReceiveMessage(Y);
          }
        },
        onReceiveStatus: Y => {
          this.trace("Received status from child [" + A.getCallNumber() + "]");
          if (!G && Q > 0) {
            Y.metadata.set(Lq0, `${Q}`);
          }
          this.handleChildStatus(Y, B);
        }
      });
      this.sendNextChildMessage(B);
      if (this.readStarted) {
        A.startRead();
      }
    }
    start(A, B) {
      this.trace("start called");
      this.listener = B;
      this.initialMetadata = A;
      this.attempts += 1;
      this.startNewAttempt();
      this.maybeStartHedgingTimer();
    }
    handleChildWriteCompleted(A) {
      var B;
      var Q;
      let Z = this.underlyingCalls[A];
      let G = Z.nextMessageToSend;
      if ((Q = (B = this.getBufferEntry(G)).callback) !== null && Q !== undefined) {
        Q.call(B);
      }
      this.clearSentMessages();
      Z.nextMessageToSend += 1;
      this.sendNextChildMessage(A);
    }
    sendNextChildMessage(A) {
      let B = this.underlyingCalls[A];
      if (B.state === "COMPLETED") {
        return;
      }
      if (this.getBufferEntry(B.nextMessageToSend)) {
        let Q = this.getBufferEntry(B.nextMessageToSend);
        switch (Q.entryType) {
          case "MESSAGE":
            B.call.sendMessageWithContext({
              callback: Z => {
                this.handleChildWriteCompleted(A);
              }
            }, Q.message.message);
            break;
          case "HALF_CLOSE":
            B.nextMessageToSend += 1;
            B.call.halfClose();
            break;
          case "FREED":
            break;
        }
      }
    }
    sendMessageWithContext(A, B) {
      var Q;
      this.trace("write() called with message of length " + B.length);
      let Z = {
        message: B,
        flags: A.flags
      };
      let G = this.getNextBufferIndex();
      let Y = {
        entryType: "MESSAGE",
        message: Z,
        allocated: this.bufferTracker.allocate(B.length, this.callNumber)
      };
      this.writeBuffer.push(Y);
      if (Y.allocated) {
        if ((Q = A.callback) !== null && Q !== undefined) {
          Q.call(A);
        }
        for (let [I, W] of this.underlyingCalls.entries()) {
          if (W.state === "ACTIVE" && W.nextMessageToSend === G) {
            W.call.sendMessageWithContext({
              callback: J => {
                this.handleChildWriteCompleted(I);
              }
            }, B);
          }
        }
      } else {
        this.commitCallWithMostMessages();
        if (this.committedCallIndex === null) {
          return;
        }
        let I = this.underlyingCalls[this.committedCallIndex];
        Y.callback = A.callback;
        if (I.state === "ACTIVE" && I.nextMessageToSend === G) {
          I.call.sendMessageWithContext({
            callback: W => {
              this.handleChildWriteCompleted(this.committedCallIndex);
            }
          }, B);
        }
      }
    }
    startRead() {
      this.trace("startRead called");
      this.readStarted = true;
      for (let A of this.underlyingCalls) {
        if (A?.state === "ACTIVE") {
          A.call.startRead();
        }
      }
    }
    halfClose() {
      this.trace("halfClose called");
      let A = this.getNextBufferIndex();
      this.writeBuffer.push({
        entryType: "HALF_CLOSE",
        allocated: false
      });
      for (let B of this.underlyingCalls) {
        if (B?.state === "ACTIVE" && B.nextMessageToSend === A) {
          B.nextMessageToSend += 1;
          B.call.halfClose();
        }
      }
    }
    setCredentials(A) {
      throw new Error("Method not implemented.");
    }
    getMethod() {
      return this.methodName;
    }
    getHost() {
      return this.host;
    }
  }
  mLB.RetryingCall = uLB;
}