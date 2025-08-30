end(A, B, Q) {
    if (typeof A === "function") {
      Q = A;
      A = undefined;
    }
    if (typeof B === "function") {
      Q = B;
      B = "utf8";
    }
    if (A !== undefined) {
      this.write(A, B);
    }
    if (Q) {
      this.once("end", Q);
    }
    this[OR] = true;
    this.writable = false;
    if (this[qW] || !this[DQ1]) {
      this[RR]();
    }
    return this;
  }