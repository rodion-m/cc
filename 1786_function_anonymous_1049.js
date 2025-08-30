(Q$8, WsA) => {
  var {
    Transform: v44
  } = X1("node:stream");
  var paA = X1("node:zlib");
  var {
    redirectStatusSet: b44,
    referrerPolicySet: f44,
    badPortsSet: h44
  } = n41();
  var {
    getGlobalOrigin: iaA
  } = cQ0();
  var {
    collectASequenceOfCodePoints: oh,
    collectAnHTTPQuotedString: g44,
    removeChars: u44,
    parseMIMEType: m44
  } = gK();
  var {
    performance: d44
  } = X1("node:perf_hooks");
  var {
    isBlobLike: c44,
    ReadableStreamFrom: l44,
    isValidHTTPToken: naA,
    normalizedMethodRecordsBase: p44
  } = s4();
  var th = X1("node:assert");
  var {
    isUint8Array: i44
  } = X1("node:util/types");
  var {
    webidl: s41
  } = gJ();
  var aaA = [];
  var n$1;
  try {
    n$1 = X1("node:crypto");
    let A = ["sha256", "sha384", "sha512"];
    aaA = n$1.getHashes().filter(B => A.includes(B));
  } catch {}
  function saA(A) {
    let B = A.urlList;
    let Q = B.length;
    if (Q === 0) {
      return null;
    } else {
      return B[Q - 1].toString();
    }
  }
  function n44(A, B) {
    if (!b44.has(A.status)) {
      return null;
    }
    let Q = A.headersList.get("location", true);
    if (Q !== null && oaA(Q)) {
      if (!raA(Q)) {
        Q = a44(Q);
      }
      Q = new URL(Q, saA(A));
    }
    if (Q && !Q.hash) {
      Q.hash = B;
    }
    return Q;
  }
  function raA(A) {
    for (let B = 0; B < A.length; ++B) {
      let Q = A.charCodeAt(B);
      if (Q > 126 || Q < 32) {
        return false;
      }
    }
    return true;
  }
  function a44(A) {
    return Buffer.from(A, "binary").toString("utf8");
  }
  function o41(A) {
    return A.urlList[A.urlList.length - 1];
  }
  function s44(A) {
    let B = o41(A);
    if (QsA(B) && h44.has(B.port)) {
      return "blocked";
    }
    return "allowed";
  }
  function r44(A) {
    return A instanceof Error || A?.constructor?.name === "Error" || A?.constructor?.name === "DOMException";
  }
  function o44(A) {
    for (let B = 0; B < A.length; ++B) {
      let Q = A.charCodeAt(B);
      if (Q !== 9 && (!(Q >= 32) || !(Q <= 126)) && (!(Q >= 128) || !(Q <= 255))) {
        return false;
      }
    }
    return true;
  }
  var t44 = naA;
  function oaA(A) {
    return (A[0] === "\t" || A[0] === " " || A[A.length - 1] === "\t" || A[A.length - 1] === " " || A.includes(`
`) || A.includes("\r") || A.includes("\0")) === false;
  }
  function e44(A, B) {
    let {
      headersList: Q
    } = B;
    let Z = (Q.get("referrer-policy", true) ?? "").split(",");
    let G = "";
    if (Z.length > 0) {
      for (let Y = Z.length; Y !== 0; Y--) {
        let I = Z[Y - 1].trim();
        if (f44.has(I)) {
          G = I;
          break;
        }
      }
    }
    if (G !== "") {
      A.referrerPolicy = G;
    }
  }
  function A64() {
    return "allowed";
  }
  function B64() {
    return "success";
  }
  function Q64() {
    return "success";
  }
  function Z64(A) {
    let B = null;
    B = A.mode;
    A.headersList.set("sec-fetch-mode", B, true);
  }
  function G64(A) {
    let B = A.origin;
    if (B === "client" || B === undefined) {
      return;
    }
    if (A.responseTainting === "cors" || A.mode === "websocket") {
      A.headersList.append("origin", B, true);
    } else if (A.method !== "GET" && A.method !== "HEAD") {
      switch (A.referrerPolicy) {
        case "no-referrer":
          B = null;
          break;
        case "no-referrer-when-downgrade":
        case "strict-origin":
        case "strict-origin-when-cross-origin":
          if (A.origin && nQ0(A.origin) && !nQ0(o41(A))) {
            B = null;
          }
          break;
        case "same-origin":
          if (!a$1(A, o41(A))) {
            B = null;
          }
          break;
        default:
      }
      A.headersList.append("origin", B, true);
    }
  }
  function ga(A, B) {
    return A;
  }
  function Y64(A, B, Q) {
    if (!A?.startTime || A.startTime < B) {
      return {
        domainLookupStartTime: B,
        domainLookupEndTime: B,
        connectionStartTime: B,
        connectionEndTime: B,
        secureConnectionStartTime: B,
        ALPNNegotiatedProtocol: A?.ALPNNegotiatedProtocol
      };
    }
    return {
      domainLookupStartTime: ga(A.domainLookupStartTime, Q),
      domainLookupEndTime: ga(A.domainLookupEndTime, Q),
      connectionStartTime: ga(A.connectionStartTime, Q),
      connectionEndTime: ga(A.connectionEndTime, Q),
      secureConnectionStartTime: ga(A.secureConnectionStartTime, Q),
      ALPNNegotiatedProtocol: A.ALPNNegotiatedProtocol
    };
  }
  function I64(A) {
    return ga(d44.now(), A);
  }
  function W64(A) {
    return {
      startTime: A.startTime ?? 0,
      redirectStartTime: 0,
      redirectEndTime: 0,
      postRedirectStartTime: A.startTime ?? 0,
      finalServiceWorkerStartTime: 0,
      finalNetworkResponseStartTime: 0,
      finalNetworkRequestStartTime: 0,
      endTime: 0,
      encodedBodySize: 0,
      decodedBodySize: 0,
      finalConnectionTimingInfo: null
    };
  }
  function taA() {
    return {
      referrerPolicy: "strict-origin-when-cross-origin"
    };
  }
  function J64(A) {
    return {
      referrerPolicy: A.referrerPolicy
    };
  }
  function X64(A) {
    let B = A.referrerPolicy;
    th(B);
    let Q = null;
    if (A.referrer === "client") {
      let W = iaA();
      if (!W || W.origin === "null") {
        return "no-referrer";
      }
      Q = new URL(W);
    } else if (A.referrer instanceof URL) {
      Q = A.referrer;
    }
    let Z = iQ0(Q);
    let G = iQ0(Q, true);
    if (Z.toString().length > 4096) {
      Z = G;
    }
    let Y = a$1(A, Z);
    let I = r41(Z) && !r41(A.url);
    switch (B) {
      case "origin":
        return G ?? iQ0(Q, true);
      case "unsafe-url":
        return Z;
      case "same-origin":
        if (Y) {
          return G;
        } else {
          return "no-referrer";
        }
      case "origin-when-cross-origin":
        if (Y) {
          return Z;
        } else {
          return G;
        }
      case "strict-origin-when-cross-origin":
        {
          let W = o41(A);
          if (a$1(Z, W)) {
            return Z;
          }
          if (r41(Z) && !r41(W)) {
            return "no-referrer";
          }
          return G;
        }
      case "strict-origin":
      case "no-referrer-when-downgrade":
      default:
        if (I) {
          return "no-referrer";
        } else {
          return G;
        }
    }
  }
  function iQ0(A, B) {
    th(A instanceof URL);
    A = new URL(A);
    if (A.protocol === "file:" || A.protocol === "about:" || A.protocol === "blank:") {
      return "no-referrer";
    }
    A.username = "";
    A.password = "";
    A.hash = "";
    if (B) {
      A.pathname = "";
      A.search = "";
    }
    return A;
  }
  function r41(A) {
    if (!(A instanceof URL)) {
      return false;
    }
    if (A.href === "about:blank" || A.href === "about:srcdoc") {
      return true;
    }
    if (A.protocol === "data:") {
      return true;
    }
    if (A.protocol === "file:") {
      return true;
    }
    return B(A.origin);
    function B(Q) {
      if (Q == null || Q === "null") {
        return false;
      }
      let Z = new URL(Q);
      if (Z.protocol === "https:" || Z.protocol === "wss:") {
        return true;
      }
      if (/^127(?:\.[0-9]+){0,2}\.[0-9]+$|^\[(?:0*:)*?:?0*1\]$/.test(Z.hostname) || Z.hostname === "localhost" || Z.hostname.includes("localhost.") || Z.hostname.endsWith(".localhost")) {
        return true;
      }
      return false;
    }
  }
  function F64(A, B) {
    if (n$1 === undefined) {
      return true;
    }
    let Q = eaA(B);
    if (Q === "no metadata") {
      return true;
    }
    if (Q.length === 0) {
      return true;
    }
    let Z = K64(Q);
    let G = H64(Q, Z);
    for (let Y of G) {
      let {
        algo: I,
        hash: W
      } = Y;
      let J = n$1.createHash(I).update(A).digest("base64");
      if (J[J.length - 1] === "=") {
        if (J[J.length - 2] === "=") {
          J = J.slice(0, -2);
        } else {
          J = J.slice(0, -1);
        }
      }
      if (z64(J, W)) {
        return true;
      }
    }
    return false;
  }
  var V64 = /(?<algo>sha256|sha384|sha512)-((?<hash>[A-Za-z0-9+/]+|[A-Za-z0-9_-]+)={0,2}(?:\s|$)( +[!-~]*)?)?/i;
  function eaA(A) {
    let B = [];
    let Q = true;
    for (let Z of A.split(" ")) {
      Q = false;
      let G = V64.exec(Z);
      if (G === null || G.groups === undefined || G.groups.algo === undefined) {
        continue;
      }
      let Y = G.groups.algo.toLowerCase();
      if (aaA.includes(Y)) {
        B.push(G.groups);
      }
    }
    if (Q === true) {
      return "no metadata";
    }
    return B;
  }
  function K64(A) {
    let B = A[0].algo;
    if (B[3] === "5") {
      return B;
    }
    for (let Q = 1; Q < A.length; ++Q) {
      let Z = A[Q];
      if (Z.algo[3] === "5") {
        B = "sha512";
        break;
      } else if (B[3] === "3") {
        continue;
      } else if (Z.algo[3] === "3") {
        B = "sha384";
      }
    }
    return B;
  }
  function H64(A, B) {
    if (A.length === 1) {
      return A;
    }
    let Q = 0;
    for (let Z = 0; Z < A.length; ++Z) {
      if (A[Z].algo === B) {
        A[Q++] = A[Z];
      }
    }
    A.length = Q;
    return A;
  }
  function z64(A, B) {
    if (A.length !== B.length) {
      return false;
    }
    for (let Q = 0; Q < A.length; ++Q) {
      if (A[Q] !== B[Q]) {
        if (A[Q] === "+" && B[Q] === "-" || A[Q] === "/" && B[Q] === "_") {
          continue;
        }
        return false;
      }
    }
    return true;
  }
  function D64(A) {}
  function a$1(A, B) {
    if (A.origin === B.origin && A.origin === "null") {
      return true;
    }
    if (A.protocol === B.protocol && A.hostname === B.hostname && A.port === B.port) {
      return true;
    }
    return false;
  }
  function C64() {
    let A;
    let B;
    return {
      promise: new Promise((Z, G) => {
        A = Z;
        B = G;
      }),
      resolve: A,
      reject: B
    };
  }
  function U64(A) {
    return A.controller.state === "aborted";
  }
  function E64(A) {
    return A.controller.state === "aborted" || A.controller.state === "terminated";
  }
  function $64(A) {
    return p44[A.toLowerCase()] ?? A;
  }
  function w64(A) {
    let B = JSON.stringify(A);
    if (B === undefined) {
      throw new TypeError("Value is not JSON serializable");
    }
    th(typeof B === "string");
    return B;
  }
  var q64 = Object.getPrototypeOf(Object.getPrototypeOf([][Symbol.iterator]()));
  function AsA(A, B, Q = 0, Z = 1) {
    class G {
      #A;
      #B;
      #Q;
      constructor(Y, I) {
        this.#A = Y;
        this.#B = I;
        this.#Q = 0;
      }
      next() {
        if (typeof this !== "object" || this === null || !(#A in this)) {
          throw new TypeError(`'next' called on an object that does not implement interface ${A} Iterator.`);
        }
        let Y = this.#Q;
        let I = this.#A[B];
        let W = I.length;
        if (Y >= W) {
          return {
            value: undefined,
            done: true
          };
        }
        let {
          [Q]: J,
          [Z]: X
        } = I[Y];
        this.#Q = Y + 1;
        let F;
        switch (this.#B) {
          case "key":
            F = J;
            break;
          case "value":
            F = X;
            break;
          case "key+value":
            F = [J, X];
            break;
        }
        return {
          value: F,
          done: false
        };
      }
    }
    delete G.prototype.constructor;
    Object.setPrototypeOf(G.prototype, q64);
    Object.defineProperties(G.prototype, {
      [Symbol.toStringTag]: {
        writable: false,
        enumerable: false,
        configurable: true,
        value: `${A} Iterator`
      },
      next: {
        writable: true,
        enumerable: true,
        configurable: true
      }
    });
    return function (Y, I) {
      return new G(Y, I);
    };
  }
  function N64(A, B, Q, Z = 0, G = 1) {
    let Y = AsA(A, Q, Z, G);
    let I = {
      keys: {
        writable: true,
        enumerable: true,
        configurable: true,
        value: function W() {
          s41.brandCheck(this, B);
          return Y(this, "key");
        }
      },
      values: {
        writable: true,
        enumerable: true,
        configurable: true,
        value: function W() {
          s41.brandCheck(this, B);
          return Y(this, "value");
        }
      },
      entries: {
        writable: true,
        enumerable: true,
        configurable: true,
        value: function W() {
          s41.brandCheck(this, B);
          return Y(this, "key+value");
        }
      },
      forEach: {
        writable: true,
        enumerable: true,
        configurable: true,
        value: function W(J, X = globalThis) {
          s41.brandCheck(this, B);
          s41.argumentLengthCheck(arguments, 1, `${A}.forEach`);
          if (typeof J !== "function") {
            throw new TypeError(`Failed to execute 'forEach' on '${A}': parameter 1 is not of type 'Function'.`);
          }
          for (let {
            0: F,
            1: V
          } of Y(this, "key+value")) {
            J.call(X, V, F, this);
          }
        }
      }
    };
    return Object.defineProperties(B.prototype, {
      ...I,
      [Symbol.iterator]: {
        writable: true,
        enumerable: false,
        configurable: true,
        value: I.entries.value
      }
    });
  }
  async function L64(A, B, Q) {
    let Z = B;
    let G = Q;
    let Y;
    try {
      Y = A.stream.getReader();
    } catch (I) {
      G(I);
      return;
    }
    try {
      Z(await BsA(Y));
    } catch (I) {
      G(I);
    }
  }
  function M64(A) {
    return A instanceof ReadableStream || A[Symbol.toStringTag] === "ReadableStream" && typeof A.tee === "function";
  }
  function O64(A) {
    try {
      A.close();
      A.byobRequest?.respond(0);
    } catch (B) {
      if (!B.message.includes("Controller is already closed") && !B.message.includes("ReadableStream is already closed")) {
        throw B;
      }
    }
  }
  var R64 = /[^\x00-\xFF]/;
  function i$1(A) {
    th(!R64.test(A));
    return A;
  }
  async function BsA(A) {
    let B = [];
    let Q = 0;
    while (true) {
      let {
        done: Z,
        value: G
      } = await A.read();
      if (Z) {
        return Buffer.concat(B, Q);
      }
      if (!i44(G)) {
        throw new TypeError("Received non-Uint8Array chunk");
      }
      B.push(G);
      Q += G.length;
    }
  }
  function T64(A) {
    th("protocol" in A);
    let B = A.protocol;
    return B === "about:" || B === "blob:" || B === "data:";
  }
  function nQ0(A) {
    return typeof A === "string" && A[5] === ":" && A[0] === "h" && A[1] === "t" && A[2] === "t" && A[3] === "p" && A[4] === "s" || A.protocol === "https:";
  }
  function QsA(A) {
    th("protocol" in A);
    let B = A.protocol;
    return B === "http:" || B === "https:";
  }
  function P64(A, B) {
    let Q = A;
    if (!Q.startsWith("bytes")) {
      return "failure";
    }
    let Z = {
      position: 5
    };
    if (B) {
      oh(J => J === "\t" || J === " ", Q, Z);
    }
    if (Q.charCodeAt(Z.position) !== 61) {
      return "failure";
    }
    Z.position++;
    if (B) {
      oh(J => J === "\t" || J === " ", Q, Z);
    }
    let G = oh(J => {
      let X = J.charCodeAt(0);
      return X >= 48 && X <= 57;
    }, Q, Z);
    let Y = G.length ? Number(G) : null;
    if (B) {
      oh(J => J === "\t" || J === " ", Q, Z);
    }
    if (Q.charCodeAt(Z.position) !== 45) {
      return "failure";
    }
    Z.position++;
    if (B) {
      oh(J => J === "\t" || J === " ", Q, Z);
    }
    let I = oh(J => {
      let X = J.charCodeAt(0);
      return X >= 48 && X <= 57;
    }, Q, Z);
    let W = I.length ? Number(I) : null;
    if (Z.position < Q.length) {
      return "failure";
    }
    if (W === null && Y === null) {
      return "failure";
    }
    if (Y > W) {
      return "failure";
    }
    return {
      rangeStartValue: Y,
      rangeEndValue: W
    };
  }
  function S64(A, B, Q) {
    let Z = "bytes ";
    Z += i$1(`${A}`);
    Z += "-";
    Z += i$1(`${B}`);
    Z += "/";
    Z += i$1(`${Q}`);
    return Z;
  }
  class ZsA extends v44 {
    #A;
    constructor(A) {
      super();
      this.#A = A;
    }
    _transform(A, B, Q) {
      if (!this._inflateStream) {
        if (A.length === 0) {
          Q();
          return;
        }
        this._inflateStream = (A[0] & 15) === 8 ? paA.createInflate(this.#A) : paA.createInflateRaw(this.#A);
        this._inflateStream.on("data", this.push.bind(this));
        this._inflateStream.on("end", () => this.push(null));
        this._inflateStream.on("error", Z => this.destroy(Z));
      }
      this._inflateStream.write(A, B, Q);
    }
    _final(A) {
      if (this._inflateStream) {
        this._inflateStream.end();
        this._inflateStream = null;
      }
      A();
    }
  }
  function j64(A) {
    return new ZsA(A);
  }
  function y64(A) {
    let B = null;
    let Q = null;
    let Z = null;
    let G = GsA("content-type", A);
    if (G === null) {
      return "failure";
    }
    for (let Y of G) {
      let I = m44(Y);
      if (I === "failure" || I.essence === "*/*") {
        continue;
      }
      Z = I;
      if (Z.essence !== Q) {
        B = null;
        if (Z.parameters.has("charset")) {
          B = Z.parameters.get("charset");
        }
        Q = Z.essence;
      } else if (!Z.parameters.has("charset") && B !== null) {
        Z.parameters.set("charset", B);
      }
    }
    if (Z == null) {
      return "failure";
    }
    return Z;
  }
  function k64(A) {
    let B = A;
    let Q = {
      position: 0
    };
    let Z = [];
    let G = "";
    while (Q.position < B.length) {
      G += oh(Y => Y !== "\"" && Y !== ",", B, Q);
      if (Q.position < B.length) {
        if (B.charCodeAt(Q.position) === 34) {
          G += g44(B, Q);
          if (Q.position < B.length) {
            continue;
          }
        } else {
          th(B.charCodeAt(Q.position) === 44);
          Q.position++;
        }
      }
      G = u44(G, true, true, Y => Y === 9 || Y === 32);
      Z.push(G);
      G = "";
    }
    return Z;
  }
  function GsA(A, B) {
    let Q = B.get(A, true);
    if (Q === null) {
      return null;
    }
    return k64(Q);
  }
  var _64 = new TextDecoder();
  function x64(A) {
    if (A.length === 0) {
      return "";
    }
    if (A[0] === 239 && A[1] === 187 && A[2] === 191) {
      A = A.subarray(3);
    }
    return _64.decode(A);
  }
  class YsA {
    get baseUrl() {
      return iaA();
    }
    get origin() {
      return this.baseUrl?.origin;
    }
    policyContainer = taA();
  }
  class IsA {
    settingsObject = new YsA();
  }
  var v64 = new IsA();
  WsA.exports = {
    isAborted: U64,
    isCancelled: E64,
    isValidEncodedURL: raA,
    createDeferredPromise: C64,
    ReadableStreamFrom: l44,
    tryUpgradeRequestToAPotentiallyTrustworthyURL: D64,
    clampAndCoarsenConnectionTimingInfo: Y64,
    coarsenedSharedCurrentTime: I64,
    determineRequestsReferrer: X64,
    makePolicyContainer: taA,
    clonePolicyContainer: J64,
    appendFetchMetadata: Z64,
    appendRequestOriginHeader: G64,
    TAOCheck: Q64,
    corsCheck: B64,
    crossOriginResourcePolicyCheck: A64,
    createOpaqueTimingInfo: W64,
    setRequestReferrerPolicyOnRedirect: e44,
    isValidHTTPToken: naA,
    requestBadPort: s44,
    requestCurrentURL: o41,
    responseURL: saA,
    responseLocationURL: n44,
    isBlobLike: c44,
    isURLPotentiallyTrustworthy: r41,
    isValidReasonPhrase: o44,
    sameOrigin: a$1,
    normalizeMethod: $64,
    serializeJavascriptValueToJSONString: w64,
    iteratorMixin: N64,
    createIterator: AsA,
    isValidHeaderName: t44,
    isValidHeaderValue: oaA,
    isErrorLike: r44,
    fullyReadBody: L64,
    bytesMatch: F64,
    isReadableStreamLike: M64,
    readableStreamClose: O64,
    isomorphicEncode: i$1,
    urlIsLocal: T64,
    urlHasHttpsScheme: nQ0,
    urlIsHttpHttpsScheme: QsA,
    readAllBytes: BsA,
    simpleRangeHeaderValue: P64,
    buildContentRange: S64,
    parseMetadata: eaA,
    createInflate: j64,
    extractMimeType: y64,
    getDecodeSplit: GsA,
    utf8DecodeBytes: x64,
    environmentSettingsObject: v64
  };
}