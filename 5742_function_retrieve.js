retrieve(A, B) {
    return this._client.get(FF`/v1/messages/batches/${A}`, B);
  }