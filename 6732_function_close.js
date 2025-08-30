async close() {
    if (this.ws.readyState === gL.OPEN || this.ws.readyState === gL.CONNECTING) {
      this.ws.close();
    }
    this.onCloseHandler();
  }