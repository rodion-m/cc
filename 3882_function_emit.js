emit(A, ...B) {
    let Q = B[0];
    if (A !== "error" && A !== "close" && A !== aG && this[aG]) {
      return false;
    } else if (A === "data") {
      if (!this[mX] && !Q) {
        return false;
      } else if (this[KN]) {
        UQ1(() => this[gs1](Q));
        return true;
      } else {
        return this[gs1](Q);
      }
    } else if (A === "end") {
      return this[G8A]();
    } else if (A === "close") {
      this[yH1] = true;
      if (!this[Ny] && !this[aG]) {
        return false;
      }
      let G = super.emit("close");
      this.removeAllListeners("close");
      return G;
    } else if (A === "error") {
      this[zQ1] = Q;
      super.emit(hs1, Q);
      let G = !this[CQ1] || this.listeners("error").length ? super.emit("error", Q) : false;
      this[RR]();
      return G;
    } else if (A === "resume") {
      let G = super.emit("resume");
      this[RR]();
      return G;
    } else if (A === "finish" || A === "prefinish") {
      let G = super.emit(A);
      this.removeAllListeners(A);
      return G;
    }
    let Z = super.emit(A, ...B);
    this[RR]();
    return Z;
  }