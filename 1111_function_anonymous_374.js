Mp => {
  var ihQ = Mp && Mp.__extends || function () {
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
  Object.defineProperty(Mp, "__esModule", {
    value: true
  });
  Mp.QueueScheduler = undefined;
  var nhQ = qp();
  var ahQ = function (A) {
    ihQ(B, A);
    function B() {
      return A !== null && A.apply(this, arguments) || this;
    }
    return B;
  }(nhQ.AsyncScheduler);
  Mp.QueueScheduler = ahQ;
}