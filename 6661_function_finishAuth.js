async finishAuth(A) {
    if (!this._authProvider) {
      throw new tz("No auth provider");
    }
    if ((await Sw(this._authProvider, {
      serverUrl: this._url,
      authorizationCode: A,
      resourceMetadataUrl: this._resourceMetadataUrl,
      fetchFn: this._fetch
    })) !== "AUTHORIZED") {
      throw new tz("Failed to authorize");
    }
  }