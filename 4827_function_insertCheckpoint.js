async insertCheckpoint(A) {
    let B = i2();
    let Q = {
      type: "checkpoint",
      sessionId: B,
      commit: A.commit,
      timestamp: A.timestamp.toISOString(),
      label: A.label,
      id: A.id
    };
    if (!this.checkpoints.has(B)) {
      this.checkpoints.set(B, []);
    }
    this.checkpoints.get(B)?.push(Q);
    await this.appendEntry(Q);
  }