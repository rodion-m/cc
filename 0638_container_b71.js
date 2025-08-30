class b71 extends dI {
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
  retrieve(A, B = {}, Q) {
    let {
      betas: Z
    } = B ?? {};
    return this._client.get(FF`/v1/messages/batches/${A}?beta=true`, {
      ...Q,
      headers: I8([{
        "anthropic-beta": [...(Z ?? []), "message-batches-2024-09-24"].toString()
      }, Q?.headers])
    });
  }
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
  delete(A, B = {}, Q) {
    let {
      betas: Z
    } = B ?? {};
    return this._client.delete(FF`/v1/messages/batches/${A}?beta=true`, {
      ...Q,
      headers: I8([{
        "anthropic-beta": [...(Z ?? []), "message-batches-2024-09-24"].toString()
      }, Q?.headers])
    });
  }
  cancel(A, B = {}, Q) {
    let {
      betas: Z
    } = B ?? {};
    return this._client.post(FF`/v1/messages/batches/${A}/cancel?beta=true`, {
      ...Q,
      headers: I8([{
        "anthropic-beta": [...(Z ?? []), "message-batches-2024-09-24"].toString()
      }, Q?.headers])
    });
  }
  async results(A, B = {}, Q) {
    let Z = await this.retrieve(A);
    if (!Z.results_url) {
      throw new LQ(`No batch \`results_url\`; Has it finished processing? ${Z.processing_status} - ${Z.id}`);
    }
    let {
      betas: G
    } = B ?? {};
    return this._client.get(Z.results_url, {
      ...Q,
      headers: I8([{
        "anthropic-beta": [...(G ?? []), "message-batches-2024-09-24"].toString(),
        Accept: "application/binary"
      }, Q?.headers]),
      stream: true,
      __binaryResponse: true
    })._thenUnwrap((Y, I) => to.fromResponse(I.response, I.controller));
  }
}