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