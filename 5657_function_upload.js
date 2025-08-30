upload(A, B) {
    let {
      betas: Q,
      ...Z
    } = A;
    return this._client.post("/v1/files", Ry2({
      body: Z,
      ...B,
      headers: I8([{
        "anthropic-beta": [...(Q ?? []), "files-api-2025-04-14"].toString()
      }, B?.headers])
    }, this._client));
  }