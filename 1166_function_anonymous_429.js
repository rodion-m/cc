iAA => {
  Object.defineProperty(iAA, "__esModule", {
    value: true
  });
  iAA.connectable = undefined;
  var wdQ = qJ();
  var qdQ = Y7();
  var NdQ = pB1();
  var LdQ = {
    connector: function () {
      return new wdQ.Subject();
    },
    resetOnDisconnect: true
  };
  function MdQ(A, B = LdQ) {
    var Q = null;
    var Z = B.connector;
    var G = B.resetOnDisconnect;
    var Y = G === undefined ? true : G;
    var I = Z();
    var W = new qdQ.Observable(function (J) {
      return I.subscribe(J);
    });
    W.connect = function () {
      if (!Q || Q.closed) {
        Q = NdQ.defer(function () {
          return A;
        }).subscribe(I);
        if (Y) {
          Q.add(function () {
            return I = Z();
          });
        }
      }
      return Q;
    };
    return W;
  }
  iAA.connectable = MdQ;
}