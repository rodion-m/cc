class WrA extends O84 {
    constructor(A, {
      interceptors: B,
      maxHeaderSize: Q,
      headersTimeout: Z,
      socketTimeout: G,
      requestTimeout: Y,
      connectTimeout: I,
      bodyTimeout: W,
      idleTimeout: J,
      keepAlive: X,
      keepAliveTimeout: F,
      maxKeepAliveTimeout: V,
      keepAliveMaxTimeout: K,
      keepAliveTimeoutThreshold: H,
      socketPath: z,
      pipelining: D,
      tls: C,
      strictContentLength: w,
      maxCachedSessions: L,
      maxRedirections: N,
      connect: T,
      maxRequestsPerClient: M,
      localAddress: P,
      maxResponseSize: _,
      autoSelectFamily: b,
      autoSelectFamilyAttemptTimeout: j,
      maxConcurrentStreams: l,
      allowH2: u
    } = {}) {
      super();
      if (X !== undefined) {
        throw new QY("unsupported keepAlive, use pipelining=0 instead");
      }
      if (G !== undefined) {
        throw new QY("unsupported socketTimeout, use headersTimeout & bodyTimeout instead");
      }
      if (Y !== undefined) {
        throw new QY("unsupported requestTimeout, use headersTimeout & bodyTimeout instead");
      }
      if (J !== undefined) {
        throw new QY("unsupported idleTimeout, use keepAliveTimeout instead");
      }
      if (V !== undefined) {
        throw new QY("unsupported maxKeepAliveTimeout, use keepAliveMaxTimeout instead");
      }
      if (Q != null && !Number.isFinite(Q)) {
        throw new QY("invalid maxHeaderSize");
      }
      if (z != null && typeof z !== "string") {
        throw new QY("invalid socketPath");
      }
      if (I != null && (!Number.isFinite(I) || I < 0)) {
        throw new QY("invalid connectTimeout");
      }
      if (F != null && (!Number.isFinite(F) || F <= 0)) {
        throw new QY("invalid keepAliveTimeout");
      }
      if (K != null && (!Number.isFinite(K) || K <= 0)) {
        throw new QY("invalid keepAliveMaxTimeout");
      }
      if (H != null && !Number.isFinite(H)) {
        throw new QY("invalid keepAliveTimeoutThreshold");
      }
      if (Z != null && (!Number.isInteger(Z) || Z < 0)) {
        throw new QY("headersTimeout must be a positive integer or zero");
      }
      if (W != null && (!Number.isInteger(W) || W < 0)) {
        throw new QY("bodyTimeout must be a positive integer or zero");
      }
      if (T != null && typeof T !== "function" && typeof T !== "object") {
        throw new QY("connect must be a function or an object");
      }
      if (N != null && (!Number.isInteger(N) || N < 0)) {
        throw new QY("maxRedirections must be a positive number");
      }
      if (M != null && (!Number.isInteger(M) || M < 0)) {
        throw new QY("maxRequestsPerClient must be a positive number");
      }
      if (P != null && (typeof P !== "string" || YrA.isIP(P) === 0)) {
        throw new QY("localAddress must be valid string IP address");
      }
      if (_ != null && (!Number.isInteger(_) || _ < -1)) {
        throw new QY("maxResponseSize must be a positive number");
      }
      if (j != null && (!Number.isInteger(j) || j < -1)) {
        throw new QY("autoSelectFamilyAttemptTimeout must be a positive number");
      }
      if (u != null && typeof u !== "boolean") {
        throw new QY("allowH2 must be a valid boolean value");
      }
      if (l != null && (typeof l !== "number" || l < 1)) {
        throw new QY("maxConcurrentStreams must be a positive integer, greater than 0");
      }
      if (typeof T !== "function") {
        T = P84({
          ...C,
          maxCachedSessions: L,
          allowH2: u,
          socketPath: z,
          timeout: I,
          ...(b ? {
            autoSelectFamily: b,
            autoSelectFamilyAttemptTimeout: j
          } : undefined),
          ...T
        });
      }
      if (B?.Client && Array.isArray(B.Client)) {
        this[BrA] = B.Client;
        if (!QrA) {
          QrA = true;
          process.emitWarning("Client.Options#interceptor is deprecated. Use Dispatcher#compose instead.", {
            code: "UNDICI-CLIENT-INTERCEPTOR-DEPRECATED"
          });
        }
      } else {
        this[BrA] = [o84({
          maxRedirections: N
        })];
      }
      this[YL] = Ag.parseOrigin(A);
      this[Y61] = T;
      this[Kw1] = D ?? 1;
      this[v84] = Q || L84.maxHeaderSize;
      this[ArA] = F == null ? 4000 : F;
      this[b84] = K == null ? 600000 : K;
      this[f84] = H == null ? 2000 : H;
      this[x84] = this[ArA];
      this[Ok] = null;
      this[I61] = P ?? null;
      this[Bg] = 0;
      this[Tk] = 0;
      this[k84] = `host: ${this[YL].hostname}${this[YL].port ? `:${this[YL].port}` : ""}\r
`;
      this[g84] = W ?? 300000;
      this[h84] = Z ?? 300000;
      this[u84] = w == null ? true : w;
      this[m84] = N;
      this[U90] = M;
      this[Rk] = null;
      this[i84] = _ > -1 ? _ : -1;
      this[a84] = l ?? 100;
      this[ZY] = null;
      this[n$] = [];
      this[IT] = 0;
      this[a$] = 0;
      this[W61] = o => E90(this, o);
      this[n84] = o => JrA(this, o);
    }
    get pipelining() {
      return this[Kw1];
    }
    set pipelining(A) {
      this[Kw1] = A;
      this[W61](true);
    }
    get [F61]() {
      return this[n$].length - this[a$];
    }
    get [X61]() {
      return this[a$] - this[IT];
    }
    get [J61]() {
      return this[n$].length - this[IT];
    }
    get [y84]() {
      return !!this[ZY] && !this[ra] && !this[ZY].destroyed;
    }
    get [C90]() {
      return Boolean(this[ZY]?.busy(null) || this[J61] >= (IrA(this) || 1) || this[F61] > 0);
    }
    [j84](A) {
      XrA(this);
      this.once("connect", A);
    }
    [p84](A, B) {
      let Q = A.origin || this[YL].origin;
      let Z = new M84(Q, A, B);
      this[n$].push(Z);
      if (this[Bg]) ;else if (Ag.bodyLength(Z.body) == null && Ag.isIterable(Z.body)) {
        this[Bg] = 1;
        queueMicrotask(() => E90(this));
      } else {
        this[W61](true);
      }
      if (this[Bg] && this[Tk] !== 2 && this[C90]) {
        this[Tk] = 2;
      }
      return this[Tk] < 2;
    }
    async [c84]() {
      return new Promise(A => {
        if (this[J61]) {
          this[Rk] = A;
        } else {
          A(null);
        }
      });
    }
    async [l84](A) {
      return new Promise(B => {
        let Q = this[n$].splice(this[a$]);
        for (let G = 0; G < Q.length; G++) {
          let Y = Q[G];
          Ag.errorRequest(this, Y, A);
        }
        let Z = () => {
          if (this[Rk]) {
            this[Rk]();
            this[Rk] = null;
          }
          B(null);
        };
        if (this[ZY]) {
          this[ZY].destroy(A, Z);
          this[ZY] = null;
        } else {
          queueMicrotask(Z);
        }
        this[W61]();
      });
    }
  }