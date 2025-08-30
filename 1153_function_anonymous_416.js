tj => {
  var NmQ = tj && tj.__read || function (A, B) {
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
  var LmQ = tj && tj.__spreadArray || function (A, B) {
    for (var Q = 0, Z = B.length, G = A.length; Q < Z; Q++, G++) {
      A[G] = B[Q];
    }
    return A;
  };
  Object.defineProperty(tj, "__esModule", {
    value: true
  });
  tj.mapOneOrManyArgs = undefined;
  var MmQ = qR();
  var OmQ = Array.isArray;
  function RmQ(A, B) {
    if (OmQ(B)) {
      return A.apply(undefined, LmQ([], NmQ(B)));
    } else {
      return A(B);
    }
  }
  function TmQ(A) {
    return MmQ.map(function (B) {
      return RmQ(A, B);
    });
  }
  tj.mapOneOrManyArgs = TmQ;
}