(J$8, gsA) => {
  var J9 = X1("node:assert");
  var p9 = s4();
  var {
    channels: SsA
  } = ya();
  var B90 = vQ0();
  var {
    RequestContentLengthMismatchError: eh,
    ResponseContentLengthMismatchError: w54,
    RequestAbortedError: vsA,
    HeadersTimeoutError: q54,
    HeadersOverflowError: N54,
    SocketError: Gw1,
    InformationalError: pa,
    BodyTimeoutError: L54,
    HTTPParserError: M54,
    ResponseExceededMaxSizeError: O54
  } = E8();
  var {
    kUrl: bsA,
    kReset: uK,
    kClient: Y90,
    kParser: LG,
    kBlocking: Q61,
    kRunning: nX,
    kPending: R54,
    kSize: jsA,
    kWriting: Nk,
    kQueue: c$,
    kNoRef: A61,
    kKeepAliveDefaultTimeout: T54,
    kHostHeader: P54,
    kPendingIdx: S54,
    kRunningIdx: fC,
    kError: hC,
    kPipelining: Qw1,
    kSocket: ia,
    kKeepAliveTimeoutValue: Yw1,
    kMaxHeadersSize: Q90,
    kKeepAliveMaxTimeout: j54,
    kKeepAliveTimeoutThreshold: y54,
    kHeadersTimeout: k54,
    kBodyTimeout: _54,
    kStrictContentLength: I90,
    kMaxRequests: ysA,
    kCounter: x54,
    kMaxResponseSize: v54,
    kOnError: b54,
    kResume: qk,
    kHTTPContext: fsA
  } = VZ();
  var BL = MaA();
  var f54 = Buffer.alloc(0);
  var e$1 = Buffer[Symbol.species];
  var Aw1 = p9.addListener;
  var h54 = p9.removeAllListeners;
  var Z90;
  async function g54() {
    let A = process.env.JEST_WORKER_ID ? mQ0() : undefined;
    let B;
    try {
      B = await WebAssembly.compile(TaA());
    } catch (Q) {
      B = await WebAssembly.compile(A || mQ0());
    }
    return await WebAssembly.instantiate(B, {
      env: {
        wasm_on_url: (Q, Z, G) => {
          return 0;
        },
        wasm_on_status: (Q, Z, G) => {
          J9(fI.ptr === Q);
          let Y = Z - ZL + QL.byteOffset;
          return fI.onStatus(new e$1(QL.buffer, Y, G)) || 0;
        },
        wasm_on_message_begin: Q => {
          J9(fI.ptr === Q);
          return fI.onMessageBegin() || 0;
        },
        wasm_on_header_field: (Q, Z, G) => {
          J9(fI.ptr === Q);
          let Y = Z - ZL + QL.byteOffset;
          return fI.onHeaderField(new e$1(QL.buffer, Y, G)) || 0;
        },
        wasm_on_header_value: (Q, Z, G) => {
          J9(fI.ptr === Q);
          let Y = Z - ZL + QL.byteOffset;
          return fI.onHeaderValue(new e$1(QL.buffer, Y, G)) || 0;
        },
        wasm_on_headers_complete: (Q, Z, G, Y) => {
          J9(fI.ptr === Q);
          return fI.onHeadersComplete(Z, Boolean(G), Boolean(Y)) || 0;
        },
        wasm_on_body: (Q, Z, G) => {
          J9(fI.ptr === Q);
          let Y = Z - ZL + QL.byteOffset;
          return fI.onBody(new e$1(QL.buffer, Y, G)) || 0;
        },
        wasm_on_message_complete: Q => {
          J9(fI.ptr === Q);
          return fI.onMessageComplete() || 0;
        }
      }
    });
  }
  var G90 = null;
  var W90 = g54();
  W90.catch();
  var fI = null;
  var QL = null;
  var Bw1 = 0;
  var ZL = null;
  var u54 = 0;
  var B61 = 1;
  var na = B61 | 2;
  var Zw1 = B61 | 4;
  var J90 = u54 | 8;
  class hsA {
    constructor(A, B, {
      exports: Q
    }) {
      J9(Number.isFinite(A[Q90]) && A[Q90] > 0);
      this.llhttp = Q;
      this.ptr = this.llhttp.llhttp_alloc(BL.TYPE.RESPONSE);
      this.client = A;
      this.socket = B;
      this.timeout = null;
      this.timeoutValue = null;
      this.timeoutType = null;
      this.statusCode = null;
      this.statusText = "";
      this.upgrade = false;
      this.headers = [];
      this.headersSize = 0;
      this.headersMaxSize = A[Q90];
      this.shouldKeepAlive = false;
      this.paused = false;
      this.resume = this.resume.bind(this);
      this.bytesRead = 0;
      this.keepAlive = "";
      this.contentLength = "";
      this.connection = "";
      this.maxResponseSize = A[v54];
    }
    setTimeout(A, B) {
      if (A !== this.timeoutValue || B & B61 ^ this.timeoutType & B61) {
        if (this.timeout) {
          B90.clearTimeout(this.timeout);
          this.timeout = null;
        }
        if (A) {
          if (B & B61) {
            this.timeout = B90.setFastTimeout(ksA, A, new WeakRef(this));
          } else {
            this.timeout = setTimeout(ksA, A, new WeakRef(this));
            this.timeout.unref();
          }
        }
        this.timeoutValue = A;
      } else if (this.timeout) {
        if (this.timeout.refresh) {
          this.timeout.refresh();
        }
      }
      this.timeoutType = B;
    }
    resume() {
      if (this.socket.destroyed || !this.paused) {
        return;
      }
      J9(this.ptr != null);
      J9(fI == null);
      this.llhttp.llhttp_resume(this.ptr);
      J9(this.timeoutType === Zw1);
      if (this.timeout) {
        if (this.timeout.refresh) {
          this.timeout.refresh();
        }
      }
      this.paused = false;
      this.execute(this.socket.read() || f54);
      this.readMore();
    }
    readMore() {
      while (!this.paused && this.ptr) {
        let A = this.socket.read();
        if (A === null) {
          break;
        }
        this.execute(A);
      }
    }
    execute(A) {
      J9(this.ptr != null);
      J9(fI == null);
      J9(!this.paused);
      let {
        socket: B,
        llhttp: Q
      } = this;
      if (A.length > Bw1) {
        if (ZL) {
          Q.free(ZL);
        }
        Bw1 = Math.ceil(A.length / 4096) * 4096;
        ZL = Q.malloc(Bw1);
      }
      new Uint8Array(Q.memory.buffer, ZL, Bw1).set(A);
      try {
        let Z;
        try {
          QL = A;
          fI = this;
          Z = Q.llhttp_execute(this.ptr, ZL, A.length);
        } catch (Y) {
          throw Y;
        } finally {
          fI = null;
          QL = null;
        }
        let G = Q.llhttp_get_error_pos(this.ptr) - ZL;
        if (Z === BL.ERROR.PAUSED_UPGRADE) {
          this.onUpgrade(A.slice(G));
        } else if (Z === BL.ERROR.PAUSED) {
          this.paused = true;
          B.unshift(A.slice(G));
        } else if (Z !== BL.ERROR.OK) {
          let Y = Q.llhttp_get_error_reason(this.ptr);
          let I = "";
          if (Y) {
            let W = new Uint8Array(Q.memory.buffer, Y).indexOf(0);
            I = "Response does not match the HTTP/1.1 protocol (" + Buffer.from(Q.memory.buffer, Y, W).toString() + ")";
          }
          throw new M54(I, BL.ERROR[Z], A.slice(G));
        }
      } catch (Z) {
        p9.destroy(B, Z);
      }
    }
    destroy() {
      J9(this.ptr != null);
      J9(fI == null);
      this.llhttp.llhttp_free(this.ptr);
      this.ptr = null;
      if (this.timeout) {
        B90.clearTimeout(this.timeout);
      }
      this.timeout = null;
      this.timeoutValue = null;
      this.timeoutType = null;
      this.paused = false;
    }
    onStatus(A) {
      this.statusText = A.toString();
    }
    onMessageBegin() {
      let {
        socket: A,
        client: B
      } = this;
      if (A.destroyed) {
        return -1;
      }
      let Q = B[c$][B[fC]];
      if (!Q) {
        return -1;
      }
      Q.onResponseStarted();
    }
    onHeaderField(A) {
      let B = this.headers.length;
      if ((B & 1) === 0) {
        this.headers.push(A);
      } else {
        this.headers[B - 1] = Buffer.concat([this.headers[B - 1], A]);
      }
      this.trackHeader(A.length);
    }
    onHeaderValue(A) {
      let B = this.headers.length;
      if ((B & 1) === 1) {
        this.headers.push(A);
        B += 1;
      } else {
        this.headers[B - 1] = Buffer.concat([this.headers[B - 1], A]);
      }
      let Q = this.headers[B - 2];
      if (Q.length === 10) {
        let Z = p9.bufferToLowerCasedHeaderName(Q);
        if (Z === "keep-alive") {
          this.keepAlive += A.toString();
        } else if (Z === "connection") {
          this.connection += A.toString();
        }
      } else if (Q.length === 14 && p9.bufferToLowerCasedHeaderName(Q) === "content-length") {
        this.contentLength += A.toString();
      }
      this.trackHeader(A.length);
    }
    trackHeader(A) {
      this.headersSize += A;
      if (this.headersSize >= this.headersMaxSize) {
        p9.destroy(this.socket, new N54());
      }
    }
    onUpgrade(A) {
      let {
        upgrade: B,
        client: Q,
        socket: Z,
        headers: G,
        statusCode: Y
      } = this;
      J9(B);
      J9(Q[ia] === Z);
      J9(!Z.destroyed);
      J9(!this.paused);
      J9((G.length & 1) === 0);
      let I = Q[c$][Q[fC]];
      J9(I);
      J9(I.upgrade || I.method === "CONNECT");
      this.statusCode = null;
      this.statusText = "";
      this.shouldKeepAlive = null;
      this.headers = [];
      this.headersSize = 0;
      Z.unshift(A);
      Z[LG].destroy();
      Z[LG] = null;
      Z[Y90] = null;
      Z[hC] = null;
      h54(Z);
      Q[ia] = null;
      Q[fsA] = null;
      Q[c$][Q[fC]++] = null;
      Q.emit("disconnect", Q[bsA], [Q], new pa("upgrade"));
      try {
        I.onUpgrade(Y, G, Z);
      } catch (W) {
        p9.destroy(Z, W);
      }
      Q[qk]();
    }
    onHeadersComplete(A, B, Q) {
      let {
        client: Z,
        socket: G,
        headers: Y,
        statusText: I
      } = this;
      if (G.destroyed) {
        return -1;
      }
      let W = Z[c$][Z[fC]];
      if (!W) {
        return -1;
      }
      J9(!this.upgrade);
      J9(this.statusCode < 200);
      if (A === 100) {
        p9.destroy(G, new Gw1("bad response", p9.getSocketInfo(G)));
        return -1;
      }
      if (B && !W.upgrade) {
        p9.destroy(G, new Gw1("bad upgrade", p9.getSocketInfo(G)));
        return -1;
      }
      J9(this.timeoutType === na);
      this.statusCode = A;
      this.shouldKeepAlive = Q || W.method === "HEAD" && !G[uK] && this.connection.toLowerCase() === "keep-alive";
      if (this.statusCode >= 200) {
        let X = W.bodyTimeout ?? Z[_54];
        this.setTimeout(X, Zw1);
      } else if (this.timeout) {
        if (this.timeout.refresh) {
          this.timeout.refresh();
        }
      }
      if (W.method === "CONNECT") {
        J9(Z[nX] === 1);
        this.upgrade = true;
        return 2;
      }
      if (B) {
        J9(Z[nX] === 1);
        this.upgrade = true;
        return 2;
      }
      J9((this.headers.length & 1) === 0);
      this.headers = [];
      this.headersSize = 0;
      if (this.shouldKeepAlive && Z[Qw1]) {
        let X = this.keepAlive ? p9.parseKeepAliveTimeout(this.keepAlive) : null;
        if (X != null) {
          let F = Math.min(X - Z[y54], Z[j54]);
          if (F <= 0) {
            G[uK] = true;
          } else {
            Z[Yw1] = F;
          }
        } else {
          Z[Yw1] = Z[T54];
        }
      } else {
        G[uK] = true;
      }
      let J = W.onHeaders(A, Y, this.resume, I) === false;
      if (W.aborted) {
        return -1;
      }
      if (W.method === "HEAD") {
        return 1;
      }
      if (A < 200) {
        return 1;
      }
      if (G[Q61]) {
        G[Q61] = false;
        Z[qk]();
      }
      if (J) {
        return BL.ERROR.PAUSED;
      } else {
        return 0;
      }
    }
    onBody(A) {
      let {
        client: B,
        socket: Q,
        statusCode: Z,
        maxResponseSize: G
      } = this;
      if (Q.destroyed) {
        return -1;
      }
      let Y = B[c$][B[fC]];
      J9(Y);
      J9(this.timeoutType === Zw1);
      if (this.timeout) {
        if (this.timeout.refresh) {
          this.timeout.refresh();
        }
      }
      J9(Z >= 200);
      if (G > -1 && this.bytesRead + A.length > G) {
        p9.destroy(Q, new O54());
        return -1;
      }
      this.bytesRead += A.length;
      if (Y.onData(A) === false) {
        return BL.ERROR.PAUSED;
      }
    }
    onMessageComplete() {
      let {
        client: A,
        socket: B,
        statusCode: Q,
        upgrade: Z,
        headers: G,
        contentLength: Y,
        bytesRead: I,
        shouldKeepAlive: W
      } = this;
      if (B.destroyed && (!Q || W)) {
        return -1;
      }
      if (Z) {
        return;
      }
      J9(Q >= 100);
      J9((this.headers.length & 1) === 0);
      let J = A[c$][A[fC]];
      J9(J);
      this.statusCode = null;
      this.statusText = "";
      this.bytesRead = 0;
      this.contentLength = "";
      this.keepAlive = "";
      this.connection = "";
      this.headers = [];
      this.headersSize = 0;
      if (Q < 200) {
        return;
      }
      if (J.method !== "HEAD" && Y && I !== parseInt(Y, 10)) {
        p9.destroy(B, new w54());
        return -1;
      }
      J.onComplete(G);
      A[c$][A[fC]++] = null;
      if (B[Nk]) {
        J9(A[nX] === 0);
        p9.destroy(B, new pa("reset"));
        return BL.ERROR.PAUSED;
      } else if (!W) {
        p9.destroy(B, new pa("reset"));
        return BL.ERROR.PAUSED;
      } else if (B[uK] && A[nX] === 0) {
        p9.destroy(B, new pa("reset"));
        return BL.ERROR.PAUSED;
      } else if (A[Qw1] == null || A[Qw1] === 1) {
        setImmediate(() => A[qk]());
      } else {
        A[qk]();
      }
    }
  }
  function ksA(A) {
    let {
      socket: B,
      timeoutType: Q,
      client: Z,
      paused: G
    } = A.deref();
    if (Q === na) {
      if (!B[Nk] || B.writableNeedDrain || Z[nX] > 1) {
        J9(!G, "cannot be paused while waiting for headers");
        p9.destroy(B, new q54());
      }
    } else if (Q === Zw1) {
      if (!G) {
        p9.destroy(B, new L54());
      }
    } else if (Q === J90) {
      J9(Z[nX] === 0 && Z[Yw1]);
      p9.destroy(B, new pa("socket idle timeout"));
    }
  }
  async function m54(A, B) {
    A[ia] = B;
    if (!G90) {
      G90 = await W90;
      W90 = null;
    }
    B[A61] = false;
    B[Nk] = false;
    B[uK] = false;
    B[Q61] = false;
    B[LG] = new hsA(A, B, G90);
    Aw1(B, "error", function (Z) {
      J9(Z.code !== "ERR_TLS_CERT_ALTNAME_INVALID");
      let G = this[LG];
      if (Z.code === "ECONNRESET" && G.statusCode && !G.shouldKeepAlive) {
        G.onMessageComplete();
        return;
      }
      this[hC] = Z;
      this[Y90][b54](Z);
    });
    Aw1(B, "readable", function () {
      let Z = this[LG];
      if (Z) {
        Z.readMore();
      }
    });
    Aw1(B, "end", function () {
      let Z = this[LG];
      if (Z.statusCode && !Z.shouldKeepAlive) {
        Z.onMessageComplete();
        return;
      }
      p9.destroy(this, new Gw1("other side closed", p9.getSocketInfo(this)));
    });
    Aw1(B, "close", function () {
      let Z = this[Y90];
      let G = this[LG];
      if (G) {
        if (!this[hC] && G.statusCode && !G.shouldKeepAlive) {
          G.onMessageComplete();
        }
        this[LG].destroy();
        this[LG] = null;
      }
      let Y = this[hC] || new Gw1("closed", p9.getSocketInfo(this));
      Z[ia] = null;
      Z[fsA] = null;
      if (Z.destroyed) {
        J9(Z[R54] === 0);
        let I = Z[c$].splice(Z[fC]);
        for (let W = 0; W < I.length; W++) {
          let J = I[W];
          p9.errorRequest(Z, J, Y);
        }
      } else if (Z[nX] > 0 && Y.code !== "UND_ERR_INFO") {
        let I = Z[c$][Z[fC]];
        Z[c$][Z[fC]++] = null;
        p9.errorRequest(Z, I, Y);
      }
      Z[S54] = Z[fC];
      J9(Z[nX] === 0);
      Z.emit("disconnect", Z[bsA], [Z], Y);
      Z[qk]();
    });
    let Q = false;
    B.on("close", () => {
      Q = true;
    });
    return {
      version: "h1",
      defaultPipelining: 1,
      write(...Z) {
        return l54(A, ...Z);
      },
      resume() {
        d54(A);
      },
      destroy(Z, G) {
        if (Q) {
          queueMicrotask(G);
        } else {
          B.destroy(Z).on("close", G);
        }
      },
      get destroyed() {
        return B.destroyed;
      },
      busy(Z) {
        if (B[Nk] || B[uK] || B[Q61]) {
          return true;
        }
        if (Z) {
          if (A[nX] > 0 && !Z.idempotent) {
            return true;
          }
          if (A[nX] > 0 && (Z.upgrade || Z.method === "CONNECT")) {
            return true;
          }
          if (A[nX] > 0 && p9.bodyLength(Z.body) !== 0 && (p9.isStream(Z.body) || p9.isAsyncIterable(Z.body) || p9.isFormDataLike(Z.body))) {
            return true;
          }
        }
        return false;
      }
    };
  }
  function d54(A) {
    let B = A[ia];
    if (B && !B.destroyed) {
      if (A[jsA] === 0) {
        if (!B[A61] && B.unref) {
          B.unref();
          B[A61] = true;
        }
      } else if (B[A61] && B.ref) {
        B.ref();
        B[A61] = false;
      }
      if (A[jsA] === 0) {
        if (B[LG].timeoutType !== J90) {
          B[LG].setTimeout(A[Yw1], J90);
        }
      } else if (A[nX] > 0 && B[LG].statusCode < 200) {
        if (B[LG].timeoutType !== na) {
          let Q = A[c$][A[fC]];
          let Z = Q.headersTimeout ?? A[k54];
          B[LG].setTimeout(Z, na);
        }
      }
    }
  }
  function c54(A) {
    return A !== "GET" && A !== "HEAD" && A !== "OPTIONS" && A !== "TRACE" && A !== "CONNECT";
  }
  function l54(A, B) {
    let {
      method: Q,
      path: Z,
      host: G,
      upgrade: Y,
      blocking: I,
      reset: W
    } = B;
    let {
      body: J,
      headers: X,
      contentLength: F
    } = B;
    let V = Q === "PUT" || Q === "POST" || Q === "PATCH" || Q === "QUERY" || Q === "PROPFIND" || Q === "PROPPATCH";
    if (p9.isFormDataLike(J)) {
      if (!Z90) {
        Z90 = la().extractBody;
      }
      let [C, w] = Z90(J);
      if (B.contentType == null) {
        X.push("content-type", w);
      }
      J = C.stream;
      F = C.length;
    } else if (p9.isBlobLike(J) && B.contentType == null && J.type) {
      X.push("content-type", J.type);
    }
    if (J && typeof J.read === "function") {
      J.read(0);
    }
    let K = p9.bodyLength(J);
    F = K ?? F;
    if (F === null) {
      F = B.contentLength;
    }
    if (F === 0 && !V) {
      F = null;
    }
    if (c54(Q) && F > 0 && B.contentLength !== null && B.contentLength !== F) {
      if (A[I90]) {
        p9.errorRequest(A, B, new eh());
        return false;
      }
      process.emitWarning(new eh());
    }
    let H = A[ia];
    let z = C => {
      if (B.aborted || B.completed) {
        return;
      }
      p9.errorRequest(A, B, C || new vsA());
      p9.destroy(J);
      p9.destroy(H, new pa("aborted"));
    };
    try {
      B.onConnect(z);
    } catch (C) {
      p9.errorRequest(A, B, C);
    }
    if (B.aborted) {
      return false;
    }
    if (Q === "HEAD") {
      H[uK] = true;
    }
    if (Y || Q === "CONNECT") {
      H[uK] = true;
    }
    if (W != null) {
      H[uK] = W;
    }
    if (A[ysA] && H[x54]++ >= A[ysA]) {
      H[uK] = true;
    }
    if (I) {
      H[Q61] = true;
    }
    let D = `${Q} ${Z} HTTP/1.1\r
`;
    if (typeof G === "string") {
      D += `host: ${G}\r
`;
    } else {
      D += A[P54];
    }
    if (Y) {
      D += `connection: upgrade\r
upgrade: ${Y}\r
`;
    } else if (A[Qw1] && !H[uK]) {
      D += `connection: keep-alive\r
`;
    } else {
      D += `connection: close\r
`;
    }
    if (Array.isArray(X)) {
      for (let C = 0; C < X.length; C += 2) {
        let w = X[C + 0];
        let L = X[C + 1];
        if (Array.isArray(L)) {
          for (let N = 0; N < L.length; N++) {
            D += `${w}: ${L[N]}\r
`;
          }
        } else {
          D += `${w}: ${L}\r
`;
        }
      }
    }
    if (SsA.sendHeaders.hasSubscribers) {
      SsA.sendHeaders.publish({
        request: B,
        headers: D,
        socket: H
      });
    }
    if (!J || K === 0) {
      _sA(z, null, A, B, H, F, D, V);
    } else if (p9.isBuffer(J)) {
      _sA(z, J, A, B, H, F, D, V);
    } else if (p9.isBlobLike(J)) {
      if (typeof J.stream === "function") {
        xsA(z, J.stream(), A, B, H, F, D, V);
      } else {
        i54(z, J, A, B, H, F, D, V);
      }
    } else if (p9.isStream(J)) {
      p54(z, J, A, B, H, F, D, V);
    } else if (p9.isIterable(J)) {
      xsA(z, J, A, B, H, F, D, V);
    } else {
      J9(false);
    }
    return true;
  }
  function p54(A, B, Q, Z, G, Y, I, W) {
    J9(Y !== 0 || Q[nX] === 0, "stream body cannot be pipelined");
    let J = false;
    let X = new X90({
      abort: A,
      socket: G,
      request: Z,
      contentLength: Y,
      client: Q,
      expectsPayload: W,
      header: I
    });
    let F = function (z) {
      if (J) {
        return;
      }
      try {
        if (!X.write(z) && this.pause) {
          this.pause();
        }
      } catch (D) {
        p9.destroy(this, D);
      }
    };
    let V = function () {
      if (J) {
        return;
      }
      if (B.resume) {
        B.resume();
      }
    };
    let K = function () {
      queueMicrotask(() => {
        B.removeListener("error", H);
      });
      if (!J) {
        let z = new vsA();
        queueMicrotask(() => H(z));
      }
    };
    let H = function (z) {
      if (J) {
        return;
      }
      J = true;
      J9(G.destroyed || G[Nk] && Q[nX] <= 1);
      G.off("drain", V).off("error", H);
      B.removeListener("data", F).removeListener("end", H).removeListener("close", K);
      if (!z) {
        try {
          X.end();
        } catch (D) {
          z = D;
        }
      }
      X.destroy(z);
      if (z && (z.code !== "UND_ERR_INFO" || z.message !== "reset")) {
        p9.destroy(B, z);
      } else {
        p9.destroy(B);
      }
    };
    B.on("data", F).on("end", H).on("error", H).on("close", K);
    if (B.resume) {
      B.resume();
    }
    G.on("drain", V).on("error", H);
    if (B.errorEmitted ?? B.errored) {
      setImmediate(() => H(B.errored));
    } else if (B.endEmitted ?? B.readableEnded) {
      setImmediate(() => H(null));
    }
    if (B.closeEmitted ?? B.closed) {
      setImmediate(K);
    }
  }
  function _sA(A, B, Q, Z, G, Y, I, W) {
    try {
      if (!B) {
        if (Y === 0) {
          G.write(`${I}content-length: 0\r
\r
`, "latin1");
        } else {
          J9(Y === null, "no body must not have content length");
          G.write(`${I}\r
`, "latin1");
        }
      } else if (p9.isBuffer(B)) {
        J9(Y === B.byteLength, "buffer body must have content length");
        G.cork();
        G.write(`${I}content-length: ${Y}\r
\r
`, "latin1");
        G.write(B);
        G.uncork();
        Z.onBodySent(B);
        if (!W && Z.reset !== false) {
          G[uK] = true;
        }
      }
      Z.onRequestSent();
      Q[qk]();
    } catch (J) {
      A(J);
    }
  }
  async function i54(A, B, Q, Z, G, Y, I, W) {
    J9(Y === B.size, "blob body must have content length");
    try {
      if (Y != null && Y !== B.size) {
        throw new eh();
      }
      let J = Buffer.from(await B.arrayBuffer());
      G.cork();
      G.write(`${I}content-length: ${Y}\r
\r
`, "latin1");
      G.write(J);
      G.uncork();
      Z.onBodySent(J);
      Z.onRequestSent();
      if (!W && Z.reset !== false) {
        G[uK] = true;
      }
      Q[qk]();
    } catch (J) {
      A(J);
    }
  }
  async function xsA(A, B, Q, Z, G, Y, I, W) {
    J9(Y !== 0 || Q[nX] === 0, "iterator body cannot be pipelined");
    let J = null;
    function X() {
      if (J) {
        let K = J;
        J = null;
        K();
      }
    }
    let F = () => new Promise((K, H) => {
      J9(J === null);
      if (G[hC]) {
        H(G[hC]);
      } else {
        J = K;
      }
    });
    G.on("close", X).on("drain", X);
    let V = new X90({
      abort: A,
      socket: G,
      request: Z,
      contentLength: Y,
      client: Q,
      expectsPayload: W,
      header: I
    });
    try {
      for await (let K of B) {
        if (G[hC]) {
          throw G[hC];
        }
        if (!V.write(K)) {
          await F();
        }
      }
      V.end();
    } catch (K) {
      V.destroy(K);
    } finally {
      G.off("close", X).off("drain", X);
    }
  }
  class X90 {
    constructor({
      abort: A,
      socket: B,
      request: Q,
      contentLength: Z,
      client: G,
      expectsPayload: Y,
      header: I
    }) {
      this.socket = B;
      this.request = Q;
      this.contentLength = Z;
      this.client = G;
      this.bytesWritten = 0;
      this.expectsPayload = Y;
      this.header = I;
      this.abort = A;
      B[Nk] = true;
    }
    write(A) {
      let {
        socket: B,
        request: Q,
        contentLength: Z,
        client: G,
        bytesWritten: Y,
        expectsPayload: I,
        header: W
      } = this;
      if (B[hC]) {
        throw B[hC];
      }
      if (B.destroyed) {
        return false;
      }
      let J = Buffer.byteLength(A);
      if (!J) {
        return true;
      }
      if (Z !== null && Y + J > Z) {
        if (G[I90]) {
          throw new eh();
        }
        process.emitWarning(new eh());
      }
      B.cork();
      if (Y === 0) {
        if (!I && Q.reset !== false) {
          B[uK] = true;
        }
        if (Z === null) {
          B.write(`${W}transfer-encoding: chunked\r
`, "latin1");
        } else {
          B.write(`${W}content-length: ${Z}\r
\r
`, "latin1");
        }
      }
      if (Z === null) {
        B.write(`\r
${J.toString(16)}\r
`, "latin1");
      }
      this.bytesWritten += J;
      let X = B.write(A);
      B.uncork();
      Q.onBodySent(A);
      if (!X) {
        if (B[LG].timeout && B[LG].timeoutType === na) {
          if (B[LG].timeout.refresh) {
            B[LG].timeout.refresh();
          }
        }
      }
      return X;
    }
    end() {
      let {
        socket: A,
        contentLength: B,
        client: Q,
        bytesWritten: Z,
        expectsPayload: G,
        header: Y,
        request: I
      } = this;
      I.onRequestSent();
      A[Nk] = false;
      if (A[hC]) {
        throw A[hC];
      }
      if (A.destroyed) {
        return;
      }
      if (Z === 0) {
        if (G) {
          A.write(`${Y}content-length: 0\r
\r
`, "latin1");
        } else {
          A.write(`${Y}\r
`, "latin1");
        }
      } else if (B === null) {
        A.write(`\r
0\r
\r
`, "latin1");
      }
      if (B !== null && Z !== B) {
        if (Q[I90]) {
          throw new eh();
        } else {
          process.emitWarning(new eh());
        }
      }
      if (A[LG].timeout && A[LG].timeoutType === na) {
        if (A[LG].timeout.refresh) {
          A[LG].timeout.refresh();
        }
      }
      Q[qk]();
    }
    destroy(A) {
      let {
        socket: B,
        client: Q,
        abort: Z
      } = this;
      B[Nk] = false;
      if (A) {
        J9(Q[nX] <= 1, "pipeline should only contain this request");
        Z(A);
      }
    }
  }
  gsA.exports = m54;
}