async _authThenStart() {
    var A;
    if (!this._authProvider) {
      throw new tz("No auth provider");
    }
    let B;
    try {
      B = await Sw(this._authProvider, {
        serverUrl: this._url,
        resourceMetadataUrl: this._resourceMetadataUrl,
        fetchFn: this._fetch
      });
    } catch (Q) {
      if ((A = this.onerror) !== null && A !== undefined) {
        A.call(this, Q);
      }
      throw Q;
    }
    if (B !== "AUTHORIZED") {
      throw new tz();
    }
    return await this._startOrAuthSse({
      resumptionToken: undefined
    });
  }