retrieve(A, B = {}, Q) {
    let {
      betas: Z
    } = B ?? {};
    return this._client.get(FF`/v1/models/${A}`, {
      ...Q,
      headers: I8([{
        ...(Z?.toString() != null ? {
          "anthropic-beta": Z?.toString()
        } : undefined)
      }, Q?.headers])
    });
  }