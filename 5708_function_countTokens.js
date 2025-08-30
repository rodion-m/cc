countTokens(A, B) {
    let {
      betas: Q,
      ...Z
    } = A;
    return this._client.post("/v1/messages/count_tokens?beta=true", {
      body: Z,
      ...B,
      headers: I8([{
        "anthropic-beta": [...(Q ?? []), "token-counting-2024-11-01"].toString()
      }, B?.headers])
    });
  }