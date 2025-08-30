relativePosix() {
    if (this.sep === "/") {
      return this.relative();
    }
    if (this.isCWD) {
      return "";
    }
    if (this.#R !== undefined) {
      return this.#R;
    }
    let A = this.name;
    let B = this.parent;
    if (!B) {
      return this.#R = this.fullpathPosix();
    }
    let Q = B.relativePosix();
    return Q + (!Q || !B.parent ? "" : "/") + A;
  }