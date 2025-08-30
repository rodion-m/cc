assertCanSetRequestHandler(A) {
    if (this._requestHandlers.has(A)) {
      throw new Error(`A request handler for ${A} already exists, which would be overridden`);
    }
  }