list(A = {}, B) {
    let {
      betas: Q,
      ...Z
    } = A ?? {};
    return this._client.getAPIList("/v1/models?beta=true", Xw, {
      query: Z,
      ...B,
      headers: I8([{
        ...(Q?.toString() != null ? {
          "anthropic-beta": Q?.toString()
        } : undefined)
      }, B?.headers])
    });
  }