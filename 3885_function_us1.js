[us1]() {
    if (this[Ii]) {
      let B = this[Ii].end();
      if (B) {
        for (let Q of this[dF]) {
          Q.dest.write(B);
        }
        if (!this[Iz]) {
          super.emit("data", B);
        }
      }
    }
    for (let B of this[dF]) {
      B.end();
    }
    let A = super.emit("end");
    this.removeAllListeners("end");
    return A;
  }