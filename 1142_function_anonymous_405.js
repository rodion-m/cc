m0A => {
  Object.defineProperty(m0A, "__esModule", {
    value: true
  });
  m0A.observeNotification = m0A.Notification = m0A.NotificationKind = undefined;
  var puQ = K$();
  var iuQ = mK1();
  var nuQ = Yn1();
  var auQ = g8();
  var suQ;
  (function (A) {
    A.NEXT = "N";
    A.ERROR = "E";
    A.COMPLETE = "C";
  })(suQ = m0A.NotificationKind ||= {});
  var ruQ = function () {
    function A(B, Q, Z) {
      this.kind = B;
      this.value = Q;
      this.error = Z;
      this.hasValue = B === "N";
    }
    A.prototype.observe = function (B) {
      return u0A(this, B);
    };
    A.prototype.do = function (B, Q, Z) {
      var G = this;
      var Y = G.kind;
      var I = G.value;
      var W = G.error;
      if (Y === "N") {
        if (B === null || B === undefined) {
          return undefined;
        } else {
          return B(I);
        }
      } else if (Y === "E") {
        if (Q === null || Q === undefined) {
          return undefined;
        } else {
          return Q(W);
        }
      } else if (Z === null || Z === undefined) {
        return undefined;
      } else {
        return Z();
      }
    };
    A.prototype.accept = function (B, Q, Z) {
      if (auQ.isFunction(B?.next)) {
        return this.observe(B);
      } else {
        return this.do(B, Q, Z);
      }
    };
    A.prototype.toObservable = function () {
      var B = this;
      var Q = B.kind;
      var Z = B.value;
      var G = B.error;
      var Y = Q === "N" ? iuQ.of(Z) : Q === "E" ? nuQ.throwError(function () {
        return G;
      }) : Q === "C" ? puQ.EMPTY : 0;
      if (!Y) {
        throw new TypeError("Unexpected notification kind " + Q);
      }
      return Y;
    };
    A.createNext = function (B) {
      return new A("N", B);
    };
    A.createError = function (B) {
      return new A("E", undefined, B);
    };
    A.createComplete = function () {
      return A.completeNotification;
    };
    A.completeNotification = new A("C");
    return A;
  }();
  m0A.Notification = ruQ;
  function u0A(A, B) {
    var Q;
    var Z;
    var G;
    var Y = A;
    var I = Y.kind;
    var W = Y.value;
    var J = Y.error;
    if (typeof I !== "string") {
      throw new TypeError("Invalid notification, missing \"kind\"");
    }
    if (I === "N") {
      if ((Q = B.next) !== null && Q !== undefined) {
        Q.call(B, W);
      }
    } else if (I === "E") {
      if ((Z = B.error) !== null && Z !== undefined) {
        Z.call(B, J);
      }
    } else if ((G = B.complete) !== null && G !== undefined) {
      G.call(B);
    }
  }
  m0A.observeNotification = u0A;
}