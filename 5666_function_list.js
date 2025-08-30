list(A = {}, B) {
    let {
      betas: Q,
      ...Z
    } = A ?? {};
    return this._client.getAPIList("/v1/messages/batches?beta=true", Xw, {
      query: Z,
      ...B,
      headers: I8([{
        "anthropic-beta": [...(Q ?? []), "message-batches-2024-09-24"].toString()
      }, B?.headers])
    });
  }