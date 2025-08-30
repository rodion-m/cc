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