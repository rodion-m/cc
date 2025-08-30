[RR]() {
    if (!this[jH1] && !this[Ny] && !this[aG] && this[NW].length === 0 && this[OR]) {
      this[jH1] = true;
      this.emit("end");
      this.emit("prefinish");
      this.emit("finish");
      if (this[yH1]) {
        this.emit("close");
      }
      this[jH1] = false;
    }
  }