(Z48, Z5A) => {
  var Q5A = X1("stream").Stream;
  Z5A.exports = u29;
  function u29(A) {
    return {
      ReadStream: B,
      WriteStream: Q
    };
    function B(Z, G) {
      if (!(this instanceof B)) {
        return new B(Z, G);
      }
      Q5A.call(this);
      var Y = this;
      this.path = Z;
      this.fd = null;
      this.readable = true;
      this.paused = false;
      this.flags = "r";
      this.mode = 438;
      this.bufferSize = 65536;
      G = G || {};
      var I = Object.keys(G);
      for (var W = 0, J = I.length; W < J; W++) {
        var X = I[W];
        this[X] = G[X];
      }
      if (this.encoding) {
        this.setEncoding(this.encoding);
      }
      if (this.start !== undefined) {
        if (typeof this.start !== "number") {
          throw TypeError("start must be a Number");
        }
        if (this.end === undefined) {
          this.end = Infinity;
        } else if (typeof this.end !== "number") {
          throw TypeError("end must be a Number");
        }
        if (this.start > this.end) {
          throw new Error("start must be <= end");
        }
        this.pos = this.start;
      }
      if (this.fd !== null) {
        process.nextTick(function () {
          Y._read();
        });
        return;
      }
      A.open(this.path, this.flags, this.mode, function (F, V) {
        if (F) {
          Y.emit("error", F);
          Y.readable = false;
          return;
        }
        Y.fd = V;
        Y.emit("open", V);
        Y._read();
      });
    }
    function Q(Z, G) {
      if (!(this instanceof Q)) {
        return new Q(Z, G);
      }
      Q5A.call(this);
      this.path = Z;
      this.fd = null;
      this.writable = true;
      this.flags = "w";
      this.encoding = "binary";
      this.mode = 438;
      this.bytesWritten = 0;
      G = G || {};
      var Y = Object.keys(G);
      for (var I = 0, W = Y.length; I < W; I++) {
        var J = Y[I];
        this[J] = G[J];
      }
      if (this.start !== undefined) {
        if (typeof this.start !== "number") {
          throw TypeError("start must be a Number");
        }
        if (this.start < 0) {
          throw new Error("start must be >= zero");
        }
        this.pos = this.start;
      }
      this.busy = false;
      this._queue = [];
      if (this.fd === null) {
        this._open = A.open;
        this._queue.push([this._open, this.path, this.flags, this.mode, undefined]);
        this.flush();
      }
    }
  }
}