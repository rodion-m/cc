async waitUntilExit() {
    this.exitPromise ||= new Promise((A, B) => {
      this.resolveExitPromise = A;
      this.rejectExitPromise = B;
    });
    return this.exitPromise;
  }