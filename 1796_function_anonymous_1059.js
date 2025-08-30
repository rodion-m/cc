(K$8, FrA) => {
  var YT = X1("node:assert");
  var YrA = X1("node:net");
  var L84 = X1("node:http");
  var Ag = s4();
  var {
    channels: sa
  } = ya();
  var M84 = pnA();
  var O84 = va();
  var {
    InvalidArgumentError: QY,
    InformationalError: R84,
    ClientDestroyedError: T84
  } = E8();
  var P84 = i41();
  var {
    kUrl: YL,
    kServerName: Ok,
    kClient: S84,
    kBusy: C90,
    kConnect: j84,
    kResuming: Bg,
    kRunning: X61,
    kPending: F61,
    kSize: J61,
    kQueue: n$,
    kConnected: y84,
    kConnecting: ra,
    kNeedDrain: Tk,
    kKeepAliveDefaultTimeout: ArA,
    kHostHeader: k84,
    kPendingIdx: a$,
    kRunningIdx: IT,
    kError: _84,
    kPipelining: Kw1,
    kKeepAliveTimeoutValue: x84,
    kMaxHeadersSize: v84,
    kKeepAliveMaxTimeout: b84,
    kKeepAliveTimeoutThreshold: f84,
    kHeadersTimeout: h84,
    kBodyTimeout: g84,
    kStrictContentLength: u84,
    kConnector: Y61,
    kMaxRedirections: m84,
    kMaxRequests: U90,
    kCounter: d84,
    kClose: c84,
    kDestroy: l84,
    kDispatch: p84,
    kInterceptors: BrA,
    kLocalAddress: I61,
    kMaxResponseSize: i84,
    kOnError: n84,
    kHTTPContext: ZY,
    kMaxConcurrentStreams: a84,
    kResume: W61
  } = VZ();
  var s84 = usA();
  var r84 = asA();
  var QrA = false;
  var Rk = Symbol("kClosedResolve");
  var ZrA = () => {};
  function IrA(A) {
    return A[Kw1] ?? A[ZY]?.defaultPipelining ?? 1;
  }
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
  var o84 = Vw1();
  function JrA(A, B) {
    if (A[X61] === 0 && B.code !== "UND_ERR_INFO" && B.code !== "UND_ERR_SOCKET") {
      YT(A[a$] === A[IT]);
      let Q = A[n$].splice(A[IT]);
      for (let Z = 0; Z < Q.length; Z++) {
        let G = Q[Z];
        Ag.errorRequest(A, G, B);
      }
      YT(A[J61] === 0);
    }
  }
  async function XrA(A) {
    YT(!A[ra]);
    YT(!A[ZY]);
    let {
      host: B,
      hostname: Q,
      protocol: Z,
      port: G
    } = A[YL];
    if (Q[0] === "[") {
      let Y = Q.indexOf("]");
      YT(Y !== -1);
      let I = Q.substring(1, Y);
      YT(YrA.isIP(I));
      Q = I;
    }
    A[ra] = true;
    if (sa.beforeConnect.hasSubscribers) {
      sa.beforeConnect.publish({
        connectParams: {
          host: B,
          hostname: Q,
          protocol: Z,
          port: G,
          version: A[ZY]?.version,
          servername: A[Ok],
          localAddress: A[I61]
        },
        connector: A[Y61]
      });
    }
    try {
      let Y = await new Promise((I, W) => {
        A[Y61]({
          host: B,
          hostname: Q,
          protocol: Z,
          port: G,
          servername: A[Ok],
          localAddress: A[I61]
        }, (J, X) => {
          if (J) {
            W(J);
          } else {
            I(X);
          }
        });
      });
      if (A.destroyed) {
        Ag.destroy(Y.on("error", ZrA), new T84());
        return;
      }
      YT(Y);
      try {
        A[ZY] = Y.alpnProtocol === "h2" ? await r84(A, Y) : await s84(A, Y);
      } catch (I) {
        Y.destroy().on("error", ZrA);
        throw I;
      }
      A[ra] = false;
      Y[d84] = 0;
      Y[U90] = A[U90];
      Y[S84] = A;
      Y[_84] = null;
      if (sa.connected.hasSubscribers) {
        sa.connected.publish({
          connectParams: {
            host: B,
            hostname: Q,
            protocol: Z,
            port: G,
            version: A[ZY]?.version,
            servername: A[Ok],
            localAddress: A[I61]
          },
          connector: A[Y61],
          socket: Y
        });
      }
      A.emit("connect", A[YL], [A]);
    } catch (Y) {
      if (A.destroyed) {
        return;
      }
      A[ra] = false;
      if (sa.connectError.hasSubscribers) {
        sa.connectError.publish({
          connectParams: {
            host: B,
            hostname: Q,
            protocol: Z,
            port: G,
            version: A[ZY]?.version,
            servername: A[Ok],
            localAddress: A[I61]
          },
          connector: A[Y61],
          error: Y
        });
      }
      if (Y.code === "ERR_TLS_CERT_ALTNAME_INVALID") {
        YT(A[X61] === 0);
        while (A[F61] > 0 && A[n$][A[a$]].servername === A[Ok]) {
          let I = A[n$][A[a$]++];
          Ag.errorRequest(A, I, Y);
        }
      } else {
        JrA(A, Y);
      }
      A.emit("connectionError", A[YL], [A], Y);
    }
    A[W61]();
  }
  function GrA(A) {
    A[Tk] = 0;
    A.emit("drain", A[YL], [A]);
  }
  function E90(A, B) {
    if (A[Bg] === 2) {
      return;
    }
    A[Bg] = 2;
    t84(A, B);
    A[Bg] = 0;
    if (A[IT] > 256) {
      A[n$].splice(0, A[IT]);
      A[a$] -= A[IT];
      A[IT] = 0;
    }
  }
  function t84(A, B) {
    while (true) {
      if (A.destroyed) {
        YT(A[F61] === 0);
        return;
      }
      if (A[Rk] && !A[J61]) {
        A[Rk]();
        A[Rk] = null;
        return;
      }
      if (A[ZY]) {
        A[ZY].resume();
      }
      if (A[C90]) {
        A[Tk] = 2;
      } else if (A[Tk] === 2) {
        if (B) {
          A[Tk] = 1;
          queueMicrotask(() => GrA(A));
        } else {
          GrA(A);
        }
        continue;
      }
      if (A[F61] === 0) {
        return;
      }
      if (A[X61] >= (IrA(A) || 1)) {
        return;
      }
      let Q = A[n$][A[a$]];
      if (A[YL].protocol === "https:" && A[Ok] !== Q.servername) {
        if (A[X61] > 0) {
          return;
        }
        A[Ok] = Q.servername;
        A[ZY]?.destroy(new R84("servername changed"), () => {
          A[ZY] = null;
          E90(A);
        });
      }
      if (A[ra]) {
        return;
      }
      if (!A[ZY]) {
        XrA(A);
        return;
      }
      if (A[ZY].destroyed) {
        return;
      }
      if (A[ZY].busy(Q)) {
        return;
      }
      if (!Q.aborted && A[ZY].write(Q)) {
        A[a$]++;
      } else {
        A[n$].splice(A[a$], 1);
      }
    }
  }
  FrA.exports = WrA;
}