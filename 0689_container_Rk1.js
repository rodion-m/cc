class Rk1 {
  constructor(A, B) {
    this._url = A;
    this._resourceMetadataUrl = undefined;
    this._eventSourceInit = B?.eventSourceInit;
    this._requestInit = B?.requestInit;
    this._authProvider = B?.authProvider;
    this._fetch = B?.fetch;
  }
  async _authThenStart() {
    var A;
    if (!this._authProvider) {
      throw new tz("No auth provider");
    }
    let B;
    try {
      B = await Sw(this._authProvider, {
        serverUrl: this._url,
        resourceMetadataUrl: this._resourceMetadataUrl,
        fetchFn: this._fetch
      });
    } catch (Q) {
      if ((A = this.onerror) !== null && A !== undefined) {
        A.call(this, Q);
      }
      throw Q;
    }
    if (B !== "AUTHORIZED") {
      throw new tz();
    }
    return await this._startOrAuth();
  }
  async _commonHeaders() {
    let B = {};
    if (this._authProvider) {
      let Q = await this._authProvider.tokens();
      if (Q) {
        B.Authorization = `Bearer ${Q.access_token}`;
      }
    }
    if (this._protocolVersion) {
      B["mcp-protocol-version"] = this._protocolVersion;
    }
    return new Headers({
      ...B,
      ...this._requestInit?.headers
    });
  }
  _startOrAuth() {
    let Z = this?._eventSourceInit?.fetch ?? this._fetch ?? fetch;
    return new Promise((G, Y) => {
      this._eventSource = new qe(this._url.href, {
        ...this._eventSourceInit,
        fetch: async (I, W) => {
          let J = await this._commonHeaders();
          J.set("Accept", "text/event-stream");
          let X = await Z(I, {
            ...W,
            headers: J
          });
          if (X.status === 401 && X.headers.has("www-authenticate")) {
            this._resourceMetadataUrl = bZ1(X);
          }
          return X;
        }
      });
      this._abortController = new AbortController();
      this._eventSource.onerror = I => {
        var W;
        if (I.code === 401 && this._authProvider) {
          this._authThenStart().then(G, Y);
          return;
        }
        let J = new a2B(I.code, I.message, I);
        Y(J);
        if ((W = this.onerror) !== null && W !== undefined) {
          W.call(this, J);
        }
      };
      this._eventSource.onopen = () => {};
      this._eventSource.addEventListener("endpoint", I => {
        var W;
        let J = I;
        try {
          this._endpoint = new URL(J.data, this._url);
          if (this._endpoint.origin !== this._url.origin) {
            throw new Error(`Endpoint origin does not match connection origin: ${this._endpoint.origin}`);
          }
        } catch (X) {
          Y(X);
          if ((W = this.onerror) !== null && W !== undefined) {
            W.call(this, X);
          }
          this.close();
          return;
        }
        G();
      });
      this._eventSource.onmessage = I => {
        var W;
        var J;
        let X = I;
        let F;
        try {
          F = $M.parse(JSON.parse(X.data));
        } catch (V) {
          if ((W = this.onerror) !== null && W !== undefined) {
            W.call(this, V);
          }
          return;
        }
        if ((J = this.onmessage) !== null && J !== undefined) {
          J.call(this, F);
        }
      };
    });
  }
  async start() {
    if (this._eventSource) {
      throw new Error("SSEClientTransport already started! If using Client class, note that connect() calls start() automatically.");
    }
    return await this._startOrAuth();
  }
  async finishAuth(A) {
    if (!this._authProvider) {
      throw new tz("No auth provider");
    }
    if ((await Sw(this._authProvider, {
      serverUrl: this._url,
      authorizationCode: A,
      resourceMetadataUrl: this._resourceMetadataUrl,
      fetchFn: this._fetch
    })) !== "AUTHORIZED") {
      throw new tz("Failed to authorize");
    }
  }
  async close() {
    var A;
    var B;
    var Q;
    if ((A = this._abortController) !== null && A !== undefined) {
      A.abort();
    }
    if ((B = this._eventSource) !== null && B !== undefined) {
      B.close();
    }
    if ((Q = this.onclose) !== null && Q !== undefined) {
      Q.call(this);
    }
  }
  async send(A) {
    var Z;
    if (!this._endpoint) {
      throw new Error("Not connected");
    }
    try {
      let G = await this._commonHeaders();
      G.set("content-type", "application/json");
      let Y = {
        ...this._requestInit,
        method: "POST",
        headers: G,
        body: JSON.stringify(A),
        signal: this._abortController?.signal
      };
      let I = await (this._fetch ?? fetch)(this._endpoint, Y);
      if (!I.ok) {
        if (I.status === 401 && this._authProvider) {
          this._resourceMetadataUrl = bZ1(I);
          if ((await Sw(this._authProvider, {
            serverUrl: this._url,
            resourceMetadataUrl: this._resourceMetadataUrl,
            fetchFn: this._fetch
          })) !== "AUTHORIZED") {
            throw new tz();
          }
          return this.send(A);
        }
        let W = await I.text().catch(() => null);
        throw new Error(`Error POSTing to endpoint (HTTP ${I.status}): ${W}`);
      }
    } catch (G) {
      if ((Z = this.onerror) !== null && Z !== undefined) {
        Z.call(this, G);
      }
      throw G;
    }
  }
  setProtocolVersion(A) {
    this._protocolVersion = A;
  }
}