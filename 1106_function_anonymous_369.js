wp => {
  var xhQ = wp && wp.__extends || function () {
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
  Object.defineProperty(wp, "__esModule", {
    value: true
  });
  wp.AsyncScheduler = undefined;
  var W1A = pi1();
  var vhQ = function (A) {
    xhQ(B, A);
    function B(Q, Z = W1A.Scheduler.now) {
      var G = A.call(this, Q, Z) || this;
      G.actions = [];
      G._active = false;
      return G;
    }
    B.prototype.flush = function (Q) {
      var Z = this.actions;
      if (this._active) {
        Z.push(Q);
        return;
      }
      var G;
      this._active = true;
      do {
        if (G = Q.execute(Q.state, Q.delay)) {
          break;
        }
      } while (Q = Z.shift());
      this._active = false;
      if (G) {
        while (Q = Z.shift()) {
          Q.unsubscribe();
        }
        throw G;
      }
    };
    return B;
  }(W1A.Scheduler);
  wp.AsyncScheduler = vhQ;
}