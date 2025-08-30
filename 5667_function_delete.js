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