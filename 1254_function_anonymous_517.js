Fy => {
  var jaQ = Fy && Fy.__read || function (A, B) {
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
  var yaQ = Fy && Fy.__spreadArray || function (A, B) {
    for (var Q = 0, Z = B.length, G = A.length; Q < Z; Q++, G++) {
      A[G] = B[Q];
    }
    return A;
  };
  Object.defineProperty(Fy, "__esModule", {
    value: true
  });
  Fy.raceWith = undefined;
  var kaQ = En1();
  var _aQ = IB();
  var xaQ = wJ();
  function vaQ() {
    var A = [];
    for (var B = 0; B < arguments.length; B++) {
      A[B] = arguments[B];
    }
    if (!A.length) {
      return xaQ.identity;
    } else {
      return _aQ.operate(function (Q, Z) {
        kaQ.raceInit(yaQ([Q], jaQ(A)))(Z);
      });
    }
  }
  Fy.raceWith = vaQ;
}