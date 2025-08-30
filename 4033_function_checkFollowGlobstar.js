checkFollowGlobstar() {
    return this.#Q !== 0 && !!this.isGlobstar() && !!this.#V;
  }