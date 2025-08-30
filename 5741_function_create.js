create(A, B) {
    return this._client.post("/v1/messages/batches", {
      body: A,
      ...B
    });
  }