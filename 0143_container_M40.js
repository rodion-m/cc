class M40 extends vY4 {
    constructor(A) {
      super();
      this.dispatcher = A;
      this.connection = null;
      this.dump = false;
      this.state = "ongoing";
    }
    terminate(A) {
      if (this.state !== "ongoing") {
        return;
      }
      this.state = "terminated";
      this.connection?.destroy(A);
      this.emit("terminated", A);
    }
    abort(A) {
      if (this.state !== "ongoing") {
        return;
      }
      this.state = "aborted";
      if (!A) {
        A = new DOMException("The operation was aborted.", "AbortError");
      }
      this.serializedAbortReason = A;
      this.connection?.destroy(A);
      this.emit("terminated", A);
    }
  }