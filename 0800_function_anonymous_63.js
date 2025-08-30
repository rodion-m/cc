(sc5, lm1) => {
  var D21 = X1("url");
  var z21 = D21.URL;
  var _QQ = X1("http");
  var xQQ = X1("https");
  var fm1 = X1("stream").Writable;
  var hm1 = X1("assert");
  var bx0 = vx0();
  (function A() {
    var B = typeof process !== "undefined";
    var Q = typeof window !== "undefined" && typeof document !== "undefined";
    var Z = Gf(Error.captureStackTrace);
    if (!B && (Q || !Z)) {
      console.warn("The follow-redirects package should be excluded from browser builds.");
    }
  })();
  var gm1 = false;
  try {
    hm1(new z21(""));
  } catch (A) {
    gm1 = A.code === "ERR_INVALID_URL";
  }
  var vQQ = ["auth", "host", "hostname", "href", "path", "pathname", "port", "protocol", "query", "search", "hash"];
  var um1 = ["abort", "aborted", "connect", "error", "socket", "timeout"];
  var mm1 = Object.create(null);
  um1.forEach(function (A) {
    mm1[A] = function (B, Q, Z) {
      this._redirectable.emit(A, B, Q, Z);
    };
  });
  var xm1 = C21("ERR_INVALID_URL", "Invalid URL", TypeError);
  var vm1 = C21("ERR_FR_REDIRECTION_FAILURE", "Redirected request failed");
  var bQQ = C21("ERR_FR_TOO_MANY_REDIRECTS", "Maximum number of redirects exceeded", vm1);
  var fQQ = C21("ERR_FR_MAX_BODY_LENGTH_EXCEEDED", "Request body larger than maxBodyLength limit");
  var hQQ = C21("ERR_STREAM_WRITE_AFTER_END", "write after end");
  var gQQ = fm1.prototype.destroy || hx0;
  function zK(A, B) {
    fm1.call(this);
    this._sanitizeOptions(A);
    this._options = A;
    this._ended = false;
    this._ending = false;
    this._redirectCount = 0;
    this._redirects = [];
    this._requestBodyLength = 0;
    this._requestBodyBuffers = [];
    if (B) {
      this.on("response", B);
    }
    var Q = this;
    this._onNativeResponse = function (Z) {
      try {
        Q._processResponse(Z);
      } catch (G) {
        Q.emit("error", G instanceof vm1 ? G : new vm1({
          cause: G
        }));
      }
    };
    this._performRequest();
  }
  zK.prototype = Object.create(fm1.prototype);
  zK.prototype.abort = function () {
    cm1(this._currentRequest);
    this._currentRequest.abort();
    this.emit("abort");
  };
  zK.prototype.destroy = function (A) {
    cm1(this._currentRequest, A);
    gQQ.call(this, A);
    return this;
  };
  zK.prototype.write = function (A, B, Q) {
    if (this._ending) {
      throw new hQQ();
    }
    if (!Zf(A) && !dQQ(A)) {
      throw new TypeError("data should be a string, Buffer or Uint8Array");
    }
    if (Gf(B)) {
      Q = B;
      B = null;
    }
    if (A.length === 0) {
      if (Q) {
        Q();
      }
      return;
    }
    if (this._requestBodyLength + A.length <= this._options.maxBodyLength) {
      this._requestBodyLength += A.length;
      this._requestBodyBuffers.push({
        data: A,
        encoding: B
      });
      this._currentRequest.write(A, B, Q);
    } else {
      this.emit("error", new fQQ());
      this.abort();
    }
  };
  zK.prototype.end = function (A, B, Q) {
    if (Gf(A)) {
      Q = A;
      A = B = null;
    } else if (Gf(B)) {
      Q = B;
      B = null;
    }
    if (!A) {
      this._ended = this._ending = true;
      this._currentRequest.end(null, null, Q);
    } else {
      var Z = this;
      var G = this._currentRequest;
      this.write(A, B, function () {
        Z._ended = true;
        G.end(null, null, Q);
      });
      this._ending = true;
    }
  };
  zK.prototype.setHeader = function (A, B) {
    this._options.headers[A] = B;
    this._currentRequest.setHeader(A, B);
  };
  zK.prototype.removeHeader = function (A) {
    delete this._options.headers[A];
    this._currentRequest.removeHeader(A);
  };
  zK.prototype.setTimeout = function (A, B) {
    var Q = this;
    function Z(I) {
      I.setTimeout(A);
      I.removeListener("timeout", I.destroy);
      I.addListener("timeout", I.destroy);
    }
    function G(I) {
      if (Q._timeout) {
        clearTimeout(Q._timeout);
      }
      Q._timeout = setTimeout(function () {
        Q.emit("timeout");
        Y();
      }, A);
      Z(I);
    }
    function Y() {
      if (Q._timeout) {
        clearTimeout(Q._timeout);
        Q._timeout = null;
      }
      Q.removeListener("abort", Y);
      Q.removeListener("error", Y);
      Q.removeListener("response", Y);
      Q.removeListener("close", Y);
      if (B) {
        Q.removeListener("timeout", B);
      }
      if (!Q.socket) {
        Q._currentRequest.removeListener("socket", G);
      }
    }
    if (B) {
      this.on("timeout", B);
    }
    if (this.socket) {
      G(this.socket);
    } else {
      this._currentRequest.once("socket", G);
    }
    this.on("socket", Z);
    this.on("abort", Y);
    this.on("error", Y);
    this.on("response", Y);
    this.on("close", Y);
    return this;
  };
  ["flushHeaders", "getHeader", "setNoDelay", "setSocketKeepAlive"].forEach(function (A) {
    zK.prototype[A] = function (B, Q) {
      return this._currentRequest[A](B, Q);
    };
  });
  ["aborted", "connection", "socket"].forEach(function (A) {
    Object.defineProperty(zK.prototype, A, {
      get: function () {
        return this._currentRequest[A];
      }
    });
  });
  zK.prototype._sanitizeOptions = function (A) {
    if (!A.headers) {
      A.headers = {};
    }
    if (A.host) {
      if (!A.hostname) {
        A.hostname = A.host;
      }
      delete A.host;
    }
    if (!A.pathname && A.path) {
      var B = A.path.indexOf("?");
      if (B < 0) {
        A.pathname = A.path;
      } else {
        A.pathname = A.path.substring(0, B);
        A.search = A.path.substring(B);
      }
    }
  };
  zK.prototype._performRequest = function () {
    var A = this._options.protocol;
    var B = this._options.nativeProtocols[A];
    if (!B) {
      throw new TypeError("Unsupported protocol " + A);
    }
    if (this._options.agents) {
      var Q = A.slice(0, -1);
      this._options.agent = this._options.agents[Q];
    }
    var Z = this._currentRequest = B.request(this._options, this._onNativeResponse);
    Z._redirectable = this;
    for (var G of um1) {
      Z.on(G, mm1[G]);
    }
    this._currentUrl = /^\//.test(this._options.path) ? D21.format(this._options) : this._options.path;
    if (this._isRedirect) {
      var Y = 0;
      var I = this;
      var W = this._requestBodyBuffers;
      (function J(X) {
        if (Z === I._currentRequest) {
          if (X) {
            I.emit("error", X);
          } else if (Y < W.length) {
            var F = W[Y++];
            if (!Z.finished) {
              Z.write(F.data, F.encoding, J);
            }
          } else if (I._ended) {
            Z.end();
          }
        }
      })();
    }
  };
  zK.prototype._processResponse = function (A) {
    var B = A.statusCode;
    if (this._options.trackRedirects) {
      this._redirects.push({
        url: this._currentUrl,
        headers: A.headers,
        statusCode: B
      });
    }
    var Q = A.headers.location;
    if (!Q || this._options.followRedirects === false || B < 300 || B >= 400) {
      A.responseUrl = this._currentUrl;
      A.redirects = this._redirects;
      this.emit("response", A);
      this._requestBodyBuffers = [];
      return;
    }
    cm1(this._currentRequest);
    A.destroy();
    if (++this._redirectCount > this._options.maxRedirects) {
      throw new bQQ();
    }
    var Z;
    var G = this._options.beforeRedirect;
    if (G) {
      Z = Object.assign({
        Host: A.req.getHeader("host")
      }, this._options.headers);
    }
    var Y = this._options.method;
    if ((B === 301 || B === 302) && this._options.method === "POST" || B === 303 && !/^(?:GET|HEAD)$/.test(this._options.method)) {
      this._options.method = "GET";
      this._requestBodyBuffers = [];
      _m1(/^content-/i, this._options.headers);
    }
    var I = _m1(/^host$/i, this._options.headers);
    var W = dm1(this._currentUrl);
    var J = I || W.host;
    var X = /^\w+:/.test(Q) ? this._currentUrl : D21.format(Object.assign(W, {
      host: J
    }));
    var F = uQQ(Q, X);
    bx0("redirecting to", F.href);
    this._isRedirect = true;
    bm1(F, this._options);
    if (F.protocol !== W.protocol && F.protocol !== "https:" || F.host !== J && !mQQ(F.host, J)) {
      _m1(/^(?:(?:proxy-)?authorization|cookie)$/i, this._options.headers);
    }
    if (Gf(G)) {
      var V = {
        headers: A.headers,
        statusCode: B
      };
      var K = {
        url: X,
        method: Y,
        headers: Z
      };
      G(this._options, V, K);
      this._sanitizeOptions(this._options);
    }
    this._performRequest();
  };
  function fx0(A) {
    var B = {
      maxRedirects: 21,
      maxBodyLength: 10485760
    };
    var Q = {};
    Object.keys(A).forEach(function (Z) {
      var G = Z + ":";
      var Y = Q[G] = A[Z];
      var I = B[Z] = Object.create(Y);
      function W(X, F, V) {
        if (cQQ(X)) {
          X = bm1(X);
        } else if (Zf(X)) {
          X = bm1(dm1(X));
        } else {
          V = F;
          F = gx0(X);
          X = {
            protocol: G
          };
        }
        if (Gf(F)) {
          V = F;
          F = null;
        }
        F = Object.assign({
          maxRedirects: B.maxRedirects,
          maxBodyLength: B.maxBodyLength
        }, X, F);
        F.nativeProtocols = Q;
        if (!Zf(F.host) && !Zf(F.hostname)) {
          F.hostname = "::1";
        }
        hm1.equal(F.protocol, G, "protocol mismatch");
        bx0("options", F);
        return new zK(F, V);
      }
      function J(X, F, V) {
        var K = I.request(X, F, V);
        K.end();
        return K;
      }
      Object.defineProperties(I, {
        request: {
          value: W,
          configurable: true,
          enumerable: true,
          writable: true
        },
        get: {
          value: J,
          configurable: true,
          enumerable: true,
          writable: true
        }
      });
    });
    return B;
  }
  function hx0() {}
  function dm1(A) {
    var B;
    if (gm1) {
      B = new z21(A);
    } else {
      B = gx0(D21.parse(A));
      if (!Zf(B.protocol)) {
        throw new xm1({
          input: A
        });
      }
    }
    return B;
  }
  function uQQ(A, B) {
    if (gm1) {
      return new z21(A, B);
    } else {
      return dm1(D21.resolve(B, A));
    }
  }
  function gx0(A) {
    if (/^\[/.test(A.hostname) && !/^\[[:0-9a-f]+\]$/i.test(A.hostname)) {
      throw new xm1({
        input: A.href || A
      });
    }
    if (/^\[/.test(A.host) && !/^\[[:0-9a-f]+\](:\d+)?$/i.test(A.host)) {
      throw new xm1({
        input: A.href || A
      });
    }
    return A;
  }
  function bm1(A, B) {
    var Q = B || {};
    for (var Z of vQQ) {
      Q[Z] = A[Z];
    }
    if (Q.hostname.startsWith("[")) {
      Q.hostname = Q.hostname.slice(1, -1);
    }
    if (Q.port !== "") {
      Q.port = Number(Q.port);
    }
    Q.path = Q.search ? Q.pathname + Q.search : Q.pathname;
    return Q;
  }
  function _m1(A, B) {
    var Q;
    for (var Z in B) {
      if (A.test(Z)) {
        Q = B[Z];
        delete B[Z];
      }
    }
    if (Q === null || typeof Q === "undefined") {
      return undefined;
    } else {
      return String(Q).trim();
    }
  }
  function C21(A, B, Q) {
    function Z(G) {
      if (Gf(Error.captureStackTrace)) {
        Error.captureStackTrace(this, this.constructor);
      }
      Object.assign(this, G || {});
      this.code = A;
      this.message = this.cause ? B + ": " + this.cause.message : B;
    }
    Z.prototype = new (Q || Error)();
    Object.defineProperties(Z.prototype, {
      constructor: {
        value: Z,
        enumerable: false
      },
      name: {
        value: "Error [" + A + "]",
        enumerable: false
      }
    });
    return Z;
  }
  function cm1(A, B) {
    for (var Q of um1) {
      A.removeListener(Q, mm1[Q]);
    }
    A.on("error", hx0);
    A.destroy(B);
  }
  function mQQ(A, B) {
    hm1(Zf(A) && Zf(B));
    var Q = A.length - B.length - 1;
    return Q > 0 && A[Q] === "." && A.endsWith(B);
  }
  function Zf(A) {
    return typeof A === "string" || A instanceof String;
  }
  function Gf(A) {
    return typeof A === "function";
  }
  function dQQ(A) {
    return typeof A === "object" && "length" in A;
  }
  function cQQ(A) {
    return z21 && A instanceof z21;
  }
  lm1.exports = fx0({
    http: _QQ,
    https: xQQ
  });
  lm1.exports.wrap = fx0;
}