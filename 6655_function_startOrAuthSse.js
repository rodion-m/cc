async _startOrAuthSse(A) {
    var Z;
    let {
      resumptionToken: G
    } = A;
    try {
      let Y = await this._commonHeaders();
      Y.set("Accept", "text/event-stream");
      if (G) {
        Y.set("last-event-id", G);
      }
      let I = await (this._fetch ?? fetch)(this._url, {
        method: "GET",
        headers: Y,
        signal: this._abortController?.signal
      });
      if (!I.ok) {
        if (I.status === 401 && this._authProvider) {
          return await this._authThenStart();
        }
        if (I.status === 405) {
          return;
        }
        throw new Tk1(I.status, `Failed to open SSE stream: ${I.statusText}`);
      }
      this._handleSseStream(I.body, A, true);
    } catch (Y) {
      if ((Z = this.onerror) !== null && Z !== undefined) {
        Z.call(this, Y);
      }
      throw Y;
    }
  }