destroy(A) {
    if (this[aG]) {
      if (A) {
        this.emit("error", A);
      } else {
        this.emit(aG);
      }
      return this;
    }
    this[aG] = true;
    this[Iz] = true;
    this[NW].length = 0;
    this[LW] = 0;
    let B = this;
    if (typeof B.close === "function" && !this[yH1]) {
      B.close();
    }
    if (A) {
      this.emit("error", A);
    } else {
      this.emit(aG);
    }
    return this;
  }