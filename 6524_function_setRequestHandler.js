setRequestHandler(A, B) {
    let Q = A.shape.method.value;
    this.assertRequestHandlerCapability(Q);
    this._requestHandlers.set(Q, (Z, G) => {
      return Promise.resolve(B(A.parse(Z), G));
    });
  }