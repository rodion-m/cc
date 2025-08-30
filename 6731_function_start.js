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