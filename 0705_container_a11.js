class a11 {
  activeOperations = new Set();
  lastUserActivityTime = 0;
  lastCLIRecordedTime = Date.now();
  isCLIActive = false;
  USER_ACTIVITY_TIMEOUT_MS = 5000;
  static instance = null;
  static getInstance() {
    if (!a11.instance) {
      a11.instance = new a11();
    }
    return a11.instance;
  }
  recordUserActivity() {
    if (!this.isCLIActive && this.lastUserActivityTime !== 0) {
      let B = (Date.now() - this.lastUserActivityTime) / 1000;
      if (B > 0) {
        let Q = qi1();
        if (Q) {
          let Z = this.USER_ACTIVITY_TIMEOUT_MS / 1000;
          if (B < Z) {
            Q.add(B, {
              type: "user"
            });
          }
        }
      }
    }
    this.lastUserActivityTime = Date.now();
  }
  startCLIActivity(A) {
    if (this.activeOperations.has(A)) {
      this.endCLIActivity(A);
    }
    let B = this.activeOperations.size === 0;
    this.activeOperations.add(A);
    if (B) {
      this.isCLIActive = true;
      this.lastCLIRecordedTime = Date.now();
    }
  }
  endCLIActivity(A) {
    this.activeOperations.delete(A);
    if (this.activeOperations.size === 0) {
      let B = Date.now();
      let Q = (B - this.lastCLIRecordedTime) / 1000;
      if (Q > 0) {
        let Z = qi1();
        if (Z) {
          Z.add(Q, {
            type: "cli"
          });
        }
      }
      this.lastCLIRecordedTime = B;
      this.isCLIActive = false;
    }
  }
  async trackOperation(A, B) {
    this.startCLIActivity(A);
    try {
      return await B();
    } finally {
      this.endCLIActivity(A);
    }
  }
  getActivityStates() {
    return {
      isUserActive: (Date.now() - this.lastUserActivityTime) / 1000 < this.USER_ACTIVITY_TIMEOUT_MS / 1000,
      isCLIActive: this.isCLIActive,
      activeOperationCount: this.activeOperations.size
    };
  }
}