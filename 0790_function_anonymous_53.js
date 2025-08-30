(hd5, Zx0) => {
  var Em1 = Wk0();
  var DBQ = X1("util");
  var Dm1 = X1("path");
  var CBQ = X1("http");
  var UBQ = X1("https");
  var EBQ = X1("url").parse;
  var $BQ = X1("fs");
  var wBQ = X1("stream").Stream;
  var Cm1 = Dk0();
  var qBQ = kk0();
  var NBQ = Ax0();
  var Um1 = Qx0();
  Zx0.exports = Y5;
  DBQ.inherits(Y5, Em1);
  function Y5(A) {
    if (!(this instanceof Y5)) {
      return new Y5(A);
    }
    this._overheadLength = 0;
    this._valueLength = 0;
    this._valuesToMeasure = [];
    Em1.call(this);
    A = A || {};
    for (var B in A) {
      this[B] = A[B];
    }
  }
  Y5.LINE_BREAK = `\r
`;
  Y5.DEFAULT_CONTENT_TYPE = "application/octet-stream";
  Y5.prototype.append = function (A, B, Q) {
    Q = Q || {};
    if (typeof Q == "string") {
      Q = {
        filename: Q
      };
    }
    var Z = Em1.prototype.append.bind(this);
    if (typeof B == "number") {
      B = "" + B;
    }
    if (Array.isArray(B)) {
      this._error(new Error("Arrays are not supported."));
      return;
    }
    var G = this._multiPartHeader(A, B, Q);
    var Y = this._multiPartFooter();
    Z(G);
    Z(B);
    Z(Y);
    this._trackLength(G, B, Q);
  };
  Y5.prototype._trackLength = function (A, B, Q) {
    var Z = 0;
    if (Q.knownLength != null) {
      Z += +Q.knownLength;
    } else if (Buffer.isBuffer(B)) {
      Z = B.length;
    } else if (typeof B === "string") {
      Z = Buffer.byteLength(B);
    }
    this._valueLength += Z;
    this._overheadLength += Buffer.byteLength(A) + Y5.LINE_BREAK.length;
    if (!B || !B.path && (!B.readable || !Object.prototype.hasOwnProperty.call(B, "httpVersion")) && !(B instanceof wBQ)) {
      return;
    }
    if (!Q.knownLength) {
      this._valuesToMeasure.push(B);
    }
  };
  Y5.prototype._lengthRetriever = function (A, B) {
    if (Object.prototype.hasOwnProperty.call(A, "fd")) {
      if (A.end != null && A.end != Infinity && A.start != null) {
        B(null, A.end + 1 - (A.start ? A.start : 0));
      } else {
        $BQ.stat(A.path, function (Q, Z) {
          var G;
          if (Q) {
            B(Q);
            return;
          }
          G = Z.size - (A.start ? A.start : 0);
          B(null, G);
        });
      }
    } else if (Object.prototype.hasOwnProperty.call(A, "httpVersion")) {
      B(null, +A.headers["content-length"]);
    } else if (Object.prototype.hasOwnProperty.call(A, "httpModule")) {
      A.on("response", function (Q) {
        A.pause();
        B(null, +Q.headers["content-length"]);
      });
      A.resume();
    } else {
      B("Unknown stream");
    }
  };
  Y5.prototype._multiPartHeader = function (A, B, Q) {
    if (typeof Q.header == "string") {
      return Q.header;
    }
    var Z = this._getContentDisposition(B, Q);
    var G = this._getContentType(B, Q);
    var Y = "";
    var I = {
      "Content-Disposition": ["form-data", "name=\"" + A + "\""].concat(Z || []),
      "Content-Type": [].concat(G || [])
    };
    if (typeof Q.header == "object") {
      Um1(I, Q.header);
    }
    var W;
    for (var J in I) {
      if (Object.prototype.hasOwnProperty.call(I, J)) {
        W = I[J];
        if (W == null) {
          continue;
        }
        if (!Array.isArray(W)) {
          W = [W];
        }
        if (W.length) {
          Y += J + ": " + W.join("; ") + Y5.LINE_BREAK;
        }
      }
    }
    return "--" + this.getBoundary() + Y5.LINE_BREAK + Y + Y5.LINE_BREAK;
  };
  Y5.prototype._getContentDisposition = function (A, B) {
    var Q;
    var Z;
    if (typeof B.filepath === "string") {
      Q = Dm1.normalize(B.filepath).replace(/\\/g, "/");
    } else if (B.filename || A.name || A.path) {
      Q = Dm1.basename(B.filename || A.name || A.path);
    } else if (A.readable && Object.prototype.hasOwnProperty.call(A, "httpVersion")) {
      Q = Dm1.basename(A.client._httpMessage.path || "");
    }
    if (Q) {
      Z = "filename=\"" + Q + "\"";
    }
    return Z;
  };
  Y5.prototype._getContentType = function (A, B) {
    var Q = B.contentType;
    if (!Q && A.name) {
      Q = Cm1.lookup(A.name);
    }
    if (!Q && A.path) {
      Q = Cm1.lookup(A.path);
    }
    if (!Q && A.readable && Object.prototype.hasOwnProperty.call(A, "httpVersion")) {
      Q = A.headers["content-type"];
    }
    if (!Q && (B.filepath || B.filename)) {
      Q = Cm1.lookup(B.filepath || B.filename);
    }
    if (!Q && typeof A == "object") {
      Q = Y5.DEFAULT_CONTENT_TYPE;
    }
    return Q;
  };
  Y5.prototype._multiPartFooter = function () {
    return function (A) {
      var B = Y5.LINE_BREAK;
      var Q = this._streams.length === 0;
      if (Q) {
        B += this._lastBoundary();
      }
      A(B);
    }.bind(this);
  };
  Y5.prototype._lastBoundary = function () {
    return "--" + this.getBoundary() + "--" + Y5.LINE_BREAK;
  };
  Y5.prototype.getHeaders = function (A) {
    var B;
    var Q = {
      "content-type": "multipart/form-data; boundary=" + this.getBoundary()
    };
    for (B in A) {
      if (Object.prototype.hasOwnProperty.call(A, B)) {
        Q[B.toLowerCase()] = A[B];
      }
    }
    return Q;
  };
  Y5.prototype.setBoundary = function (A) {
    this._boundary = A;
  };
  Y5.prototype.getBoundary = function () {
    if (!this._boundary) {
      this._generateBoundary();
    }
    return this._boundary;
  };
  Y5.prototype.getBuffer = function () {
    var A = new Buffer.alloc(0);
    var B = this.getBoundary();
    for (var Q = 0, Z = this._streams.length; Q < Z; Q++) {
      if (typeof this._streams[Q] !== "function") {
        if (Buffer.isBuffer(this._streams[Q])) {
          A = Buffer.concat([A, this._streams[Q]]);
        } else {
          A = Buffer.concat([A, Buffer.from(this._streams[Q])]);
        }
        if (typeof this._streams[Q] !== "string" || this._streams[Q].substring(2, B.length + 2) !== B) {
          A = Buffer.concat([A, Buffer.from(Y5.LINE_BREAK)]);
        }
      }
    }
    return Buffer.concat([A, Buffer.from(this._lastBoundary())]);
  };
  Y5.prototype._generateBoundary = function () {
    var A = "--------------------------";
    for (var B = 0; B < 24; B++) {
      A += Math.floor(Math.random() * 10).toString(16);
    }
    this._boundary = A;
  };
  Y5.prototype.getLengthSync = function () {
    var A = this._overheadLength + this._valueLength;
    if (this._streams.length) {
      A += this._lastBoundary().length;
    }
    if (!this.hasKnownLength()) {
      this._error(new Error("Cannot calculate proper length in synchronous way."));
    }
    return A;
  };
  Y5.prototype.hasKnownLength = function () {
    var A = true;
    if (this._valuesToMeasure.length) {
      A = false;
    }
    return A;
  };
  Y5.prototype.getLength = function (A) {
    var B = this._overheadLength + this._valueLength;
    if (this._streams.length) {
      B += this._lastBoundary().length;
    }
    if (!this._valuesToMeasure.length) {
      process.nextTick(A.bind(this, null, B));
      return;
    }
    qBQ.parallel(this._valuesToMeasure, this._lengthRetriever, function (Q, Z) {
      if (Q) {
        A(Q);
        return;
      }
      Z.forEach(function (G) {
        B += G;
      });
      A(null, B);
    });
  };
  Y5.prototype.submit = function (A, B) {
    var Q;
    var Z;
    var G = {
      method: "post"
    };
    if (typeof A == "string") {
      A = EBQ(A);
      Z = Um1({
        port: A.port,
        path: A.pathname,
        host: A.hostname,
        protocol: A.protocol
      }, G);
    } else {
      Z = Um1(A, G);
      if (!Z.port) {
        Z.port = Z.protocol == "https:" ? 443 : 80;
      }
    }
    Z.headers = this.getHeaders(A.headers);
    if (Z.protocol == "https:") {
      Q = UBQ.request(Z);
    } else {
      Q = CBQ.request(Z);
    }
    this.getLength(function (Y, I) {
      if (Y && Y !== "Unknown stream") {
        this._error(Y);
        return;
      }
      if (I) {
        Q.setHeader("Content-Length", I);
      }
      this.pipe(Q);
      if (B) {
        var W;
        function J(X, F) {
          Q.removeListener("error", J);
          Q.removeListener("response", W);
          return B.call(this, X, F);
        }
        W = J.bind(this, null);
        Q.on("error", J);
        Q.on("response", W);
      }
    }.bind(this));
    return Q;
  };
  Y5.prototype._error = function (A) {
    if (!this.error) {
      this.error = A;
      this.pause();
      this.emit("error", A);
    }
  };
  Y5.prototype.toString = function () {
    return "[object FormData]";
  };
  NBQ(Y5, "FormData");
}