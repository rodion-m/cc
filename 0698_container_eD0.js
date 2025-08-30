class eD0 {
  serverName;
  sendMcpMessage;
  isClosed = false;
  onclose;
  onerror;
  onmessage;
  constructor(A, B) {
    this.serverName = A;
    this.sendMcpMessage = B;
  }
  async start() {}
  async send(A) {
    if (this.isClosed) {
      throw new Error("Transport is closed");
    }
    let B = await this.sendMcpMessage(this.serverName, A);
    if (this.onmessage) {
      this.onmessage(B);
    }
  }
  async close() {
    if (this.isClosed) {
      return;
    }
    this.isClosed = true;
    this.onclose?.();
  }
}