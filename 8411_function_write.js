write(A) {
    if ("uuid" in A && typeof A.uuid === "string") {
      this.messageBuffer.add(A);
      this.lastSentId = A.uuid;
    }
    let B = `${JSON.stringify(A)}
`;
    if (this.state !== "connected") {
      return;
    }
    this.sendLine(B);
  }