A => {
    let [B, Q] = CP2(this.keyParseState, A);
    this.keyParseState = Q;
    for (let Z of B) {
      this.handleInput(Z.sequence);
      this.internal_eventEmitter.emit("input", Z);
    }
    if (this.keyParseState.incomplete) {
      if (this.incompleteEscapeTimer) {
        clearTimeout(this.incompleteEscapeTimer);
      }
      this.incompleteEscapeTimer = setTimeout(this.flushIncomplete, this.keyParseState.mode === "IN_PASTE" ? this.PASTE_TIMEOUT : this.NORMAL_TIMEOUT);
    }
  }