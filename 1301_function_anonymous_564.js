(I48, X5A) => {
  function JC(A, B) {
    if (typeof B === "boolean") {
      B = {
        forever: B
      };
    }
    this._originalTimeouts = JSON.parse(JSON.stringify(A));
    this._timeouts = A;
    this._options = B || {};
    this._maxRetryTime = B && B.maxRetryTime || Infinity;
    this._fn = null;
    this._errors = [];
    this._attempts = 1;
    this._operationTimeout = null;
    this._operationTimeoutCb = null;
    this._timeout = null;
    this._operationStart = null;
    if (this._options.forever) {
      this._cachedTimeouts = this._timeouts.slice(0);
    }
  }
  X5A.exports = JC;
  JC.prototype.reset = function () {
    this._attempts = 1;
    this._timeouts = this._originalTimeouts;
  };
  JC.prototype.stop = function () {
    if (this._timeout) {
      clearTimeout(this._timeout);
    }
    this._timeouts = [];
    this._cachedTimeouts = null;
  };
  JC.prototype.retry = function (A) {
    if (this._timeout) {
      clearTimeout(this._timeout);
    }
    if (!A) {
      return false;
    }
    var B = new Date().getTime();
    if (A && B - this._operationStart >= this._maxRetryTime) {
      this._errors.unshift(new Error("RetryOperation timeout occurred"));
      return false;
    }
    this._errors.push(A);
    var Q = this._timeouts.shift();
    if (Q === undefined) {
      if (this._cachedTimeouts) {
        this._errors.splice(this._errors.length - 1, this._errors.length);
        this._timeouts = this._cachedTimeouts.slice(0);
        Q = this._timeouts.shift();
      } else {
        return false;
      }
    }
    var Z = this;
    var G = setTimeout(function () {
      Z._attempts++;
      if (Z._operationTimeoutCb) {
        Z._timeout = setTimeout(function () {
          Z._operationTimeoutCb(Z._attempts);
        }, Z._operationTimeout);
        if (Z._options.unref) {
          Z._timeout.unref();
        }
      }
      Z._fn(Z._attempts);
    }, Q);
    if (this._options.unref) {
      G.unref();
    }
    return true;
  };
  JC.prototype.attempt = function (A, B) {
    this._fn = A;
    if (B) {
      if (B.timeout) {
        this._operationTimeout = B.timeout;
      }
      if (B.cb) {
        this._operationTimeoutCb = B.cb;
      }
    }
    var Q = this;
    if (this._operationTimeoutCb) {
      this._timeout = setTimeout(function () {
        Q._operationTimeoutCb();
      }, Q._operationTimeout);
    }
    this._operationStart = new Date().getTime();
    this._fn(this._attempts);
  };
  JC.prototype.try = function (A) {
    console.log("Using RetryOperation.try() is deprecated");
    this.attempt(A);
  };
  JC.prototype.start = function (A) {
    console.log("Using RetryOperation.start() is deprecated");
    this.attempt(A);
  };
  JC.prototype.start = JC.prototype.try;
  JC.prototype.errors = function () {
    return this._errors;
  };
  JC.prototype.attempts = function () {
    return this._attempts;
  };
  JC.prototype.mainError = function () {
    if (this._errors.length === 0) {
      return null;
    }
    var A = {};
    var B = null;
    var Q = 0;
    for (var Z = 0; Z < this._errors.length; Z++) {
      var G = this._errors[Z];
      var Y = G.message;
      var I = (A[Y] || 0) + 1;
      A[Y] = I;
      if (I >= Q) {
        B = G;
        Q = I;
      }
    }
    return B;
  };
}