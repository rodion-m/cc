Cp => {
  var ChQ = Cp && Cp.__extends || function () {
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
  Object.defineProperty(Cp, "__esModule", {
    value: true
  });
  Cp.Action = undefined;
  var UhQ = Zz();
  var EhQ = function (A) {
    ChQ(B, A);
    function B(Q, Z) {
      return A.call(this) || this;
    }
    B.prototype.schedule = function (Q, Z = 0) {
      return this;
    };
    return B;
  }(UhQ.Subscription);
  Cp.Action = EhQ;
}