() => {
    this.onclose?.();
    this.ws.off("message", this.onMessageHandler);
    this.ws.off("error", this.onErrorHandler);
    this.ws.off("close", this.onCloseHandler);
  }