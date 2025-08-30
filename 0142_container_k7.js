class k7 {
    constructor(A, B = {}) {
      X9.util.markAsUncloneable(this);
      if (A === uw1) {
        return;
      }
      let Q = "Request constructor";
      X9.argumentLengthCheck(arguments, 1, Q);
      A = X9.converters.RequestInfo(A, Q, "input");
      B = X9.converters.RequestInit(B, Q, "init");
      let Z = null;
      let G = null;
      let Y = bw1.settingsObject.baseUrl;
      let I = null;
      if (typeof A === "string") {
        this[z40] = B.dispatcher;
        let C;
        try {
          C = new URL(A, Y);
        } catch (w) {
          throw new TypeError("Failed to parse URL from " + A, {
            cause: w
          });
        }
        if (C.username || C.password) {
          throw new TypeError("Request cannot be constructed from a URL that includes credentials: " + A);
        }
        Z = dw1({
          urlList: [C]
        });
        G = "cors";
      } else {
        this[z40] = B.dispatcher || A[z40];
        AY4(A instanceof k7);
        Z = A[k3];
        I = A[hw1];
      }
      let W = bw1.settingsObject.origin;
      let J = "client";
      if (Z.window?.constructor?.name === "EnvironmentSettingsObject" && keA(Z.window, W)) {
        J = Z.window;
      }
      if (B.window != null) {
        throw new TypeError(`'window' option '${J}' must be null`);
      }
      if ("window" in B) {
        J = "no-window";
      }
      Z = dw1({
        method: Z.method,
        headersList: Z.headersList,
        unsafeRequest: Z.unsafeRequest,
        client: bw1.settingsObject,
        window: J,
        priority: Z.priority,
        origin: Z.origin,
        referrer: Z.referrer,
        referrerPolicy: Z.referrerPolicy,
        mode: Z.mode,
        credentials: Z.credentials,
        cache: Z.cache,
        redirect: Z.redirect,
        integrity: Z.integrity,
        keepalive: Z.keepalive,
        reloadNavigation: Z.reloadNavigation,
        historyNavigation: Z.historyNavigation,
        urlList: [...Z.urlList]
      });
      let X = Object.keys(B).length !== 0;
      if (X) {
        if (Z.mode === "navigate") {
          Z.mode = "same-origin";
        }
        Z.reloadNavigation = false;
        Z.historyNavigation = false;
        Z.origin = "client";
        Z.referrer = "client";
        Z.referrerPolicy = "";
        Z.url = Z.urlList[Z.urlList.length - 1];
        Z.urlList = [Z.url];
      }
      if (B.referrer !== undefined) {
        let C = B.referrer;
        if (C === "") {
          Z.referrer = "no-referrer";
        } else {
          let w;
          try {
            w = new URL(C, Y);
          } catch (L) {
            throw new TypeError(`Referrer "${C}" is not a valid URL.`, {
              cause: L
            });
          }
          if (w.protocol === "about:" && w.hostname === "client" || W && !keA(w, bw1.settingsObject.baseUrl)) {
            Z.referrer = "client";
          } else {
            Z.referrer = w;
          }
        }
      }
      if (B.referrerPolicy !== undefined) {
        Z.referrerPolicy = B.referrerPolicy;
      }
      let F;
      if (B.mode !== undefined) {
        F = B.mode;
      } else {
        F = G;
      }
      if (F === "navigate") {
        throw X9.errors.exception({
          header: "Request constructor",
          message: "invalid request mode navigate."
        });
      }
      if (F != null) {
        Z.mode = F;
      }
      if (B.credentials !== undefined) {
        Z.credentials = B.credentials;
      }
      if (B.cache !== undefined) {
        Z.cache = B.cache;
      }
      if (Z.cache === "only-if-cached" && Z.mode !== "same-origin") {
        throw new TypeError("'only-if-cached' can be set only with 'same-origin' mode");
      }
      if (B.redirect !== undefined) {
        Z.redirect = B.redirect;
      }
      if (B.integrity != null) {
        Z.integrity = String(B.integrity);
      }
      if (B.keepalive !== undefined) {
        Z.keepalive = Boolean(B.keepalive);
      }
      if (B.method !== undefined) {
        let C = B.method;
        let w = tG4[C];
        if (w !== undefined) {
          Z.method = w;
        } else {
          if (!dG4(C)) {
            throw new TypeError(`'${C}' is not a valid HTTP method.`);
          }
          let L = C.toUpperCase();
          if (cG4.has(L)) {
            throw new TypeError(`'${C}' HTTP method is unsupported.`);
          }
          C = oG4[L] ?? C;
          Z.method = C;
        }
        if (!feA && Z.method === "patch") {
          process.emitWarning("Using `patch` is highly likely to result in a `405 Method Not Allowed`. `PATCH` is much more likely to succeed.", {
            code: "UNDICI-FETCH-patch"
          });
          feA = true;
        }
      }
      if (B.signal !== undefined) {
        I = B.signal;
      }
      this[k3] = Z;
      let V = new AbortController();
      this[hw1] = V.signal;
      if (I != null) {
        if (!I || typeof I.aborted !== "boolean" || typeof I.addEventListener !== "function") {
          throw new TypeError("Failed to construct 'Request': member signal is not of type AbortSignal.");
        }
        if (I.aborted) {
          V.abort(I.reason);
        } else {
          this[QY4] = V;
          let C = new WeakRef(V);
          let w = beA(C);
          try {
            if (typeof _eA === "function" && _eA(I) === veA) {
              xeA(1500, I);
            } else if (BY4(I, "abort").length >= veA) {
              xeA(1500, I);
            }
          } catch {}
          fw1.addAbortListener(I, w);
          ueA.register(V, {
            signal: I,
            abort: w
          }, w);
        }
      }
      this[Mz] = new heA(uw1);
      geA(this[Mz], Z.headersList);
      D40(this[Mz], "request");
      if (F === "no-cors") {
        if (!lG4.has(Z.method)) {
          throw new TypeError(`'${Z.method} is unsupported in no-cors mode.`);
        }
        D40(this[Mz], "request-no-cors");
      }
      if (X) {
        let C = jeA(this[Mz]);
        let w = B.headers !== undefined ? B.headers : new gw1(C);
        C.clear();
        if (w instanceof gw1) {
          for (let {
            name: L,
            value: N
          } of w.rawValues()) {
            C.append(L, N, false);
          }
          C.cookies = w.cookies;
        } else {
          gG4(this[Mz], w);
        }
      }
      let K = A instanceof k7 ? A[k3].body : null;
      if ((B.body != null || K != null) && (Z.method === "GET" || Z.method === "HEAD")) {
        throw new TypeError("Request with GET/HEAD method cannot have body.");
      }
      let H = null;
      if (B.body != null) {
        let [C, w] = bG4(B.body, Z.keepalive);
        H = C;
        if (w && !jeA(this[Mz]).contains("content-type", true)) {
          this[Mz].append("content-type", w);
        }
      }
      let z = H ?? K;
      if (z != null && z.source == null) {
        if (H != null && B.duplex == null) {
          throw new TypeError("RequestInit: duplex option is required when sending a body.");
        }
        if (Z.mode !== "same-origin" && Z.mode !== "cors") {
          throw new TypeError("If request is made from ReadableStream, mode should be \"same-origin\" or \"cors\"");
        }
        Z.useCORSPreflightFlag = true;
      }
      let D = z;
      if (H == null && K != null) {
        if (SeA(A)) {
          throw new TypeError("Cannot construct a Request with a Request object that has already been used.");
        }
        let C = new TransformStream();
        K.stream.pipeThrough(C);
        D = {
          source: K.source,
          length: K.length,
          stream: C.readable
        };
      }
      this[k3].body = D;
    }
    get method() {
      X9.brandCheck(this, k7);
      return this[k3].method;
    }
    get url() {
      X9.brandCheck(this, k7);
      return eG4(this[k3].url);
    }
    get headers() {
      X9.brandCheck(this, k7);
      return this[Mz];
    }
    get destination() {
      X9.brandCheck(this, k7);
      return this[k3].destination;
    }
    get referrer() {
      X9.brandCheck(this, k7);
      if (this[k3].referrer === "no-referrer") {
        return "";
      }
      if (this[k3].referrer === "client") {
        return "about:client";
      }
      return this[k3].referrer.toString();
    }
    get referrerPolicy() {
      X9.brandCheck(this, k7);
      return this[k3].referrerPolicy;
    }
    get mode() {
      X9.brandCheck(this, k7);
      return this[k3].mode;
    }
    get credentials() {
      return this[k3].credentials;
    }
    get cache() {
      X9.brandCheck(this, k7);
      return this[k3].cache;
    }
    get redirect() {
      X9.brandCheck(this, k7);
      return this[k3].redirect;
    }
    get integrity() {
      X9.brandCheck(this, k7);
      return this[k3].integrity;
    }
    get keepalive() {
      X9.brandCheck(this, k7);
      return this[k3].keepalive;
    }
    get isReloadNavigation() {
      X9.brandCheck(this, k7);
      return this[k3].reloadNavigation;
    }
    get isHistoryNavigation() {
      X9.brandCheck(this, k7);
      return this[k3].historyNavigation;
    }
    get signal() {
      X9.brandCheck(this, k7);
      return this[hw1];
    }
    get body() {
      X9.brandCheck(this, k7);
      if (this[k3].body) {
        return this[k3].body.stream;
      } else {
        return null;
      }
    }
    get bodyUsed() {
      X9.brandCheck(this, k7);
      return !!this[k3].body && fw1.isDisturbed(this[k3].body.stream);
    }
    get duplex() {
      X9.brandCheck(this, k7);
      return "half";
    }
    clone() {
      X9.brandCheck(this, k7);
      if (SeA(this)) {
        throw new TypeError("unusable");
      }
      let A = meA(this[k3]);
      let B = new AbortController();
      if (this.signal.aborted) {
        B.abort(this.signal.reason);
      } else {
        let Q = mw1.get(this.signal);
        if (Q === undefined) {
          Q = new Set();
          mw1.set(this.signal, Q);
        }
        let Z = new WeakRef(B);
        Q.add(Z);
        fw1.addAbortListener(B.signal, beA(Z));
      }
      return deA(A, B.signal, uG4(this[Mz]));
    }
    [yeA.inspect.custom](A, B) {
      if (B.depth === null) {
        B.depth = 2;
      }
      B.colors ??= true;
      let Q = {
        method: this.method,
        url: this.url,
        headers: this.headers,
        destination: this.destination,
        referrer: this.referrer,
        referrerPolicy: this.referrerPolicy,
        mode: this.mode,
        credentials: this.credentials,
        cache: this.cache,
        redirect: this.redirect,
        integrity: this.integrity,
        keepalive: this.keepalive,
        isReloadNavigation: this.isReloadNavigation,
        isHistoryNavigation: this.isHistoryNavigation,
        signal: this.signal
      };
      return `Request ${yeA.formatWithOptions(B, Q)}`;
    }
  }