_emitFinal() {
    if (this.receivedMessages.at(-1)) {
      this._emit("finalMessage", kA(this, OU, "m", JJ0).call(this));
    }
  }