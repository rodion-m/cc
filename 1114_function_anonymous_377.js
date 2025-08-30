Rp => {
  var AgQ = Rp && Rp.__extends || function () {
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
  Object.defineProperty(Rp, "__esModule", {
    value: true
  });
  Rp.AnimationFrameScheduler = undefined;
  var BgQ = qp();
  var QgQ = function (A) {
    AgQ(B, A);
    function B() {
      return A !== null && A.apply(this, arguments) || this;
    }
    B.prototype.flush = function (Q) {
      this._active = true;
      var Z;
      if (Q) {
        Z = Q.id;
      } else {
        Z = this._scheduled;
        this._scheduled = undefined;
      }
      var G = this.actions;
      var Y;
      Q = Q || G.shift();
      do {
        if (Y = Q.execute(Q.state, Q.delay)) {
          break;
        }
      } while ((Q = G[0]) && Q.id === Z && G.shift());
      this._active = false;
      if (Y) {
        while ((Q = G[0]) && Q.id === Z && G.shift()) {
          Q.unsubscribe();
        }
        throw Y;
      }
    };
    return B;
  }(BgQ.AsyncScheduler);
  Rp.AnimationFrameScheduler = QgQ;
}