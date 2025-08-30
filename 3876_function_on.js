on(A, B) {
    let Q = super.on(A, B);
    if (A === "data") {
      this[Iz] = false;
      this[sf]++;
      if (!this[dF].length && !this[qW]) {
        this[Wi]();
      }
    } else if (A === "readable" && this[LW] !== 0) {
      super.emit("readable");
    } else if (NQ9(A) && this[Ny]) {
      super.emit(A);
      this.removeAllListeners(A);
    } else if (A === "error" && this[zQ1]) {
      let Z = B;
      if (this[KN]) {
        UQ1(() => Z.call(this, this[zQ1]));
      } else {
        Z.call(this, this[zQ1]);
      }
    }
    return Q;
  }