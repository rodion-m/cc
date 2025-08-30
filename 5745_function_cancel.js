cancel(A, B) {
    return this._client.post(FF`/v1/messages/batches/${A}/cancel`, B);
  }