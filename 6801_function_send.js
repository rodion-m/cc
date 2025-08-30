async send(A) {
    if (this.isClosed) {
      throw new Error("Transport is closed");
    }
    let B = await this.sendMcpMessage(this.serverName, A);
    if (this.onmessage) {
      this.onmessage(B);
    }
  }