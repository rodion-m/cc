$p => {
  var ShQ = $p && $p.__extends || function () {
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
  Object.defineProperty($p, "__esModule", {
    value: true
  });
  $p.AsapAction = undefined;
  var jhQ = Ep();
  var Z1A = Q1A();
  var yhQ = function (A) {
    ShQ(B, A);
    function B(Q, Z) {
      var G = A.call(this, Q, Z) || this;
      G.scheduler = Q;
      G.work = Z;
      return G;
    }
    B.prototype.requestAsyncId = function (Q, Z, G = 0) {
      if (G !== null && G > 0) {
        return A.prototype.requestAsyncId.call(this, Q, Z, G);
      }
      Q.actions.push(this);
      return Q._scheduled ||= Z1A.immediateProvider.setImmediate(Q.flush.bind(Q, undefined));
    };
    B.prototype.recycleAsyncId = function (Q, Z, G) {
      if (G === undefined) {
        G = 0;
      }
      if (G != null ? G > 0 : this.delay > 0) {
        return A.prototype.recycleAsyncId.call(this, Q, Z, G);
      }
      var I = Q.actions;
      if (Z != null && I[I.length - 1]?.id !== Z) {
        Z1A.immediateProvider.clearImmediate(Z);
        if (Q._scheduled === Z) {
          Q._scheduled = undefined;
        }
      }
      return;
    };
    return B;
  }(jhQ.AsyncAction);
  $p.AsapAction = yhQ;
}