Dp => {
  var HhQ = Dp && Dp.__extends || function () {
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
  Object.defineProperty(Dp, "__esModule", {
    value: true
  });
  Dp.AsyncSubject = undefined;
  var zhQ = qJ();
  var DhQ = function (A) {
    HhQ(B, A);
    function B() {
      var Q = A !== null && A.apply(this, arguments) || this;
      Q._value = null;
      Q._hasValue = false;
      Q._isComplete = false;
      return Q;
    }
    B.prototype._checkFinalizedStatuses = function (Q) {
      var Z = this;
      var G = Z.hasError;
      var Y = Z._hasValue;
      var I = Z._value;
      var W = Z.thrownError;
      var J = Z.isStopped;
      var X = Z._isComplete;
      if (G) {
        Q.error(W);
      } else if (J || X) {
        if (Y) {
          Q.next(I);
        }
        Q.complete();
      }
    };
    B.prototype.next = function (Q) {
      if (!this.isStopped) {
        this._value = Q;
        this._hasValue = true;
      }
    };
    B.prototype.complete = function () {
      var Q = this;
      var Z = Q._hasValue;
      var G = Q._value;
      var Y = Q._isComplete;
      if (!Y) {
        this._isComplete = true;
        if (Z) {
          A.prototype.next.call(this, G);
        }
        A.prototype.complete.call(this);
      }
    };
    return B;
  }(zhQ.Subject);
  Dp.AsyncSubject = DhQ;
}