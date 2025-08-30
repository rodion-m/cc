countTokens(A, B) {
    return this._client.post("/v1/messages/count_tokens", {
      body: A,
      ...B
    });
  }