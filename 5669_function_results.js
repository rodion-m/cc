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