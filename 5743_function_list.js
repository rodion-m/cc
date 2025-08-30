list(A = {}, B) {
    return this._client.getAPIList("/v1/messages/batches", Xw, {
      query: A,
      ...B
    });
  }