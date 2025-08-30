rj => {
  var S1A = rj && rj.__extends || function () {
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
  Object.defineProperty(rj, "__esModule", {
    value: true
  });
  rj.VirtualAction = rj.VirtualTimeScheduler = undefined;
  var YgQ = Ep();
  var IgQ = Zz();
  var WgQ = qp();
  var JgQ = function (A) {
    S1A(B, A);
    function B(Q = j1A, Z = Infinity) {
      var G = A.call(this, Q, function () {
        return G.frame;
      }) || this;
      G.maxFrames = Z;
      G.frame = 0;
      G.index = -1;
      return G;
    }
    B.prototype.flush = function () {
      var Q = this;
      var Z = Q.actions;
      var G = Q.maxFrames;
      var Y;
      var I;
      while ((I = Z[0]) && I.delay <= G) {
        Z.shift();
        this.frame = I.delay;
        if (Y = I.execute(I.state, I.delay)) {
          break;
        }
      }
      if (Y) {
        while (I = Z.shift()) {
          I.unsubscribe();
        }
        throw Y;
      }
    };
    B.frameTimeFactor = 10;
    return B;
  }(WgQ.AsyncScheduler);
  rj.VirtualTimeScheduler = JgQ;
  var j1A = function (A) {
    S1A(B, A);
    function B(Q, Z, G = Q.index += 1) {
      var Y = A.call(this, Q, Z) || this;
      Y.scheduler = Q;
      Y.work = Z;
      Y.index = G;
      Y.active = true;
      Y.index = Q.index = G;
      return Y;
    }
    B.prototype.schedule = function (Q, Z = 0) {
      if (Number.isFinite(Z)) {
        if (!this.id) {
          return A.prototype.schedule.call(this, Q, Z);
        }
        this.active = false;
        var G = new B(this.scheduler, this.work);
        this.add(G);
        return G.schedule(Q, Z);
      } else {
        return IgQ.Subscription.EMPTY;
      }
    };
    B.prototype.requestAsyncId = function (Q, Z, G = 0) {
      this.delay = Q.frame + G;
      var Y = Q.actions;
      Y.push(this);
      Y.sort(B.sortActions);
      return 1;
    };
    B.prototype.recycleAsyncId = function (Q, Z, G = 0) {
      return;
    };
    B.prototype._execute = function (Q, Z) {
      if (this.active === true) {
        return A.prototype._execute.call(this, Q, Z);
      }
    };
    B.sortActions = function (Q, Z) {
      if (Q.delay === Z.delay) {
        if (Q.index === Z.index) {
          return 0;
        } else if (Q.index > Z.index) {
          return 1;
        } else {
          return -1;
        }
      } else if (Q.delay > Z.delay) {
        return 1;
      } else {
        return -1;
      }
    };
    return B;
  }(YgQ.AsyncAction);
  rj.VirtualAction = j1A;
}