async send(A) {
    var Z;
    if (!this._endpoint) {
      throw new Error("Not connected");
    }
    try {
      let G = await this._commonHeaders();
      G.set("content-type", "application/json");
      let Y = {
        ...this._requestInit,
        method: "POST",
        headers: G,
        body: JSON.stringify(A),
        signal: this._abortController?.signal
      };
      let I = await (this._fetch ?? fetch)(this._endpoint, Y);
      if (!I.ok) {
        if (I.status === 401 && this._authProvider) {
          this._resourceMetadataUrl = bZ1(I);
          if ((await Sw(this._authProvider, {
            serverUrl: this._url,
            resourceMetadataUrl: this._resourceMetadataUrl,
            fetchFn: this._fetch
          })) !== "AUTHORIZED") {
            throw new tz();
          }
          return this.send(A);
        }
        let W = await I.text().catch(() => null);
        throw new Error(`Error POSTing to endpoint (HTTP ${I.status}): ${W}`);
      }
    } catch (G) {
      if ((Z = this.onerror) !== null && Z !== undefined) {
        Z.call(this, G);
      }
      throw G;
    }
  }