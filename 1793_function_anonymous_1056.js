(X$8, nsA) => {
  var gC = X1("node:assert");
  var {
    pipeline: n54
  } = X1("node:stream");
  var x6 = s4();
  var {
    RequestContentLengthMismatchError: F90,
    RequestAbortedError: msA,
    SocketError: Z61,
    InformationalError: V90
  } = E8();
  var {
    kUrl: Iw1,
    kReset: Jw1,
    kClient: aa,
    kRunning: Xw1,
    kPending: a54,
    kQueue: Lk,
    kPendingIdx: K90,
    kRunningIdx: l$,
    kError: i$,
    kSocket: TW,
    kStrictContentLength: s54,
    kOnError: H90,
    kMaxConcurrentStreams: isA,
    kHTTP2Session: p$,
    kResume: Mk,
    kSize: r54,
    kHTTPContext: o54
  } = VZ();
  var GT = Symbol("open streams");
  var dsA;
  var csA = false;
  var Ww1;
  try {
    Ww1 = X1("node:http2");
  } catch {
    Ww1 = {
      constants: {}
    };
  }
  var {
    constants: {
      HTTP2_HEADER_AUTHORITY: t54,
      HTTP2_HEADER_METHOD: e54,
      HTTP2_HEADER_PATH: A84,
      HTTP2_HEADER_SCHEME: B84,
      HTTP2_HEADER_CONTENT_LENGTH: Q84,
      HTTP2_HEADER_EXPECT: Z84,
      HTTP2_HEADER_STATUS: G84
    }
  } = Ww1;
  function Y84(A) {
    let B = [];
    for (let [Q, Z] of Object.entries(A)) {
      if (Array.isArray(Z)) {
        for (let G of Z) {
          B.push(Buffer.from(Q), Buffer.from(G));
        }
      } else {
        B.push(Buffer.from(Q), Buffer.from(Z));
      }
    }
    return B;
  }
  async function I84(A, B) {
    A[TW] = B;
    if (!csA) {
      csA = true;
      process.emitWarning("H2 support is experimental, expect them to change at any time.", {
        code: "UNDICI-H2"
      });
    }
    let Q = Ww1.connect(A[Iw1], {
      createConnection: () => B,
      peerMaxConcurrentStreams: A[isA]
    });
    Q[GT] = 0;
    Q[aa] = A;
    Q[TW] = B;
    x6.addListener(Q, "error", J84);
    x6.addListener(Q, "frameError", X84);
    x6.addListener(Q, "end", F84);
    x6.addListener(Q, "goaway", V84);
    x6.addListener(Q, "close", function () {
      let {
        [aa]: G
      } = this;
      let {
        [TW]: Y
      } = G;
      let I = this[TW][i$] || this[i$] || new Z61("closed", x6.getSocketInfo(Y));
      G[p$] = null;
      if (G.destroyed) {
        gC(G[a54] === 0);
        let W = G[Lk].splice(G[l$]);
        for (let J = 0; J < W.length; J++) {
          let X = W[J];
          x6.errorRequest(G, X, I);
        }
      }
    });
    Q.unref();
    A[p$] = Q;
    B[p$] = Q;
    x6.addListener(B, "error", function (G) {
      gC(G.code !== "ERR_TLS_CERT_ALTNAME_INVALID");
      this[i$] = G;
      this[aa][H90](G);
    });
    x6.addListener(B, "end", function () {
      x6.destroy(this, new Z61("other side closed", x6.getSocketInfo(this)));
    });
    x6.addListener(B, "close", function () {
      let G = this[i$] || new Z61("closed", x6.getSocketInfo(this));
      A[TW] = null;
      if (this[p$] != null) {
        this[p$].destroy(G);
      }
      A[K90] = A[l$];
      gC(A[Xw1] === 0);
      A.emit("disconnect", A[Iw1], [A], G);
      A[Mk]();
    });
    let Z = false;
    B.on("close", () => {
      Z = true;
    });
    return {
      version: "h2",
      defaultPipelining: Infinity,
      write(...G) {
        return H84(A, ...G);
      },
      resume() {
        W84(A);
      },
      destroy(G, Y) {
        if (Z) {
          queueMicrotask(Y);
        } else {
          B.destroy(G).on("close", Y);
        }
      },
      get destroyed() {
        return B.destroyed;
      },
      busy() {
        return false;
      }
    };
  }
  function W84(A) {
    let B = A[TW];
    if (B?.destroyed === false) {
      if (A[r54] === 0 && A[isA] === 0) {
        B.unref();
        A[p$].unref();
      } else {
        B.ref();
        A[p$].ref();
      }
    }
  }
  function J84(A) {
    gC(A.code !== "ERR_TLS_CERT_ALTNAME_INVALID");
    this[TW][i$] = A;
    this[aa][H90](A);
  }
  function X84(A, B, Q) {
    if (Q === 0) {
      let Z = new V90(`HTTP/2: "frameError" received - type ${A}, code ${B}`);
      this[TW][i$] = Z;
      this[aa][H90](Z);
    }
  }
  function F84() {
    let A = new Z61("other side closed", x6.getSocketInfo(this[TW]));
    this.destroy(A);
    x6.destroy(this[TW], A);
  }
  function V84(A) {
    let B = this[i$] || new Z61(`HTTP/2: "GOAWAY" frame received with code ${A}`, x6.getSocketInfo(this));
    let Q = this[aa];
    Q[TW] = null;
    Q[o54] = null;
    if (this[p$] != null) {
      this[p$].destroy(B);
      this[p$] = null;
    }
    x6.destroy(this[TW], B);
    if (Q[l$] < Q[Lk].length) {
      let Z = Q[Lk][Q[l$]];
      Q[Lk][Q[l$]++] = null;
      x6.errorRequest(Q, Z, B);
      Q[K90] = Q[l$];
    }
    gC(Q[Xw1] === 0);
    Q.emit("disconnect", Q[Iw1], [Q], B);
    Q[Mk]();
  }
  function K84(A) {
    return A !== "GET" && A !== "HEAD" && A !== "OPTIONS" && A !== "TRACE" && A !== "CONNECT";
  }
  function H84(A, B) {
    let Q = A[p$];
    let {
      method: Z,
      path: G,
      host: Y,
      upgrade: I,
      expectContinue: W,
      signal: J,
      headers: X
    } = B;
    let {
      body: F
    } = B;
    if (I) {
      x6.errorRequest(A, B, new Error("Upgrade not supported for H2"));
      return false;
    }
    let V = {};
    for (let T = 0; T < X.length; T += 2) {
      let M = X[T + 0];
      let P = X[T + 1];
      if (Array.isArray(P)) {
        for (let _ = 0; _ < P.length; _++) {
          if (V[M]) {
            V[M] += `,${P[_]}`;
          } else {
            V[M] = P[_];
          }
        }
      } else {
        V[M] = P;
      }
    }
    let K;
    let {
      hostname: H,
      port: z
    } = A[Iw1];
    V[t54] = Y || `${H}${z ? `:${z}` : ""}`;
    V[e54] = Z;
    let D = T => {
      if (B.aborted || B.completed) {
        return;
      }
      T = T || new msA();
      x6.errorRequest(A, B, T);
      if (K != null) {
        x6.destroy(K, T);
      }
      x6.destroy(F, T);
      A[Lk][A[l$]++] = null;
      A[Mk]();
    };
    try {
      B.onConnect(D);
    } catch (T) {
      x6.errorRequest(A, B, T);
    }
    if (B.aborted) {
      return false;
    }
    if (Z === "CONNECT") {
      Q.ref();
      K = Q.request(V, {
        endStream: false,
        signal: J
      });
      if (K.id && !K.pending) {
        B.onUpgrade(null, null, K);
        ++Q[GT];
        A[Lk][A[l$]++] = null;
      } else {
        K.once("ready", () => {
          B.onUpgrade(null, null, K);
          ++Q[GT];
          A[Lk][A[l$]++] = null;
        });
      }
      K.once("close", () => {
        Q[GT] -= 1;
        if (Q[GT] === 0) {
          Q.unref();
        }
      });
      return true;
    }
    V[A84] = G;
    V[B84] = "https";
    let C = Z === "PUT" || Z === "POST" || Z === "PATCH";
    if (F && typeof F.read === "function") {
      F.read(0);
    }
    let w = x6.bodyLength(F);
    if (x6.isFormDataLike(F)) {
      dsA ??= la().extractBody;
      let [T, M] = dsA(F);
      V["content-type"] = M;
      F = T.stream;
      w = T.length;
    }
    if (w == null) {
      w = B.contentLength;
    }
    if (w === 0 || !C) {
      w = null;
    }
    if (K84(Z) && w > 0 && B.contentLength != null && B.contentLength !== w) {
      if (A[s54]) {
        x6.errorRequest(A, B, new F90());
        return false;
      }
      process.emitWarning(new F90());
    }
    if (w != null) {
      gC(F, "no body must not have content length");
      V[Q84] = `${w}`;
    }
    Q.ref();
    let L = Z === "GET" || Z === "HEAD" || F === null;
    if (W) {
      V[Z84] = "100-continue";
      K = Q.request(V, {
        endStream: L,
        signal: J
      });
      K.once("continue", N);
    } else {
      K = Q.request(V, {
        endStream: L,
        signal: J
      });
      N();
    }
    ++Q[GT];
    K.once("response", T => {
      let {
        [G84]: M,
        ...P
      } = T;
      B.onResponseStarted();
      if (B.aborted) {
        let _ = new msA();
        x6.errorRequest(A, B, _);
        x6.destroy(K, _);
        return;
      }
      if (B.onHeaders(Number(M), Y84(P), K.resume.bind(K), "") === false) {
        K.pause();
      }
      K.on("data", _ => {
        if (B.onData(_) === false) {
          K.pause();
        }
      });
    });
    K.once("end", () => {
      if (K.state?.state == null || K.state.state < 6) {
        B.onComplete([]);
      }
      if (Q[GT] === 0) {
        Q.unref();
      }
      D(new V90("HTTP/2: stream half-closed (remote)"));
      A[Lk][A[l$]++] = null;
      A[K90] = A[l$];
      A[Mk]();
    });
    K.once("close", () => {
      Q[GT] -= 1;
      if (Q[GT] === 0) {
        Q.unref();
      }
    });
    K.once("error", function (T) {
      D(T);
    });
    K.once("frameError", (T, M) => {
      D(new V90(`HTTP/2: "frameError" received - type ${T}, code ${M}`));
    });
    return true;
    function N() {
      if (!F || w === 0) {
        lsA(D, K, null, A, B, A[TW], w, C);
      } else if (x6.isBuffer(F)) {
        lsA(D, K, F, A, B, A[TW], w, C);
      } else if (x6.isBlobLike(F)) {
        if (typeof F.stream === "function") {
          psA(D, K, F.stream(), A, B, A[TW], w, C);
        } else {
          D84(D, K, F, A, B, A[TW], w, C);
        }
      } else if (x6.isStream(F)) {
        z84(D, A[TW], C, K, F, A, B, w);
      } else if (x6.isIterable(F)) {
        psA(D, K, F, A, B, A[TW], w, C);
      } else {
        gC(false);
      }
    }
  }
  function lsA(A, B, Q, Z, G, Y, I, W) {
    try {
      if (Q != null && x6.isBuffer(Q)) {
        gC(I === Q.byteLength, "buffer body must have content length");
        B.cork();
        B.write(Q);
        B.uncork();
        B.end();
        G.onBodySent(Q);
      }
      if (!W) {
        Y[Jw1] = true;
      }
      G.onRequestSent();
      Z[Mk]();
    } catch (J) {
      A(J);
    }
  }
  function z84(A, B, Q, Z, G, Y, I, W) {
    gC(W !== 0 || Y[Xw1] === 0, "stream body cannot be pipelined");
    let J = n54(G, Z, F => {
      if (F) {
        x6.destroy(J, F);
        A(F);
      } else {
        x6.removeAllListeners(J);
        I.onRequestSent();
        if (!Q) {
          B[Jw1] = true;
        }
        Y[Mk]();
      }
    });
    x6.addListener(J, "data", X);
    function X(F) {
      I.onBodySent(F);
    }
  }
  async function D84(A, B, Q, Z, G, Y, I, W) {
    gC(I === Q.size, "blob body must have content length");
    try {
      if (I != null && I !== Q.size) {
        throw new F90();
      }
      let J = Buffer.from(await Q.arrayBuffer());
      B.cork();
      B.write(J);
      B.uncork();
      B.end();
      G.onBodySent(J);
      G.onRequestSent();
      if (!W) {
        Y[Jw1] = true;
      }
      Z[Mk]();
    } catch (J) {
      A(J);
    }
  }
  async function psA(A, B, Q, Z, G, Y, I, W) {
    gC(I !== 0 || Z[Xw1] === 0, "iterator body cannot be pipelined");
    let J = null;
    function X() {
      if (J) {
        let V = J;
        J = null;
        V();
      }
    }
    let F = () => new Promise((V, K) => {
      gC(J === null);
      if (Y[i$]) {
        K(Y[i$]);
      } else {
        J = V;
      }
    });
    B.on("close", X).on("drain", X);
    try {
      for await (let V of Q) {
        if (Y[i$]) {
          throw Y[i$];
        }
        let K = B.write(V);
        G.onBodySent(V);
        if (!K) {
          await F();
        }
      }
      B.end();
      G.onRequestSent();
      if (!W) {
        Y[Jw1] = true;
      }
      Z[Mk]();
    } catch (V) {
      A(V);
    } finally {
      B.off("close", X).off("drain", X);
    }
  }
  nsA.exports = I84;
}