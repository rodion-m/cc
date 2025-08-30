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