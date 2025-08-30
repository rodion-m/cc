async trackOperation(A, B) {
    this.startCLIActivity(A);
    try {
      return await B();
    } finally {
      this.endCLIActivity(A);
    }
  }