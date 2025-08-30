(cE8, lnA) => {
  var {
    InvalidArgumentError: iZ,
    NotSupportedError: E94
  } = E8();
  var eR = X1("node:assert");
  var {
    isValidHTTPToken: dnA,
    isValidHeaderValue: unA,
    isStream: $94,
    destroy: w94,
    isBuffer: q94,
    isFormDataLike: N94,
    isIterable: L94,
    isBlobLike: M94,
    buildURL: O94,
    validateHandler: R94,
    getServerName: T94,
    normalizedMethodRecords: P94
  } = s4();
  var {
    channels: rN
  } = ya();
  var {
    headerNameLowerCasedRecord: mnA
  } = _$1();
  var S94 = /[^\u0021-\u00ff]/;
  var bC = Symbol("handler");
  class cnA {
    constructor(A, {
      path: B,
      method: Q,
      body: Z,
      headers: G,
      query: Y,
      idempotent: I,
      blocking: W,
      upgrade: J,
      headersTimeout: X,
      bodyTimeout: F,
      reset: V,
      throwOnError: K,
      expectContinue: H,
      servername: z
    }, D) {
      if (typeof B !== "string") {
        throw new iZ("path must be a string");
      } else if (B[0] !== "/" && !B.startsWith("http://") && !B.startsWith("https://") && Q !== "CONNECT") {
        throw new iZ("path must be an absolute URL or start with a slash");
      } else if (S94.test(B)) {
        throw new iZ("invalid request path");
      }
      if (typeof Q !== "string") {
        throw new iZ("method must be a string");
      } else if (P94[Q] === undefined && !dnA(Q)) {
        throw new iZ("invalid request method");
      }
      if (J && typeof J !== "string") {
        throw new iZ("upgrade must be a string");
      }
      if (X != null && (!Number.isFinite(X) || X < 0)) {
        throw new iZ("invalid headersTimeout");
      }
      if (F != null && (!Number.isFinite(F) || F < 0)) {
        throw new iZ("invalid bodyTimeout");
      }
      if (V != null && typeof V !== "boolean") {
        throw new iZ("invalid reset");
      }
      if (H != null && typeof H !== "boolean") {
        throw new iZ("invalid expectContinue");
      }
      this.headersTimeout = X;
      this.bodyTimeout = F;
      this.throwOnError = K === true;
      this.method = Q;
      this.abort = null;
      if (Z == null) {
        this.body = null;
      } else if ($94(Z)) {
        this.body = Z;
        let C = this.body._readableState;
        if (!C || !C.autoDestroy) {
          this.endHandler = function w() {
            w94(this);
          };
          this.body.on("end", this.endHandler);
        }
        this.errorHandler = w => {
          if (this.abort) {
            this.abort(w);
          } else {
            this.error = w;
          }
        };
        this.body.on("error", this.errorHandler);
      } else if (q94(Z)) {
        this.body = Z.byteLength ? Z : null;
      } else if (ArrayBuffer.isView(Z)) {
        this.body = Z.buffer.byteLength ? Buffer.from(Z.buffer, Z.byteOffset, Z.byteLength) : null;
      } else if (Z instanceof ArrayBuffer) {
        this.body = Z.byteLength ? Buffer.from(Z) : null;
      } else if (typeof Z === "string") {
        this.body = Z.length ? Buffer.from(Z) : null;
      } else if (N94(Z) || L94(Z) || M94(Z)) {
        this.body = Z;
      } else {
        throw new iZ("body must be a string, a Buffer, a Readable stream, an iterable, or an async iterable");
      }
      this.completed = false;
      this.aborted = false;
      this.upgrade = J || null;
      this.path = Y ? O94(B, Y) : B;
      this.origin = A;
      this.idempotent = I == null ? Q === "HEAD" || Q === "GET" : I;
      this.blocking = W == null ? false : W;
      this.reset = V == null ? null : V;
      this.host = null;
      this.contentLength = null;
      this.contentType = null;
      this.headers = [];
      this.expectContinue = H ?? false;
      if (Array.isArray(G)) {
        if (G.length % 2 !== 0) {
          throw new iZ("headers array must be even");
        }
        for (let C = 0; C < G.length; C += 2) {
          h$1(this, G[C], G[C + 1]);
        }
      } else if (G && typeof G === "object") {
        if (G[Symbol.iterator]) {
          for (let C of G) {
            if (!Array.isArray(C) || C.length !== 2) {
              throw new iZ("headers must be in key-value pair format");
            }
            h$1(this, C[0], C[1]);
          }
        } else {
          let C = Object.keys(G);
          for (let w = 0; w < C.length; ++w) {
            h$1(this, C[w], G[C[w]]);
          }
        }
      } else if (G != null) {
        throw new iZ("headers must be an object or an array");
      }
      R94(D, Q, J);
      this.servername = z || T94(this.host);
      this[bC] = D;
      if (rN.create.hasSubscribers) {
        rN.create.publish({
          request: this
        });
      }
    }
    onBodySent(A) {
      if (this[bC].onBodySent) {
        try {
          return this[bC].onBodySent(A);
        } catch (B) {
          this.abort(B);
        }
      }
    }
    onRequestSent() {
      if (rN.bodySent.hasSubscribers) {
        rN.bodySent.publish({
          request: this
        });
      }
      if (this[bC].onRequestSent) {
        try {
          return this[bC].onRequestSent();
        } catch (A) {
          this.abort(A);
        }
      }
    }
    onConnect(A) {
      eR(!this.aborted);
      eR(!this.completed);
      if (this.error) {
        A(this.error);
      } else {
        this.abort = A;
        return this[bC].onConnect(A);
      }
    }
    onResponseStarted() {
      return this[bC].onResponseStarted?.();
    }
    onHeaders(A, B, Q, Z) {
      eR(!this.aborted);
      eR(!this.completed);
      if (rN.headers.hasSubscribers) {
        rN.headers.publish({
          request: this,
          response: {
            statusCode: A,
            headers: B,
            statusText: Z
          }
        });
      }
      try {
        return this[bC].onHeaders(A, B, Q, Z);
      } catch (G) {
        this.abort(G);
      }
    }
    onData(A) {
      eR(!this.aborted);
      eR(!this.completed);
      try {
        return this[bC].onData(A);
      } catch (B) {
        this.abort(B);
        return false;
      }
    }
    onUpgrade(A, B, Q) {
      eR(!this.aborted);
      eR(!this.completed);
      return this[bC].onUpgrade(A, B, Q);
    }
    onComplete(A) {
      this.onFinally();
      eR(!this.aborted);
      this.completed = true;
      if (rN.trailers.hasSubscribers) {
        rN.trailers.publish({
          request: this,
          trailers: A
        });
      }
      try {
        return this[bC].onComplete(A);
      } catch (B) {
        this.onError(B);
      }
    }
    onError(A) {
      this.onFinally();
      if (rN.error.hasSubscribers) {
        rN.error.publish({
          request: this,
          error: A
        });
      }
      if (this.aborted) {
        return;
      }
      this.aborted = true;
      return this[bC].onError(A);
    }
    onFinally() {
      if (this.errorHandler) {
        this.body.off("error", this.errorHandler);
        this.errorHandler = null;
      }
      if (this.endHandler) {
        this.body.off("end", this.endHandler);
        this.endHandler = null;
      }
    }
    addHeader(A, B) {
      h$1(this, A, B);
      return this;
    }
  }
  function h$1(A, B, Q) {
    if (Q && typeof Q === "object" && !Array.isArray(Q)) {
      throw new iZ(`invalid ${B} header`);
    } else if (Q === undefined) {
      return;
    }
    let Z = mnA[B];
    if (Z === undefined) {
      Z = B.toLowerCase();
      if (mnA[Z] === undefined && !dnA(Z)) {
        throw new iZ("invalid header key");
      }
    }
    if (Array.isArray(Q)) {
      let G = [];
      for (let Y = 0; Y < Q.length; Y++) {
        if (typeof Q[Y] === "string") {
          if (!unA(Q[Y])) {
            throw new iZ(`invalid ${B} header`);
          }
          G.push(Q[Y]);
        } else if (Q[Y] === null) {
          G.push("");
        } else if (typeof Q[Y] === "object") {
          throw new iZ(`invalid ${B} header`);
        } else {
          G.push(`${Q[Y]}`);
        }
      }
      Q = G;
    } else if (typeof Q === "string") {
      if (!unA(Q)) {
        throw new iZ(`invalid ${B} header`);
      }
    } else if (Q === null) {
      Q = "";
    } else {
      Q = `${Q}`;
    }
    if (A.host === null && Z === "host") {
      if (typeof Q !== "string") {
        throw new iZ("invalid host header");
      }
      A.host = Q;
    } else if (A.contentLength === null && Z === "content-length") {
      A.contentLength = parseInt(Q, 10);
      if (!Number.isFinite(A.contentLength)) {
        throw new iZ("invalid content-length header");
      }
    } else if (A.contentType === null && Z === "content-type") {
      A.contentType = Q;
      A.headers.push(B, Q);
    } else if (Z === "transfer-encoding" || Z === "keep-alive" || Z === "upgrade") {
      throw new iZ(`invalid ${Z} header`);
    } else if (Z === "connection") {
      let G = typeof Q === "string" ? Q.toLowerCase() : null;
      if (G !== "close" && G !== "keep-alive") {
        throw new iZ("invalid connection header");
      }
      if (G === "close") {
        A.reset = true;
      }
    } else if (Z === "expect") {
      throw new E94("expect header not supported");
    } else {
      A.headers.push(B, Q);
    }
  }
  lnA.exports = cnA;
}