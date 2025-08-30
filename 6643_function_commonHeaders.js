async _commonHeaders() {
    let B = {};
    if (this._authProvider) {
      let Q = await this._authProvider.tokens();
      if (Q) {
        B.Authorization = `Bearer ${Q.access_token}`;
      }
    }
    if (this._protocolVersion) {
      B["mcp-protocol-version"] = this._protocolVersion;
    }
    return new Headers({
      ...B,
      ...this._requestInit?.headers
    });
  }