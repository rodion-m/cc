_p => {
  var adQ = _p && _p.__generator || function (A, B) {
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
  Object.defineProperty(_p, "__esModule", {
    value: true
  });
  _p.generate = undefined;
  var G2A = wJ();
  var sdQ = mB1();
  var rdQ = pB1();
  var odQ = Qn1();
  function tdQ(A, B, Q, Z, G) {
    var Y;
    var I;
    var W;
    var J;
    if (arguments.length === 1) {
      Y = A;
      J = Y.initialState;
      B = Y.condition;
      Q = Y.iterate;
      I = Y.resultSelector;
      W = I === undefined ? G2A.identity : I;
      G = Y.scheduler;
    } else {
      J = A;
      if (!Z || sdQ.isScheduler(Z)) {
        W = G2A.identity;
        G = Z;
      } else {
        W = Z;
      }
    }
    function X() {
      var F;
      return adQ(this, function (V) {
        switch (V.label) {
          case 0:
            F = J;
            V.label = 1;
          case 1:
            if (!!B && !B(F)) {
              return [3, 4];
            }
            return [4, W(F)];
          case 2:
            V.sent();
            V.label = 3;
          case 3:
            F = Q(F);
            return [3, 1];
          case 4:
            return [2];
        }
      });
    }
    return rdQ.defer(G ? function () {
      return odQ.scheduleIterable(X(), G);
    } : X);
  }
  _p.generate = tdQ;
}