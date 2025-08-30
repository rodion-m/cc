delete(A, B) {
    return this._client.delete(FF`/v1/messages/batches/${A}`, B);
  }