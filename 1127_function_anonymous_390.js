YC => {
  var kgQ = YC && YC.__generator || function (A, B) {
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
  var Tp = YC && YC.__await || function (A) {
    if (this instanceof Tp) {
      this.v = A;
      return this;
    } else {
      return new Tp(A);
    }
  };
  var _gQ = YC && YC.__asyncGenerator || function (A, B, Q) {
    if (!Symbol.asyncIterator) {
      throw new TypeError("Symbol.asyncIterator is not defined.");
    }
    var Z = Q.apply(A, B || []);
    var G;
    var Y = [];
    G = {};
    I("next");
    I("throw");
    I("return");
    G[Symbol.asyncIterator] = function () {
      return this;
    };
    return G;
    function I(K) {
      if (Z[K]) {
        G[K] = function (H) {
          return new Promise(function (z, D) {
            if (!(Y.push([K, H, z, D]) > 1)) {
              W(K, H);
            }
          });
        };
      }
    }
    function W(K, H) {
      try {
        J(Z[K](H));
      } catch (z) {
        V(Y[0][3], z);
      }
    }
    function J(K) {
      if (K.value instanceof Tp) {
        Promise.resolve(K.value.v).then(X, F);
      } else {
        V(Y[0][2], K);
      }
    }
    function X(K) {
      W("next", K);
    }
    function F(K) {
      W("throw", K);
    }
    function V(K, H) {
      K(H);
      Y.shift();
      if (Y.length) {
        W(Y[0][0], Y[0][1]);
      }
    }
  };
  Object.defineProperty(YC, "__esModule", {
    value: true
  });
  YC.isReadableStreamLike = YC.readableStreamLikeToAsyncGenerator = undefined;
  var xgQ = g8();
  function vgQ(A) {
    return _gQ(this, arguments, function B() {
      var Q;
      var Z;
      var G;
      var Y;
      return kgQ(this, function (I) {
        switch (I.label) {
          case 0:
            Q = A.getReader();
            I.label = 1;
          case 1:
            I.trys.push([1,, 9, 10]);
            I.label = 2;
          case 2:
            return [4, Tp(Q.read())];
          case 3:
            Z = I.sent();
            G = Z.value;
            Y = Z.done;
            if (!Y) {
              return [3, 5];
            }
            return [4, Tp(undefined)];
          case 4:
            return [2, I.sent()];
          case 5:
            return [4, Tp(G)];
          case 6:
            return [4, I.sent()];
          case 7:
            I.sent();
            return [3, 2];
          case 8:
            return [3, 10];
          case 9:
            Q.releaseLock();
            return [7];
          case 10:
            return [2];
        }
      });
    });
  }
  YC.readableStreamLikeToAsyncGenerator = vgQ;
  function bgQ(A) {
    return xgQ.isFunction(A?.getReader);
  }
  YC.isReadableStreamLike = bgQ;
}