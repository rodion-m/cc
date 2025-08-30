(mm5, Ik0) => {
  var fAQ = X1("util");
  var Yk0 = X1("stream").Stream;
  var Gk0 = Zk0();
  Ik0.exports = DG;
  function DG() {
    this.writable = false;
    this.readable = true;
    this.dataSize = 0;
    this.maxDataSize = 2097152;
    this.pauseStreams = true;
    this._released = false;
    this._streams = [];
    this._currentStream = null;
    this._insideLoop = false;
    this._pendingNext = false;
  }
  fAQ.inherits(DG, Yk0);
  DG.create = function (A) {
    var B = new this();
    A = A || {};
    for (var Q in A) {
      B[Q] = A[Q];
    }
    return B;
  };
  DG.isStreamLike = function (A) {
    return typeof A !== "function" && typeof A !== "string" && typeof A !== "boolean" && typeof A !== "number" && !Buffer.isBuffer(A);
  };
  DG.prototype.append = function (A) {
    var B = DG.isStreamLike(A);
    if (B) {
      if (!(A instanceof Gk0)) {
        var Q = Gk0.create(A, {
          maxDataSize: Infinity,
          pauseStream: this.pauseStreams
        });
        A.on("data", this._checkDataSize.bind(this));
        A = Q;
      }
      this._handleErrors(A);
      if (this.pauseStreams) {
        A.pause();
      }
    }
    this._streams.push(A);
    return this;
  };
  DG.prototype.pipe = function (A, B) {
    Yk0.prototype.pipe.call(this, A, B);
    this.resume();
    return A;
  };
  DG.prototype._getNext = function () {
    this._currentStream = null;
    if (this._insideLoop) {
      this._pendingNext = true;
      return;
    }
    this._insideLoop = true;
    try {
      do {
        this._pendingNext = false;
        this._realGetNext();
      } while (this._pendingNext);
    } finally {
      this._insideLoop = false;
    }
  };
  DG.prototype._realGetNext = function () {
    var A = this._streams.shift();
    if (typeof A == "undefined") {
      this.end();
      return;
    }
    if (typeof A !== "function") {
      this._pipeNext(A);
      return;
    }
    var B = A;
    B(function (Q) {
      var Z = DG.isStreamLike(Q);
      if (Z) {
        Q.on("data", this._checkDataSize.bind(this));
        this._handleErrors(Q);
      }
      this._pipeNext(Q);
    }.bind(this));
  };
  DG.prototype._pipeNext = function (A) {
    this._currentStream = A;
    var B = DG.isStreamLike(A);
    if (B) {
      A.on("end", this._getNext.bind(this));
      A.pipe(this, {
        end: false
      });
      return;
    }
    var Q = A;
    this.write(Q);
    this._getNext();
  };
  DG.prototype._handleErrors = function (A) {
    var B = this;
    A.on("error", function (Q) {
      B._emitError(Q);
    });
  };
  DG.prototype.write = function (A) {
    this.emit("data", A);
  };
  DG.prototype.pause = function () {
    if (!this.pauseStreams) {
      return;
    }
    if (this.pauseStreams && this._currentStream && typeof this._currentStream.pause == "function") {
      this._currentStream.pause();
    }
    this.emit("pause");
  };
  DG.prototype.resume = function () {
    if (!this._released) {
      this._released = true;
      this.writable = true;
      this._getNext();
    }
    if (this.pauseStreams && this._currentStream && typeof this._currentStream.resume == "function") {
      this._currentStream.resume();
    }
    this.emit("resume");
  };
  DG.prototype.end = function () {
    this._reset();
    this.emit("end");
  };
  DG.prototype.destroy = function () {
    this._reset();
    this.emit("close");
  };
  DG.prototype._reset = function () {
    this.writable = false;
    this._streams = [];
    this._currentStream = null;
  };
  DG.prototype._checkDataSize = function () {
    this._updateDataSize();
    if (this.dataSize <= this.maxDataSize) {
      return;
    }
    var A = "DelayedStream#maxDataSize of " + this.maxDataSize + " bytes exceeded.";
    this._emitError(new Error(A));
  };
  DG.prototype._updateDataSize = function () {
    this.dataSize = 0;
    var A = this;
    this._streams.forEach(function (B) {
      if (!B.dataSize) {
        return;
      }
      A.dataSize += B.dataSize;
    });
    if (this._currentStream && this._currentStream.dataSize) {
      this.dataSize += this._currentStream.dataSize;
    }
  };
  DG.prototype._emitError = function (A) {
    this._reset();
    this.emit("error", A);
  };
}