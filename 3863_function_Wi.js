[Wi]() {
    if (this[aG]) {
      return;
    }
    if (!this[sf] && !this[dF].length) {
      this[Iz] = true;
    }
    this[DQ1] = false;
    this[qW] = true;
    this.emit("resume");
    if (this[NW].length) {
      this[kH1]();
    } else if (this[OR]) {
      this[RR]();
    } else {
      this.emit("drain");
    }
  }