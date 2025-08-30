Up => {
  var $hQ = Up && Up.__extends || function () {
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
  Object.defineProperty(Up, "__esModule", {
    value: true
  });
  Up.AsyncAction = undefined;
  var whQ = ie0();
  var re0 = se0();
  var qhQ = ER();
  var NhQ = function (A) {
    $hQ(B, A);
    function B(Q, Z) {
      var G = A.call(this, Q, Z) || this;
      G.scheduler = Q;
      G.work = Z;
      G.pending = false;
      return G;
    }
    B.prototype.schedule = function (Q, Z) {
      if (Z === undefined) {
        Z = 0;
      }
      if (this.closed) {
        return this;
      }
      this.state = Q;
      var Y = this.id;
      var I = this.scheduler;
      if (Y != null) {
        this.id = this.recycleAsyncId(I, Y, Z);
      }
      this.pending = true;
      this.delay = Z;
      this.id = this.id ?? this.requestAsyncId(I, this.id, Z);
      return this;
    };
    B.prototype.requestAsyncId = function (Q, Z, G = 0) {
      return re0.intervalProvider.setInterval(Q.flush.bind(Q, this), G);
    };
    B.prototype.recycleAsyncId = function (Q, Z, G = 0) {
      if (G != null && this.delay === G && this.pending === false) {
        return Z;
      }
      if (Z != null) {
        re0.intervalProvider.clearInterval(Z);
      }
      return;
    };
    B.prototype.execute = function (Q, Z) {
      if (this.closed) {
        return new Error("executing a cancelled action");
      }
      this.pending = false;
      var G = this._execute(Q, Z);
      if (G) {
        return G;
      } else if (this.pending === false && this.id != null) {
        this.id = this.recycleAsyncId(this.scheduler, this.id, null);
      }
    };
    B.prototype._execute = function (Q, Z) {
      var G = false;
      var Y;
      try {
        this.work(Q);
      } catch (I) {
        G = true;
        Y = I ? I : new Error("Scheduled action threw falsy error");
      }
      if (G) {
        this.unsubscribe();
        return Y;
      }
    };
    B.prototype.unsubscribe = function () {
      if (!this.closed) {
        var Q = this;
        var Z = Q.id;
        var G = Q.scheduler;
        var Y = G.actions;
        this.work = this.state = this.scheduler = null;
        this.pending = false;
        qhQ.arrRemove(Y, this);
        if (Z != null) {
          this.id = this.recycleAsyncId(G, Z, null);
        }
        this.delay = null;
        A.prototype.unsubscribe.call(this);
      }
    };
    return B;
  }(whQ.Action);
  Up.AsyncAction = NhQ;
}