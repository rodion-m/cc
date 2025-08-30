class v71 extends dI {
  retrieve(A, B = {}, Q) {
    let {
      betas: Z
    } = B ?? {};
    return this._client.get(FF`/v1/models/${A}?beta=true`, {
      ...Q,
      headers: I8([{
        ...(Z?.toString() != null ? {
          "anthropic-beta": Z?.toString()
        } : undefined)
      }, Q?.headers])
    });
  }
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
}