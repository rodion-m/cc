bBA => {
  Object.defineProperty(bBA, "__esModule", {
    value: true
  });
  bBA.connect = undefined;
  var RpQ = qJ();
  var TpQ = J4();
  var PpQ = IB();
  var SpQ = vBA();
  var jpQ = {
    connector: function () {
      return new RpQ.Subject();
    }
  };
  function ypQ(A, B = jpQ) {
    var Q = B.connector;
    return PpQ.operate(function (Z, G) {
      var Y = Q();
      TpQ.innerFrom(A(SpQ.fromSubscribable(Y))).subscribe(G);
      G.add(Z.subscribe(Y));
    });
  }
  bBA.connect = ypQ;
}