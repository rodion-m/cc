(Hw, _p2) => {
  Object.defineProperty(Hw, "__esModule", {
    value: true
  });
  function kt(A) {
    if (A && typeof A === "object" && "default" in A) {
      return A.default;
    } else {
      return A;
    }
  }
  var Kw = kt(X1("stream"));
  var Rp2 = kt(X1("http"));
  var tS1 = kt(X1("url"));
  var Tp2 = kt(Np2());
  var IC6 = kt(X1("https"));
  var vu = kt(X1("zlib"));
  var WC6 = Kw.Readable;
  var NP = Symbol("buffer");
  var sF0 = Symbol("type");
  class jt {
    constructor() {
      this[sF0] = "";
      let A = arguments[0];
      let B = arguments[1];
      let Q = [];
      let Z = 0;
      if (A) {
        let Y = A;
        let I = Number(Y.length);
        for (let W = 0; W < I; W++) {
          let J = Y[W];
          let X;
          if (J instanceof Buffer) {
            X = J;
          } else if (ArrayBuffer.isView(J)) {
            X = Buffer.from(J.buffer, J.byteOffset, J.byteLength);
          } else if (J instanceof ArrayBuffer) {
            X = Buffer.from(J);
          } else if (J instanceof jt) {
            X = J[NP];
          } else {
            X = Buffer.from(typeof J === "string" ? J : String(J));
          }
          Z += X.length;
          Q.push(X);
        }
      }
      this[NP] = Buffer.concat(Q);
      let G = B && B.type !== undefined && String(B.type).toLowerCase();
      if (G && !/[^\u0020-\u007E]/.test(G)) {
        this[sF0] = G;
      }
    }
    get size() {
      return this[NP].length;
    }
    get type() {
      return this[sF0];
    }
    text() {
      return Promise.resolve(this[NP].toString());
    }
    arrayBuffer() {
      let A = this[NP];
      let B = A.buffer.slice(A.byteOffset, A.byteOffset + A.byteLength);
      return Promise.resolve(B);
    }
    stream() {
      let A = new WC6();
      A._read = function () {};
      A.push(this[NP]);
      A.push(null);
      return A;
    }
    toString() {
      return "[object Blob]";
    }
    slice() {
      let A = this.size;
      let B = arguments[0];
      let Q = arguments[1];
      let Z;
      let G;
      if (B === undefined) {
        Z = 0;
      } else if (B < 0) {
        Z = Math.max(A + B, 0);
      } else {
        Z = Math.min(B, A);
      }
      if (Q === undefined) {
        G = A;
      } else if (Q < 0) {
        G = Math.max(A + Q, 0);
      } else {
        G = Math.min(Q, A);
      }
      let Y = Math.max(G - Z, 0);
      let W = this[NP].slice(Z, Z + Y);
      let J = new jt([], {
        type: arguments[2]
      });
      J[NP] = W;
      return J;
    }
  }
  Object.defineProperties(jt.prototype, {
    size: {
      enumerable: true
    },
    type: {
      enumerable: true
    },
    slice: {
      enumerable: true
    }
  });
  Object.defineProperty(jt.prototype, Symbol.toStringTag, {
    value: "Blob",
    writable: false,
    enumerable: false,
    configurable: true
  });
  function AX(A, B, Q) {
    Error.call(this, A);
    this.message = A;
    this.type = B;
    if (Q) {
      this.code = this.errno = Q.code;
    }
    Error.captureStackTrace(this, this.constructor);
  }
  AX.prototype = Object.create(Error.prototype);
  AX.prototype.constructor = AX;
  AX.prototype.name = "FetchError";
  var eF0;
  try {
    eF0 = (() => {
      throw new Error("Cannot require module encoding");
    })().convert;
  } catch (A) {}
  var MP = Symbol("Body internals");
  var Lp2 = Kw.PassThrough;
  function gW(A) {
    var B = this;
    var Q = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    var Z = Q.size;
    let G = Z === undefined ? 0 : Z;
    var Y = Q.timeout;
    let I = Y === undefined ? 0 : Y;
    if (A == null) {
      A = null;
    } else if (Pp2(A)) {
      A = Buffer.from(A.toString());
    } else if (N31(A)) ;else if (Buffer.isBuffer(A)) ;else if (Object.prototype.toString.call(A) === "[object ArrayBuffer]") {
      A = Buffer.from(A);
    } else if (ArrayBuffer.isView(A)) {
      A = Buffer.from(A.buffer, A.byteOffset, A.byteLength);
    } else if (A instanceof Kw) ;else {
      A = Buffer.from(String(A));
    }
    this[MP] = {
      body: A,
      disturbed: false,
      error: null
    };
    this.size = G;
    this.timeout = I;
    if (A instanceof Kw) {
      A.on("error", function (W) {
        let J = W.name === "AbortError" ? W : new AX(`Invalid response body while trying to fetch ${B.url}: ${W.message}`, "system", W);
        B[MP].error = J;
      });
    }
  }
  gW.prototype = {
    get body() {
      return this[MP].body;
    },
    get bodyUsed() {
      return this[MP].disturbed;
    },
    arrayBuffer() {
      return Pt.call(this).then(function (A) {
        return A.buffer.slice(A.byteOffset, A.byteOffset + A.byteLength);
      });
    },
    blob() {
      let A = this.headers && this.headers.get("content-type") || "";
      return Pt.call(this).then(function (B) {
        return Object.assign(new jt([], {
          type: A.toLowerCase()
        }), {
          [NP]: B
        });
      });
    },
    json() {
      var A = this;
      return Pt.call(this).then(function (B) {
        try {
          return JSON.parse(B.toString());
        } catch (Q) {
          return gW.Promise.reject(new AX(`invalid json response body at ${A.url} reason: ${Q.message}`, "invalid-json"));
        }
      });
    },
    text() {
      return Pt.call(this).then(function (A) {
        return A.toString();
      });
    },
    buffer() {
      return Pt.call(this);
    },
    textConverted() {
      var A = this;
      return Pt.call(this).then(function (B) {
        return JC6(B, A.headers);
      });
    }
  };
  Object.defineProperties(gW.prototype, {
    body: {
      enumerable: true
    },
    bodyUsed: {
      enumerable: true
    },
    arrayBuffer: {
      enumerable: true
    },
    blob: {
      enumerable: true
    },
    json: {
      enumerable: true
    },
    text: {
      enumerable: true
    }
  });
  gW.mixIn = function (A) {
    for (let B of Object.getOwnPropertyNames(gW.prototype)) {
      if (!(B in A)) {
        let Q = Object.getOwnPropertyDescriptor(gW.prototype, B);
        Object.defineProperty(A, B, Q);
      }
    }
  };
  function Pt() {
    var A = this;
    if (this[MP].disturbed) {
      return gW.Promise.reject(new TypeError(`body used already for: ${this.url}`));
    }
    this[MP].disturbed = true;
    if (this[MP].error) {
      return gW.Promise.reject(this[MP].error);
    }
    let B = this.body;
    if (B === null) {
      return gW.Promise.resolve(Buffer.alloc(0));
    }
    if (N31(B)) {
      B = B.stream();
    }
    if (Buffer.isBuffer(B)) {
      return gW.Promise.resolve(B);
    }
    if (!(B instanceof Kw)) {
      return gW.Promise.resolve(Buffer.alloc(0));
    }
    let Q = [];
    let Z = 0;
    let G = false;
    return new gW.Promise(function (Y, I) {
      let W;
      if (A.timeout) {
        W = setTimeout(function () {
          G = true;
          I(new AX(`Response timeout while trying to fetch ${A.url} (over ${A.timeout}ms)`, "body-timeout"));
        }, A.timeout);
      }
      B.on("error", function (J) {
        if (J.name === "AbortError") {
          G = true;
          I(J);
        } else {
          I(new AX(`Invalid response body while trying to fetch ${A.url}: ${J.message}`, "system", J));
        }
      });
      B.on("data", function (J) {
        if (G || J === null) {
          return;
        }
        if (A.size && Z + J.length > A.size) {
          G = true;
          I(new AX(`content size at ${A.url} over limit: ${A.size}`, "max-size"));
          return;
        }
        Z += J.length;
        Q.push(J);
      });
      B.on("end", function () {
        if (G) {
          return;
        }
        clearTimeout(W);
        try {
          Y(Buffer.concat(Q, Z));
        } catch (J) {
          I(new AX(`Could not create Buffer from response body for ${A.url}: ${J.message}`, "system", J));
        }
      });
    });
  }
  function JC6(A, B) {
    if (typeof eF0 !== "function") {
      throw new Error("The package `encoding` must be installed to use the textConverted() function");
    }
    let Q = B.get("content-type");
    let Z = "utf-8";
    let G;
    let Y;
    if (Q) {
      G = /charset=([^;]*)/i.exec(Q);
    }
    Y = A.slice(0, 1024).toString();
    if (!G && Y) {
      G = /<meta.+?charset=(['"])(.+?)\1/i.exec(Y);
    }
    if (!G && Y) {
      G = /<meta[\s]+?http-equiv=(['"])content-type\1[\s]+?content=(['"])(.+?)\2/i.exec(Y);
      if (!G) {
        G = /<meta[\s]+?content=(['"])(.+?)\1[\s]+?http-equiv=(['"])content-type\3/i.exec(Y);
        if (G) {
          G.pop();
        }
      }
      if (G) {
        G = /charset=(.*)/i.exec(G.pop());
      }
    }
    if (!G && Y) {
      G = /<\?xml.+?encoding=(['"])(.+?)\1/i.exec(Y);
    }
    if (G) {
      Z = G.pop();
      if (Z === "gb2312" || Z === "gbk") {
        Z = "gb18030";
      }
    }
    return eF0(A, "UTF-8", Z).toString();
  }
  function Pp2(A) {
    if (typeof A !== "object" || typeof A.append !== "function" || typeof A.delete !== "function" || typeof A.get !== "function" || typeof A.getAll !== "function" || typeof A.has !== "function" || typeof A.set !== "function") {
      return false;
    }
    return A.constructor.name === "URLSearchParams" || Object.prototype.toString.call(A) === "[object URLSearchParams]" || typeof A.sort === "function";
  }
  function N31(A) {
    return typeof A === "object" && typeof A.arrayBuffer === "function" && typeof A.type === "string" && typeof A.stream === "function" && typeof A.constructor === "function" && typeof A.constructor.name === "string" && /^(Blob|File)$/.test(A.constructor.name) && /^(Blob|File)$/.test(A[Symbol.toStringTag]);
  }
  function Sp2(A) {
    let B;
    let Q;
    let Z = A.body;
    if (A.bodyUsed) {
      throw new Error("cannot clone body after it is used");
    }
    if (Z instanceof Kw && typeof Z.getBoundary !== "function") {
      B = new Lp2();
      Q = new Lp2();
      Z.pipe(B);
      Z.pipe(Q);
      A[MP].body = B;
      Z = Q;
    }
    return Z;
  }
  function jp2(A) {
    if (A === null) {
      return null;
    } else if (typeof A === "string") {
      return "text/plain;charset=UTF-8";
    } else if (Pp2(A)) {
      return "application/x-www-form-urlencoded;charset=UTF-8";
    } else if (N31(A)) {
      return A.type || null;
    } else if (Buffer.isBuffer(A)) {
      return null;
    } else if (Object.prototype.toString.call(A) === "[object ArrayBuffer]") {
      return null;
    } else if (ArrayBuffer.isView(A)) {
      return null;
    } else if (typeof A.getBoundary === "function") {
      return `multipart/form-data;boundary=${A.getBoundary()}`;
    } else if (A instanceof Kw) {
      return null;
    } else {
      return "text/plain;charset=UTF-8";
    }
  }
  function yp2(A) {
    let B = A.body;
    if (B === null) {
      return 0;
    } else if (N31(B)) {
      return B.size;
    } else if (Buffer.isBuffer(B)) {
      return B.length;
    } else if (B && typeof B.getLengthSync === "function") {
      if (B._lengthRetrievers && B._lengthRetrievers.length == 0 || B.hasKnownLength && B.hasKnownLength()) {
        return B.getLengthSync();
      }
      return null;
    } else {
      return null;
    }
  }
  function XC6(A, B) {
    let Q = B.body;
    if (Q === null) {
      A.end();
    } else if (N31(Q)) {
      Q.stream().pipe(A);
    } else if (Buffer.isBuffer(Q)) {
      A.write(Q);
      A.end();
    } else {
      Q.pipe(A);
    }
  }
  gW.Promise = global.Promise;
  var kp2 = /[^\^_`a-zA-Z\-0-9!#$%&'*+.|~]/;
  var AV0 = /[^\t\x20-\x7e\x80-\xff]/;
  function w31(A) {
    A = `${A}`;
    if (kp2.test(A) || A === "") {
      throw new TypeError(`${A} is not a legal HTTP header name`);
    }
  }
  function Mp2(A) {
    A = `${A}`;
    if (AV0.test(A)) {
      throw new TypeError(`${A} is not a legal HTTP header value`);
    }
  }
  function St(A, B) {
    B = B.toLowerCase();
    for (let Q in A) {
      if (Q.toLowerCase() === B) {
        return Q;
      }
    }
    return;
  }
  var zY = Symbol("map");
  class jU {
    constructor(A = undefined) {
      this[zY] = Object.create(null);
      if (A instanceof jU) {
        let B = A.raw();
        let Q = Object.keys(B);
        for (let Z of Q) {
          for (let G of B[Z]) {
            this.append(Z, G);
          }
        }
        return;
      }
      if (A == null) ;else if (typeof A === "object") {
        let B = A[Symbol.iterator];
        if (B != null) {
          if (typeof B !== "function") {
            throw new TypeError("Header pairs must be iterable");
          }
          let Q = [];
          for (let Z of A) {
            if (typeof Z !== "object" || typeof Z[Symbol.iterator] !== "function") {
              throw new TypeError("Each header pair must be iterable");
            }
            Q.push(Array.from(Z));
          }
          for (let Z of Q) {
            if (Z.length !== 2) {
              throw new TypeError("Each header pair must be a name/value tuple");
            }
            this.append(Z[0], Z[1]);
          }
        } else {
          for (let Q of Object.keys(A)) {
            let Z = A[Q];
            this.append(Q, Z);
          }
        }
      } else {
        throw new TypeError("Provided initializer must be an object");
      }
    }
    get(A) {
      A = `${A}`;
      w31(A);
      let B = St(this[zY], A);
      if (B === undefined) {
        return null;
      }
      return this[zY][B].join(", ");
    }
    forEach(A, B = undefined) {
      let Q = BV0(this);
      let Z = 0;
      while (Z < Q.length) {
        var G = Q[Z];
        let Y = G[0];
        let I = G[1];
        A.call(B, I, Y, this);
        Q = BV0(this);
        Z++;
      }
    }
    set(A, B) {
      A = `${A}`;
      B = `${B}`;
      w31(A);
      Mp2(B);
      let Q = St(this[zY], A);
      this[zY][Q !== undefined ? Q : A] = [B];
    }
    append(A, B) {
      A = `${A}`;
      B = `${B}`;
      w31(A);
      Mp2(B);
      let Q = St(this[zY], A);
      if (Q !== undefined) {
        this[zY][Q].push(B);
      } else {
        this[zY][A] = [B];
      }
    }
    has(A) {
      A = `${A}`;
      w31(A);
      return St(this[zY], A) !== undefined;
    }
    delete(A) {
      A = `${A}`;
      w31(A);
      let B = St(this[zY], A);
      if (B !== undefined) {
        delete this[zY][B];
      }
    }
    raw() {
      return this[zY];
    }
    keys() {
      return rF0(this, "key");
    }
    values() {
      return rF0(this, "value");
    }
    [Symbol.iterator]() {
      return rF0(this, "key+value");
    }
  }
  jU.prototype.entries = jU.prototype[Symbol.iterator];
  Object.defineProperty(jU.prototype, Symbol.toStringTag, {
    value: "Headers",
    writable: false,
    enumerable: false,
    configurable: true
  });
  Object.defineProperties(jU.prototype, {
    get: {
      enumerable: true
    },
    forEach: {
      enumerable: true
    },
    set: {
      enumerable: true
    },
    append: {
      enumerable: true
    },
    has: {
      enumerable: true
    },
    delete: {
      enumerable: true
    },
    keys: {
      enumerable: true
    },
    values: {
      enumerable: true
    },
    entries: {
      enumerable: true
    }
  });
  function BV0(A, B = "key+value") {
    return Object.keys(A[zY]).sort().map(B === "key" ? function (Z) {
      return Z.toLowerCase();
    } : B === "value" ? function (Z) {
      return A[zY][Z].join(", ");
    } : function (Z) {
      return [Z.toLowerCase(), A[zY][Z].join(", ")];
    });
  }
  var QV0 = Symbol("internal");
  function rF0(A, B) {
    let Q = Object.create(ZV0);
    Q[QV0] = {
      target: A,
      kind: B,
      index: 0
    };
    return Q;
  }
  var ZV0 = Object.setPrototypeOf({
    next() {
      if (!this || Object.getPrototypeOf(this) !== ZV0) {
        throw new TypeError("Value of `this` is not a HeadersIterator");
      }
      var A = this[QV0];
      let {
        target: B,
        kind: Q,
        index: Z
      } = A;
      let G = BV0(B, Q);
      let Y = G.length;
      if (Z >= Y) {
        return {
          value: undefined,
          done: true
        };
      }
      this[QV0].index = Z + 1;
      return {
        value: G[Z],
        done: false
      };
    }
  }, Object.getPrototypeOf(Object.getPrototypeOf([][Symbol.iterator]())));
  Object.defineProperty(ZV0, Symbol.toStringTag, {
    value: "HeadersIterator",
    writable: false,
    enumerable: false,
    configurable: true
  });
  function FC6(A) {
    let B = Object.assign({
      __proto__: null
    }, A[zY]);
    let Q = St(A[zY], "Host");
    if (Q !== undefined) {
      B[Q] = B[Q][0];
    }
    return B;
  }
  function VC6(A) {
    let B = new jU();
    for (let Q of Object.keys(A)) {
      if (kp2.test(Q)) {
        continue;
      }
      if (Array.isArray(A[Q])) {
        for (let Z of A[Q]) {
          if (AV0.test(Z)) {
            continue;
          }
          if (B[zY][Q] === undefined) {
            B[zY][Q] = [Z];
          } else {
            B[zY][Q].push(Z);
          }
        }
      } else if (!AV0.test(A[Q])) {
        B[zY][Q] = [A[Q]];
      }
    }
    return B;
  }
  var Wx = Symbol("Response internals");
  var KC6 = Rp2.STATUS_CODES;
  class SU {
    constructor(A = null, B = {}) {
      gW.call(this, A, B);
      let Q = B.status || 200;
      let Z = new jU(B.headers);
      if (A != null && !Z.has("Content-Type")) {
        let G = jp2(A);
        if (G) {
          Z.append("Content-Type", G);
        }
      }
      this[Wx] = {
        url: B.url,
        status: Q,
        statusText: B.statusText || KC6[Q],
        headers: Z,
        counter: B.counter
      };
    }
    get url() {
      return this[Wx].url || "";
    }
    get status() {
      return this[Wx].status;
    }
    get ok() {
      return this[Wx].status >= 200 && this[Wx].status < 300;
    }
    get redirected() {
      return this[Wx].counter > 0;
    }
    get statusText() {
      return this[Wx].statusText;
    }
    get headers() {
      return this[Wx].headers;
    }
    clone() {
      return new SU(Sp2(this), {
        url: this.url,
        status: this.status,
        statusText: this.statusText,
        headers: this.headers,
        ok: this.ok,
        redirected: this.redirected
      });
    }
  }
  gW.mixIn(SU.prototype);
  Object.defineProperties(SU.prototype, {
    url: {
      enumerable: true
    },
    status: {
      enumerable: true
    },
    ok: {
      enumerable: true
    },
    redirected: {
      enumerable: true
    },
    statusText: {
      enumerable: true
    },
    headers: {
      enumerable: true
    },
    clone: {
      enumerable: true
    }
  });
  Object.defineProperty(SU.prototype, Symbol.toStringTag, {
    value: "Response",
    writable: false,
    enumerable: false,
    configurable: true
  });
  var LP = Symbol("Request internals");
  var HC6 = tS1.URL || Tp2.URL;
  var zC6 = tS1.parse;
  var DC6 = tS1.format;
  function oF0(A) {
    if (/^[a-zA-Z][a-zA-Z\d+\-.]*:/.exec(A)) {
      A = new HC6(A).toString();
    }
    return zC6(A);
  }
  var CC6 = "destroy" in Kw.Readable.prototype;
  function oS1(A) {
    return typeof A === "object" && typeof A[LP] === "object";
  }
  function UC6(A) {
    let B = A && typeof A === "object" && Object.getPrototypeOf(A);
    return !!B && B.constructor.name === "AbortSignal";
  }
  class Xx {
    constructor(A, B = {}) {
      let Q;
      if (!oS1(A)) {
        if (A && A.href) {
          Q = oF0(A.href);
        } else {
          Q = oF0(`${A}`);
        }
        A = {};
      } else {
        Q = oF0(A.url);
      }
      let Z = B.method || A.method || "GET";
      Z = Z.toUpperCase();
      if ((B.body != null || oS1(A) && A.body !== null) && (Z === "GET" || Z === "HEAD")) {
        throw new TypeError("Request with GET/HEAD method cannot have body");
      }
      let G = B.body ?? (oS1(A) && A.body !== null ? Sp2(A) : null);
      gW.call(this, G, {
        timeout: B.timeout || A.timeout || 0,
        size: B.size || A.size || 0
      });
      let Y = new jU(B.headers || A.headers || {});
      if (G != null && !Y.has("Content-Type")) {
        let W = jp2(G);
        if (W) {
          Y.append("Content-Type", W);
        }
      }
      let I = oS1(A) ? A.signal : null;
      if ("signal" in B) {
        I = B.signal;
      }
      if (I != null && !UC6(I)) {
        throw new TypeError("Expected signal to be an instanceof AbortSignal");
      }
      this[LP] = {
        method: Z,
        redirect: B.redirect || A.redirect || "follow",
        headers: Y,
        parsedURL: Q,
        signal: I
      };
      this.follow = B.follow !== undefined ? B.follow : A.follow !== undefined ? A.follow : 20;
      this.compress = B.compress !== undefined ? B.compress : A.compress !== undefined ? A.compress : true;
      this.counter = B.counter || A.counter || 0;
      this.agent = B.agent || A.agent;
    }
    get method() {
      return this[LP].method;
    }
    get url() {
      return DC6(this[LP].parsedURL);
    }
    get headers() {
      return this[LP].headers;
    }
    get redirect() {
      return this[LP].redirect;
    }
    get signal() {
      return this[LP].signal;
    }
    clone() {
      return new Xx(this);
    }
  }
  gW.mixIn(Xx.prototype);
  Object.defineProperty(Xx.prototype, Symbol.toStringTag, {
    value: "Request",
    writable: false,
    enumerable: false,
    configurable: true
  });
  Object.defineProperties(Xx.prototype, {
    method: {
      enumerable: true
    },
    url: {
      enumerable: true
    },
    headers: {
      enumerable: true
    },
    redirect: {
      enumerable: true
    },
    clone: {
      enumerable: true
    },
    signal: {
      enumerable: true
    }
  });
  function EC6(A) {
    let B = A[LP].parsedURL;
    let Q = new jU(A[LP].headers);
    if (!Q.has("Accept")) {
      Q.set("Accept", "*/*");
    }
    if (!B.protocol || !B.hostname) {
      throw new TypeError("Only absolute URLs are supported");
    }
    if (!/^https?:$/.test(B.protocol)) {
      throw new TypeError("Only HTTP(S) protocols are supported");
    }
    if (A.signal && A.body instanceof Kw.Readable && !CC6) {
      throw new Error("Cancellation of streamed requests with AbortSignal is not supported in node < 8");
    }
    let Z = null;
    if (A.body == null && /^(POST|PUT)$/i.test(A.method)) {
      Z = "0";
    }
    if (A.body != null) {
      let Y = yp2(A);
      if (typeof Y === "number") {
        Z = String(Y);
      }
    }
    if (Z) {
      Q.set("Content-Length", Z);
    }
    if (!Q.has("User-Agent")) {
      Q.set("User-Agent", "node-fetch/1.0 (+https://github.com/bitinn/node-fetch)");
    }
    if (A.compress && !Q.has("Accept-Encoding")) {
      Q.set("Accept-Encoding", "gzip,deflate");
    }
    let G = A.agent;
    if (typeof G === "function") {
      G = G(B);
    }
    return Object.assign({}, B, {
      method: A.method,
      headers: FC6(Q),
      agent: G
    });
  }
  function yt(A) {
    Error.call(this, A);
    this.type = "aborted";
    this.message = A;
    Error.captureStackTrace(this, this.constructor);
  }
  yt.prototype = Object.create(Error.prototype);
  yt.prototype.constructor = yt;
  yt.prototype.name = "AbortError";
  var q31 = tS1.URL || Tp2.URL;
  var Op2 = Kw.PassThrough;
  var $C6 = function A(B, Q) {
    let Z = new q31(Q).hostname;
    let G = new q31(B).hostname;
    return Z === G || Z[Z.length - G.length - 1] === "." && Z.endsWith(G);
  };
  var wC6 = function A(B, Q) {
    let Z = new q31(Q).protocol;
    let G = new q31(B).protocol;
    return Z === G;
  };
  function Jx(A, B) {
    if (!Jx.Promise) {
      throw new Error("native promise missing, set fetch.Promise to your favorite alternative");
    }
    gW.Promise = Jx.Promise;
    return new Jx.Promise(function (Q, Z) {
      let G = new Xx(A, B);
      let Y = EC6(G);
      let I = (Y.protocol === "https:" ? IC6 : Rp2).request;
      let W = G.signal;
      let J = null;
      let X = function z() {
        let D = new yt("The user aborted a request.");
        Z(D);
        if (G.body && G.body instanceof Kw.Readable) {
          tF0(G.body, D);
        }
        if (!J || !J.body) {
          return;
        }
        J.body.emit("error", D);
      };
      if (W && W.aborted) {
        X();
        return;
      }
      let F = function z() {
        X();
        H();
      };
      let V = I(Y);
      let K;
      if (W) {
        W.addEventListener("abort", F);
      }
      function H() {
        V.abort();
        if (W) {
          W.removeEventListener("abort", F);
        }
        clearTimeout(K);
      }
      if (G.timeout) {
        V.once("socket", function (z) {
          K = setTimeout(function () {
            Z(new AX(`network timeout at: ${G.url}`, "request-timeout"));
            H();
          }, G.timeout);
        });
      }
      V.on("error", function (z) {
        Z(new AX(`request to ${G.url} failed, reason: ${z.message}`, "system", z));
        if (J && J.body) {
          tF0(J.body, z);
        }
        H();
      });
      qC6(V, function (z) {
        if (W && W.aborted) {
          return;
        }
        if (J && J.body) {
          tF0(J.body, z);
        }
      });
      if (parseInt(process.version.substring(1)) < 14) {
        V.on("socket", function (z) {
          z.addListener("close", function (D) {
            let C = z.listenerCount("data") > 0;
            if (J && C && !D && (!W || !W.aborted)) {
              let w = new Error("Premature close");
              w.code = "ERR_STREAM_PREMATURE_CLOSE";
              J.body.emit("error", w);
            }
          });
        });
      }
      V.on("response", function (z) {
        clearTimeout(K);
        let D = VC6(z.headers);
        if (Jx.isRedirect(z.statusCode)) {
          let T = D.get("Location");
          let M = null;
          try {
            M = T === null ? null : new q31(T, G.url).toString();
          } catch (P) {
            if (G.redirect !== "manual") {
              Z(new AX(`uri requested responds with an invalid redirect URL: ${T}`, "invalid-redirect"));
              H();
              return;
            }
          }
          switch (G.redirect) {
            case "error":
              Z(new AX(`uri requested responds with a redirect, redirect mode is set to error: ${G.url}`, "no-redirect"));
              H();
              return;
            case "manual":
              if (M !== null) {
                try {
                  D.set("Location", M);
                } catch (_) {
                  Z(_);
                }
              }
              break;
            case "follow":
              if (M === null) {
                break;
              }
              if (G.counter >= G.follow) {
                Z(new AX(`maximum redirect reached at: ${G.url}`, "max-redirect"));
                H();
                return;
              }
              let P = {
                headers: new jU(G.headers),
                follow: G.follow,
                counter: G.counter + 1,
                agent: G.agent,
                compress: G.compress,
                method: G.method,
                body: G.body,
                signal: G.signal,
                timeout: G.timeout,
                size: G.size
              };
              if (!$C6(G.url, M) || !wC6(G.url, M)) {
                for (let _ of ["authorization", "www-authenticate", "cookie", "cookie2"]) {
                  P.headers.delete(_);
                }
              }
              if (z.statusCode !== 303 && G.body && yp2(G) === null) {
                Z(new AX("Cannot follow redirect with body being a readable stream", "unsupported-redirect"));
                H();
                return;
              }
              if (z.statusCode === 303 || (z.statusCode === 301 || z.statusCode === 302) && G.method === "POST") {
                P.method = "GET";
                P.body = undefined;
                P.headers.delete("content-length");
              }
              Q(Jx(new Xx(M, P)));
              H();
              return;
          }
        }
        z.once("end", function () {
          if (W) {
            W.removeEventListener("abort", F);
          }
        });
        let C = z.pipe(new Op2());
        let w = {
          url: G.url,
          status: z.statusCode,
          statusText: z.statusMessage,
          headers: D,
          size: G.size,
          timeout: G.timeout,
          counter: G.counter
        };
        let L = D.get("Content-Encoding");
        if (!G.compress || G.method === "HEAD" || L === null || z.statusCode === 204 || z.statusCode === 304) {
          J = new SU(C, w);
          Q(J);
          return;
        }
        let N = {
          flush: vu.Z_SYNC_FLUSH,
          finishFlush: vu.Z_SYNC_FLUSH
        };
        if (L == "gzip" || L == "x-gzip") {
          C = C.pipe(vu.createGunzip(N));
          J = new SU(C, w);
          Q(J);
          return;
        }
        if (L == "deflate" || L == "x-deflate") {
          let T = z.pipe(new Op2());
          T.once("data", function (M) {
            if ((M[0] & 15) === 8) {
              C = C.pipe(vu.createInflate());
            } else {
              C = C.pipe(vu.createInflateRaw());
            }
            J = new SU(C, w);
            Q(J);
          });
          T.on("end", function () {
            if (!J) {
              J = new SU(C, w);
              Q(J);
            }
          });
          return;
        }
        if (L == "br" && typeof vu.createBrotliDecompress === "function") {
          C = C.pipe(vu.createBrotliDecompress());
          J = new SU(C, w);
          Q(J);
          return;
        }
        J = new SU(C, w);
        Q(J);
      });
      XC6(V, G);
    });
  }
  function qC6(A, B) {
    let Q;
    A.on("socket", function (Z) {
      Q = Z;
    });
    A.on("response", function (Z) {
      let G = Z.headers;
      if (G["transfer-encoding"] === "chunked" && !G["content-length"]) {
        Z.once("close", function (Y) {
          if (Q && Q.listenerCount("data") > 0 && !Y) {
            let W = new Error("Premature close");
            W.code = "ERR_STREAM_PREMATURE_CLOSE";
            B(W);
          }
        });
      }
    });
  }
  function tF0(A, B) {
    if (A.destroy) {
      A.destroy(B);
    } else {
      A.emit("error", B);
      A.end();
    }
  }
  Jx.isRedirect = function (A) {
    return A === 301 || A === 302 || A === 303 || A === 307 || A === 308;
  };
  Jx.Promise = global.Promise;
  _p2.exports = Hw = Jx;
  Object.defineProperty(Hw, "__esModule", {
    value: true
  });
  Hw.default = Hw;
  Hw.Headers = jU;
  Hw.Request = Xx;
  Hw.Response = SU;
  Hw.FetchError = AX;
  Hw.AbortError = yt;
}