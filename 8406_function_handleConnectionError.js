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