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