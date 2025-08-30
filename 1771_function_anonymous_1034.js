(mE8, fnA) => {
  var c41 = X1("node:assert");
  var {
    kDestroyed: LnA,
    kBodyUsed: ja,
    kListeners: wQ0,
    kBody: NnA
  } = VZ();
  var {
    IncomingMessage: jQ4
  } = X1("node:http");
  var v$1 = X1("node:stream");
  var yQ4 = X1("node:net");
  var {
    Blob: kQ4
  } = X1("node:buffer");
  var _Q4 = X1("node:util");
  var {
    stringify: xQ4
  } = X1("node:querystring");
  var {
    EventEmitter: vQ4
  } = X1("node:events");
  var {
    InvalidArgumentError: RW
  } = E8();
  var {
    headerNameLowerCasedRecord: bQ4
  } = _$1();
  var {
    tree: MnA
  } = qnA();
  var [fQ4, hQ4] = process.versions.node.split(".").map(A => Number(A));
  class qQ0 {
    constructor(A) {
      this[NnA] = A;
      this[ja] = false;
    }
    async *[Symbol.asyncIterator]() {
      c41(!this[ja], "disturbed");
      this[ja] = true;
      yield* this[NnA];
    }
  }
  function gQ4(A) {
    if (b$1(A)) {
      if (SnA(A) === 0) {
        A.on("data", function () {
          c41(false);
        });
      }
      if (typeof A.readableDidRead !== "boolean") {
        A[ja] = false;
        vQ4.prototype.on.call(A, "data", function () {
          this[ja] = true;
        });
      }
      return A;
    } else if (A && typeof A.pipeTo === "function") {
      return new qQ0(A);
    } else if (A && typeof A !== "string" && !ArrayBuffer.isView(A) && PnA(A)) {
      return new qQ0(A);
    } else {
      return A;
    }
  }
  function uQ4() {}
  function b$1(A) {
    return A && typeof A === "object" && typeof A.pipe === "function" && typeof A.on === "function";
  }
  function OnA(A) {
    if (A === null) {
      return false;
    } else if (A instanceof kQ4) {
      return true;
    } else if (typeof A !== "object") {
      return false;
    } else {
      let B = A[Symbol.toStringTag];
      return (B === "Blob" || B === "File") && ("stream" in A && typeof A.stream === "function" || "arrayBuffer" in A && typeof A.arrayBuffer === "function");
    }
  }
  function mQ4(A, B) {
    if (A.includes("?") || A.includes("#")) {
      throw new Error("Query params cannot be passed when url already contains \"?\" or \"#\".");
    }
    let Q = xQ4(B);
    if (Q) {
      A += "?" + Q;
    }
    return A;
  }
  function RnA(A) {
    let B = parseInt(A, 10);
    return B === Number(A) && B >= 0 && B <= 65535;
  }
  function x$1(A) {
    return A != null && A[0] === "h" && A[1] === "t" && A[2] === "t" && A[3] === "p" && (A[4] === ":" || A[4] === "s" && A[5] === ":");
  }
  function TnA(A) {
    if (typeof A === "string") {
      A = new URL(A);
      if (!x$1(A.origin || A.protocol)) {
        throw new RW("Invalid URL protocol: the URL must start with `http:` or `https:`.");
      }
      return A;
    }
    if (!A || typeof A !== "object") {
      throw new RW("Invalid URL: The URL argument must be a non-null object.");
    }
    if (!(A instanceof URL)) {
      if (A.port != null && A.port !== "" && RnA(A.port) === false) {
        throw new RW("Invalid URL: port must be a valid integer or a string representation of an integer.");
      }
      if (A.path != null && typeof A.path !== "string") {
        throw new RW("Invalid URL path: the path must be a string or null/undefined.");
      }
      if (A.pathname != null && typeof A.pathname !== "string") {
        throw new RW("Invalid URL pathname: the pathname must be a string or null/undefined.");
      }
      if (A.hostname != null && typeof A.hostname !== "string") {
        throw new RW("Invalid URL hostname: the hostname must be a string or null/undefined.");
      }
      if (A.origin != null && typeof A.origin !== "string") {
        throw new RW("Invalid URL origin: the origin must be a string or null/undefined.");
      }
      if (!x$1(A.origin || A.protocol)) {
        throw new RW("Invalid URL protocol: the URL must start with `http:` or `https:`.");
      }
      let B = A.port ?? (A.protocol === "https:" ? 443 : 80);
      let Q = A.origin ?? `${A.protocol || ""}//${A.hostname || ""}:${B}`;
      let Z = A.path ?? `${A.pathname || ""}${A.search || ""}`;
      if (Q[Q.length - 1] === "/") {
        Q = Q.slice(0, Q.length - 1);
      }
      if (Z && Z[0] !== "/") {
        Z = `/${Z}`;
      }
      return new URL(`${Q}${Z}`);
    }
    if (!x$1(A.origin || A.protocol)) {
      throw new RW("Invalid URL protocol: the URL must start with `http:` or `https:`.");
    }
    return A;
  }
  function dQ4(A) {
    A = TnA(A);
    if (A.pathname !== "/" || A.search || A.hash) {
      throw new RW("invalid url");
    }
    return A;
  }
  function cQ4(A) {
    if (A[0] === "[") {
      let Q = A.indexOf("]");
      c41(Q !== -1);
      return A.substring(1, Q);
    }
    let B = A.indexOf(":");
    if (B === -1) {
      return A;
    }
    return A.substring(0, B);
  }
  function lQ4(A) {
    if (!A) {
      return null;
    }
    c41(typeof A === "string");
    let B = cQ4(A);
    if (yQ4.isIP(B)) {
      return "";
    }
    return B;
  }
  function pQ4(A) {
    return JSON.parse(JSON.stringify(A));
  }
  function iQ4(A) {
    return A != null && typeof A[Symbol.asyncIterator] === "function";
  }
  function PnA(A) {
    return A != null && (typeof A[Symbol.iterator] === "function" || typeof A[Symbol.asyncIterator] === "function");
  }
  function SnA(A) {
    if (A == null) {
      return 0;
    } else if (b$1(A)) {
      let B = A._readableState;
      if (B && B.objectMode === false && B.ended === true && Number.isFinite(B.length)) {
        return B.length;
      } else {
        return null;
      }
    } else if (OnA(A)) {
      return A.size ?? null;
    } else if (knA(A)) {
      return A.byteLength;
    }
    return null;
  }
  function jnA(A) {
    return A && (!!A.destroyed || !!A[LnA] || !!v$1.isDestroyed?.(A));
  }
  function nQ4(A, B) {
    if (A == null || !b$1(A) || jnA(A)) {
      return;
    }
    if (typeof A.destroy === "function") {
      if (Object.getPrototypeOf(A).constructor === jQ4) {
        A.socket = null;
      }
      A.destroy(B);
    } else if (B) {
      queueMicrotask(() => {
        A.emit("error", B);
      });
    }
    if (A.destroyed !== true) {
      A[LnA] = true;
    }
  }
  var aQ4 = /timeout=(\d+)/;
  function sQ4(A) {
    let B = A.toString().match(aQ4);
    if (B) {
      return parseInt(B[1], 10) * 1000;
    } else {
      return null;
    }
  }
  function ynA(A) {
    if (typeof A === "string") {
      return bQ4[A] ?? A.toLowerCase();
    } else {
      return MnA.lookup(A) ?? A.toString("latin1").toLowerCase();
    }
  }
  function rQ4(A) {
    return MnA.lookup(A) ?? A.toString("latin1").toLowerCase();
  }
  function oQ4(A, B = {}) {
    for (let Q = 0; Q < A.length; Q += 2) {
      let Z = ynA(A[Q]);
      let G = B[Z];
      if (G) {
        if (typeof G === "string") {
          G = [G];
          B[Z] = G;
        }
        G.push(A[Q + 1].toString("utf8"));
      } else {
        let Y = A[Q + 1];
        if (typeof Y === "string") {
          B[Z] = Y;
        } else {
          B[Z] = Array.isArray(Y) ? Y.map(I => I.toString("utf8")) : Y.toString("utf8");
        }
      }
    }
    if ("content-length" in B && "content-disposition" in B) {
      B["content-disposition"] = Buffer.from(B["content-disposition"]).toString("latin1");
    }
    return B;
  }
  function tQ4(A) {
    let B = A.length;
    let Q = new Array(B);
    let Z = false;
    let G = -1;
    let Y;
    let I;
    let W = 0;
    for (let J = 0; J < A.length; J += 2) {
      Y = A[J];
      I = A[J + 1];
      if (typeof Y !== "string") {
        Y = Y.toString();
      }
      if (typeof I !== "string") {
        I = I.toString("utf8");
      }
      W = Y.length;
      if (W === 14 && Y[7] === "-" && (Y === "content-length" || Y.toLowerCase() === "content-length")) {
        Z = true;
      } else if (W === 19 && Y[7] === "-" && (Y === "content-disposition" || Y.toLowerCase() === "content-disposition")) {
        G = J + 1;
      }
      Q[J] = Y;
      Q[J + 1] = I;
    }
    if (Z && G !== -1) {
      Q[G] = Buffer.from(Q[G]).toString("latin1");
    }
    return Q;
  }
  function knA(A) {
    return A instanceof Uint8Array || Buffer.isBuffer(A);
  }
  function eQ4(A, B, Q) {
    if (!A || typeof A !== "object") {
      throw new RW("handler must be an object");
    }
    if (typeof A.onConnect !== "function") {
      throw new RW("invalid onConnect method");
    }
    if (typeof A.onError !== "function") {
      throw new RW("invalid onError method");
    }
    if (typeof A.onBodySent !== "function" && A.onBodySent !== undefined) {
      throw new RW("invalid onBodySent method");
    }
    if (Q || B === "CONNECT") {
      if (typeof A.onUpgrade !== "function") {
        throw new RW("invalid onUpgrade method");
      }
    } else {
      if (typeof A.onHeaders !== "function") {
        throw new RW("invalid onHeaders method");
      }
      if (typeof A.onData !== "function") {
        throw new RW("invalid onData method");
      }
      if (typeof A.onComplete !== "function") {
        throw new RW("invalid onComplete method");
      }
    }
  }
  function A94(A) {
    return !!A && (!!v$1.isDisturbed(A) || !!A[ja]);
  }
  function B94(A) {
    return !!A && !!v$1.isErrored(A);
  }
  function Q94(A) {
    return !!A && !!v$1.isReadable(A);
  }
  function Z94(A) {
    return {
      localAddress: A.localAddress,
      localPort: A.localPort,
      remoteAddress: A.remoteAddress,
      remotePort: A.remotePort,
      remoteFamily: A.remoteFamily,
      timeout: A.timeout,
      bytesWritten: A.bytesWritten,
      bytesRead: A.bytesRead
    };
  }
  function G94(A) {
    let B;
    return new ReadableStream({
      async start() {
        B = A[Symbol.asyncIterator]();
      },
      async pull(Q) {
        let {
          done: Z,
          value: G
        } = await B.next();
        if (Z) {
          queueMicrotask(() => {
            Q.close();
            Q.byobRequest?.respond(0);
          });
        } else {
          let Y = Buffer.isBuffer(G) ? G : Buffer.from(G);
          if (Y.byteLength) {
            Q.enqueue(new Uint8Array(Y));
          }
        }
        return Q.desiredSize > 0;
      },
      async cancel(Q) {
        await B.return();
      },
      type: "bytes"
    });
  }
  function Y94(A) {
    return A && typeof A === "object" && typeof A.append === "function" && typeof A.delete === "function" && typeof A.get === "function" && typeof A.getAll === "function" && typeof A.has === "function" && typeof A.set === "function" && A[Symbol.toStringTag] === "FormData";
  }
  function I94(A, B) {
    if ("addEventListener" in A) {
      A.addEventListener("abort", B, {
        once: true
      });
      return () => A.removeEventListener("abort", B);
    }
    A.addListener("abort", B);
    return () => A.removeListener("abort", B);
  }
  var W94 = typeof String.prototype.toWellFormed === "function";
  var J94 = typeof String.prototype.isWellFormed === "function";
  function _nA(A) {
    if (W94) {
      return `${A}`.toWellFormed();
    } else {
      return _Q4.toUSVString(A);
    }
  }
  function X94(A) {
    if (J94) {
      return `${A}`.isWellFormed();
    } else {
      return _nA(A) === `${A}`;
    }
  }
  function xnA(A) {
    switch (A) {
      case 34:
      case 40:
      case 41:
      case 44:
      case 47:
      case 58:
      case 59:
      case 60:
      case 61:
      case 62:
      case 63:
      case 64:
      case 91:
      case 92:
      case 93:
      case 123:
      case 125:
        return false;
      default:
        return A >= 33 && A <= 126;
    }
  }
  function F94(A) {
    if (A.length === 0) {
      return false;
    }
    for (let B = 0; B < A.length; ++B) {
      if (!xnA(A.charCodeAt(B))) {
        return false;
      }
    }
    return true;
  }
  var V94 = /[^\t\x20-\x7e\x80-\xff]/;
  function K94(A) {
    return !V94.test(A);
  }
  function H94(A) {
    if (A == null || A === "") {
      return {
        start: 0,
        end: null,
        size: null
      };
    }
    let B = A ? A.match(/^bytes (\d+)-(\d+)\/(\d+)?$/) : null;
    if (B) {
      return {
        start: parseInt(B[1]),
        end: B[2] ? parseInt(B[2]) : null,
        size: B[3] ? parseInt(B[3]) : null
      };
    } else {
      return null;
    }
  }
  function z94(A, B, Q) {
    (A[wQ0] ??= []).push([B, Q]);
    A.on(B, Q);
    return A;
  }
  function D94(A) {
    for (let [B, Q] of A[wQ0] ?? []) {
      A.removeListener(B, Q);
    }
    A[wQ0] = null;
  }
  function C94(A, B, Q) {
    try {
      B.onError(Q);
      c41(B.aborted);
    } catch (Z) {
      A.emit("error", Z);
    }
  }
  var vnA = Object.create(null);
  vnA.enumerable = true;
  var NQ0 = {
    delete: "DELETE",
    DELETE: "DELETE",
    get: "GET",
    GET: "GET",
    head: "HEAD",
    HEAD: "HEAD",
    options: "OPTIONS",
    OPTIONS: "OPTIONS",
    post: "POST",
    POST: "POST",
    put: "PUT",
    PUT: "PUT"
  };
  var bnA = {
    ...NQ0,
    patch: "patch",
    PATCH: "PATCH"
  };
  Object.setPrototypeOf(NQ0, null);
  Object.setPrototypeOf(bnA, null);
  fnA.exports = {
    kEnumerableProperty: vnA,
    nop: uQ4,
    isDisturbed: A94,
    isErrored: B94,
    isReadable: Q94,
    toUSVString: _nA,
    isUSVString: X94,
    isBlobLike: OnA,
    parseOrigin: dQ4,
    parseURL: TnA,
    getServerName: lQ4,
    isStream: b$1,
    isIterable: PnA,
    isAsyncIterable: iQ4,
    isDestroyed: jnA,
    headerNameToString: ynA,
    bufferToLowerCasedHeaderName: rQ4,
    addListener: z94,
    removeAllListeners: D94,
    errorRequest: C94,
    parseRawHeaders: tQ4,
    parseHeaders: oQ4,
    parseKeepAliveTimeout: sQ4,
    destroy: nQ4,
    bodyLength: SnA,
    deepClone: pQ4,
    ReadableStreamFrom: G94,
    isBuffer: knA,
    validateHandler: eQ4,
    getSocketInfo: Z94,
    isFormDataLike: Y94,
    buildURL: mQ4,
    addAbortListener: I94,
    isValidHTTPToken: F94,
    isValidHeaderValue: K94,
    isTokenCharCode: xnA,
    parseRangeHeader: H94,
    normalizedMethodRecordsBase: NQ0,
    normalizedMethodRecords: bnA,
    isValidPort: RnA,
    isHttpOrHttpsPrefixed: x$1,
    nodeMajor: fQ4,
    nodeMinor: hQ4,
    safeHTTPMethods: ["GET", "HEAD", "OPTIONS", "TRACE"],
    wrapRequestBody: gQ4
  };
}