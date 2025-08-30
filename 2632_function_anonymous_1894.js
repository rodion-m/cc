(OX7, TDB) => {
  TDB.exports = u25;
  function u25(A, B) {
    var Q = new Array(arguments.length - 1);
    var Z = 0;
    var G = 2;
    var Y = true;
    while (G < arguments.length) {
      Q[Z++] = arguments[G++];
    }
    return new Promise(function I(W, J) {
      Q[Z] = function X(F) {
        if (Y) {
          Y = false;
          if (F) {
            J(F);
          } else {
            var V = new Array(arguments.length - 1);
            var K = 0;
            while (K < V.length) {
              V[K++] = arguments[K];
            }
            W.apply(null, V);
          }
        }
      };
      try {
        A.apply(B || null, Q);
      } catch (X) {
        if (Y) {
          Y = false;
          J(X);
        }
      }
    });
  }
}