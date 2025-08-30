async *read() {
    let A = "";
    for await (let B of this.input) {
      A += B;
      let Q;
      while ((Q = A.indexOf(`
`)) !== -1) {
        let Z = A.slice(0, Q);
        A = A.slice(Q + 1);
        let G = this.processLine(Z);
        if (G) {
          yield G;
        }
      }
    }
    if (A) {
      let B = this.processLine(A);
      if (B) {
        yield B;
      }
    }
    this.inputClosed = true;
    for (let B of this.pendingRequests.values()) {
      B.reject(new Error("Tool permission stream closed before response received"));
    }
  }