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