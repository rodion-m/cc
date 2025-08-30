async connect(A) {
    this._transport = A;
    let G = this.transport?.onclose;
    this._transport.onclose = () => {
      if (G !== null && G !== undefined) {
        G();
      }
      this._onclose();
    };
    let Y = this.transport?.onerror;
    this._transport.onerror = W => {
      if (Y !== null && Y !== undefined) {
        Y(W);
      }
      this._onerror(W);
    };
    let I = this._transport?.onmessage;
    this._transport.onmessage = (W, J) => {
      if (I !== null && I !== undefined) {
        I(W, J);
      }
      if (MZ1(W) || L0B(W)) {
        this._onresponse(W);
      } else if (xy1(W)) {
        this._onrequest(W, J);
      } else if (w0B(W)) {
        this._onnotification(W);
      } else {
        this._onerror(new Error(`Unknown message type: ${JSON.stringify(W)}`));
      }
    };
    await this._transport.start();
  }