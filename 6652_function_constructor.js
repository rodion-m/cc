constructor(A, B) {
    this._url = A;
    this._resourceMetadataUrl = undefined;
    this._requestInit = B?.requestInit;
    this._authProvider = B?.authProvider;
    this._fetch = B?.fetch;
    this._sessionId = B?.sessionId;
    this._reconnectionOptions = B?.reconnectionOptions ?? h_6;
  }