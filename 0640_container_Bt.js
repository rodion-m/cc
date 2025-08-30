class Bt extends dI {
  constructor() {
    super(...arguments);
    this.batches = new b71(this._client);
  }
  create(A, B) {
    let {
      betas: Q,
      ...Z
    } = A;
    if (Z.model in by2) {
      console.warn(`The model '${Z.model}' is deprecated and will reach end-of-life on ${by2[Z.model]}
Please migrate to a newer model. Visit https://docs.anthropic.com/en/docs/resources/model-deprecations for more information.`);
    }
    let G = this._client._options.timeout;
    if (!Z.stream && G == null) {
      let Y = PT1[Z.model] ?? undefined;
      G = this._client.calculateNonstreamingTimeout(Z.max_tokens, Y);
    }
    return this._client.post("/v1/messages?beta=true", {
      body: Z,
      timeout: G ?? 600000,
      ...B,
      headers: I8([{
        ...(Q?.toString() != null ? {
          "anthropic-beta": Q?.toString()
        } : undefined)
      }, B?.headers]),
      stream: A.stream ?? false
    });
  }
  stream(A, B) {
    return d71.createMessage(this, A, B);
  }
  countTokens(A, B) {
    let {
      betas: Q,
      ...Z
    } = A;
    return this._client.post("/v1/messages/count_tokens?beta=true", {
      body: Z,
      ...B,
      headers: I8([{
        "anthropic-beta": [...(Q ?? []), "token-counting-2024-11-01"].toString()
      }, B?.headers])
    });
  }
}