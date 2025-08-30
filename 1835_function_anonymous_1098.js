(s$8, G12) => {
  var {
    makeNetworkError: d8,
    makeAppropriateNetworkError: cw1,
    filterResponse: C40,
    makeResponse: lw1,
    fromInnerResponse: ZY4
  } = T61();
  var {
    HeadersList: leA
  } = Xg();
  var {
    Request: GY4,
    cloneRequest: YY4
  } = Xs();
  var yk = X1("node:zlib");
  var {
    bytesMatch: IY4,
    makePolicyContainer: WY4,
    clonePolicyContainer: JY4,
    requestBadPort: XY4,
    TAOCheck: FY4,
    appendRequestOriginHeader: VY4,
    responseLocationURL: KY4,
    requestCurrentURL: JL,
    setRequestReferrerPolicyOnRedirect: HY4,
    tryUpgradeRequestToAPotentiallyTrustworthyURL: zY4,
    createOpaqueTimingInfo: q40,
    appendFetchMetadata: DY4,
    corsCheck: CY4,
    crossOriginResourcePolicyCheck: UY4,
    determineRequestsReferrer: EY4,
    coarsenedSharedCurrentTime: P61,
    createDeferredPromise: $Y4,
    isBlobLike: wY4,
    sameOrigin: w40,
    isCancelled: Fg,
    isAborted: peA,
    isErrorLike: qY4,
    fullyReadBody: NY4,
    readableStreamClose: LY4,
    isomorphicEncode: pw1,
    urlIsLocal: MY4,
    urlIsHttpHttpsScheme: N40,
    urlHasHttpsScheme: OY4,
    clampAndCoarsenConnectionTimingInfo: RY4,
    simpleRangeHeaderValue: TY4,
    buildContentRange: PY4,
    createInflate: SY4,
    extractMimeType: jY4
  } = $z();
  var {
    kState: seA,
    kDispatcher: yY4
  } = wk();
  var Vg = X1("node:assert");
  var {
    safelyExtractBody: L40,
    extractBody: ieA
  } = la();
  var {
    redirectStatusSet: reA,
    nullBodyStatus: oeA,
    safeMethodsSet: kY4,
    requestBodyHeader: _Y4,
    subresourceSet: xY4
  } = n41();
  var vY4 = X1("node:events");
  var {
    Readable: bY4,
    pipeline: fY4,
    finished: hY4
  } = X1("node:stream");
  var {
    addAbortListener: gY4,
    isErrored: uY4,
    isReadable: iw1,
    bufferToLowerCasedHeaderName: neA
  } = s4();
  var {
    dataURLProcessor: mY4,
    serializeAMimeType: dY4,
    minimizeSupportedMimeType: cY4
  } = gK();
  var {
    getGlobalDispatcher: lY4
  } = Sw1();
  var {
    webidl: pY4
  } = gJ();
  var {
    STATUS_CODES: iY4
  } = X1("node:http");
  var nY4 = ["GET", "HEAD"];
  var aY4 = typeof __UNDICI_IS_NODE__ !== "undefined" || typeof esbuildDetection !== "undefined" ? "node" : "undici";
  var U40;
  class M40 extends vY4 {
    constructor(A) {
      super();
      this.dispatcher = A;
      this.connection = null;
      this.dump = false;
      this.state = "ongoing";
    }
    terminate(A) {
      if (this.state !== "ongoing") {
        return;
      }
      this.state = "terminated";
      this.connection?.destroy(A);
      this.emit("terminated", A);
    }
    abort(A) {
      if (this.state !== "ongoing") {
        return;
      }
      this.state = "aborted";
      if (!A) {
        A = new DOMException("The operation was aborted.", "AbortError");
      }
      this.serializedAbortReason = A;
      this.connection?.destroy(A);
      this.emit("terminated", A);
    }
  }
  function sY4(A) {
    teA(A, "fetch");
  }
  function rY4(A, B = undefined) {
    pY4.argumentLengthCheck(arguments, 1, "globalThis.fetch");
    let Q = $Y4();
    let Z;
    try {
      Z = new GY4(A, B);
    } catch (F) {
      Q.reject(F);
      return Q.promise;
    }
    let G = Z[seA];
    if (Z.signal.aborted) {
      E40(Q, G, null, Z.signal.reason);
      return Q.promise;
    }
    if (G.client.globalObject?.constructor?.name === "ServiceWorkerGlobalScope") {
      G.serviceWorkers = "none";
    }
    let I = null;
    let W = false;
    let J = null;
    gY4(Z.signal, () => {
      W = true;
      Vg(J != null);
      J.abort(Z.signal.reason);
      let F = I?.deref();
      E40(Q, G, F, Z.signal.reason);
    });
    J = A12({
      request: G,
      processResponseEndOfBody: sY4,
      processResponse: F => {
        if (W) {
          return;
        }
        if (F.aborted) {
          E40(Q, G, I, J.serializedAbortReason);
          return;
        }
        if (F.type === "error") {
          Q.reject(new TypeError("fetch failed", {
            cause: F.error
          }));
          return;
        }
        I = new WeakRef(ZY4(F, "immutable"));
        Q.resolve(I.deref());
        Q = null;
      },
      dispatcher: Z[yY4]
    });
    return Q.promise;
  }
  function teA(A, B = "other") {
    if (A.type === "error" && A.aborted) {
      return;
    }
    if (!A.urlList?.length) {
      return;
    }
    let Q = A.urlList[0];
    let Z = A.timingInfo;
    let G = A.cacheState;
    if (!N40(Q)) {
      return;
    }
    if (Z === null) {
      return;
    }
    if (!A.timingAllowPassed) {
      Z = q40({
        startTime: Z.startTime
      });
      G = "";
    }
    Z.endTime = P61();
    A.timingInfo = Z;
    eeA(Z, Q.href, B, globalThis, G);
  }
  var eeA = performance.markResourceTiming;
  function E40(A, B, Q, Z) {
    if (A) {
      A.reject(Z);
    }
    if (B.body != null && iw1(B.body?.stream)) {
      B.body.stream.cancel(Z).catch(Y => {
        if (Y.code === "ERR_INVALID_STATE") {
          return;
        }
        throw Y;
      });
    }
    if (Q == null) {
      return;
    }
    let G = Q[seA];
    if (G.body != null && iw1(G.body?.stream)) {
      G.body.stream.cancel(Z).catch(Y => {
        if (Y.code === "ERR_INVALID_STATE") {
          return;
        }
        throw Y;
      });
    }
  }
  function A12({
    request: A,
    processRequestBodyChunkLength: B,
    processRequestEndOfBody: Q,
    processResponse: Z,
    processResponseEndOfBody: G,
    processResponseConsumeBody: Y,
    useParallelQueue: I = false,
    dispatcher: W = lY4()
  }) {
    Vg(W);
    let J = null;
    let X = false;
    if (A.client != null) {
      J = A.client.globalObject;
      X = A.client.crossOriginIsolatedCapability;
    }
    let F = P61(X);
    let V = q40({
      startTime: F
    });
    let K = {
      controller: new M40(W),
      request: A,
      timingInfo: V,
      processRequestBodyChunkLength: B,
      processRequestEndOfBody: Q,
      processResponse: Z,
      processResponseConsumeBody: Y,
      processResponseEndOfBody: G,
      taskDestination: J,
      crossOriginIsolatedCapability: X
    };
    Vg(!A.body || A.body.stream);
    if (A.window === "client") {
      A.window = A.client?.globalObject?.constructor?.name === "Window" ? A.client : "no-window";
    }
    if (A.origin === "client") {
      A.origin = A.client.origin;
    }
    if (A.policyContainer === "client") {
      if (A.client != null) {
        A.policyContainer = JY4(A.client.policyContainer);
      } else {
        A.policyContainer = WY4();
      }
    }
    if (!A.headersList.contains("accept", true)) {
      A.headersList.append("accept", "*/*", true);
    }
    if (!A.headersList.contains("accept-language", true)) {
      A.headersList.append("accept-language", "*", true);
    }
    if (A.priority === null) ;
    if (xY4.has(A.destination)) ;
    B12(K).catch(H => {
      K.controller.terminate(H);
    });
    return K.controller;
  }
  async function B12(A, B = false) {
    let Q = A.request;
    let Z = null;
    if (Q.localURLsOnly && !MY4(JL(Q))) {
      Z = d8("local URLs only");
    }
    zY4(Q);
    if (XY4(Q) === "blocked") {
      Z = d8("bad port");
    }
    if (Q.referrerPolicy === "") {
      Q.referrerPolicy = Q.policyContainer.referrerPolicy;
    }
    if (Q.referrer !== "no-referrer") {
      Q.referrer = EY4(Q);
    }
    if (Z === null) {
      Z = await (async () => {
        let Y = JL(Q);
        if (w40(Y, Q.url) && Q.responseTainting === "basic" || Y.protocol === "data:" || Q.mode === "navigate" || Q.mode === "websocket") {
          Q.responseTainting = "basic";
          return await aeA(A);
        }
        if (Q.mode === "same-origin") {
          return d8("request mode cannot be \"same-origin\"");
        }
        if (Q.mode === "no-cors") {
          if (Q.redirect !== "follow") {
            return d8("redirect mode cannot be \"follow\" for \"no-cors\" request");
          }
          Q.responseTainting = "opaque";
          return await aeA(A);
        }
        if (!N40(JL(Q))) {
          return d8("URL scheme must be a HTTP(S) scheme");
        }
        Q.responseTainting = "cors";
        return await Q12(A);
      })();
    }
    if (B) {
      return Z;
    }
    if (Z.status !== 0 && !Z.internalResponse) {
      if (Q.responseTainting === "cors") ;
      if (Q.responseTainting === "basic") {
        Z = C40(Z, "basic");
      } else if (Q.responseTainting === "cors") {
        Z = C40(Z, "cors");
      } else if (Q.responseTainting === "opaque") {
        Z = C40(Z, "opaque");
      } else {
        Vg(false);
      }
    }
    let G = Z.status === 0 ? Z : Z.internalResponse;
    if (G.urlList.length === 0) {
      G.urlList.push(...Q.urlList);
    }
    if (!Q.timingAllowFailed) {
      Z.timingAllowPassed = true;
    }
    if (Z.type === "opaque" && G.status === 206 && G.rangeRequested && !Q.headers.contains("range", true)) {
      Z = G = d8();
    }
    if (Z.status !== 0 && (Q.method === "HEAD" || Q.method === "CONNECT" || oeA.includes(G.status))) {
      G.body = null;
      A.controller.dump = true;
    }
    if (Q.integrity) {
      let Y = W => $40(A, d8(W));
      if (Q.responseTainting === "opaque" || Z.body == null) {
        Y(Z.error);
        return;
      }
      let I = W => {
        if (!IY4(W, Q.integrity)) {
          Y("integrity mismatch");
          return;
        }
        Z.body = L40(W)[0];
        $40(A, Z);
      };
      await NY4(Z.body, I, Y);
    } else {
      $40(A, Z);
    }
  }
  function aeA(A) {
    if (Fg(A) && A.request.redirectCount === 0) {
      return Promise.resolve(cw1(A));
    }
    let {
      request: B
    } = A;
    let {
      protocol: Q
    } = JL(B);
    switch (Q) {
      case "about:":
        return Promise.resolve(d8("about scheme is not supported"));
      case "blob:":
        {
          if (!U40) {
            U40 = X1("node:buffer").resolveObjectURL;
          }
          let Z = JL(B);
          if (Z.search.length !== 0) {
            return Promise.resolve(d8("NetworkError when attempting to fetch resource."));
          }
          let G = U40(Z.toString());
          if (B.method !== "GET" || !wY4(G)) {
            return Promise.resolve(d8("invalid method"));
          }
          let Y = lw1();
          let I = G.size;
          let W = pw1(`${I}`);
          let J = G.type;
          if (!B.headersList.contains("range", true)) {
            let X = ieA(G);
            Y.statusText = "OK";
            Y.body = X[0];
            Y.headersList.set("content-length", W, true);
            Y.headersList.set("content-type", J, true);
          } else {
            Y.rangeRequested = true;
            let X = B.headersList.get("range", true);
            let F = TY4(X, true);
            if (F === "failure") {
              return Promise.resolve(d8("failed to fetch the data URL"));
            }
            let {
              rangeStartValue: V,
              rangeEndValue: K
            } = F;
            if (V === null) {
              V = I - K;
              K = V + K - 1;
            } else {
              if (V >= I) {
                return Promise.resolve(d8("Range start is greater than the blob's size."));
              }
              if (K === null || K >= I) {
                K = I - 1;
              }
            }
            let H = G.slice(V, K, J);
            let z = ieA(H);
            Y.body = z[0];
            let D = pw1(`${H.size}`);
            let C = PY4(V, K, I);
            Y.status = 206;
            Y.statusText = "Partial Content";
            Y.headersList.set("content-length", D, true);
            Y.headersList.set("content-type", J, true);
            Y.headersList.set("content-range", C, true);
          }
          return Promise.resolve(Y);
        }
      case "data:":
        {
          let Z = JL(B);
          let G = mY4(Z);
          if (G === "failure") {
            return Promise.resolve(d8("failed to fetch the data URL"));
          }
          let Y = dY4(G.mimeType);
          return Promise.resolve(lw1({
            statusText: "OK",
            headersList: [["content-type", {
              name: "Content-Type",
              value: Y
            }]],
            body: L40(G.body)[0]
          }));
        }
      case "file:":
        return Promise.resolve(d8("not implemented... yet..."));
      case "http:":
      case "https:":
        return Q12(A).catch(Z => d8(Z));
      default:
        return Promise.resolve(d8("unknown scheme"));
    }
  }
  function oY4(A, B) {
    A.request.done = true;
    if (A.processResponseDone != null) {
      queueMicrotask(() => A.processResponseDone(B));
    }
  }
  function $40(A, B) {
    let Q = A.timingInfo;
    let Z = () => {
      let Y = Date.now();
      if (A.request.destination === "document") {
        A.controller.fullTimingInfo = Q;
      }
      A.controller.reportTimingSteps = () => {
        if (A.request.url.protocol !== "https:") {
          return;
        }
        Q.endTime = Y;
        let {
          cacheState: W,
          bodyInfo: J
        } = B;
        if (!B.timingAllowPassed) {
          Q = q40(Q);
          W = "";
        }
        let X = 0;
        if (A.request.mode !== "navigator" || !B.hasCrossOriginRedirects) {
          X = B.status;
          let F = jY4(B.headersList);
          if (F !== "failure") {
            J.contentType = cY4(F);
          }
        }
        if (A.request.initiatorType != null) {
          eeA(Q, A.request.url.href, A.request.initiatorType, globalThis, W, J, X);
        }
      };
      let I = () => {
        A.request.done = true;
        if (A.processResponseEndOfBody != null) {
          queueMicrotask(() => A.processResponseEndOfBody(B));
        }
        if (A.request.initiatorType != null) {
          A.controller.reportTimingSteps();
        }
      };
      queueMicrotask(() => I());
    };
    if (A.processResponse != null) {
      queueMicrotask(() => {
        A.processResponse(B);
        A.processResponse = null;
      });
    }
    let G = B.type === "error" ? B : B.internalResponse ?? B;
    if (G.body == null) {
      Z();
    } else {
      hY4(G.body.stream, () => {
        Z();
      });
    }
  }
  async function Q12(A) {
    let B = A.request;
    let Q = null;
    let Z = null;
    let G = A.timingInfo;
    if (B.serviceWorkers === "all") ;
    if (Q === null) {
      if (B.redirect === "follow") {
        B.serviceWorkers = "none";
      }
      Z = Q = await Z12(A);
      if (B.responseTainting === "cors" && CY4(B, Q) === "failure") {
        return d8("cors failure");
      }
      if (FY4(B, Q) === "failure") {
        B.timingAllowFailed = true;
      }
    }
    if ((B.responseTainting === "opaque" || Q.type === "opaque") && UY4(B.origin, B.client, B.destination, Z) === "blocked") {
      return d8("blocked");
    }
    if (reA.has(Z.status)) {
      if (B.redirect !== "manual") {
        A.controller.connection.destroy(undefined, false);
      }
      if (B.redirect === "error") {
        Q = d8("unexpected redirect");
      } else if (B.redirect === "manual") {
        Q = Z;
      } else if (B.redirect === "follow") {
        Q = await tY4(A, Q);
      } else {
        Vg(false);
      }
    }
    Q.timingInfo = G;
    return Q;
  }
  function tY4(A, B) {
    let Q = A.request;
    let Z = B.internalResponse ? B.internalResponse : B;
    let G;
    try {
      G = KY4(Z, JL(Q).hash);
      if (G == null) {
        return B;
      }
    } catch (I) {
      return Promise.resolve(d8(I));
    }
    if (!N40(G)) {
      return Promise.resolve(d8("URL scheme must be a HTTP(S) scheme"));
    }
    if (Q.redirectCount === 20) {
      return Promise.resolve(d8("redirect count exceeded"));
    }
    Q.redirectCount += 1;
    if (Q.mode === "cors" && (G.username || G.password) && !w40(Q, G)) {
      return Promise.resolve(d8("cross origin not allowed for request mode \"cors\""));
    }
    if (Q.responseTainting === "cors" && (G.username || G.password)) {
      return Promise.resolve(d8("URL cannot contain credentials for request mode \"cors\""));
    }
    if (Z.status !== 303 && Q.body != null && Q.body.source == null) {
      return Promise.resolve(d8());
    }
    if ([301, 302].includes(Z.status) && Q.method === "POST" || Z.status === 303 && !nY4.includes(Q.method)) {
      Q.method = "GET";
      Q.body = null;
      for (let I of _Y4) {
        Q.headersList.delete(I);
      }
    }
    if (!w40(JL(Q), G)) {
      Q.headersList.delete("authorization", true);
      Q.headersList.delete("proxy-authorization", true);
      Q.headersList.delete("cookie", true);
      Q.headersList.delete("host", true);
    }
    if (Q.body != null) {
      Vg(Q.body.source != null);
      Q.body = L40(Q.body.source)[0];
    }
    let Y = A.timingInfo;
    Y.redirectEndTime = Y.postRedirectStartTime = P61(A.crossOriginIsolatedCapability);
    if (Y.redirectStartTime === 0) {
      Y.redirectStartTime = Y.startTime;
    }
    Q.urlList.push(G);
    HY4(Q, Z);
    return B12(A, true);
  }
  async function Z12(A, B = false, Q = false) {
    let Z = A.request;
    let G = null;
    let Y = null;
    let I = null;
    let W = null;
    let J = false;
    if (Z.window === "no-window" && Z.redirect === "error") {
      G = A;
      Y = Z;
    } else {
      Y = YY4(Z);
      G = {
        ...A
      };
      G.request = Y;
    }
    let X = Z.credentials === "include" || Z.credentials === "same-origin" && Z.responseTainting === "basic";
    let F = Y.body ? Y.body.length : null;
    let V = null;
    if (Y.body == null && ["POST", "PUT"].includes(Y.method)) {
      V = "0";
    }
    if (F != null) {
      V = pw1(`${F}`);
    }
    if (V != null) {
      Y.headersList.append("content-length", V, true);
    }
    if (F != null && Y.keepalive) ;
    if (Y.referrer instanceof URL) {
      Y.headersList.append("referer", pw1(Y.referrer.href), true);
    }
    VY4(Y);
    DY4(Y);
    if (!Y.headersList.contains("user-agent", true)) {
      Y.headersList.append("user-agent", aY4);
    }
    if (Y.cache === "default" && (Y.headersList.contains("if-modified-since", true) || Y.headersList.contains("if-none-match", true) || Y.headersList.contains("if-unmodified-since", true) || Y.headersList.contains("if-match", true) || Y.headersList.contains("if-range", true))) {
      Y.cache = "no-store";
    }
    if (Y.cache === "no-cache" && !Y.preventNoCacheCacheControlHeaderModification && !Y.headersList.contains("cache-control", true)) {
      Y.headersList.append("cache-control", "max-age=0", true);
    }
    if (Y.cache === "no-store" || Y.cache === "reload") {
      if (!Y.headersList.contains("pragma", true)) {
        Y.headersList.append("pragma", "no-cache", true);
      }
      if (!Y.headersList.contains("cache-control", true)) {
        Y.headersList.append("cache-control", "no-cache", true);
      }
    }
    if (Y.headersList.contains("range", true)) {
      Y.headersList.append("accept-encoding", "identity", true);
    }
    if (!Y.headersList.contains("accept-encoding", true)) {
      if (OY4(JL(Y))) {
        Y.headersList.append("accept-encoding", "br, gzip, deflate", true);
      } else {
        Y.headersList.append("accept-encoding", "gzip, deflate", true);
      }
    }
    Y.headersList.delete("host", true);
    if (W == null) {
      Y.cache = "no-store";
    }
    if (Y.cache !== "no-store" && Y.cache !== "reload") ;
    if (I == null) {
      if (Y.cache === "only-if-cached") {
        return d8("only if cached");
      }
      let K = await eY4(G, X, Q);
      if (!kY4.has(Y.method) && K.status >= 200 && K.status <= 399) ;
      if (J && K.status === 304) ;
      if (I == null) {
        I = K;
      }
    }
    I.urlList = [...Y.urlList];
    if (Y.headersList.contains("range", true)) {
      I.rangeRequested = true;
    }
    I.requestIncludesCredentials = X;
    if (I.status === 407) {
      if (Z.window === "no-window") {
        return d8();
      }
      if (Fg(A)) {
        return cw1(A);
      }
      return d8("proxy authentication required");
    }
    if (I.status === 421 && !Q && (Z.body == null || Z.body.source != null)) {
      if (Fg(A)) {
        return cw1(A);
      }
      A.controller.connection.destroy();
      I = await Z12(A, B, true);
    }
    return I;
  }
  async function eY4(A, B = false, Q = false) {
    Vg(!A.controller.connection || A.controller.connection.destroyed);
    A.controller.connection = {
      abort: null,
      destroyed: false,
      destroy(z, D = true) {
        if (!this.destroyed) {
          this.destroyed = true;
          if (D) {
            this.abort?.(z ?? new DOMException("The operation was aborted.", "AbortError"));
          }
        }
      }
    };
    let Z = A.request;
    let G = null;
    let Y = A.timingInfo;
    if (true) {
      Z.cache = "no-store";
    }
    let W = Q ? "yes" : "no";
    if (Z.mode === "websocket") ;
    let J = null;
    if (Z.body == null && A.processRequestEndOfBody) {
      queueMicrotask(() => A.processRequestEndOfBody());
    } else if (Z.body != null) {
      let z = async function* (w) {
        if (Fg(A)) {
          return;
        }
        yield w;
        A.processRequestBodyChunkLength?.(w.byteLength);
      };
      let D = () => {
        if (Fg(A)) {
          return;
        }
        if (A.processRequestEndOfBody) {
          A.processRequestEndOfBody();
        }
      };
      let C = w => {
        if (Fg(A)) {
          return;
        }
        if (w.name === "AbortError") {
          A.controller.abort();
        } else {
          A.controller.terminate(w);
        }
      };
      J = async function* () {
        try {
          for await (let w of Z.body.stream) {
            yield* z(w);
          }
          D();
        } catch (w) {
          C(w);
        }
      }();
    }
    try {
      let {
        body: z,
        status: D,
        statusText: C,
        headersList: w,
        socket: L
      } = await H({
        body: J
      });
      if (L) {
        G = lw1({
          status: D,
          statusText: C,
          headersList: w,
          socket: L
        });
      } else {
        let N = z[Symbol.asyncIterator]();
        A.controller.next = () => N.next();
        G = lw1({
          status: D,
          statusText: C,
          headersList: w
        });
      }
    } catch (z) {
      if (z.name === "AbortError") {
        A.controller.connection.destroy();
        return cw1(A, z);
      }
      return d8(z);
    }
    let X = async () => {
      await A.controller.resume();
    };
    let F = z => {
      if (!Fg(A)) {
        A.controller.abort(z);
      }
    };
    let V = new ReadableStream({
      async start(z) {
        A.controller.controller = z;
      },
      async pull(z) {
        await X(z);
      },
      async cancel(z) {
        await F(z);
      },
      type: "bytes"
    });
    G.body = {
      stream: V,
      source: null,
      length: null
    };
    A.controller.onAborted = K;
    A.controller.on("terminated", K);
    A.controller.resume = async () => {
      while (true) {
        let z;
        let D;
        try {
          let {
            done: w,
            value: L
          } = await A.controller.next();
          if (peA(A)) {
            break;
          }
          z = w ? undefined : L;
        } catch (w) {
          if (A.controller.ended && !Y.encodedBodySize) {
            z = undefined;
          } else {
            z = w;
            D = true;
          }
        }
        if (z === undefined) {
          LY4(A.controller.controller);
          oY4(A, G);
          return;
        }
        Y.decodedBodySize += z?.byteLength ?? 0;
        if (D) {
          A.controller.terminate(z);
          return;
        }
        let C = new Uint8Array(z);
        if (C.byteLength) {
          A.controller.controller.enqueue(C);
        }
        if (uY4(V)) {
          A.controller.terminate();
          return;
        }
        if (A.controller.controller.desiredSize <= 0) {
          return;
        }
      }
    };
    function K(z) {
      if (peA(A)) {
        G.aborted = true;
        if (iw1(V)) {
          A.controller.controller.error(A.controller.serializedAbortReason);
        }
      } else if (iw1(V)) {
        A.controller.controller.error(new TypeError("terminated", {
          cause: qY4(z) ? z : undefined
        }));
      }
      A.controller.connection.destroy();
    }
    return G;
    function H({
      body: z
    }) {
      let D = JL(Z);
      let C = A.controller.dispatcher;
      return new Promise((w, L) => C.dispatch({
        path: D.pathname + D.search,
        origin: D.origin,
        method: Z.method,
        body: C.isMockActive ? Z.body && (Z.body.source || Z.body.stream) : z,
        headers: Z.headersList.entries,
        maxRedirections: 0,
        upgrade: Z.mode === "websocket" ? "websocket" : undefined
      }, {
        body: null,
        abort: null,
        onConnect(N) {
          let {
            connection: T
          } = A.controller;
          Y.finalConnectionTimingInfo = RY4(undefined, Y.postRedirectStartTime, A.crossOriginIsolatedCapability);
          if (T.destroyed) {
            N(new DOMException("The operation was aborted.", "AbortError"));
          } else {
            A.controller.on("terminated", N);
            this.abort = T.abort = N;
          }
          Y.finalNetworkRequestStartTime = P61(A.crossOriginIsolatedCapability);
        },
        onResponseStarted() {
          Y.finalNetworkResponseStartTime = P61(A.crossOriginIsolatedCapability);
        },
        onHeaders(N, T, M, P) {
          if (N < 200) {
            return;
          }
          let _ = [];
          let b = "";
          let j = new leA();
          for (let S = 0; S < T.length; S += 2) {
            j.append(neA(T[S]), T[S + 1].toString("latin1"), true);
          }
          let l = j.get("content-encoding", true);
          if (l) {
            _ = l.toLowerCase().split(",").map(S => S.trim());
          }
          b = j.get("location", true);
          this.body = new bY4({
            read: M
          });
          let u = [];
          let o = b && Z.redirect === "follow" && reA.has(N);
          if (_.length !== 0 && Z.method !== "HEAD" && Z.method !== "CONNECT" && !oeA.includes(N) && !o) {
            for (let S = _.length - 1; S >= 0; --S) {
              let a = _[S];
              if (a === "x-gzip" || a === "gzip") {
                u.push(yk.createGunzip({
                  flush: yk.constants.Z_SYNC_FLUSH,
                  finishFlush: yk.constants.Z_SYNC_FLUSH
                }));
              } else if (a === "deflate") {
                u.push(SY4({
                  flush: yk.constants.Z_SYNC_FLUSH,
                  finishFlush: yk.constants.Z_SYNC_FLUSH
                }));
              } else if (a === "br") {
                u.push(yk.createBrotliDecompress({
                  flush: yk.constants.BROTLI_OPERATION_FLUSH,
                  finishFlush: yk.constants.BROTLI_OPERATION_FLUSH
                }));
              } else {
                u.length = 0;
                break;
              }
            }
          }
          let m = this.onError.bind(this);
          w({
            status: N,
            statusText: P,
            headersList: j,
            body: u.length ? fY4(this.body, ...u, S => {
              if (S) {
                this.onError(S);
              }
            }).on("error", m) : this.body.on("error", m)
          });
          return true;
        },
        onData(N) {
          if (A.controller.dump) {
            return;
          }
          let T = N;
          Y.encodedBodySize += T.byteLength;
          return this.body.push(T);
        },
        onComplete() {
          if (this.abort) {
            A.controller.off("terminated", this.abort);
          }
          if (A.controller.onAborted) {
            A.controller.off("terminated", A.controller.onAborted);
          }
          A.controller.ended = true;
          this.body.push(null);
        },
        onError(N) {
          if (this.abort) {
            A.controller.off("terminated", this.abort);
          }
          this.body?.destroy(N);
          A.controller.terminate(N);
          L(N);
        },
        onUpgrade(N, T, M) {
          if (N !== 101) {
            return;
          }
          let P = new leA();
          for (let _ = 0; _ < T.length; _ += 2) {
            P.append(neA(T[_]), T[_ + 1].toString("latin1"), true);
          }
          w({
            status: N,
            statusText: iY4[N],
            headersList: P,
            socket: M
          });
          return true;
        }
      }));
    }
  }
  G12.exports = {
    fetch: rY4,
    Fetch: M40,
    fetching: A12,
    finalizeAndReportTiming: teA
  };
}