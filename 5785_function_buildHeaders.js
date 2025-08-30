async buildHeaders({
    options: A,
    method: B,
    bodyHeaders: Q,
    retryCount: Z
  }) {
    let G = {};
    if (this.idempotencyHeader && B !== "get") {
      if (!A.idempotencyKey) {
        A.idempotencyKey = this.defaultIdempotencyKey();
      }
      G[this.idempotencyHeader] = A.idempotencyKey;
    }
    let Y = I8([G, {
      Accept: "application/json",
      "User-Agent": this.getUserAgent(),
      "X-Stainless-Retry-Count": String(Z),
      ...(A.timeout ? {
        "X-Stainless-Timeout": String(Math.trunc(A.timeout / 1000))
      } : {}),
      ...zy2(),
      ...(this._options.dangerouslyAllowBrowser ? {
        "anthropic-dangerous-direct-browser-access": "true"
      } : undefined),
      "anthropic-version": "2023-06-01"
    }, await this.authHeaders(A), this._options.defaultHeaders, Q, A.headers]);
    this.validateHeaders(Y);
    return Y.values;
  }