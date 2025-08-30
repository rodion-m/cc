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