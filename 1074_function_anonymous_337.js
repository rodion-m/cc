NK => {
  var lt0 = NK && NK.__values || function (A) {
    var B = typeof Symbol === "function" && Symbol.iterator;
    var Q = B && A[B];
    var Z = 0;
    if (Q) {
      return Q.call(A);
    }
    if (A && typeof A.length === "number") {
      return {
        next: function () {
          if (A && Z >= A.length) {
            A = undefined;
          }
          return {
            value: A && A[Z++],
            done: !A
          };
        }
      };
    }
    throw new TypeError(B ? "Object is not iterable." : "Symbol.iterator is not defined.");
  };
  var pt0 = NK && NK.__read || function (A, B) {
    var Q = typeof Symbol === "function" && A[Symbol.iterator];
    if (!Q) {
      return A;
    }
    var Z = Q.call(A);
    var G;
    var Y = [];
    var I;
    try {
      while ((B === undefined || B-- > 0) && !(G = Z.next()).done) {
        Y.push(G.value);
      }
    } catch (W) {
      I = {
        error: W
      };
    } finally {
      try {
        if (G && !G.done && (Q = Z.return)) {
          Q.call(Z);
        }
      } finally {
        if (I) {
          throw I.error;
        }
      }
    }
    return Y;
  };
  var it0 = NK && NK.__spreadArray || function (A, B) {
    for (var Q = 0, Z = B.length, G = A.length; Q < Z; Q++, G++) {
      A[G] = B[Q];
    }
    return A;
  };
  Object.defineProperty(NK, "__esModule", {
    value: true
  });
  NK.isSubscription = NK.EMPTY_SUBSCRIPTION = NK.Subscription = undefined;
  var fB1 = g8();
  var Ri1 = Oi1();
  var nt0 = ER();
  var Ti1 = function () {
    function A(B) {
      this.initialTeardown = B;
      this.closed = false;
      this._parentage = null;
      this._finalizers = null;
    }
    A.prototype.unsubscribe = function () {
      var B;
      var Q;
      var Z;
      var G;
      var Y;
      if (!this.closed) {
        this.closed = true;
        var I = this._parentage;
        if (I) {
          this._parentage = null;
          if (Array.isArray(I)) {
            try {
              for (var W = lt0(I), J = W.next(); !J.done; J = W.next()) {
                var X = J.value;
                X.remove(this);
              }
            } catch (D) {
              B = {
                error: D
              };
            } finally {
              try {
                if (J && !J.done && (Q = W.return)) {
                  Q.call(W);
                }
              } finally {
                if (B) {
                  throw B.error;
                }
              }
            }
          } else {
            I.remove(this);
          }
        }
        var F = this.initialTeardown;
        if (fB1.isFunction(F)) {
          try {
            F();
          } catch (D) {
            Y = D instanceof Ri1.UnsubscriptionError ? D.errors : [D];
          }
        }
        var V = this._finalizers;
        if (V) {
          this._finalizers = null;
          try {
            for (var K = lt0(V), H = K.next(); !H.done; H = K.next()) {
              var z = H.value;
              try {
                at0(z);
              } catch (D) {
                Y = Y ?? [];
                if (D instanceof Ri1.UnsubscriptionError) {
                  Y = it0(it0([], pt0(Y)), pt0(D.errors));
                } else {
                  Y.push(D);
                }
              }
            }
          } catch (D) {
            Z = {
              error: D
            };
          } finally {
            try {
              if (H && !H.done && (G = K.return)) {
                G.call(K);
              }
            } finally {
              if (Z) {
                throw Z.error;
              }
            }
          }
        }
        if (Y) {
          throw new Ri1.UnsubscriptionError(Y);
        }
      }
    };
    A.prototype.add = function (B) {
      if (B && B !== this) {
        if (this.closed) {
          at0(B);
        } else {
          if (B instanceof A) {
            if (B.closed || B._hasParent(this)) {
              return;
            }
            B._addParent(this);
          }
          (this._finalizers = this._finalizers ?? []).push(B);
        }
      }
    };
    A.prototype._hasParent = function (B) {
      var Q = this._parentage;
      return Q === B || Array.isArray(Q) && Q.includes(B);
    };
    A.prototype._addParent = function (B) {
      var Q = this._parentage;
      this._parentage = Array.isArray(Q) ? (Q.push(B), Q) : Q ? [Q, B] : B;
    };
    A.prototype._removeParent = function (B) {
      var Q = this._parentage;
      if (Q === B) {
        this._parentage = null;
      } else if (Array.isArray(Q)) {
        nt0.arrRemove(Q, B);
      }
    };
    A.prototype.remove = function (B) {
      var Q = this._finalizers;
      if (Q) {
        nt0.arrRemove(Q, B);
      }
      if (B instanceof A) {
        B._removeParent(this);
      }
    };
    A.EMPTY = function () {
      var B = new A();
      B.closed = true;
      return B;
    }();
    return A;
  }();
  NK.Subscription = Ti1;
  NK.EMPTY_SUBSCRIPTION = Ti1.EMPTY;
  function GfQ(A) {
    return A instanceof Ti1 || A && "closed" in A && fB1.isFunction(A.remove) && fB1.isFunction(A.add) && fB1.isFunction(A.unsubscribe);
  }
  NK.isSubscription = GfQ;
  function at0(A) {
    if (fB1.isFunction(A)) {
      A();
    } else {
      A.unsubscribe();
    }
  }
}