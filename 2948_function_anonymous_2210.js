(sb7, _fB) => {
  var yfB = bO0();
  var $w5 = ef1().isApiWritable;
  _fB.exports = function (A, B, Q, Z) {
    var G = A.ctor;
    if (G) {
      var Y = A.props || {};
      if (A.attributes) {
        for (var I in A.attributes) {
          var W = A.attributes[I];
          if (typeof W !== "object" || Array.isArray(W)) {
            W = {
              type: W
            };
          }
          if (!W.name) {
            W.name = I.toLowerCase();
          }
          Y[I] = yfB.property(W);
        }
      }
      Y.constructor = {
        value: G,
        writable: $w5
      };
      G.prototype = Object.create((A.superclass || B).prototype, Y);
      if (A.events) {
        qw5(G, A.events);
      }
      Q[A.name] = G;
    } else {
      G = B;
    }
    (A.tags || A.tag && [A.tag] || []).forEach(function (J) {
      Z[J] = G;
    });
    return G;
  };
  function kfB(A, B, Q, Z) {
    this.body = A;
    this.document = B;
    this.form = Q;
    this.element = Z;
  }
  kfB.prototype.build = function () {
    return () => {};
  };
  function ww5(A, B, Q, Z) {
    var G = A.ownerDocument || Object.create(null);
    var Y = A.form || Object.create(null);
    A[B] = new kfB(Z, G, Y, A).build();
  }
  function qw5(A, B) {
    var Q = A.prototype;
    B.forEach(function (Z) {
      Object.defineProperty(Q, "on" + Z, {
        get: function () {
          return this._getEventHandler(Z);
        },
        set: function (G) {
          this._setEventHandler(Z, G);
        }
      });
      yfB.registerChangeHandler(A, "on" + Z, ww5);
    });
  }
}