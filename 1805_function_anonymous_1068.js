(q$8, WoA) => {
  var ea = X1("node:assert");
  var {
    kRetryHandlerDefaultRetry: GoA
  } = VZ();
  var {
    RequestRetryError: E61
  } = E8();
  var {
    isDisturbed: YoA,
    parseHeaders: X34,
    parseRangeHeader: IoA,
    wrapRequestBody: F34
  } = s4();
  function V34(A) {
    let B = Date.now();
    return new Date(A).getTime() - B;
  }
  class _90 {
    constructor(A, B) {
      let {
        retryOptions: Q,
        ...Z
      } = A;
      let {
        retry: G,
        maxRetries: Y,
        maxTimeout: I,
        minTimeout: W,
        timeoutFactor: J,
        methods: X,
        errorCodes: F,
        retryAfter: V,
        statusCodes: K
      } = Q ?? {};
      this.dispatch = B.dispatch;
      this.handler = B.handler;
      this.opts = {
        ...Z,
        body: F34(A.body)
      };
      this.abort = null;
      this.aborted = false;
      this.retryOpts = {
        retry: G ?? _90[GoA],
        retryAfter: V ?? true,
        maxTimeout: I ?? 30000,
        minTimeout: W ?? 500,
        timeoutFactor: J ?? 2,
        maxRetries: Y ?? 5,
        methods: X ?? ["GET", "HEAD", "OPTIONS", "PUT", "DELETE", "TRACE"],
        statusCodes: K ?? [500, 502, 503, 504, 429],
        errorCodes: F ?? ["ECONNRESET", "ECONNREFUSED", "ENOTFOUND", "ENETDOWN", "ENETUNREACH", "EHOSTDOWN", "EHOSTUNREACH", "EPIPE", "UND_ERR_SOCKET"]
      };
      this.retryCount = 0;
      this.retryCountCheckpoint = 0;
      this.start = 0;
      this.end = null;
      this.etag = null;
      this.resume = null;
      this.handler.onConnect(H => {
        this.aborted = true;
        if (this.abort) {
          this.abort(H);
        } else {
          this.reason = H;
        }
      });
    }
    onRequestSent() {
      if (this.handler.onRequestSent) {
        this.handler.onRequestSent();
      }
    }
    onUpgrade(A, B, Q) {
      if (this.handler.onUpgrade) {
        this.handler.onUpgrade(A, B, Q);
      }
    }
    onConnect(A) {
      if (this.aborted) {
        A(this.reason);
      } else {
        this.abort = A;
      }
    }
    onBodySent(A) {
      if (this.handler.onBodySent) {
        return this.handler.onBodySent(A);
      }
    }
    static [GoA](A, {
      state: B,
      opts: Q
    }, Z) {
      let {
        statusCode: G,
        code: Y,
        headers: I
      } = A;
      let {
        method: W,
        retryOptions: J
      } = Q;
      let {
        maxRetries: X,
        minTimeout: F,
        maxTimeout: V,
        timeoutFactor: K,
        statusCodes: H,
        errorCodes: z,
        methods: D
      } = J;
      let {
        counter: C
      } = B;
      if (Y && Y !== "UND_ERR_REQ_RETRY" && !z.includes(Y)) {
        Z(A);
        return;
      }
      if (Array.isArray(D) && !D.includes(W)) {
        Z(A);
        return;
      }
      if (G != null && Array.isArray(H) && !H.includes(G)) {
        Z(A);
        return;
      }
      if (C > X) {
        Z(A);
        return;
      }
      let w = I?.["retry-after"];
      if (w) {
        w = Number(w);
        w = Number.isNaN(w) ? V34(w) : w * 1000;
      }
      let L = w > 0 ? Math.min(w, V) : Math.min(F * K ** (C - 1), V);
      setTimeout(() => Z(null), L);
    }
    onHeaders(A, B, Q, Z) {
      let G = X34(B);
      this.retryCount += 1;
      if (A >= 300) {
        if (this.retryOpts.statusCodes.includes(A) === false) {
          return this.handler.onHeaders(A, B, Q, Z);
        } else {
          this.abort(new E61("Request failed", A, {
            headers: G,
            data: {
              count: this.retryCount
            }
          }));
          return false;
        }
      }
      if (this.resume != null) {
        this.resume = null;
        if (A !== 206 && (this.start > 0 || A !== 200)) {
          this.abort(new E61("server does not support the range header and the payload was partially consumed", A, {
            headers: G,
            data: {
              count: this.retryCount
            }
          }));
          return false;
        }
        let I = IoA(G["content-range"]);
        if (!I) {
          this.abort(new E61("Content-Range mismatch", A, {
            headers: G,
            data: {
              count: this.retryCount
            }
          }));
          return false;
        }
        if (this.etag != null && this.etag !== G.etag) {
          this.abort(new E61("ETag mismatch", A, {
            headers: G,
            data: {
              count: this.retryCount
            }
          }));
          return false;
        }
        let {
          start: W,
          size: J,
          end: X = J - 1
        } = I;
        ea(this.start === W, "content-range mismatch");
        ea(this.end == null || this.end === X, "content-range mismatch");
        this.resume = Q;
        return true;
      }
      if (this.end == null) {
        if (A === 206) {
          let I = IoA(G["content-range"]);
          if (I == null) {
            return this.handler.onHeaders(A, B, Q, Z);
          }
          let {
            start: W,
            size: J,
            end: X = J - 1
          } = I;
          ea(W != null && Number.isFinite(W), "content-range mismatch");
          ea(X != null && Number.isFinite(X), "invalid content-length");
          this.start = W;
          this.end = X;
        }
        if (this.end == null) {
          let I = G["content-length"];
          this.end = I != null ? Number(I) - 1 : null;
        }
        ea(Number.isFinite(this.start));
        ea(this.end == null || Number.isFinite(this.end), "invalid content-length");
        this.resume = Q;
        this.etag = G.etag ?? null;
        if (this.etag != null && this.etag.startsWith("W/")) {
          this.etag = null;
        }
        return this.handler.onHeaders(A, B, Q, Z);
      }
      let Y = new E61("Request failed", A, {
        headers: G,
        data: {
          count: this.retryCount
        }
      });
      this.abort(Y);
      return false;
    }
    onData(A) {
      this.start += A.length;
      return this.handler.onData(A);
    }
    onComplete(A) {
      this.retryCount = 0;
      return this.handler.onComplete(A);
    }
    onError(A) {
      if (this.aborted || YoA(this.opts.body)) {
        return this.handler.onError(A);
      }
      if (this.retryCount - this.retryCountCheckpoint > 0) {
        this.retryCount = this.retryCountCheckpoint + (this.retryCount - this.retryCountCheckpoint);
      } else {
        this.retryCount += 1;
      }
      this.retryOpts.retry(A, {
        state: {
          counter: this.retryCount
        },
        opts: {
          retryOptions: this.retryOpts,
          ...this.opts
        }
      }, B.bind(this));
      function B(Q) {
        if (Q != null || this.aborted || YoA(this.opts.body)) {
          return this.handler.onError(Q);
        }
        if (this.start !== 0) {
          let Z = {
            range: `bytes=${this.start}-${this.end ?? ""}`
          };
          if (this.etag != null) {
            Z["if-match"] = this.etag;
          }
          this.opts = {
            ...this.opts,
            headers: {
              ...this.opts.headers,
              ...Z
            }
          };
        }
        try {
          this.retryCountCheckpoint = this.retryCount;
          this.dispatch(this.opts, this);
        } catch (Z) {
          this.handler.onError(Z);
        }
      }
    }
  }
  WoA.exports = _90;
}