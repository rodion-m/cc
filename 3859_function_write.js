write(A, B, Q) {
    if (this[xH1]) {
      return false;
    }
    if (this[OR]) {
      throw new Error("write after end");
    }
    if (this[aG]) {
      this.emit("error", Object.assign(new Error("Cannot call write after a stream was destroyed"), {
        code: "ERR_STREAM_DESTROYED"
      }));
      return true;
    }
    if (typeof B === "function") {
      Q = B;
      B = "utf8";
    }
    if (!B) {
      B = "utf8";
    }
    let Z = this[KN] ? UQ1 : qQ9;
    if (!this[mX] && !Buffer.isBuffer(A)) {
      if (MQ9(A)) {
        A = Buffer.from(A.buffer, A.byteOffset, A.byteLength);
      } else if (LQ9(A)) {
        A = Buffer.from(A);
      } else if (typeof A !== "string") {
        throw new Error("Non-contiguous data written to non-objectMode stream");
      }
    }
    if (this[mX]) {
      if (this[qW] && this[LW] !== 0) {
        this[kH1](true);
      }
      if (this[qW]) {
        this.emit("data", A);
      } else {
        this[fs1](A);
      }
      if (this[LW] !== 0) {
        this.emit("readable");
      }
      if (Q) {
        Z(Q);
      }
      return this[qW];
    }
    if (!A.length) {
      if (this[LW] !== 0) {
        this.emit("readable");
      }
      if (Q) {
        Z(Q);
      }
      return this[qW];
    }
    if (typeof A === "string" && (B !== this[C$] || !!this[Ii]?.lastNeed)) {
      A = Buffer.from(A, B);
    }
    if (Buffer.isBuffer(A) && this[C$]) {
      A = this[Ii].write(A);
    }
    if (this[qW] && this[LW] !== 0) {
      this[kH1](true);
    }
    if (this[qW]) {
      this.emit("data", A);
    } else {
      this[fs1](A);
    }
    if (this[LW] !== 0) {
      this.emit("readable");
    }
    if (Q) {
      Z(Q);
    }
    return this[qW];
  }