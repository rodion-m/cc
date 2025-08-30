YN => {
  var ce0 = YN && YN.__extends || function () {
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
  var ZhQ = YN && YN.__values || function (A) {
    var B = typeof Symbol === "function" && Symbol.iterator;
    var Q = B && A[B];
    var Z = 0;
    if (Q) {
      return Q.call(A);
    }
    if (A && typeof A.length === "number") {
      return {
        next: function () {
          if (A && Z >= A.length) {
            A = undefined;
          }
          return {
            value: A && A[Z++],
            done: !A
          };
        }
      };
    }
    throw new TypeError(B ? "Object is not iterable." : "Symbol.iterator is not defined.");
  };
  Object.defineProperty(YN, "__esModule", {
    value: true
  });
  YN.AnonymousSubject = YN.Subject = undefined;
  var de0 = Y7();
  var ui1 = Zz();
  var GhQ = hi1();
  var YhQ = ER();
  var gi1 = kK1();
  var le0 = function (A) {
    ce0(B, A);
    function B() {
      var Q = A.call(this) || this;
      Q.closed = false;
      Q.currentObservers = null;
      Q.observers = [];
      Q.isStopped = false;
      Q.hasError = false;
      Q.thrownError = null;
      return Q;
    }
    B.prototype.lift = function (Q) {
      var Z = new mi1(this, this);
      Z.operator = Q;
      return Z;
    };
    B.prototype._throwIfClosed = function () {
      if (this.closed) {
        throw new GhQ.ObjectUnsubscribedError();
      }
    };
    B.prototype.next = function (Q) {
      var Z = this;
      gi1.errorContext(function () {
        var G;
        var Y;
        Z._throwIfClosed();
        if (!Z.isStopped) {
          if (!Z.currentObservers) {
            Z.currentObservers = Array.from(Z.observers);
          }
          try {
            for (var I = ZhQ(Z.currentObservers), W = I.next(); !W.done; W = I.next()) {
              var J = W.value;
              J.next(Q);
            }
          } catch (X) {
            G = {
              error: X
            };
          } finally {
            try {
              if (W && !W.done && (Y = I.return)) {
                Y.call(I);
              }
            } finally {
              if (G) {
                throw G.error;
              }
            }
          }
        }
      });
    };
    B.prototype.error = function (Q) {
      var Z = this;
      gi1.errorContext(function () {
        Z._throwIfClosed();
        if (!Z.isStopped) {
          Z.hasError = Z.isStopped = true;
          Z.thrownError = Q;
          var G = Z.observers;
          while (G.length) {
            G.shift().error(Q);
          }
        }
      });
    };
    B.prototype.complete = function () {
      var Q = this;
      gi1.errorContext(function () {
        Q._throwIfClosed();
        if (!Q.isStopped) {
          Q.isStopped = true;
          var Z = Q.observers;
          while (Z.length) {
            Z.shift().complete();
          }
        }
      });
    };
    B.prototype.unsubscribe = function () {
      this.isStopped = this.closed = true;
      this.observers = this.currentObservers = null;
    };
    Object.defineProperty(B.prototype, "observed", {
      get: function () {
        return this.observers?.length > 0;
      },
      enumerable: false,
      configurable: true
    });
    B.prototype._trySubscribe = function (Q) {
      this._throwIfClosed();
      return A.prototype._trySubscribe.call(this, Q);
    };
    B.prototype._subscribe = function (Q) {
      this._throwIfClosed();
      this._checkFinalizedStatuses(Q);
      return this._innerSubscribe(Q);
    };
    B.prototype._innerSubscribe = function (Q) {
      var Z = this;
      var G = this;
      var Y = G.hasError;
      var I = G.isStopped;
      var W = G.observers;
      if (Y || I) {
        return ui1.EMPTY_SUBSCRIPTION;
      }
      this.currentObservers = null;
      W.push(Q);
      return new ui1.Subscription(function () {
        Z.currentObservers = null;
        YhQ.arrRemove(W, Q);
      });
    };
    B.prototype._checkFinalizedStatuses = function (Q) {
      var Z = this;
      var G = Z.hasError;
      var Y = Z.thrownError;
      var I = Z.isStopped;
      if (G) {
        Q.error(Y);
      } else if (I) {
        Q.complete();
      }
    };
    B.prototype.asObservable = function () {
      var Q = new de0.Observable();
      Q.source = this;
      return Q;
    };
    B.create = function (Q, Z) {
      return new mi1(Q, Z);
    };
    return B;
  }(de0.Observable);
  YN.Subject = le0;
  var mi1 = function (A) {
    ce0(B, A);
    function B(Q, Z) {
      var G = A.call(this) || this;
      G.destination = Q;
      G.source = Z;
      return G;
    }
    B.prototype.next = function (Q) {
      var Z;
      var G;
      if ((G = (Z = this.destination) === null || Z === undefined ? undefined : Z.next) !== null && G !== undefined) {
        G.call(Z, Q);
      }
    };
    B.prototype.error = function (Q) {
      var Z;
      var G;
      if ((G = (Z = this.destination) === null || Z === undefined ? undefined : Z.error) !== null && G !== undefined) {
        G.call(Z, Q);
      }
    };
    B.prototype.complete = function () {
      var Q;
      var Z;
      if ((Z = (Q = this.destination) === null || Q === undefined ? undefined : Q.complete) !== null && Z !== undefined) {
        Z.call(Q);
      }
    };
    B.prototype._subscribe = function (Q) {
      var Z;
      return ((Z = this.source) === null || Z === undefined ? undefined : Z.subscribe(Q)) ?? ui1.EMPTY_SUBSCRIPTION;
    };
    return B;
  }(le0);
  YN.AnonymousSubject = mi1;
}