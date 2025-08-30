async _createMessage(A, B, Q) {
    let Z = Q?.signal;
    let G;
    if (Z) {
      if (Z.aborted) {
        this.controller.abort();
      }
      G = this.controller.abort.bind(this.controller);
      Z.addEventListener("abort", G);
    }
    try {
      kA(this, MU, "m", YJ0).call(this);
      let {
        response: Y,
        data: I
      } = await A.create({
        ...B,
        stream: true
      }, {
        ...Q,
        signal: this.controller.signal
      }).withResponse();
      this._connected(Y);
      for await (let W of I) {
        kA(this, MU, "m", IJ0).call(this, W);
      }
      if (I.controller.signal?.aborted) {
        throw new mI();
      }
      kA(this, MU, "m", WJ0).call(this);
    } finally {
      if (Z && G) {
        Z.removeEventListener("abort", G);
      }
    }
  }