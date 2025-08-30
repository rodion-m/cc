async codeVerifier() {
    if (!this._codeVerifier) {
      $2(this.serverName, "No code verifier saved");
      throw new Error("No code verifier saved");
    }
    $2(this.serverName, "Returning code verifier");
    return this._codeVerifier;
  }