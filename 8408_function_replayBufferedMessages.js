replayBufferedMessages(A) {
    let B = this.messageBuffer.toArray();
    if (B.length === 0) {
      return;
    }
    let Q = 0;
    if (A) {
      let G = B.findIndex(Y => "uuid" in Y && Y.uuid === A);
      if (G >= 0) {
        Q = G + 1;
      }
    }
    let Z = B.slice(Q);
    if (Z.length === 0) {
      x1("WebSocketTransport: No new messages to replay");
      return;
    }
    x1(`WebSocketTransport: Replaying ${Z.length} buffered messages`);
    for (let G of Z) {
      let Y = `${JSON.stringify(G)}
`;
      if (!this.sendLine(Y)) {
        this.handleConnectionError();
        break;
      }
    }
  }