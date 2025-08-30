class Fw extends dI {
  constructor() {
    super(...arguments);
    this.batches = new s71(this._client);
  }
  create(A, B) {
    if (A.model in dy2) {
      console.warn(`The model '${A.model}' is deprecated and will reach end-of-life on ${dy2[A.model]}
Please migrate to a newer model. Visit https://docs.anthropic.com/en/docs/resources/model-deprecations for more information.`);
    }
    let Q = this._client._options.timeout;
    if (!A.stream && Q == null) {
      let Z = PT1[A.model] ?? undefined;
      Q = this._client.calculateNonstreamingTimeout(A.max_tokens, Z);
    }
    return this._client.post("/v1/messages", {
      body: A,
      timeout: Q ?? 600000,
      ...B,
      stream: A.stream ?? false
    });
  }
  stream(A, B) {
    return a71.createMessage(this, A, B);
  }
  countTokens(A, B) {
    return this._client.post("/v1/messages/count_tokens", {
      body: A,
      ...B
    });
  }
}