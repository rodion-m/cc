(um5, Qk0) => {
  var Bk0 = X1("stream").Stream;
  var bAQ = X1("util");
  Qk0.exports = Q$;
  function Q$() {
    this.source = null;
    this.dataSize = 0;
    this.maxDataSize = 1048576;
    this.pauseStream = true;
    this._maxDataSizeExceeded = false;
    this._released = false;
    this._bufferedEvents = [];
  }
  bAQ.inherits(Q$, Bk0);
  Q$.create = function (A, B) {
    var Q = new this();
    B = B || {};
    for (var Z in B) {
      Q[Z] = B[Z];
    }
    Q.source = A;
    var G = A.emit;
    A.emit = function () {
      Q._handleEmit(arguments);
      return G.apply(A, arguments);
    };
    A.on("error", function () {});
    if (Q.pauseStream) {
      A.pause();
    }
    return Q;
  };
  Object.defineProperty(Q$.prototype, "readable", {
    configurable: true,
    enumerable: true,
    get: function () {
      return this.source.readable;
    }
  });
  Q$.prototype.setEncoding = function () {
    return this.source.setEncoding.apply(this.source, arguments);
  };
  Q$.prototype.resume = function () {
    if (!this._released) {
      this.release();
    }
    this.source.resume();
  };
  Q$.prototype.pause = function () {
    this.source.pause();
  };
  Q$.prototype.release = function () {
    this._released = true;
    this._bufferedEvents.forEach(function (A) {
      this.emit.apply(this, A);
    }.bind(this));
    this._bufferedEvents = [];
  };
  Q$.prototype.pipe = function () {
    var A = Bk0.prototype.pipe.apply(this, arguments);
    this.resume();
    return A;
  };
  Q$.prototype._handleEmit = function (A) {
    if (this._released) {
      this.emit.apply(this, A);
      return;
    }
    if (A[0] === "data") {
      this.dataSize += A[1].length;
      this._checkIfMaxDataSizeExceeded();
    }
    this._bufferedEvents.push(A);
  };
  Q$.prototype._checkIfMaxDataSizeExceeded = function () {
    if (this._maxDataSizeExceeded) {
      return;
    }
    if (this.dataSize <= this.maxDataSize) {
      return;
    }
    this._maxDataSizeExceeded = true;
    var A = "DelayedStream#maxDataSize of " + this.maxDataSize + " bytes exceeded.";
    this.emit("error", new Error(A));
  };
}