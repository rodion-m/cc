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