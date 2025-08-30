[gs1](A) {
    for (let Q of this[dF]) {
      if (Q.dest.write(A) === false) {
        this.pause();
      }
    }
    let B = this[Iz] ? false : super.emit("data", A);
    this[RR]();
    return B;
  }