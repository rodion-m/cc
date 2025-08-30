download(A, B = {}, Q) {
    let {
      betas: Z
    } = B ?? {};
    return this._client.get(FF`/v1/files/${A}/content`, {
      ...Q,
      headers: I8([{
        "anthropic-beta": [...(Z ?? []), "files-api-2025-04-14"].toString(),
        Accept: "application/binary"
      }, Q?.headers]),
      __binaryResponse: true
    });
  }