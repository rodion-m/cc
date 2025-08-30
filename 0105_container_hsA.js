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