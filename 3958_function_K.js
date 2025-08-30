#K(A = "") {
    let B = this.#I;
    B |= vH1;
    if (A === "ENOENT") {
      B |= U$;
    }
    if (A === "EINVAL" || A === "UNKNOWN") {
      B &= EQ1;
    }
    this.#I = B;
    if (A === "ENOTDIR" && this.parent) {
      this.parent.#b();
    }
  }