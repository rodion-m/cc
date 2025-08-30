class x71 extends dI {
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
  retrieveMetadata(A, B = {}, Q) {
    let {
      betas: Z
    } = B ?? {};
    return this._client.get(FF`/v1/files/${A}`, {
      ...Q,
      headers: I8([{
        "anthropic-beta": [...(Z ?? []), "files-api-2025-04-14"].toString()
      }, Q?.headers])
    });
  }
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
}