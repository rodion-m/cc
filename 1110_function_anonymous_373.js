Lp => {
  var chQ = Lp && Lp.__extends || function () {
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
  Object.defineProperty(Lp, "__esModule", {
    value: true
  });
  Lp.QueueAction = undefined;
  var lhQ = Ep();
  var phQ = function (A) {
    chQ(B, A);
    function B(Q, Z) {
      var G = A.call(this, Q, Z) || this;
      G.scheduler = Q;
      G.work = Z;
      return G;
    }
    B.prototype.schedule = function (Q, Z = 0) {
      if (Z > 0) {
        return A.prototype.schedule.call(this, Q, Z);
      }
      this.delay = Z;
      this.state = Q;
      this.scheduler.flush(this);
      return this;
    };
    B.prototype.execute = function (Q, Z) {
      if (Z > 0 || this.closed) {
        return A.prototype.execute.call(this, Q, Z);
      } else {
        return this._execute(Q, Z);
      }
    };
    B.prototype.requestAsyncId = function (Q, Z, G = 0) {
      if (G != null && G > 0 || G == null && this.delay > 0) {
        return A.prototype.requestAsyncId.call(this, Q, Z, G);
      }
      Q.flush(this);
      return 0;
    };
    return B;
  }(lhQ.AsyncAction);
  Lp.QueueAction = phQ;
}