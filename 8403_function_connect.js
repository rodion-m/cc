connect() {
    if (this.state !== "idle" && this.state !== "reconnecting") {
      zA(`WebSocketTransport: Cannot connect, current state is ${this.state}`);
      return;
    }
    this.state = "reconnecting";
    x1(`WebSocketTransport: Opening ${this.url.href}`);
    let A = {
      ...this.headers
    };
    if (this.lastSentId) {
      A["X-Last-Request-Id"] = this.lastSentId;
      x1(`WebSocketTransport: Adding X-Last-Request-Id header: ${this.lastSentId}`);
    }
    this.ws = new gL(this.url.href, {
      headers: A
    });
    this.ws.on("open", () => {
      x1("WebSocketTransport: Connected");
      let B = this.ws.upgradeReq;
      if (B?.headers?.["x-last-request-id"]) {
        let Q = B.headers["x-last-request-id"];
        this.replayBufferedMessages(Q);
      }
      this.reconnectAttempts = 0;
      this.state = "connected";
    });
    this.ws.on("message", B => {
      let Q = B.toString();
      if (this.onData) {
        this.onData(Q);
      }
    });
    this.ws.on("error", B => {
      zA(`WebSocketTransport: Error: ${B.message}`);
      this.handleConnectionError();
    });
    this.ws.on("close", (B, Q) => {
      zA(`WebSocketTransport: Closed: ${B}`);
      this.handleConnectionError();
    });
  }