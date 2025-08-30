class DP0 {
  ws = null;
  lastSentId = null;
  url;
  state = "idle";
  onData;
  headers;
  reconnectAttempts = 0;
  reconnectTimer = null;
  messageBuffer;
  constructor(A, B = {}) {
    this.url = A;
    this.headers = B;
    this.messageBuffer = new c31(xP5);
  }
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
  sendLine(A) {
    if (!this.ws || this.state !== "connected") {
      x1("WebSocketTransport: Not connected");
      return false;
    }
    try {
      this.ws.send(A);
      return true;
    } catch (B) {
      zA(`WebSocketTransport: Failed to send: ${B}`);
      this.ws = null;
      this.handleConnectionError();
      return false;
    }
  }
  doDisconnect() {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
  }
  handleConnectionError() {
    x1(`WebSocketTransport: Disconnected from ${this.url.href}`);
    this.doDisconnect();
    if (this.state === "closing" || this.state === "closed") {
      return;
    }
    if (this.reconnectAttempts < BpB) {
      if (this.reconnectTimer) {
        clearTimeout(this.reconnectTimer);
        this.reconnectTimer = null;
      }
      this.state = "reconnecting";
      this.reconnectAttempts++;
      let A = Math.min(vP5 * Math.pow(2, this.reconnectAttempts - 1), bP5);
      x1(`WebSocketTransport: Reconnecting in ${A}ms (attempt ${this.reconnectAttempts}/${BpB})`);
      this.reconnectTimer = setTimeout(() => {
        this.reconnectTimer = null;
        this.connect();
      }, A);
    } else {
      zA(`WebSocketTransport: Max reconnection attempts reached for ${this.url.href}`);
      this.state = "closed";
    }
  }
  close() {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    this.state = "closing";
    this.doDisconnect();
  }
  replayBufferedMessages(A) {
    let B = this.messageBuffer.toArray();
    if (B.length === 0) {
      return;
    }
    let Q = 0;
    if (A) {
      let G = B.findIndex(Y => "uuid" in Y && Y.uuid === A);
      if (G >= 0) {
        Q = G + 1;
      }
    }
    let Z = B.slice(Q);
    if (Z.length === 0) {
      x1("WebSocketTransport: No new messages to replay");
      return;
    }
    x1(`WebSocketTransport: Replaying ${Z.length} buffered messages`);
    for (let G of Z) {
      let Y = `${JSON.stringify(G)}
`;
      if (!this.sendLine(Y)) {
        this.handleConnectionError();
        break;
      }
    }
  }
  isConnectedStatus() {
    return this.state === "connected";
  }
  setOnData(A) {
    this.onData = A;
  }
  write(A) {
    if ("uuid" in A && typeof A.uuid === "string") {
      this.messageBuffer.add(A);
      this.lastSentId = A.uuid;
    }
    let B = `${JSON.stringify(A)}
`;
    if (this.state !== "connected") {
      return;
    }
    this.sendLine(B);
  }
}