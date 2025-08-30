(wZ4, A40) => {
  var {
    getResponseData: UZ4,
    buildKey: EZ4,
    addMockDispatch: r90
  } = L61();
  var {
    kDispatches: Nw1,
    kDispatchKey: Lw1,
    kDefaultHeaders: o90,
    kDefaultTrailers: t90,
    kContentLength: e90,
    kMockDispatch: Mw1
  } = Ys();
  var {
    InvalidArgumentError: WL
  } = E8();
  var {
    buildURL: $Z4
  } = s4();
  class M61 {
    constructor(A) {
      this[Mw1] = A;
    }
    delay(A) {
      if (typeof A !== "number" || !Number.isInteger(A) || A <= 0) {
        throw new WL("waitInMs must be a valid integer > 0");
      }
      this[Mw1].delay = A;
      return this;
    }
    persist() {
      this[Mw1].persist = true;
      return this;
    }
    times(A) {
      if (typeof A !== "number" || !Number.isInteger(A) || A <= 0) {
        throw new WL("repeatTimes must be a valid integer > 0");
      }
      this[Mw1].times = A;
      return this;
    }
  }
  class UtA {
    constructor(A, B) {
      if (typeof A !== "object") {
        throw new WL("opts must be an object");
      }
      if (typeof A.path === "undefined") {
        throw new WL("opts.path must be defined");
      }
      if (typeof A.method === "undefined") {
        A.method = "GET";
      }
      if (typeof A.path === "string") {
        if (A.query) {
          A.path = $Z4(A.path, A.query);
        } else {
          let Q = new URL(A.path, "data://");
          A.path = Q.pathname + Q.search;
        }
      }
      if (typeof A.method === "string") {
        A.method = A.method.toUpperCase();
      }
      this[Lw1] = EZ4(A);
      this[Nw1] = B;
      this[o90] = {};
      this[t90] = {};
      this[e90] = false;
    }
    createMockScopeDispatchData({
      statusCode: A,
      data: B,
      responseOptions: Q
    }) {
      let Z = UZ4(B);
      let G = this[e90] ? {
        "content-length": Z.length
      } : {};
      let Y = {
        ...this[o90],
        ...G,
        ...Q.headers
      };
      let I = {
        ...this[t90],
        ...Q.trailers
      };
      return {
        statusCode: A,
        data: B,
        headers: Y,
        trailers: I
      };
    }
    validateReplyParameters(A) {
      if (typeof A.statusCode === "undefined") {
        throw new WL("statusCode must be defined");
      }
      if (typeof A.responseOptions !== "object" || A.responseOptions === null) {
        throw new WL("responseOptions must be an object");
      }
    }
    reply(A) {
      if (typeof A === "function") {
        let G = I => {
          let W = A(I);
          if (typeof W !== "object" || W === null) {
            throw new WL("reply options callback must return an object");
          }
          let J = {
            data: "",
            responseOptions: {},
            ...W
          };
          this.validateReplyParameters(J);
          return {
            ...this.createMockScopeDispatchData(J)
          };
        };
        let Y = r90(this[Nw1], this[Lw1], G);
        return new M61(Y);
      }
      let B = {
        statusCode: A,
        data: arguments[1] === undefined ? "" : arguments[1],
        responseOptions: arguments[2] === undefined ? {} : arguments[2]
      };
      this.validateReplyParameters(B);
      let Q = this.createMockScopeDispatchData(B);
      let Z = r90(this[Nw1], this[Lw1], Q);
      return new M61(Z);
    }
    replyWithError(A) {
      if (typeof A === "undefined") {
        throw new WL("error must be defined");
      }
      let B = r90(this[Nw1], this[Lw1], {
        error: A
      });
      return new M61(B);
    }
    defaultReplyHeaders(A) {
      if (typeof A === "undefined") {
        throw new WL("headers must be defined");
      }
      this[o90] = A;
      return this;
    }
    defaultReplyTrailers(A) {
      if (typeof A === "undefined") {
        throw new WL("trailers must be defined");
      }
      this[t90] = A;
      return this;
    }
    replyContentLength() {
      this[e90] = true;
      return this;
    }
  }
  wZ4.MockInterceptor = UtA;
  wZ4.MockScope = M61;
}