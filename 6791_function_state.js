async state() {
    if (!this._state) {
      this._state = _v6(32).toString("base64url");
      $2(this.serverName, "Generated new OAuth state");
    }
    return this._state;
  }