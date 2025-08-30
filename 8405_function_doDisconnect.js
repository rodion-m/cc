doDisconnect() {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
  }