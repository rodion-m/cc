constructor(A) {
    this.ws = A;
    this.opened = new Promise((B, Q) => {
      if (this.ws.readyState === gL.OPEN) {
        B();
      } else {
        this.ws.on("open", () => {
          B();
        });
        this.ws.on("error", Z => {
          Q(Z);
        });
      }
    });
    this.ws.on("message", this.onMessageHandler);
    this.ws.on("error", this.onErrorHandler);
    this.ws.on("close", this.onCloseHandler);
  }