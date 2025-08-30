async send(A) {
    if (this.ws.readyState !== gL.OPEN) {
      throw new Error("WebSocket is not open. Cannot send message.");
    }
    let B = JSON.stringify(A);
    try {
      await new Promise((Q, Z) => {
        this.ws.send(B, G => {
          if (G) {
            Z(G);
          } else {
            Q();
          }
        });
      });
    } catch (Q) {
      this.onErrorHandler(Q);
      throw Q;
    }
  }