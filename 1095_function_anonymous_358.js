Hp => {
  var IhQ = Hp && Hp.__extends || function () {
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
  Object.defineProperty(Hp, "__esModule", {
    value: true
  });
  Hp.BehaviorSubject = undefined;
  var WhQ = qJ();
  var JhQ = function (A) {
    IhQ(B, A);
    function B(Q) {
      var Z = A.call(this) || this;
      Z._value = Q;
      return Z;
    }
    Object.defineProperty(B.prototype, "value", {
      get: function () {
        return this.getValue();
      },
      enumerable: false,
      configurable: true
    });
    B.prototype._subscribe = function (Q) {
      var Z = A.prototype._subscribe.call(this, Q);
      if (!Z.closed) {
        Q.next(this._value);
      }
      return Z;
    };
    B.prototype.getValue = function () {
      var Q = this;
      var Z = Q.hasError;
      var G = Q.thrownError;
      var Y = Q._value;
      if (Z) {
        throw G;
      }
      this._throwIfClosed();
      return Y;
    };
    B.prototype.next = function (Q) {
      A.prototype.next.call(this, this._value = Q);
    };
    return B;
  }(WhQ.Subject);
  Hp.BehaviorSubject = JhQ;
}