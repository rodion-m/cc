async terminateSession() {
    var Q;
    if (!this._sessionId) {
      return;
    }
    try {
      let Z = await this._commonHeaders();
      let G = {
        ...this._requestInit,
        method: "DELETE",
        headers: Z,
        signal: this._abortController?.signal
      };
      let Y = await (this._fetch ?? fetch)(this._url, G);
      if (!Y.ok && Y.status !== 405) {
        throw new Tk1(Y.status, `Failed to terminate session: ${Y.statusText}`);
      }
      this._sessionId = undefined;
    } catch (Z) {
      if ((Q = this.onerror) !== null && Q !== undefined) {
        Q.call(this, Z);
      }
      throw Z;
    }
  }