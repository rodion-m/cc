#f(A = "") {
    if (A === "ENOTDIR" || A === "EPERM") {
      this.#b();
    } else if (A === "ENOENT") {
      this.#v();
    } else {
      this.children().provisional = 0;
    }
  }