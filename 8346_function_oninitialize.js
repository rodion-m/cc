async _oninitialize(A) {
    let B = A.params.protocolVersion;
    this._clientCapabilities = A.params.capabilities;
    this._clientVersion = A.params.clientInfo;
    return {
      protocolVersion: yy1.includes(B) ? B : hP,
      capabilities: this.getCapabilities(),
      serverInfo: this._serverInfo,
      ...(this._instructions && {
        instructions: this._instructions
      })
    };
  }