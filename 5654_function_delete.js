delete(A, B = {}, Q) {
    let {
      betas: Z
    } = B ?? {};
    return this._client.delete(FF`/v1/files/${A}`, {
      ...Q,
      headers: I8([{
        "anthropic-beta": [...(Z ?? []), "files-api-2025-04-14"].toString()
      }, Q?.headers])
    });
  }