_addMessage(A, B = true) {
    this.receivedMessages.push(A);
    if (B) {
      this._emit("message", A);
    }
  }