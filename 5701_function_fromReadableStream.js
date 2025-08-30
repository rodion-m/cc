async _fromReadableStream(A, B) {
    let Q = B?.signal;
    let Z;
    if (Q) {
      if (Q.aborted) {
        this.controller.abort();
      }
      Z = this.controller.abort.bind(this.controller);
      Q.addEventListener("abort", Z);
    }
    try {
      kA(this, MU, "m", YJ0).call(this);
      this._connected(null);
      let G = XV.fromReadableStream(A, this.controller);
      for await (let Y of G) {
        kA(this, MU, "m", IJ0).call(this, Y);
      }
      if (G.controller.signal?.aborted) {
        throw new mI();
      }
      kA(this, MU, "m", WJ0).call(this);
    } finally {
      if (Q && Z) {
        Q.removeEventListener("abort", Z);
      }
    }
  }