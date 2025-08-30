list(A = {}, B) {
    let {
      betas: Q,
      ...Z
    } = A ?? {};
    return this._client.getAPIList("/v1/files", Xw, {
      query: Z,
      ...B,
      headers: I8([{
        "anthropic-beta": [...(Q ?? []), "files-api-2025-04-14"].toString()
      }, B?.headers])
    });
  }