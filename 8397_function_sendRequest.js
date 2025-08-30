async sendRequest(A, B, Q) {
    let Z = _P5();
    let G = {
      type: "control_request",
      request_id: Z,
      request: A
    };
    if (this.inputClosed) {
      throw new Error("Stream closed");
    }
    if (Q?.aborted) {
      throw new Error("Request aborted");
    }
    this.write(G);
    let Y = () => {
      this.write({
        type: "control_cancel_request",
        request_id: Z
      });
    };
    if (Q) {
      Q.addEventListener("abort", Y, {
        once: true
      });
    }
    try {
      return await new Promise((I, W) => {
        this.pendingRequests.set(Z, {
          resolve: J => {
            I(J);
          },
          reject: W,
          schema: B
        });
      });
    } finally {
      if (Q) {
        Q.removeEventListener("abort", Y);
      }
      this.pendingRequests.delete(Z);
    }
  }