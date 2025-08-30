markFollowGlobstar() {
    if (this.#Q === 0 || !this.isGlobstar() || !this.#V) {
      return false;
    }
    this.#V = false;
    return true;
  }