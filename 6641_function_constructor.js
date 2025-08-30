constructor(A, B) {
    this._url = A;
    this._resourceMetadataUrl = undefined;
    this._eventSourceInit = B?.eventSourceInit;
    this._requestInit = B?.requestInit;
    this._authProvider = B?.authProvider;
    this._fetch = B?.fetch;
  }