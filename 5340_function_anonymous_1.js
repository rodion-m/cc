() => {
    this.incompleteEscapeTimer = null;
    if (!this.keyParseState.incomplete) {
      return;
    }
    this.processInput(null);
  }