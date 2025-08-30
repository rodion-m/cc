async sendLoggingMessage(A) {
    return this.notification({
      method: "notifications/message",
      params: A
    });
  }