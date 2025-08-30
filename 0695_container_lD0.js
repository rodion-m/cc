class lD0 {
  ws;
  started = false;
  opened;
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
  onclose;
  onerror;
  onmessage;
  onMessageHandler = A => {
    try {
      let B = JSON.parse(A.toString("utf-8"));
      let Q = $M.parse(B);
      this.onmessage?.(Q);
    } catch (B) {
      this.onErrorHandler(B);
    }
  };
  onErrorHandler = A => {
    this.onerror?.(A instanceof Error ? A : new Error("Failed to process message"));
  };
  onCloseHandler = () => {
    this.onclose?.();
    this.ws.off("message", this.onMessageHandler);
    this.ws.off("error", this.onErrorHandler);
    this.ws.off("close", this.onCloseHandler);
  };
  async start() {
    if (this.started) {
      throw new Error("Start can only be called once per transport.");
    }
    await this.opened;
    if (this.ws.readyState !== gL.OPEN) {
      throw new Error("WebSocket is not open. Cannot start transport.");
    }
    this.started = true;
  }
  async close() {
    if (this.ws.readyState === gL.OPEN || this.ws.readyState === gL.CONNECTING) {
      this.ws.close();
    }
    this.onCloseHandler();
  }
  async send(A) {
    if (this.ws.readyState !== gL.OPEN) {
      throw new Error("WebSocket is not open. Cannot send message.");
    }
    let B = JSON.stringify(A);
    try {
      await new Promise((Q, Z) => {
        this.ws.send(B, G => {
          if (G) {
            Z(G);
          } else {
            Q();
          }
        });
      });
    } catch (Q) {
      this.onErrorHandler(Q);
      throw Q;
    }
  }
}