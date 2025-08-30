(Zw8, T12) => {
  var {
    kConstruct: zI4
  } = rw1();
  var {
    urlEquals: DI4,
    getFieldValues: P40
  } = O12();
  var {
    kEnumerableProperty: Hg,
    isDisturbed: CI4
  } = s4();
  var {
    webidl: xQ
  } = gJ();
  var {
    Response: UI4,
    cloneResponse: EI4,
    fromInnerResponse: $I4
  } = T61();
  var {
    Request: XT,
    fromInnerRequest: wI4
  } = Xs();
  var {
    kState: r$
  } = wk();
  var {
    fetching: qI4
  } = S61();
  var {
    urlIsHttpHttpsScheme: ow1,
    createDeferredPromise: Ks,
    readAllBytes: NI4
  } = $z();
  var S40 = X1("node:assert");
  class XL {
    #A;
    constructor() {
      if (arguments[0] !== zI4) {
        xQ.illegalConstructor();
      }
      xQ.util.markAsUncloneable(this);
      this.#A = arguments[1];
    }
    async match(A, B = {}) {
      xQ.brandCheck(this, XL);
      let Q = "Cache.match";
      xQ.argumentLengthCheck(arguments, 1, Q);
      A = xQ.converters.RequestInfo(A, Q, "request");
      B = xQ.converters.CacheQueryOptions(B, Q, "options");
      let Z = this.#G(A, B, 1);
      if (Z.length === 0) {
        return;
      }
      return Z[0];
    }
    async matchAll(A = undefined, B = {}) {
      xQ.brandCheck(this, XL);
      let Q = "Cache.matchAll";
      if (A !== undefined) {
        A = xQ.converters.RequestInfo(A, Q, "request");
      }
      B = xQ.converters.CacheQueryOptions(B, Q, "options");
      return this.#G(A, B);
    }
    async add(A) {
      xQ.brandCheck(this, XL);
      let B = "Cache.add";
      xQ.argumentLengthCheck(arguments, 1, B);
      A = xQ.converters.RequestInfo(A, B, "request");
      let Q = [A];
      return await this.addAll(Q);
    }
    async addAll(A) {
      xQ.brandCheck(this, XL);
      let B = "Cache.addAll";
      xQ.argumentLengthCheck(arguments, 1, B);
      let Q = [];
      let Z = [];
      for (let V of A) {
        if (V === undefined) {
          throw xQ.errors.conversionFailed({
            prefix: B,
            argument: "Argument 1",
            types: ["undefined is not allowed"]
          });
        }
        V = xQ.converters.RequestInfo(V);
        if (typeof V === "string") {
          continue;
        }
        let K = V[r$];
        if (!ow1(K.url) || K.method !== "GET") {
          throw xQ.errors.exception({
            header: B,
            message: "Expected http/s scheme when method is not GET."
          });
        }
      }
      let G = [];
      for (let V of A) {
        let K = new XT(V)[r$];
        if (!ow1(K.url)) {
          throw xQ.errors.exception({
            header: B,
            message: "Expected http/s scheme."
          });
        }
        K.initiator = "fetch";
        K.destination = "subresource";
        Z.push(K);
        let H = Ks();
        G.push(qI4({
          request: K,
          processResponse(z) {
            if (z.type === "error" || z.status === 206 || z.status < 200 || z.status > 299) {
              H.reject(xQ.errors.exception({
                header: "Cache.addAll",
                message: "Received an invalid status code or the request failed."
              }));
            } else if (z.headersList.contains("vary")) {
              let D = P40(z.headersList.get("vary"));
              for (let C of D) {
                if (C === "*") {
                  H.reject(xQ.errors.exception({
                    header: "Cache.addAll",
                    message: "invalid vary field value"
                  }));
                  for (let w of G) {
                    w.abort();
                  }
                  return;
                }
              }
            }
          },
          processResponseEndOfBody(z) {
            if (z.aborted) {
              H.reject(new DOMException("aborted", "AbortError"));
              return;
            }
            H.resolve(z);
          }
        }));
        Q.push(H.promise);
      }
      let I = await Promise.all(Q);
      let W = [];
      let J = 0;
      for (let V of I) {
        let K = {
          type: "put",
          request: Z[J],
          response: V
        };
        W.push(K);
        J++;
      }
      let X = Ks();
      let F = null;
      try {
        this.#B(W);
      } catch (V) {
        F = V;
      }
      queueMicrotask(() => {
        if (F === null) {
          X.resolve(undefined);
        } else {
          X.reject(F);
        }
      });
      return X.promise;
    }
    async put(A, B) {
      xQ.brandCheck(this, XL);
      let Q = "Cache.put";
      xQ.argumentLengthCheck(arguments, 2, Q);
      A = xQ.converters.RequestInfo(A, Q, "request");
      B = xQ.converters.Response(B, Q, "response");
      let Z = null;
      if (A instanceof XT) {
        Z = A[r$];
      } else {
        Z = new XT(A)[r$];
      }
      if (!ow1(Z.url) || Z.method !== "GET") {
        throw xQ.errors.exception({
          header: Q,
          message: "Expected an http/s scheme when method is not GET"
        });
      }
      let G = B[r$];
      if (G.status === 206) {
        throw xQ.errors.exception({
          header: Q,
          message: "Got 206 status"
        });
      }
      if (G.headersList.contains("vary")) {
        let K = P40(G.headersList.get("vary"));
        for (let H of K) {
          if (H === "*") {
            throw xQ.errors.exception({
              header: Q,
              message: "Got * vary field value"
            });
          }
        }
      }
      if (G.body && (CI4(G.body.stream) || G.body.stream.locked)) {
        throw xQ.errors.exception({
          header: Q,
          message: "Response body is locked or disturbed"
        });
      }
      let Y = EI4(G);
      let I = Ks();
      if (G.body != null) {
        let H = G.body.stream.getReader();
        NI4(H).then(I.resolve, I.reject);
      } else {
        I.resolve(undefined);
      }
      let W = [];
      let J = {
        type: "put",
        request: Z,
        response: Y
      };
      W.push(J);
      let X = await I.promise;
      if (Y.body != null) {
        Y.body.source = X;
      }
      let F = Ks();
      let V = null;
      try {
        this.#B(W);
      } catch (K) {
        V = K;
      }
      queueMicrotask(() => {
        if (V === null) {
          F.resolve();
        } else {
          F.reject(V);
        }
      });
      return F.promise;
    }
    async delete(A, B = {}) {
      xQ.brandCheck(this, XL);
      let Q = "Cache.delete";
      xQ.argumentLengthCheck(arguments, 1, Q);
      A = xQ.converters.RequestInfo(A, Q, "request");
      B = xQ.converters.CacheQueryOptions(B, Q, "options");
      let Z = null;
      if (A instanceof XT) {
        Z = A[r$];
        if (Z.method !== "GET" && !B.ignoreMethod) {
          return false;
        }
      } else {
        S40(typeof A === "string");
        Z = new XT(A)[r$];
      }
      let G = [];
      let Y = {
        type: "delete",
        request: Z,
        options: B
      };
      G.push(Y);
      let I = Ks();
      let W = null;
      let J;
      try {
        J = this.#B(G);
      } catch (X) {
        W = X;
      }
      queueMicrotask(() => {
        if (W === null) {
          I.resolve(!!J?.length);
        } else {
          I.reject(W);
        }
      });
      return I.promise;
    }
    async keys(A = undefined, B = {}) {
      xQ.brandCheck(this, XL);
      let Q = "Cache.keys";
      if (A !== undefined) {
        A = xQ.converters.RequestInfo(A, Q, "request");
      }
      B = xQ.converters.CacheQueryOptions(B, Q, "options");
      let Z = null;
      if (A !== undefined) {
        if (A instanceof XT) {
          Z = A[r$];
          if (Z.method !== "GET" && !B.ignoreMethod) {
            return [];
          }
        } else if (typeof A === "string") {
          Z = new XT(A)[r$];
        }
      }
      let G = Ks();
      let Y = [];
      if (A === undefined) {
        for (let I of this.#A) {
          Y.push(I[0]);
        }
      } else {
        let I = this.#Q(Z, B);
        for (let W of I) {
          Y.push(W[0]);
        }
      }
      queueMicrotask(() => {
        let I = [];
        for (let W of Y) {
          let J = wI4(W, new AbortController().signal, "immutable");
          I.push(J);
        }
        G.resolve(Object.freeze(I));
      });
      return G.promise;
    }
    #B(A) {
      let B = this.#A;
      let Q = [...B];
      let Z = [];
      let G = [];
      try {
        for (let Y of A) {
          if (Y.type !== "delete" && Y.type !== "put") {
            throw xQ.errors.exception({
              header: "Cache.#batchCacheOperations",
              message: "operation type does not match \"delete\" or \"put\""
            });
          }
          if (Y.type === "delete" && Y.response != null) {
            throw xQ.errors.exception({
              header: "Cache.#batchCacheOperations",
              message: "delete operation should not have an associated response"
            });
          }
          if (this.#Q(Y.request, Y.options, Z).length) {
            throw new DOMException("???", "InvalidStateError");
          }
          let I;
          if (Y.type === "delete") {
            I = this.#Q(Y.request, Y.options);
            if (I.length === 0) {
              return [];
            }
            for (let W of I) {
              let J = B.indexOf(W);
              S40(J !== -1);
              B.splice(J, 1);
            }
          } else if (Y.type === "put") {
            if (Y.response == null) {
              throw xQ.errors.exception({
                header: "Cache.#batchCacheOperations",
                message: "put operation should have an associated response"
              });
            }
            let W = Y.request;
            if (!ow1(W.url)) {
              throw xQ.errors.exception({
                header: "Cache.#batchCacheOperations",
                message: "expected http or https scheme"
              });
            }
            if (W.method !== "GET") {
              throw xQ.errors.exception({
                header: "Cache.#batchCacheOperations",
                message: "not get method"
              });
            }
            if (Y.options != null) {
              throw xQ.errors.exception({
                header: "Cache.#batchCacheOperations",
                message: "options must not be defined"
              });
            }
            I = this.#Q(Y.request);
            for (let J of I) {
              let X = B.indexOf(J);
              S40(X !== -1);
              B.splice(X, 1);
            }
            B.push([Y.request, Y.response]);
            Z.push([Y.request, Y.response]);
          }
          G.push([Y.request, Y.response]);
        }
        return G;
      } catch (Y) {
        this.#A.length = 0;
        this.#A = Q;
        throw Y;
      }
    }
    #Q(A, B, Q) {
      let Z = [];
      let G = Q ?? this.#A;
      for (let Y of G) {
        let [I, W] = Y;
        if (this.#Z(A, I, W, B)) {
          Z.push(Y);
        }
      }
      return Z;
    }
    #Z(A, B, Q = null, Z) {
      let G = new URL(A.url);
      let Y = new URL(B.url);
      if (Z?.ignoreSearch) {
        Y.search = "";
        G.search = "";
      }
      if (!DI4(G, Y, true)) {
        return false;
      }
      if (Q == null || Z?.ignoreVary || !Q.headersList.contains("vary")) {
        return true;
      }
      let I = P40(Q.headersList.get("vary"));
      for (let W of I) {
        if (W === "*") {
          return false;
        }
        let J = B.headersList.get(W);
        let X = A.headersList.get(W);
        if (J !== X) {
          return false;
        }
      }
      return true;
    }
    #G(A, B, Q = Infinity) {
      let Z = null;
      if (A !== undefined) {
        if (A instanceof XT) {
          Z = A[r$];
          if (Z.method !== "GET" && !B.ignoreMethod) {
            return [];
          }
        } else if (typeof A === "string") {
          Z = new XT(A)[r$];
        }
      }
      let G = [];
      if (A === undefined) {
        for (let I of this.#A) {
          G.push(I[1]);
        }
      } else {
        let I = this.#Q(Z, B);
        for (let W of I) {
          G.push(W[1]);
        }
      }
      let Y = [];
      for (let I of G) {
        let W = $I4(I, "immutable");
        Y.push(W.clone());
        if (Y.length >= Q) {
          break;
        }
      }
      return Object.freeze(Y);
    }
  }
  Object.defineProperties(XL.prototype, {
    [Symbol.toStringTag]: {
      value: "Cache",
      configurable: true
    },
    match: Hg,
    matchAll: Hg,
    add: Hg,
    addAll: Hg,
    put: Hg,
    delete: Hg,
    keys: Hg
  });
  var R12 = [{
    key: "ignoreSearch",
    converter: xQ.converters.boolean,
    defaultValue: () => false
  }, {
    key: "ignoreMethod",
    converter: xQ.converters.boolean,
    defaultValue: () => false
  }, {
    key: "ignoreVary",
    converter: xQ.converters.boolean,
    defaultValue: () => false
  }];
  xQ.converters.CacheQueryOptions = xQ.dictionaryConverter(R12);
  xQ.converters.MultiCacheQueryOptions = xQ.dictionaryConverter([...R12, {
    key: "cacheName",
    converter: xQ.converters.DOMString
  }]);
  xQ.converters.Response = xQ.interfaceConverter(UI4);
  xQ.converters["sequence<RequestInfo>"] = xQ.sequenceConverter(xQ.converters.RequestInfo);
  T12.exports = {
    Cache: XL
  };
}