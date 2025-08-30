_emitFinal() {
    if (this.receivedMessages.at(-1)) {
      this._emit("finalMessage", kA(this, MU, "m", GJ0).call(this));
    }
  }