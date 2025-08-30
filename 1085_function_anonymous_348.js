Ne0 => {
  Object.defineProperty(Ne0, "__esModule", {
    value: true
  });
  Ne0.Observable = undefined;
  var vi1 = Vp();
  var PfQ = Zz();
  var SfQ = hB1();
  var jfQ = gB1();
  var yfQ = Fp();
  var xi1 = g8();
  var kfQ = kK1();
  var _fQ = function () {
    function A(B) {
      if (B) {
        this._subscribe = B;
      }
    }
    A.prototype.lift = function (B) {
      var Q = new A();
      Q.source = this;
      Q.operator = B;
      return Q;
    };
    A.prototype.subscribe = function (B, Q, Z) {
      var G = this;
      var Y = vfQ(B) ? B : new vi1.SafeSubscriber(B, Q, Z);
      kfQ.errorContext(function () {
        var I = G;
        var W = I.operator;
        var J = I.source;
        Y.add(W ? W.call(Y, J) : J ? G._subscribe(Y) : G._trySubscribe(Y));
      });
      return Y;
    };
    A.prototype._trySubscribe = function (B) {
      try {
        return this._subscribe(B);
      } catch (Q) {
        B.error(Q);
      }
    };
    A.prototype.forEach = function (B, Q) {
      var Z = this;
      Q = qe0(Q);
      return new Q(function (G, Y) {
        var I = new vi1.SafeSubscriber({
          next: function (W) {
            try {
              B(W);
            } catch (J) {
              Y(J);
              I.unsubscribe();
            }
          },
          error: Y,
          complete: G
        });
        Z.subscribe(I);
      });
    };
    A.prototype._subscribe = function (B) {
      var Q;
      if ((Q = this.source) === null || Q === undefined) {
        return undefined;
      } else {
        return Q.subscribe(B);
      }
    };
    A.prototype[SfQ.observable] = function () {
      return this;
    };
    A.prototype.pipe = function () {
      var B = [];
      for (var Q = 0; Q < arguments.length; Q++) {
        B[Q] = arguments[Q];
      }
      return jfQ.pipeFromArray(B)(this);
    };
    A.prototype.toPromise = function (B) {
      var Q = this;
      B = qe0(B);
      return new B(function (Z, G) {
        var Y;
        Q.subscribe(function (I) {
          return Y = I;
        }, function (I) {
          return G(I);
        }, function () {
          return Z(Y);
        });
      });
    };
    A.create = function (B) {
      return new A(B);
    };
    return A;
  }();
  Ne0.Observable = _fQ;
  function qe0(A) {
    return A ?? yfQ.config.Promise ?? Promise;
  }
  function xfQ(A) {
    return A && xi1.isFunction(A.next) && xi1.isFunction(A.error) && xi1.isFunction(A.complete);
  }
  function vfQ(A) {
    return A && A instanceof vi1.Subscriber || xfQ(A) && PfQ.isSubscription(A);
  }
}