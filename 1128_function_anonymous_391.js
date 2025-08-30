e3 => {
  var fgQ = e3 && e3.__awaiter || function (A, B, Q, Z) {
    function G(Y) {
      if (Y instanceof Q) {
        return Y;
      } else {
        return new Q(function (I) {
          I(Y);
        });
      }
    }
    return new (Q ||= Promise)(function (Y, I) {
      function W(F) {
        try {
          X(Z.next(F));
        } catch (V) {
          I(V);
        }
      }
      function J(F) {
        try {
          X(Z.throw(F));
        } catch (V) {
          I(V);
        }
      }
      function X(F) {
        if (F.done) {
          Y(F.value);
        } else {
          G(F.value).then(W, J);
        }
      }
      X((Z = Z.apply(A, B || [])).next());
    });
  };
  var hgQ = e3 && e3.__generator || function (A, B) {
    var Q = {
      label: 0,
      sent: function () {
        if (Y[0] & 1) {
          throw Y[1];
        }
        return Y[1];
      },
      trys: [],
      ops: []
    };
    var Z;
    var G;
    var Y;
    var I;
    I = {
      next: W(0),
      throw: W(1),
      return: W(2)
    };
    if (typeof Symbol === "function") {
      I[Symbol.iterator] = function () {
        return this;
      };
    }
    return I;
    function W(X) {
      return function (F) {
        return J([X, F]);
      };
    }
    function J(X) {
      if (Z) {
        throw new TypeError("Generator is already executing.");
      }
      while (Q) {
        try {
          Z = 1;
          if (G && (Y = X[0] & 2 ? G.return : X[0] ? G.throw || ((Y = G.return) && Y.call(G), 0) : G.next) && !(Y = Y.call(G, X[1])).done) {
            return Y;
          }
          G = 0;
          if (Y) {
            X = [X[0] & 2, Y.value];
          }
          switch (X[0]) {
            case 0:
            case 1:
              Y = X;
              break;
            case 4:
              Q.label++;
              return {
                value: X[1],
                done: false
              };
            case 5:
              Q.label++;
              G = X[1];
              X = [0];
              continue;
            case 7:
              X = Q.ops.pop();
              Q.trys.pop();
              continue;
            default:
              if ((Y = Q.trys, !(Y = Y.length > 0 && Y[Y.length - 1])) && (X[0] === 6 || X[0] === 2)) {
                Q = 0;
                continue;
              }
              if (X[0] === 3 && (!Y || X[1] > Y[0] && X[1] < Y[3])) {
                Q.label = X[1];
                break;
              }
              if (X[0] === 6 && Q.label < Y[1]) {
                Q.label = Y[1];
                Y = X;
                break;
              }
              if (Y && Q.label < Y[2]) {
                Q.label = Y[2];
                Q.ops.push(X);
                break;
              }
              if (Y[2]) {
                Q.ops.pop();
              }
              Q.trys.pop();
              continue;
          }
          X = B.call(A, Q);
        } catch (F) {
          X = [6, F];
          G = 0;
        } finally {
          Z = Y = 0;
        }
      }
      if (X[0] & 5) {
        throw X[1];
      }
      return {
        value: X[0] ? X[1] : undefined,
        done: true
      };
    }
  };
  var ggQ = e3 && e3.__asyncValues || function (A) {
    if (!Symbol.asyncIterator) {
      throw new TypeError("Symbol.asyncIterator is not defined.");
    }
    var B = A[Symbol.asyncIterator];
    var Q;
    if (B) {
      return B.call(A);
    } else {
      A = typeof ei1 === "function" ? ei1(A) : A[Symbol.iterator]();
      Q = {};
      Z("next");
      Z("throw");
      Z("return");
      Q[Symbol.asyncIterator] = function () {
        return this;
      };
      return Q;
    }
    function Z(Y) {
      Q[Y] = A[Y] && function (I) {
        return new Promise(function (W, J) {
          I = A[Y](I);
          G(W, J, I.done, I.value);
        });
      };
    }
    function G(Y, I, W, J) {
      Promise.resolve(J).then(function (X) {
        Y({
          value: X,
          done: W
        });
      }, I);
    }
  };
  var ei1 = e3 && e3.__values || function (A) {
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
  Object.defineProperty(e3, "__esModule", {
    value: true
  });
  e3.fromReadableStreamLike = e3.fromAsyncIterable = e3.fromIterable = e3.fromPromise = e3.fromArrayLike = e3.fromInteropObservable = e3.innerFrom = undefined;
  var ugQ = gK1();
  var mgQ = ni1();
  var Pp = Y7();
  var dgQ = ai1();
  var cgQ = si1();
  var lgQ = ri1();
  var pgQ = ti1();
  var B0A = uK1();
  var igQ = g8();
  var ngQ = Si1();
  var agQ = hB1();
  function sgQ(A) {
    if (A instanceof Pp.Observable) {
      return A;
    }
    if (A != null) {
      if (dgQ.isInteropObservable(A)) {
        return Q0A(A);
      }
      if (ugQ.isArrayLike(A)) {
        return Z0A(A);
      }
      if (mgQ.isPromise(A)) {
        return G0A(A);
      }
      if (cgQ.isAsyncIterable(A)) {
        return An1(A);
      }
      if (pgQ.isIterable(A)) {
        return Y0A(A);
      }
      if (B0A.isReadableStreamLike(A)) {
        return I0A(A);
      }
    }
    throw lgQ.createInvalidObservableTypeError(A);
  }
  e3.innerFrom = sgQ;
  function Q0A(A) {
    return new Pp.Observable(function (B) {
      var Q = A[agQ.observable]();
      if (igQ.isFunction(Q.subscribe)) {
        return Q.subscribe(B);
      }
      throw new TypeError("Provided object does not correctly implement Symbol.observable");
    });
  }
  e3.fromInteropObservable = Q0A;
  function Z0A(A) {
    return new Pp.Observable(function (B) {
      for (var Q = 0; Q < A.length && !B.closed; Q++) {
        B.next(A[Q]);
      }
      B.complete();
    });
  }
  e3.fromArrayLike = Z0A;
  function G0A(A) {
    return new Pp.Observable(function (B) {
      A.then(function (Q) {
        if (!B.closed) {
          B.next(Q);
          B.complete();
        }
      }, function (Q) {
        return B.error(Q);
      }).then(null, ngQ.reportUnhandledError);
    });
  }
  e3.fromPromise = G0A;
  function Y0A(A) {
    return new Pp.Observable(function (B) {
      var Q;
      var Z;
      try {
        for (var G = ei1(A), Y = G.next(); !Y.done; Y = G.next()) {
          var I = Y.value;
          B.next(I);
          if (B.closed) {
            return;
          }
        }
      } catch (W) {
        Q = {
          error: W
        };
      } finally {
        try {
          if (Y && !Y.done && (Z = G.return)) {
            Z.call(G);
          }
        } finally {
          if (Q) {
            throw Q.error;
          }
        }
      }
      B.complete();
    });
  }
  e3.fromIterable = Y0A;
  function An1(A) {
    return new Pp.Observable(function (B) {
      rgQ(A, B).catch(function (Q) {
        return B.error(Q);
      });
    });
  }
  e3.fromAsyncIterable = An1;
  function I0A(A) {
    return An1(B0A.readableStreamLikeToAsyncGenerator(A));
  }
  e3.fromReadableStreamLike = I0A;
  function rgQ(A, B) {
    var Q;
    var Z;
    var G;
    var Y;
    return fgQ(this, undefined, undefined, function () {
      var I;
      var W;
      return hgQ(this, function (J) {
        switch (J.label) {
          case 0:
            J.trys.push([0, 5, 6, 11]);
            Q = ggQ(A);
            J.label = 1;
          case 1:
            return [4, Q.next()];
          case 2:
            Z = J.sent();
            if (Z.done) {
              return [3, 4];
            }
            I = Z.value;
            B.next(I);
            if (B.closed) {
              return [2];
            }
            J.label = 3;
          case 3:
            return [3, 1];
          case 4:
            return [3, 11];
          case 5:
            W = J.sent();
            G = {
              error: W
            };
            return [3, 11];
          case 6:
            J.trys.push([6,, 9, 10]);
            if (!Z || !!Z.done || !(Y = Q.return)) {
              return [3, 8];
            }
            return [4, Y.call(Q)];
          case 7:
            J.sent();
            J.label = 8;
          case 8:
            return [3, 10];
          case 9:
            if (G) {
              throw G.error;
            }
            return [7];
          case 10:
            return [7];
          case 11:
            B.complete();
            return [2];
        }
      });
    });
  }
}