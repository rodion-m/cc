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