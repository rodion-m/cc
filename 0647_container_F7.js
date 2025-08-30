class F7 {
  constructor({
    baseURL: A = r71("ANTHROPIC_BASE_URL"),
    apiKey: B = r71("ANTHROPIC_API_KEY") ?? null,
    authToken: Q = r71("ANTHROPIC_AUTH_TOKEN") ?? null,
    ...Z
  } = {}) {
    zJ0.add(this);
    vT1.set(this, undefined);
    let G = {
      apiKey: B,
      authToken: Q,
      ...Z,
      baseURL: A || "https://api.anthropic.com"
    };
    if (!G.dangerouslyAllowBrowser && Hy2()) {
      throw new LQ(`It looks like you're running in a browser-like environment.

This is disabled by default, as it risks exposing your secret API credentials to attackers.
If you understand the risks and have appropriate mitigations in place,
you can set the \`dangerouslyAllowBrowser\` option to \`true\`, e.g.,

new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
`);
    }
    this.baseURL = G.baseURL;
    this.timeout = G.timeout ?? DJ0.DEFAULT_TIMEOUT;
    this.logger = G.logger ?? console;
    let Y = "warn";
    this.logLevel = Y;
    this.logLevel = tW0(G.logLevel, "ClientOptions.logLevel", this) ?? tW0(r71("ANTHROPIC_LOG"), "process.env['ANTHROPIC_LOG']", this) ?? Y;
    this.fetchOptions = G.fetchOptions;
    this.maxRetries = G.maxRetries ?? 2;
    this.fetch = G.fetch ?? Dy2();
    eQ(this, vT1, Uy2, "f");
    this._options = G;
    this.apiKey = B;
    this.authToken = Q;
  }
  withOptions(A) {
    return new this.constructor({
      ...this._options,
      baseURL: this.baseURL,
      maxRetries: this.maxRetries,
      timeout: this.timeout,
      logger: this.logger,
      logLevel: this.logLevel,
      fetch: this.fetch,
      fetchOptions: this.fetchOptions,
      apiKey: this.apiKey,
      authToken: this.authToken,
      ...A
    });
  }
  defaultQuery() {
    return this._options.defaultQuery;
  }
  validateHeaders({
    values: A,
    nulls: B
  }) {
    if (this.apiKey && A.get("x-api-key")) {
      return;
    }
    if (B.has("x-api-key")) {
      return;
    }
    if (this.authToken && A.get("authorization")) {
      return;
    }
    if (B.has("authorization")) {
      return;
    }
    throw new Error("Could not resolve authentication method. Expected either apiKey or authToken to be set. Or for one of the \"X-Api-Key\" or \"Authorization\" headers to be explicitly omitted");
  }
  async authHeaders(A) {
    return I8([await this.apiKeyAuth(A), await this.bearerAuth(A)]);
  }
  async apiKeyAuth(A) {
    if (this.apiKey == null) {
      return;
    }
    return I8([{
      "X-Api-Key": this.apiKey
    }]);
  }
  async bearerAuth(A) {
    if (this.authToken == null) {
      return;
    }
    return I8([{
      Authorization: `Bearer ${this.authToken}`
    }]);
  }
  stringifyQuery(A) {
    return Object.entries(A).filter(([B, Q]) => typeof Q !== "undefined").map(([B, Q]) => {
      if (typeof Q === "string" || typeof Q === "number" || typeof Q === "boolean") {
        return `${encodeURIComponent(B)}=${encodeURIComponent(Q)}`;
      }
      if (Q === null) {
        return `${encodeURIComponent(B)}=`;
      }
      throw new LQ(`Cannot stringify type ${typeof Q}; Expected string, number, boolean, or null. If you need to pass nested query parameters, you can manually encode them, e.g. { query: { 'foo[key1]': value1, 'foo[key2]': value2 } }, and please open a GitHub issue requesting better support for your use case.`);
    }).join("&");
  }
  getUserAgent() {
    return `${this.constructor.name}/JS ${l_}`;
  }
  defaultIdempotencyKey() {
    return `stainless-node-retry-${iW0()}`;
  }
  makeStatusError(A, B, Q, Z) {
    return F4.generate(A, B, Q, Z);
  }
  buildURL(A, B, Q) {
    let Z = !kA(this, zJ0, "m", cy2).call(this) && Q || this.baseURL;
    let G = Yy2(A) ? new URL(A) : new URL(Z + (Z.endsWith("/") && A.startsWith("/") ? A.slice(1) : A));
    let Y = this.defaultQuery();
    if (!Iy2(Y)) {
      B = {
        ...Y,
        ...B
      };
    }
    if (typeof B === "object" && B && !Array.isArray(B)) {
      G.search = this.stringifyQuery(B);
    }
    return G.toString();
  }
  _calculateNonstreamingTimeout(A) {
    if (A * 3600 / 128000 > 600) {
      throw new LQ("Streaming is required for operations that may take longer than 10 minutes. See https://github.com/anthropics/anthropic-sdk-typescript#streaming-responses for more details");
    }
    return 600000;
  }
  async prepareOptions(A) {}
  async prepareRequest(A, {
    url: B,
    options: Q
  }) {}
  get(A, B) {
    return this.methodRequest("get", A, B);
  }
  post(A, B) {
    return this.methodRequest("post", A, B);
  }
  patch(A, B) {
    return this.methodRequest("patch", A, B);
  }
  put(A, B) {
    return this.methodRequest("put", A, B);
  }
  delete(A, B) {
    return this.methodRequest("delete", A, B);
  }
  methodRequest(A, B, Q) {
    return this.request(Promise.resolve(Q).then(Z => {
      return {
        method: A,
        path: B,
        ...Z
      };
    }));
  }
  request(A, B = null) {
    return new Tu(this, this.makeRequest(A, B, undefined));
  }
  async makeRequest(A, B, Q) {
    let Z = await A;
    let G = Z.maxRetries ?? this.maxRetries;
    if (B == null) {
      B = G;
    }
    await this.prepareOptions(Z);
    let {
      req: Y,
      url: I,
      timeout: W
    } = await this.buildRequest(Z, {
      retryCount: G - B
    });
    await this.prepareRequest(Y, {
      url: I,
      options: Z
    });
    let J = "log_" + (Math.random() * 16777216 | 0).toString(16).padStart(6, "0");
    let X = Q === undefined ? "" : `, retryOf: ${Q}`;
    let F = Date.now();
    fW(this).debug(`[${J}] sending request`, HP({
      retryOfRequestLogID: Q,
      method: Z.method,
      url: I,
      options: Z,
      headers: Y.headers
    }));
    if (Z.signal?.aborted) {
      throw new mI();
    }
    let V = new AbortController();
    let K = await this.fetchWithTimeout(I, Y, W, V).catch($71);
    let H = Date.now();
    if (K instanceof Error) {
      let C = `retrying, ${B} attempts remaining`;
      if (Z.signal?.aborted) {
        throw new mI();
      }
      let w = VP(K) || /timed? ?out/i.test(String(K) + ("cause" in K ? String(K.cause) : ""));
      if (B) {
        fW(this).info(`[${J}] connection ${w ? "timed out" : "failed"} - ${C}`);
        fW(this).debug(`[${J}] connection ${w ? "timed out" : "failed"} (${C})`, HP({
          retryOfRequestLogID: Q,
          url: I,
          durationMs: H - F,
          message: K.message
        }));
        return this.retryRequest(Z, B, Q ?? J);
      }
      fW(this).info(`[${J}] connection ${w ? "timed out" : "failed"} - error; no more retries left`);
      fW(this).debug(`[${J}] connection ${w ? "timed out" : "failed"} (error; no more retries left)`, HP({
        retryOfRequestLogID: Q,
        url: I,
        durationMs: H - F,
        message: K.message
      }));
      if (w) {
        throw new KP();
      }
      throw new Jw({
        cause: K
      });
    }
    let z = [...K.headers.entries()].filter(([C]) => C === "request-id").map(([C, w]) => ", " + C + ": " + JSON.stringify(w)).join("");
    let D = `[${J}${X}${z}] ${Y.method} ${I} ${K.ok ? "succeeded" : "failed"} with status ${K.status} in ${H - F}ms`;
    if (!K.ok) {
      let C = await this.shouldRetry(K);
      if (B && C) {
        let P = `retrying, ${B} attempts remaining`;
        await Cy2(K.body);
        fW(this).info(`${D} - ${P}`);
        fW(this).debug(`[${J}] response error (${P})`, HP({
          retryOfRequestLogID: Q,
          url: K.url,
          status: K.status,
          headers: K.headers,
          durationMs: H - F
        }));
        return this.retryRequest(Z, B, Q ?? J, K.headers);
      }
      let w = C ? "error; no more retries left" : "error; not retryable";
      fW(this).info(`${D} - ${w}`);
      let L = await K.text().catch(P => $71(P).message);
      let N = KT1(L);
      let T = N ? undefined : L;
      fW(this).debug(`[${J}] response error (${w})`, HP({
        retryOfRequestLogID: Q,
        url: K.url,
        status: K.status,
        headers: K.headers,
        message: T,
        durationMs: Date.now() - F
      }));
      throw this.makeStatusError(K.status, N, T, K.headers);
    }
    fW(this).info(D);
    fW(this).debug(`[${J}] response start`, HP({
      retryOfRequestLogID: Q,
      url: K.url,
      status: K.status,
      headers: K.headers,
      durationMs: H - F
    }));
    return {
      response: K,
      options: Z,
      controller: V,
      requestLogID: J,
      retryOfRequestLogID: Q,
      startTime: F
    };
  }
  getAPIList(A, B, Q) {
    return this.requestAPIList(B, {
      method: "get",
      path: A,
      ...Q
    });
  }
  requestAPIList(A, B) {
    let Q = this.makeRequest(B, null, undefined);
    return new ET1(this, Q, A);
  }
  async fetchWithTimeout(A, B, Q, Z) {
    let {
      signal: G,
      method: Y,
      ...I
    } = B || {};
    if (G) {
      G.addEventListener("abort", () => Z.abort());
    }
    let W = setTimeout(() => Z.abort(), Q);
    let J = globalThis.ReadableStream && I.body instanceof globalThis.ReadableStream || typeof I.body === "object" && I.body !== null && Symbol.asyncIterator in I.body;
    let X = {
      signal: Z.signal,
      ...(J ? {
        duplex: "half"
      } : {}),
      method: "GET",
      ...I
    };
    if (Y) {
      X.method = Y.toUpperCase();
    }
    try {
      return await this.fetch.call(undefined, A, X);
    } finally {
      clearTimeout(W);
    }
  }
  async shouldRetry(A) {
    let B = A.headers.get("x-should-retry");
    if (B === "true") {
      return true;
    }
    if (B === "false") {
      return false;
    }
    if (A.status === 408) {
      return true;
    }
    if (A.status === 409) {
      return true;
    }
    if (A.status === 429) {
      return true;
    }
    if (A.status >= 500) {
      return true;
    }
    return false;
  }
  async retryRequest(A, B, Q, Z) {
    let G;
    let Y = Z?.get("retry-after-ms");
    if (Y) {
      let W = parseFloat(Y);
      if (!Number.isNaN(W)) {
        G = W;
      }
    }
    let I = Z?.get("retry-after");
    if (I && !G) {
      let W = parseFloat(I);
      if (!Number.isNaN(W)) {
        G = W * 1000;
      } else {
        G = Date.parse(I) - Date.now();
      }
    }
    if (!G || !(G >= 0) || !(G < 60000)) {
      let W = A.maxRetries ?? this.maxRetries;
      G = this.calculateDefaultRetryTimeoutMillis(B, W);
    }
    await Xy2(G);
    return this.makeRequest(A, B - 1, Q);
  }
  calculateDefaultRetryTimeoutMillis(A, B) {
    let G = B - A;
    let Y = Math.min(Math.pow(2, G) * 0.5, 8);
    let I = 1 - Math.random() * 0.25;
    return Y * I * 1000;
  }
  calculateNonstreamingTimeout(A, B) {
    if (A * 3600000 / 128000 > 600000 || B != null && A > B) {
      throw new LQ("Streaming is required for operations that may take longer than 10 minutes. See https://github.com/anthropics/anthropic-sdk-typescript#long-requests for more details");
    }
    return 600000;
  }
  async buildRequest(A, {
    retryCount: B = 0
  } = {}) {
    let Q = {
      ...A
    };
    let {
      method: Z,
      path: G,
      query: Y,
      defaultBaseURL: I
    } = Q;
    let W = this.buildURL(G, Y, I);
    if ("timeout" in Q) {
      Jy2("timeout", Q.timeout);
    }
    Q.timeout = Q.timeout ?? this.timeout;
    let {
      bodyHeaders: J,
      body: X
    } = this.buildBody({
      options: Q
    });
    let F = await this.buildHeaders({
      options: A,
      method: Z,
      bodyHeaders: J,
      retryCount: B
    });
    return {
      req: {
        method: Z,
        headers: F,
        ...(Q.signal && {
          signal: Q.signal
        }),
        ...(globalThis.ReadableStream && X instanceof globalThis.ReadableStream && {
          duplex: "half"
        }),
        ...(X && {
          body: X
        }),
        ...(this.fetchOptions ?? {}),
        ...(Q.fetchOptions ?? {})
      },
      url: W,
      timeout: Q.timeout
    };
  }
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
  buildBody({
    options: {
      body: A,
      headers: B
    }
  }) {
    if (!A) {
      return {
        bodyHeaders: undefined,
        body: undefined
      };
    }
    let Q = I8([B]);
    if (ArrayBuffer.isView(A) || A instanceof ArrayBuffer || A instanceof DataView || typeof A === "string" && Q.values.has("content-type") || A instanceof Blob || A instanceof FormData || A instanceof URLSearchParams || globalThis.ReadableStream && A instanceof globalThis.ReadableStream) {
      return {
        bodyHeaders: undefined,
        body: A
      };
    } else if (typeof A === "object" && (Symbol.asyncIterator in A || Symbol.iterator in A && "next" in A && typeof A.next === "function")) {
      return {
        bodyHeaders: undefined,
        body: HT1(A)
      };
    } else {
      return kA(this, vT1, "f").call(this, {
        body: A,
        headers: Q
      });
    }
  }
}