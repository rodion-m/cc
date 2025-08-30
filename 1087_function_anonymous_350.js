sj => {
  var gfQ = sj && sj.__extends || function () {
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
  Object.defineProperty(sj, "__esModule", {
    value: true
  });
  sj.OperatorSubscriber = sj.createOperatorSubscriber = undefined;
  var ufQ = Vp();
  function mfQ(A, B, Q, Z, G) {
    return new Te0(A, B, Q, Z, G);
  }
  sj.createOperatorSubscriber = mfQ;
  var Te0 = function (A) {
    gfQ(B, A);
    function B(Q, Z, G, Y, I, W) {
      var J = A.call(this, Q) || this;
      J.onFinalize = I;
      J.shouldUnsubscribe = W;
      J._next = Z ? function (X) {
        try {
          Z(X);
        } catch (F) {
          Q.error(F);
        }
      } : A.prototype._next;
      J._error = Y ? function (X) {
        try {
          Y(X);
        } catch (F) {
          Q.error(F);
        } finally {
          this.unsubscribe();
        }
      } : A.prototype._error;
      J._complete = G ? function () {
        try {
          G();
        } catch (X) {
          Q.error(X);
        } finally {
          this.unsubscribe();
        }
      } : A.prototype._complete;
      return J;
    }
    B.prototype.unsubscribe = function () {
      var Q;
      if (!this.shouldUnsubscribe || this.shouldUnsubscribe()) {
        var Z = this.closed;
        A.prototype.unsubscribe.call(this);
        if (!Z) {
          if ((Q = this.onFinalize) !== null && Q !== undefined) {
            Q.call(this);
          }
        }
      }
    };
    return B;
  }(ufQ.Subscriber);
  sj.OperatorSubscriber = Te0;
}