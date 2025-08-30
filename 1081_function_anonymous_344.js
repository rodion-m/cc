F$ => {
  var Ve0 = F$ && F$.__extends || function () {
    function A(B, Q) {
      A = Object.setPrototypeOf || {
        __proto__: []
      } instanceof Array && function (Z, G) {
        Z.__proto__ = G;
      } || function (Z, G) {
        for (var Y in G) {
          if (Object.prototype.hasOwnProperty.call(G, Y)) {
            Z[Y] = G[Y];
          }
        }
      };
      return A(B, Q);
    }
    return function (B, Q) {
      if (typeof Q !== "function" && Q !== null) {
        throw new TypeError("Class extends value " + String(Q) + " is not a constructor or null");
      }
      A(B, Q);
      function Z() {
        this.constructor = B;
      }
      B.prototype = Q === null ? Object.create(Q) : (Z.prototype = Q.prototype, new Z());
    };
  }();
  Object.defineProperty(F$, "__esModule", {
    value: true
  });
  F$.EMPTY_OBSERVER = F$.SafeSubscriber = F$.Subscriber = undefined;
  var UfQ = g8();
  var Xe0 = Zz();
  var _i1 = Fp();
  var EfQ = Si1();
  var Fe0 = $J();
  var ji1 = Ye0();
  var $fQ = Pi1();
  var wfQ = kK1();
  var Ke0 = function (A) {
    Ve0(B, A);
    function B(Q) {
      var Z = A.call(this) || this;
      Z.isStopped = false;
      if (Q) {
        Z.destination = Q;
        if (Xe0.isSubscription(Q)) {
          Q.add(Z);
        }
      } else {
        Z.destination = F$.EMPTY_OBSERVER;
      }
      return Z;
    }
    B.create = function (Q, Z, G) {
      return new He0(Q, Z, G);
    };
    B.prototype.next = function (Q) {
      if (this.isStopped) {
        ki1(ji1.nextNotification(Q), this);
      } else {
        this._next(Q);
      }
    };
    B.prototype.error = function (Q) {
      if (this.isStopped) {
        ki1(ji1.errorNotification(Q), this);
      } else {
        this.isStopped = true;
        this._error(Q);
      }
    };
    B.prototype.complete = function () {
      if (this.isStopped) {
        ki1(ji1.COMPLETE_NOTIFICATION, this);
      } else {
        this.isStopped = true;
        this._complete();
      }
    };
    B.prototype.unsubscribe = function () {
      if (!this.closed) {
        this.isStopped = true;
        A.prototype.unsubscribe.call(this);
        this.destination = null;
      }
    };
    B.prototype._next = function (Q) {
      this.destination.next(Q);
    };
    B.prototype._error = function (Q) {
      try {
        this.destination.error(Q);
      } finally {
        this.unsubscribe();
      }
    };
    B.prototype._complete = function () {
      try {
        this.destination.complete();
      } finally {
        this.unsubscribe();
      }
    };
    return B;
  }(Xe0.Subscription);
  F$.Subscriber = Ke0;
  var qfQ = Function.prototype.bind;
  function yi1(A, B) {
    return qfQ.call(A, B);
  }
  var NfQ = function () {
    function A(B) {
      this.partialObserver = B;
    }
    A.prototype.next = function (B) {
      var Q = this.partialObserver;
      if (Q.next) {
        try {
          Q.next(B);
        } catch (Z) {
          _K1(Z);
        }
      }
    };
    A.prototype.error = function (B) {
      var Q = this.partialObserver;
      if (Q.error) {
        try {
          Q.error(B);
        } catch (Z) {
          _K1(Z);
        }
      } else {
        _K1(B);
      }
    };
    A.prototype.complete = function () {
      var B = this.partialObserver;
      if (B.complete) {
        try {
          B.complete();
        } catch (Q) {
          _K1(Q);
        }
      }
    };
    return A;
  }();
  var He0 = function (A) {
    Ve0(B, A);
    function B(Q, Z, G) {
      var Y = A.call(this) || this;
      var I;
      if (UfQ.isFunction(Q) || !Q) {
        I = {
          next: Q ?? undefined,
          error: Z ?? undefined,
          complete: G ?? undefined
        };
      } else {
        var W;
        if (Y && _i1.config.useDeprecatedNextContext) {
          W = Object.create(Q);
          W.unsubscribe = function () {
            return Y.unsubscribe();
          };
          I = {
            next: Q.next && yi1(Q.next, W),
            error: Q.error && yi1(Q.error, W),
            complete: Q.complete && yi1(Q.complete, W)
          };
        } else {
          I = Q;
        }
      }
      Y.destination = new NfQ(I);
      return Y;
    }
    return B;
  }(Ke0);
  F$.SafeSubscriber = He0;
  function _K1(A) {
    if (_i1.config.useDeprecatedSynchronousErrorHandling) {
      wfQ.captureError(A);
    } else {
      EfQ.reportUnhandledError(A);
    }
  }
  function LfQ(A) {
    throw A;
  }
  function ki1(A, B) {
    var Q = _i1.config.onStoppedNotification;
    if (Q) {
      $fQ.timeoutProvider.setTimeout(function () {
        return Q(A, B);
      });
    }
  }
  F$.EMPTY_OBSERVER = {
    closed: true,
    next: Fe0.noop,
    error: LfQ,
    complete: Fe0.noop
  };
}