class JV0 {
    constructor(A) {
      _t.add(this);
      this.agentCache = new Map();
      this.defaults = A || {};
      this.interceptors = {
        request: new Ai2.GaxiosInterceptorManager(),
        response: new Ai2.GaxiosInterceptorManager()
      };
    }
    async request(A = {}) {
      A = await fu(this, _t, "m", Gi2).call(this, A);
      A = await fu(this, _t, "m", Qi2).call(this, A);
      return fu(this, _t, "m", Zi2).call(this, this._request(A));
    }
    async _defaultAdapter(A) {
      let Q = await (A.fetchImplementation || mC6)(A.url, A);
      let Z = await this.getResponseData(A, Q);
      return this.translateResponse(A, Q, Z);
    }
    async _request(A = {}) {
      try {
        let Q;
        if (A.adapter) {
          Q = await A.adapter(A, this._defaultAdapter.bind(this));
        } else {
          Q = await this._defaultAdapter(A);
        }
        if (!A.validateStatus(Q.status)) {
          if (A.responseType === "stream") {
            let Z = "";
            await new Promise(G => {
              (Q?.data).on("data", Y => {
                Z += Y;
              });
              (Q?.data).on("end", G);
            });
            Q.data = Z;
          }
          throw new Aj1.GaxiosError(`Request failed with status code ${Q.status}`, A, Q);
        }
        return Q;
      } catch (Q) {
        let Z = Q instanceof Aj1.GaxiosError ? Q : new Aj1.GaxiosError(Q.message, A, undefined, Q);
        let {
          shouldRetry: G,
          config: Y
        } = await gC6.getRetryConfig(Z);
        if (G && Y) {
          Z.config.retryConfig.currentRetryAttempt = Y.retryConfig.currentRetryAttempt;
          A.retryConfig = Z.config?.retryConfig;
          return this._request(A);
        }
        throw Z;
      }
    }
    async getResponseData(A, B) {
      switch (A.responseType) {
        case "stream":
          return B.body;
        case "json":
          {
            let Q = await B.text();
            try {
              Q = JSON.parse(Q);
            } catch (Z) {}
            return Q;
          }
        case "arraybuffer":
          return B.arrayBuffer();
        case "blob":
          return B.blob();
        case "text":
          return B.text();
        default:
          return this.getResponseDataFromContentType(B);
      }
    }
    validateStatus(A) {
      return A >= 200 && A < 300;
    }
    paramsSerializer(A) {
      return fC6.default.stringify(A);
    }
    translateResponse(A, B, Q) {
      let Z = {};
      B.headers.forEach((G, Y) => {
        Z[Y] = G;
      });
      return {
        config: A,
        data: Q,
        headers: Z,
        status: B.status,
        statusText: B.statusText,
        request: {
          responseURL: B.url
        }
      };
    }
    async getResponseDataFromContentType(A) {
      let B = A.headers.get("Content-Type");
      if (B === null) {
        return A.text();
      }
      B = B.toLowerCase();
      if (B.includes("application/json")) {
        let Q = await A.text();
        try {
          Q = JSON.parse(Q);
        } catch (Z) {}
        return Q;
      } else if (B.match(/^text\//)) {
        return A.text();
      } else {
        return A.blob();
      }
    }
    async *getMultipartRequest(A, B) {
      let Q = `--${B}--`;
      for (let Z of A) {
        let G = Z.headers["Content-Type"] || "application/octet-stream";
        yield `--${B}\r
Content-Type: ${G}\r
\r
`;
        if (typeof Z.content === "string") {
          yield Z.content;
        } else {
          yield* Z.content;
        }
        yield `\r
`;
      }
      yield Q;
    }
  }