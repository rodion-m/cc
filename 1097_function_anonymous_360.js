zp => {
  var XhQ = zp && zp.__extends || function () {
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
  Object.defineProperty(zp, "__esModule", {
    value: true
  });
  zp.ReplaySubject = undefined;
  var FhQ = qJ();
  var VhQ = vK1();
  var KhQ = function (A) {
    XhQ(B, A);
    function B(Q = Infinity, Z = Infinity, G = VhQ.dateTimestampProvider) {
      var Y = A.call(this) || this;
      Y._bufferSize = Q;
      Y._windowTime = Z;
      Y._timestampProvider = G;
      Y._buffer = [];
      Y._infiniteTimeWindow = true;
      Y._infiniteTimeWindow = Z === Infinity;
      Y._bufferSize = Math.max(1, Q);
      Y._windowTime = Math.max(1, Z);
      return Y;
    }
    B.prototype.next = function (Q) {
      var Z = this;
      var G = Z.isStopped;
      var Y = Z._buffer;
      var I = Z._infiniteTimeWindow;
      var W = Z._timestampProvider;
      var J = Z._windowTime;
      if (!G) {
        Y.push(Q);
        if (!I) {
          Y.push(W.now() + J);
        }
      }
      this._trimBuffer();
      A.prototype.next.call(this, Q);
    };
    B.prototype._subscribe = function (Q) {
      this._throwIfClosed();
      this._trimBuffer();
      var Z = this._innerSubscribe(Q);
      var G = this;
      var Y = G._infiniteTimeWindow;
      var I = G._buffer;
      var W = I.slice();
      for (var J = 0; J < W.length && !Q.closed; J += Y ? 1 : 2) {
        Q.next(W[J]);
      }
      this._checkFinalizedStatuses(Q);
      return Z;
    };
    B.prototype._trimBuffer = function () {
      var Q = this;
      var Z = Q._bufferSize;
      var G = Q._timestampProvider;
      var Y = Q._buffer;
      var I = Q._infiniteTimeWindow;
      var W = (I ? 1 : 2) * Z;
      if (Z < Infinity && W < Y.length) {
        Y.splice(0, Y.length - W);
      }
      if (!I) {
        var J = G.now();
        var X = 0;
        for (var F = 1; F < Y.length && Y[F] <= J; F += 2) {
          X = F;
        }
        if (X) {
          Y.splice(0, X + 1);
        }
      }
    };
    return B;
  }(FhQ.Subject);
  zp.ReplaySubject = KhQ;
}