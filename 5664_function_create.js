create(A, B) {
    let {
      betas: Q,
      ...Z
    } = A;
    return this._client.post("/v1/messages/batches?beta=true", {
      body: Z,
      ...B,
      headers: I8([{
        "anthropic-beta": [...(Q ?? []), "message-batches-2024-09-24"].toString()
      }, B?.headers])
    });
  }