async _commonHeaders() {
    let B = {};
    if (this._authProvider) {
      let Z = await this._authProvider.tokens();
      if (Z) {
        B.Authorization = `Bearer ${Z.access_token}`;
      }
    }
    if (this._sessionId) {
      B["mcp-session-id"] = this._sessionId;
    }
    if (this._protocolVersion) {
      B["mcp-protocol-version"] = this._protocolVersion;
    }
    let Q = this._normalizeHeaders(this._requestInit?.headers);
    return new Headers({
      ...B,
      ...Q
    });
  }