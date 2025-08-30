initialize(A) {
    if (this.initialized) {
      return;
    }
    this.mcpClient = A;
    this.initialized = true;
  }