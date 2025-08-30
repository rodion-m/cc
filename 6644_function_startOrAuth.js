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