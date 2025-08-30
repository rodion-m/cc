async connect(A, B) {
    await super.connect(A);
    if (A.sessionId !== undefined) {
      return;
    }
    try {
      let Q = await this.request({
        method: "initialize",
        params: {
          protocolVersion: hP,
          capabilities: this._capabilities,
          clientInfo: this._clientInfo
        }
      }, Rz0, B);
      if (Q === undefined) {
        throw new Error(`Server sent invalid initialize result: ${Q}`);
      }
      if (!yy1.includes(Q.protocolVersion)) {
        throw new Error(`Server's protocol version is not supported: ${Q.protocolVersion}`);
      }
      this._serverCapabilities = Q.capabilities;
      this._serverVersion = Q.serverInfo;
      if (A.setProtocolVersion) {
        A.setProtocolVersion(Q.protocolVersion);
      }
      this._instructions = Q.instructions;
      await this.notification({
        method: "notifications/initialized"
      });
    } catch (Q) {
      this.close();
      throw Q;
    }
  }