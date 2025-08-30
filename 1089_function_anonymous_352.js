Kp => {
  var pfQ = Kp && Kp.__extends || function () {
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
  Object.defineProperty(Kp, "__esModule", {
    value: true
  });
  Kp.ConnectableObservable = undefined;
  var ifQ = Y7();
  var je0 = Zz();
  var nfQ = xK1();
  var afQ = WQ();
  var sfQ = IB();
  var rfQ = function (A) {
    pfQ(B, A);
    function B(Q, Z) {
      var G = A.call(this) || this;
      G.source = Q;
      G.subjectFactory = Z;
      G._subject = null;
      G._refCount = 0;
      G._connection = null;
      if (sfQ.hasLift(Q)) {
        G.lift = Q.lift;
      }
      return G;
    }
    B.prototype._subscribe = function (Q) {
      return this.getSubject().subscribe(Q);
    };
    B.prototype.getSubject = function () {
      var Q = this._subject;
      if (!Q || Q.isStopped) {
        this._subject = this.subjectFactory();
      }
      return this._subject;
    };
    B.prototype._teardown = function () {
      this._refCount = 0;
      var Q = this._connection;
      this._subject = this._connection = null;
      if (Q !== null && Q !== undefined) {
        Q.unsubscribe();
      }
    };
    B.prototype.connect = function () {
      var Q = this;
      var Z = this._connection;
      if (!Z) {
        Z = this._connection = new je0.Subscription();
        var G = this.getSubject();
        Z.add(this.source.subscribe(afQ.createOperatorSubscriber(G, undefined, function () {
          Q._teardown();
          G.complete();
        }, function (Y) {
          Q._teardown();
          G.error(Y);
        }, function () {
          return Q._teardown();
        })));
        if (Z.closed) {
          this._connection = null;
          Z = je0.Subscription.EMPTY;
        }
      }
      return Z;
    };
    B.prototype.refCount = function () {
      return nfQ.refCount()(this);
    };
    return B;
  }(ifQ.Observable);
  Kp.ConnectableObservable = rfQ;
}