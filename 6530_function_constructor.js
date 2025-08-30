constructor(A, B) {
    super(B);
    this._clientInfo = A;
    this._cachedToolOutputValidators = new Map();
    this._capabilities = B?.capabilities ?? {};
    this._ajv = new k2B.default();
  }